package main

import (
	"bytes"
	"context"
	"encoding/json"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestBasicStoreAuthAndRestore(t *testing.T) {
	dir := t.TempDir()
	oldDir, oldName, oldPath := basicConfigDir, basicConfigName, basicConfigPath
	basicConfigDir = filepath.Join(dir, "config")
	basicConfigName = "config-set.json"
	basicConfigPath = filepath.Join(basicConfigDir, basicConfigName)
	defer func() {
		basicConfigDir, basicConfigName, basicConfigPath = oldDir, oldName, oldPath
	}()

	s := &basicStore{sessions: map[string]time.Time{}}
	s.init(8080, nil)
	if !s.authorized(httptest.NewRequest("GET", "/api/tasks", nil)) {
		t.Fatal("no password should allow anonymous access")
	}
	view, err := s.update("secret123", 9090, "")
	if err != nil {
		t.Fatal(err)
	}
	if view["hasPassword"] != true || view["port"] != 9090 {
		t.Fatalf("unexpected view: %+v", view)
	}
	if _, err := os.Stat(basicConfigPath); err != nil {
		t.Fatalf("config file missing: %v", err)
	}
	if s.authorized(httptest.NewRequest("GET", "/api/tasks", nil)) {
		t.Fatal("anonymous access must be denied when password set")
	}
	if !s.checkPassword("secret123") || s.checkPassword("wrong") {
		t.Fatal("password check failed")
	}
	tok := s.createSession()
	if !s.validSession(tok) {
		t.Fatal("session should be valid")
	}
	r := httptest.NewRequest("GET", "/api/tasks", nil)
	r.Header.Set("X-WebBench-Session", tok)
	if !s.authorized(r) {
		t.Fatal("session should authorize API access")
	}
	remote := httptest.NewRequest("GET", "/api/tasks", nil)
	remote.Header.Set("X-WebBench-Remote", "1")
	rec := httptest.NewRecorder()
	s.authMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(200)
	})).ServeHTTP(rec, remote)
	if rec.Code != 200 {
		t.Fatal("remote dispatch must bypass console login auth")
	}
	adminRemote := httptest.NewRequest("GET", "/api/basic", nil)
	adminRemote.Header.Set("X-WebBench-Remote", "1")
	rec = httptest.NewRecorder()
	s.authMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(200)
	})).ServeHTTP(rec, adminRemote)
	if rec.Code != http.StatusUnauthorized {
		t.Fatalf("remote header must not bypass login on admin APIs, got %d", rec.Code)
	}

	// 模拟用户删除 config/config-set.json 忘记密码。
	if err := os.Remove(basicConfigPath); err != nil {
		t.Fatal(err)
	}
	s.reloadFromFile()
	if s.hasPassword() || s.effectivePort() != 8080 || s.validSession(tok) {
		t.Fatalf("deleting config file should reset password, port and sessions: %+v", s.view())
	}
	if _, err := s.update("again", 8081, ""); err != nil {
		t.Fatal(err)
	}
	if err := s.restore(); err != nil {
		t.Fatal(err)
	}
	if s.hasPassword() || s.effectivePort() != 8080 {
		t.Fatal("restore should clear password and custom port")
	}
	if _, err := os.Stat(basicConfigPath); !os.IsNotExist(err) {
		t.Fatalf("restore should delete config file, got %v", err)
	}
}

func TestBasicStoreInterfacePersistenceAndRoutes(t *testing.T) {
	dir := t.TempDir()
	oldDir, oldName, oldPath := basicConfigDir, basicConfigName, basicConfigPath
	basicConfigDir = filepath.Join(dir, "config")
	basicConfigName = "config-set.json"
	basicConfigPath = filepath.Join(basicConfigDir, basicConfigName)
	defer func() {
		basicConfigDir, basicConfigName, basicConfigPath = oldDir, oldName, oldPath
	}()

	s := &basicStore{sessions: map[string]time.Time{}}
	s.init(9445, nil)
	ifaces := listNetworkInterfaces()
	var name string
	for _, it := range ifaces {
		if it.IP != "" {
			name = it.Name
			break
		}
	}
	if name == "" {
		t.Skip("no usable IPv4 interface")
	}

	mux := http.NewServeMux()
	s.registerAuthRoutes(mux)

	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("GET", "/api/interfaces", nil))
	if rec.Code != 200 {
		t.Fatalf("GET /api/interfaces = %d", rec.Code)
	}
	var list map[string]interface{}
	if err := json.Unmarshal(rec.Body.Bytes(), &list); err != nil || list["selected"] != "" {
		t.Fatalf("unexpected interfaces response: %s %v", rec.Body.String(), err)
	}

	body, _ := json.Marshal(map[string]interface{}{"password": "", "port": 9445, "interface": name})
	rec = httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("POST", "/api/basic", bytes.NewReader(body)))
	if rec.Code != 200 {
		t.Fatalf("POST /api/basic = %d: %s", rec.Code, rec.Body.String())
	}
	var view map[string]interface{}
	if err := json.Unmarshal(rec.Body.Bytes(), &view); err != nil || view["interface"] != name || view["interfaceIP"] == "" {
		t.Fatalf("unexpected basic view: %s %v", rec.Body.String(), err)
	}
	boundIP, err := interfaceIPByName(s.selectedInterface())
	if err != nil || boundIP != view["interfaceIP"] {
		t.Fatalf("selected interface IP = %q, %v; want %q", boundIP, err, view["interfaceIP"])
	}

	// 模拟文件被外部重写后重新加载，确认网卡选择持久化生效。
	s.reloadFromFile()
	if s.selectedInterface() != name {
		t.Fatalf("reload should keep interface %q, got %q", name, s.selectedInterface())
	}

	// 无效网卡应被拒绝且不覆盖原配置。
	badBody, _ := json.Marshal(map[string]interface{}{"password": "", "port": 9445, "interface": "__missing__"})
	rec = httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("POST", "/api/basic", bytes.NewReader(badBody)))
	if rec.Code != 400 || s.selectedInterface() != name {
		t.Fatalf("invalid interface should be rejected: %d %s", rec.Code, rec.Body.String())
	}

	// 测试接口对未知网卡返回 ok=false 而非 500。
	testBody, _ := json.Marshal(map[string]string{"name": "__missing__"})
	rec = httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("POST", "/api/interfaces/test", bytes.NewReader(testBody)))
	if rec.Code != 200 || !strings.Contains(rec.Body.String(), `"ok":false`) {
		t.Fatalf("unexpected test result: %d %s", rec.Code, rec.Body.String())
	}

	if _, err := s.update("", 9445, ""); err != nil {
		t.Fatal(err)
	}
	if s.selectedInterface() != "" {
		t.Fatal("clearing interface should restore auto-select")
	}
}

func TestNewDialerBindsSelectedInterface(t *testing.T) {
	ifaces := listNetworkInterfaces()
	var ip string
	for _, it := range ifaces {
		if it.IP != "" && !strings.HasPrefix(it.IP, "127.") {
			ip = it.IP
			break
		}
	}
	if ip == "" {
		t.Skip("no non-loopback IPv4 interface")
	}
	ln, err := net.Listen("tcp", net.JoinHostPort(ip, "0"))
	if err != nil {
		t.Skipf("cannot listen on selected interface IP: %v", err)
	}
	defer ln.Close()
	gotRemote := make(chan string, 1)
	go func() {
		c, err := ln.Accept()
		if err != nil {
			gotRemote <- ""
			return
		}
		defer c.Close()
		gotRemote <- c.RemoteAddr().String()
		_, _ = c.Write([]byte("ok"))
	}()

	oldIface := basicSettings.iface
	basicSettings.iface = ""
	defer func() { basicSettings.iface = oldIface }()

	dial := newDialer(nil, familyAny, 0)
	conn, err := dial(context.Background(), "tcp", ln.Addr().String())
	if err != nil {
		t.Fatalf("dial with auto interface failed: %v", err)
	}
	_ = conn.Close()
	remote := <-gotRemote
	if !strings.HasPrefix(remote, ip+":") {
		t.Fatalf("auto-select remote = %q, want source %q", remote, ip)
	}

	// 选中指定网卡后，出站源 IP 仍应是该网卡 IP。
	gotRemote = make(chan string, 1)
	go func() {
		c, err := ln.Accept()
		if err != nil {
			gotRemote <- ""
			return
		}
		defer c.Close()
		gotRemote <- c.RemoteAddr().String()
		_, _ = c.Write([]byte("ok"))
	}()
	// 直接验证绑定拨号器产生的源地址（全局 basicSettings 需对应网卡名）。
	for _, it := range ifaces {
		if it.IP == ip {
			basicSettings.iface = it.Name
			break
		}
	}
	if boundInterfaceIP() != ip {
		t.Fatalf("boundInterfaceIP = %q, want %q", boundInterfaceIP(), ip)
	}
	dial = newDialer(nil, familyAny, 0)
	conn, err = dial(context.Background(), "tcp", ln.Addr().String())
	if err != nil {
		t.Fatalf("dial with bound interface failed: %v", err)
	}
	_ = conn.Close()
	remote = <-gotRemote
	if !strings.HasPrefix(remote, ip+":") {
		t.Fatalf("bound remote = %q, want source %q", remote, ip)
	}
}
