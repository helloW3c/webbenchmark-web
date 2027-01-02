package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestParseShareCode(t *testing.T) {
	rs, err := parseShareCode("192.168.1.10:8080:123456")
	if err != nil || rs.Host != "192.168.1.10:8080" || rs.Password != "123456" {
		t.Fatalf("unexpected parse result: %+v err=%v", rs, err)
	}
	rs, err = parseShareCode(" 192.168.1.11:9090: ")
	if err != nil || rs.Host != "192.168.1.11:9090" || rs.Password != "" {
		t.Fatalf("empty password parse failed: %+v err=%v", rs, err)
	}
	rs, err = parseShareCode("http://192.168.1.12:8080/")
	if err != nil || rs.Host != "192.168.1.12:8080" || rs.Password != "" {
		t.Fatalf("url-ish parse failed: %+v err=%v", rs, err)
	}
	for _, bad := range []string{"", "192.168.1.10", "192.168.1.10:abc:1", "192.168.1.10:0:1", "192.168.1.10:8080:12345678901234567"} {
		if _, err := parseShareCode(bad); err == nil {
			t.Fatalf("expected error for %q", bad)
		}
	}
}

func TestRelayClientConfigValidation(t *testing.T) {
	m := newTaskManager(0)
	m.setRelayListenPort(":18099")
	if _, err := m.updateRelayClient("12345678901234567", 18099); err == nil {
		t.Fatal("expected 17-char password to be rejected")
	}
	if _, err := m.updateRelayClient("123456", 0); err == nil {
		t.Fatal("expected invalid port to be rejected")
	}
	info, err := m.updateRelayClient("123456", 18099)
	if err != nil || info.Password != "123456" || info.Port != 18099 || len(info.Codes) == 0 {
		t.Fatalf("unexpected relay info: %+v err=%v", info, err)
	}
	reported := false
	for _, c := range info.Codes {
		if strings.HasSuffix(c, ":18099:123456") {
			reported = true
		}
	}
	if !reported {
		t.Fatalf("share codes missing password/port: %v", info.Codes)
	}
}

func TestRemoteAuthMiddleware(t *testing.T) {
	m := newTaskManager(0)
	_, _ = m.updateRelayClient("abc123", 18099)
	h := m.remoteAuthMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	}))
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/status", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("local request should pass, got %d", rec.Code)
	}
	bad := httptest.NewRequest(http.MethodGet, "/api/status", nil)
	bad.Header.Set("X-WebBench-Remote", "1")
	bad.Header.Set("X-WebBench-Token", "wrong")
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, bad)
	if rec.Code != http.StatusUnauthorized {
		t.Fatalf("wrong token should be 401, got %d", rec.Code)
	}
	good := httptest.NewRequest(http.MethodGet, "/api/status", nil)
	good.Header.Set("X-WebBench-Remote", "1")
	good.Header.Set("X-WebBench-Token", "abc123")
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, good)
	if rec.Code != http.StatusOK {
		t.Fatalf("valid token should pass, got %d", rec.Code)
	}
}

func TestDispatchRemoteAndProxy(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("X-WebBench-Remote") != "1" || r.Header.Get("X-WebBench-Token") != "654321" {
			w.WriteHeader(http.StatusUnauthorized)
			return
		}
		switch {
		case r.URL.Path == "/api/tasks" && r.Method == http.MethodPost:
			writeWebJSON(w, http.StatusOK, map[string]string{"id": "t7"})
		case r.URL.Path == "/api/tasks/t7/start" && r.Method == http.MethodPost:
			writeWebJSON(w, http.StatusOK, map[string]string{"status": "started"})
		case r.URL.Path == "/api/tasks/t7/status":
			writeWebJSON(w, http.StatusOK, map[string]interface{}{"running": true, "nowRate": 12345})
		case r.URL.Path == "/api/tasks/t7/stream":
			w.Header().Set("Content-Type", "text/event-stream")
			_, _ = fmt.Fprint(w, "id: t7\nevent: tasks\ndata: {\"tasks\":[]}\n\n")
			w.(http.Flusher).Flush()
			ticker := time.NewTicker(100 * time.Millisecond)
			defer ticker.Stop()
			for {
				select {
				case <-r.Context().Done():
					return
				case <-ticker.C:
					_, _ = fmt.Fprint(w, "id: t7\nevent: snapshot\ndata: {\"running\":true,\"nowRate\":12345}\n\n")
					w.(http.Flusher).Flush()
				}
			}
		case r.URL.Path == "/api/tasks/t7" && r.Method == http.MethodDelete:
			writeWebJSON(w, http.StatusOK, map[string]string{"status": "deleted"})
		default:
			w.WriteHeader(http.StatusNotFound)
		}
	}))
	defer srv.Close()
	host := strings.TrimPrefix(srv.URL, "http://")

	m := newTaskManager(0)
	defer m.closeAll()
	results := m.dispatchRemote([]string{host + ":654321"}, defaultGUIConfig())
	if len(results) != 1 || results[0].Error != "" || !strings.HasPrefix(results[0].LocalID, "r") {
		t.Fatalf("unexpected dispatch results: %+v", results)
	}
	localID := results[0].LocalID

	rec := httptest.NewRecorder()
	m.handler().ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/tasks/"+localID+"/status", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("proxy status failed: %d %s", rec.Code, rec.Body.String())
	}
	var snap webSnapshot
	if err := json.Unmarshal(rec.Body.Bytes(), &snap); err != nil || snap.NowRate != 12345 {
		t.Fatalf("unexpected proxied snapshot: %+v err=%v", snap, err)
	}

	// SSE 代理必须把 id 重写为本地任务 id，且不转发远程 tasks 事件。
	streamSrv := httptest.NewServer(m.handler())
	defer streamSrv.Close()
	resp, err := http.Get(streamSrv.URL + "/api/stream")
	if err != nil {
		t.Fatalf("connect stream: %v", err)
	}
	defer resp.Body.Close()
	reader := bufio.NewReader(resp.Body)
	deadline := time.After(4 * time.Second)
	found := false
	for !found {
		select {
		case <-deadline:
			t.Fatal("timed out waiting for rewritten SSE frame")
		default:
		}
		frame, err := readSSEFrame(reader)
		if err != nil {
			t.Fatalf("read stream: %v", err)
		}
		raw := string(frame)
		if strings.Contains(raw, "event: tasks") {
			continue
		}
		event, _ := parseSSEFrame(frame)
		if event == "snapshot" {
			if !strings.HasPrefix(raw, "id: "+localID+"\n") || strings.Contains(raw, "id: t7") {
				t.Fatalf("SSE id not rewritten: %q", raw)
			}
			found = true
		}
	}

	list := m.list()
	if len(list.Tasks) != 1 || list.Tasks[0].Host != host || list.Tasks[0].NowRate != 12345 {
		t.Fatalf("unexpected task summary: %+v", list)
	}

	if err := m.deleteTask(localID); err != nil {
		t.Fatalf("delete remote task: %v", err)
	}
	if len(m.list().Tasks) != 0 {
		t.Fatalf("remote task should be removed")
	}
}

func TestRelayTokensMultiLinkAndLimits(t *testing.T) {
	m := newTaskManager(0)
	m.setRelayListenPort(":18099")
	if _, err := m.updateRelayClient("abc123", 18099); err != nil {
		t.Fatal(err)
	}
	if got := m.tokenList(); len(got) != 1 || got[0].Token != "abc123" || got[0].Status != "active" {
		t.Fatalf("primary token missing: %+v", got)
	}
	yes, no := true, false
	g1, mins := 0.01, 1
	tokens, err := m.applyTokenAction(tokenAction{Action: "create", Token: "second", LimitGB: &yes, MaxGB: &g1, LimitMinutes: &yes, MaxMinutes: &mins})
	if err != nil || len(tokens) != 2 {
		t.Fatalf("create token failed: %v %+v", err, tokens)
	}
	if !tokens[1].LimitGB || !tokens[1].LimitMinutes || tokens[1].ExpireAtMs == 0 {
		t.Fatalf("limits not applied: %+v", tokens[1])
	}
	// 同一 host 下两条 token 链接必须互不覆盖。
	entries := m.setRelayServers([]string{"192.168.1.10:8080:abc123", "192.168.1.10:8080:second"})
	if len(entries) != 2 || entries[0].Key == entries[1].Key {
		t.Fatalf("same-host links collided: %+v", entries)
	}
	if rs, ok := m.findRelayServer("192.168.1.10:8080:second"); !ok || rs.Password != "second" {
		t.Fatalf("findRelayServer by key failed: %+v %v", rs, ok)
	}

	h := m.remoteAuthMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, http.StatusOK, map[string]string{"token": authTokenFrom(r)})
	}))
	call := func(token string) *httptest.ResponseRecorder {
		r := httptest.NewRequest(http.MethodGet, "/api/status", nil)
		r.Header.Set("X-WebBench-Remote", "1")
		r.Header.Set("X-WebBench-Token", token)
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, r)
		return rec
	}
	if call("second").Code != http.StatusOK || call("abc123").Code != http.StatusOK {
		t.Fatal("both active tokens should be accepted")
	}
	if call("bad").Code != http.StatusUnauthorized {
		t.Fatal("unknown token should be rejected")
	}

	// 流量达标：链接关闭、后续请求 401。
	m.addTokenUsage("second", 2<<30)
	if call("second").Code != http.StatusUnauthorized {
		t.Fatal("exhausted token should be rejected")
	}
	list := m.tokenList()
	if list[1].Status != "exhausted" || list[1].Reason != "traffic" || list[0].Status != "active" {
		t.Fatalf("unexpected token states: %+v", list)
	}
	if call("abc123").Code != http.StatusOK {
		t.Fatal("other links must stay active")
	}

	// 重置后重新生效。
	reset, err := m.applyTokenAction(tokenAction{Action: "reset", ID: list[1].ID})
	if err != nil || reset[1].Status != "active" || reset[1].BytesUsed != 0 {
		t.Fatalf("reset failed: %v %+v", err, reset)
	}
	if call("second").Code != http.StatusOK {
		t.Fatal("reset token should be accepted again")
	}
	// 到期：enforceTokenLimits 主动关闭。
	m.relayMu.Lock()
	m.relayTokens[1].ExpireAtMs = time.Now().UnixMilli() - 1000
	m.relayMu.Unlock()
	m.enforceTokenLimits()
	if got := m.tokenList()[1]; got.Status != "expired" || got.Reason != "time" {
		t.Fatalf("expiry not enforced: %+v", got)
	}
	if call("second").Code != http.StatusUnauthorized {
		t.Fatal("expired token should be rejected")
	}

	// 停用与删除。
	dis, err := m.applyTokenAction(tokenAction{Action: "update", ID: list[1].ID, Enabled: &no})
	if err != nil || dis[1].Enabled {
		t.Fatalf("disable failed: %v %+v", err, dis)
	}
	del, err := m.applyTokenAction(tokenAction{Action: "delete", ID: list[1].ID})
	if err != nil || len(del) != 1 {
		t.Fatalf("delete failed: %v %+v", err, del)
	}
}

func TestParseShareCodeBase64(t *testing.T) {
	plain := "192.168.1.10:8080:123456"
	encoded := encodeShareCodeBase64(plain)
	a, err := parseShareCode(plain)
	if err != nil {
		t.Fatal(err)
	}
	b, err := parseShareCode(encoded)
	if err != nil {
		t.Fatal(err)
	}
	if a != b {
		t.Fatalf("base64 decode mismatch: %+v vs %+v", a, b)
	}
	if _, err := parseShareCode("not-valid!!!"); err == nil {
		t.Fatal("invalid code should fail")
	}
}

func TestRelayTokenDateLimitAndBatchStop(t *testing.T) {
	m := newTaskManager(0)
	m.setRelayListenPort(":18099")
	yes := true
	deadline := time.Now().Add(-time.Minute).Format("2006-01-02T15:04")
	a1, err := m.applyTokenAction(tokenAction{Action: "create", Token: "date1", LimitDate: &yes, DeadlineLocal: &deadline})
	if err != nil || len(a1) != 1 || !a1[0].LimitDate {
		t.Fatalf("create date-limited token failed: %v %+v", err, a1)
	}
	m.enforceTokenLimits()
	if got := m.tokenList()[0]; got.Status != "expired" || got.Reason != "time" {
		t.Fatalf("date limit not enforced: %+v", got)
	}
	_, _ = m.applyTokenAction(tokenAction{Action: "create", Token: "tk2"})
	_, _ = m.applyTokenAction(tokenAction{Action: "create", Token: "tk3"})
	list, err := m.applyTokenAction(tokenAction{Action: "stop", IDs: []string{a1[0].ID}})
	if err != nil || len(list) != 3 || !list[1].Enabled || !list[2].Enabled {
		t.Fatalf("stop by id should only disable selected token: %v %+v", err, list)
	}
	all, err := m.applyTokenAction(tokenAction{Action: "stop", All: true})
	if err != nil {
		t.Fatal(err)
	}
	for _, tk := range all {
		if tk.Enabled {
			t.Fatalf("stop all left active token: %+v", tk)
		}
	}
	h := m.remoteAuthMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, 200, map[string]string{"ok": "1"})
	}))
	req := httptest.NewRequest("GET", "/api/status", nil)
	req.Header.Set("X-WebBench-Remote", "1")
	req.Header.Set("X-WebBench-Token", "tk2")
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	if rec.Code != 401 {
		t.Fatal("revoked token should return 401")
	}
}

func TestRelayServerNotesPersist(t *testing.T) {
	dir := t.TempDir()
	oldDir, oldName, oldPath := serverConfigDir, serverConfigName, serverConfigPath
	serverConfigDir = dir
	serverConfigName = "relay-servers.json"
	serverConfigPath = filepath.Join(dir, serverConfigName)
	defer func() {
		serverConfigDir, serverConfigName, serverConfigPath = oldDir, oldName, oldPath
	}()

	m := newTaskManager(0)
	entries := m.setRelayServerItems([]serverConfigItem{
		{Code: "192.168.1.10:9445:abc", Note: "机房 A 主节点"},
		{Code: "192.168.1.11:9445:", Note: "免密测试机"},
	})
	if len(entries) != 2 || entries[0].Note != "机房 A 主节点" || entries[1].Note != "免密测试机" {
		t.Fatalf("notes not applied: %+v", entries)
	}
	restored := newTaskManager(0)
	restored.loadPersistedServers()
	restored.relayMu.Lock()
	got := append([]relayServer(nil), restored.relayServers...)
	restored.relayMu.Unlock()
	if len(got) != 2 || got[0].Note != "机房 A 主节点" || got[1].Password != "" || got[1].Note != "免密测试机" {
		t.Fatalf("persisted notes not restored: %+v", got)
	}
	// 修改备注后按同一分享码更新，不应产生重复行。
	updated := m.setRelayServerItems([]serverConfigItem{
		{Code: "192.168.1.10:9445:abc", Note: "机房 B"},
		{Code: "192.168.1.11:9445:", Note: "免密测试机"},
	})
	if len(updated) != 2 || updated[0].Note != "机房 B" {
		t.Fatalf("note update failed: %+v", updated)
	}
	items := loadServerConfig()
	if len(items) != 2 || items[0].Note != "机房 B" {
		t.Fatalf("persisted file not updated: %+v", items)
	}
	m.setRelayServers(nil)
	if got := loadServerConfig(); len(got) != 0 {
		t.Fatalf("clear should remove persisted servers: %+v", got)
	}
}

func TestPasswordlessShareCodeSyncsLinkTable(t *testing.T) {
	m := newTaskManager(0)
	m.setRelayListenPort(":18098")
	info, err := m.updateRelayClient("", 18098)
	if err != nil {
		t.Fatalf("updateRelayClient: %v", err)
	}
	if len(info.Codes) == 0 {
		t.Fatal("expected passwordless share codes")
	}
	toks := m.tokenList()
	if len(toks) != 1 || toks[0].Token != "" || toks[0].Status != "active" {
		t.Fatalf("passwordless share should create one link row: %+v", toks)
	}
	// 重复生成同一密码（含空密码）不应新增重复行。
	if _, err := m.updateRelayClient("", 18098); err != nil {
		t.Fatalf("repeat updateRelayClient: %v", err)
	}
	if got := m.tokenList(); len(got) != 1 {
		t.Fatalf("duplicate link created: %+v", got)
	}
	// 编辑为带密码，再改回免密（clearToken）。
	id := toks[0].ID
	res, err := m.applyTokenAction(tokenAction{Action: "update", ID: id, Token: "abc123"})
	if err != nil || len(res) != 1 || res[0].Token != "abc123" {
		t.Fatalf("update to password failed: %+v err=%v", res, err)
	}
	res, err = m.applyTokenAction(tokenAction{Action: "update", ID: id, ClearToken: true})
	if err != nil || len(res) != 1 || res[0].Token != "" {
		t.Fatalf("clearToken failed: %+v err=%v", res, err)
	}
	if _, err := m.applyTokenAction(tokenAction{Action: "create", ClearToken: true}); err == nil {
		t.Fatal("expected duplicate passwordless link to be rejected")
	}
}

func withTempRelayConfig(t *testing.T) {
	t.Helper()
	oldDir, oldName, oldPath, oldUsage := serverConfigDir, serverConfigName, serverConfigPath, serverUsagePath
	dir := t.TempDir()
	serverConfigDir = dir
	serverConfigName = "relay-servers.json"
	serverConfigPath = filepath.Join(dir, "relay-servers.json")
	serverUsagePath = filepath.Join(dir, "relay-usage.json")
	t.Cleanup(func() {
		serverConfigDir, serverConfigName, serverConfigPath, serverUsagePath = oldDir, oldName, oldPath, oldUsage
	})
}

func TestPerLinkPortsAndAuthIsolation(t *testing.T) {
	withTempRelayConfig(t)
	m := newTaskManager(0)
	m.setRelayListenPort(":18097")
	t.Cleanup(func() {
		for _, ln := range m.relayExtraListeners {
			_ = ln.Close()
		}
	})
	if _, err := m.updateRelayClient("aaa", 18097); err != nil {
		t.Fatalf("updateRelayClient: %v", err)
	}
	p := 18096
	res, err := m.applyTokenAction(tokenAction{Action: "create", Token: "bbb", Port: &p})
	if err != nil || len(res) != 2 {
		t.Fatalf("create per-link port failed: %+v err=%v", res, err)
	}
	byToken := map[string]relayToken{}
	for _, tk := range res {
		byToken[tk.Token] = tk
	}
	if byToken["aaa"].Port != 18097 || byToken["bbb"].Port != 18096 {
		t.Fatalf("unexpected link ports: %+v", byToken)
	}
	for _, tk := range res {
		wantSuffix := fmt.Sprintf(":%d:%s", tk.Port, tk.Token)
		found := false
		for _, code := range tk.Codes {
			if strings.HasSuffix(code, wantSuffix) {
				found = true
				break
			}
		}
		if !found {
			t.Fatalf("share codes %v should contain %q", tk.Codes, wantSuffix)
		}
	}
	h := m.remoteAuthMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))
	for _, c := range []struct {
		host, tok string
		want      int
	}{
		{"127.0.0.1:18097", "aaa", http.StatusOK},
		{"127.0.0.1:18097", "bbb", http.StatusUnauthorized},
		{"127.0.0.1:18096", "bbb", http.StatusOK},
		{"127.0.0.1:18096", "aaa", http.StatusUnauthorized},
	} {
		req := httptest.NewRequest(http.MethodGet, "http://"+c.host+"/api/health", nil)
		req.Header.Set("X-WebBench-Remote", "1")
		if c.tok != "" {
			req.Header.Set("X-WebBench-Token", c.tok)
		}
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, req)
		if rec.Code != c.want {
			t.Fatalf("host=%s token=%s got %d, want %d", c.host, c.tok, rec.Code, c.want)
		}
	}
	p2 := 18095
	if _, err := m.applyTokenAction(tokenAction{Action: "update", ID: byToken["bbb"].ID, Port: &p2}); err != nil {
		t.Fatalf("update port: %v", err)
	}
	if _, ok := m.relayExtraListeners[18096]; ok {
		t.Fatal("old link port listener should be closed")
	}
	if _, ok := m.relayExtraListeners[18095]; !ok {
		t.Fatal("new link port listener should be open")
	}
}

func TestServerUsageAndOfflineDuration(t *testing.T) {
	withTempRelayConfig(t)
	m := newTaskManager(0)
	m.setRelayListenPort(":18094")
	m.setRelayServers([]string{"127.0.0.1:1:abc"})
	m.addServerUsage("127.0.0.1:1", 2<<20)
	m.relayMu.Lock()
	m.serverUsage["127.0.0.1:1"].LastSeenMs = time.Now().Add(-6 * time.Minute).UnixMilli()
	m.relayMu.Unlock()
	entries := m.relayServersWithStatus()
	if len(entries) != 1 || entries[0].BytesUsed != 2<<20 || entries[0].Online {
		t.Fatalf("unexpected server status: %+v", entries)
	}
	if entries[0].OfflineSec < 350 || entries[0].OfflineSec > 380 {
		t.Fatalf("offlineSec should reflect ~6 minutes: %d", entries[0].OfflineSec)
	}
	persisted := loadServerUsage()
	if persisted["127.0.0.1:1"] == nil || persisted["127.0.0.1:1"].BytesUsed != 2<<20 {
		t.Fatalf("usage not persisted: %+v", persisted)
	}
	m.resetServerUsage("127.0.0.1:1")
	if got := loadServerUsage()["127.0.0.1:1"]; got == nil || got.BytesUsed != 0 {
		t.Fatalf("usage reset not persisted: %+v", got)
	}
}

func TestParseShareCodeDomainIPv6HTTPS(t *testing.T) {
	cases := []struct {
		in     string
		host   string
		scheme string
		pass   string
	}{
		{"wb.example.com:8443:abc123", "wb.example.com:8443", "http", "abc123"},
		{"WB.Example.COM:9445:p", "wb.example.com:9445", "http", "p"},
		{"https://wb.example.com:443:abc", "wb.example.com:443", "https", "abc"},
		{"HTTP://wb.example.com:8080/", "wb.example.com:8080", "http", ""},
		{"[2001:db8::1]:9445:pass", "[2001:db8::1]:9445", "http", "pass"},
		{"https://[::1]:443:pass", "[::1]:443", "https", "pass"},
		{"[fe80::1]:9445:", "[fe80::1]:9445", "http", ""},
	}
	for _, c := range cases {
		rs, err := parseShareCode(c.in)
		if err != nil {
			t.Fatalf("parse %q failed: %v", c.in, err)
		}
		if rs.Host != c.host || rs.Scheme != c.scheme || rs.Password != c.pass {
			t.Fatalf("parse %q = %+v, want host=%s scheme=%s pass=%s", c.in, rs, c.host, c.scheme, c.pass)
		}
		wantRaw := rs.Host + ":" + rs.Password
		if rs.Scheme == "https" {
			wantRaw = "https://" + wantRaw
		}
		if rs.Key != rs.Raw || rs.Raw != wantRaw {
			t.Fatalf("key/raw inconsistent for %q: %+v want %s", c.in, rs, wantRaw)
		}
		// Base64 往返一致
		b64, err := parseShareCode(encodeShareCodeBase64(c.in))
		if err != nil || b64 != rs {
			t.Fatalf("base64 roundtrip %q = %+v err=%v, want %+v", c.in, b64, err, rs)
		}
	}
	for _, bad := range []string{
		"2001:db8::1:9445:pass", "https://wb.example.com/path:443:pass",
		"bad_host:9445:pass", ":9445:pass", "wb.example.com:0:pass", "wb.example.com:70000:pass",
	} {
		if _, err := parseShareCode(bad); err == nil {
			t.Fatalf("expected error for %q", bad)
		}
	}
}

func TestRelayServersDomainIPv6Persist(t *testing.T) {
	withTempRelayConfig(t)
	m := newTaskManager(0)
	m.setRelayListenPort(":18093")
	entries := m.setRelayServerItems([]serverConfigItem{
		{Code: "https://WB.Example.COM:443:p", Note: "域名映射"},
		{Code: "[2001:db8::1]:9445:abcdef", Note: "IPv6 节点"},
	})
	if len(entries) != 2 || entries[0].Error != "" || entries[1].Error != "" {
		t.Fatalf("unexpected entries: %+v", entries)
	}
	if entries[0].Key != "https://wb.example.com:443:p" || entries[1].Key != "[2001:db8::1]:9445:abcdef" {
		t.Fatalf("unexpected keys: %+v", entries)
	}
	m2 := newTaskManager(0)
	m2.loadPersistedServers()
	if len(m2.relayServers) != 2 {
		t.Fatalf("persisted servers count = %d", len(m2.relayServers))
	}
	if m2.relayServers[0].Scheme != "https" || m2.relayServers[0].Host != "wb.example.com:443" ||
		m2.relayServers[1].Host != "[2001:db8::1]:9445" {
		t.Fatalf("persisted servers mismatch: %+v", m2.relayServers)
	}
}

func TestCallRemoteSchemeAndPort(t *testing.T) {
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("X-WebBench-Remote") != "1" || r.Header.Get("X-WebBench-Token") != "secret" {
			w.WriteHeader(http.StatusUnauthorized)
			return
		}
		_, _ = w.Write([]byte(`{"id":"r1"}`))
	}))
	defer srv.Close()
	host := strings.TrimPrefix(srv.URL, "https://")
	m := newTaskManager(0)
	rs, err := parseShareCode("https://" + host + ":secret")
	if err != nil {
		t.Fatal(err)
	}
	data, status, err := m.callRemote(rs, http.MethodPost, "/api/tasks", nil)
	if err != nil || status != http.StatusOK || !strings.Contains(string(data), "r1") {
		t.Fatalf("https call failed: status=%d data=%s err=%v", status, data, err)
	}
}
