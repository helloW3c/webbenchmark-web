package main

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

// 基础设置持久化到工作目录下的 config/config-set.json。
// 用户忘记密码时删除该文件即可同时清除登录密码与自定义端口。
const sessionCookie = "wb_session"

// 目录与文件名在测试中可临时重定向到临时目录，避免污染工作区。
var (
	basicConfigDir  = "config"
	basicConfigName = "config-set.json"
	basicConfigPath = "config/config-set.json"
)

type basicConfig struct {
	Password  string `json:"password"`
	Port      int    `json:"port"`
	Interface string `json:"interface,omitempty"`
}

// basicStore 管理登录密码、自定义端口、出站网卡与会话令牌。
type basicStore struct {
	mu            sync.Mutex
	password      string
	port          int // 0 表示沿用启动监听端口
	iface         string // 空表示由系统自动选择出站网卡
	defaultPort   int
	configModTime time.Time
	configExists  bool
	sessions      map[string]time.Time
	onPortChange  func(int) error
	onReset       func()
}

var basicSettings = &basicStore{
	sessions: make(map[string]time.Time),
}

func (s *basicStore) init(defaultPort int, onPortChange func(int) error) {
	s.mu.Lock()
	s.defaultPort = defaultPort
	s.onPortChange = nil // 启动时先读取配置，不触发端口重载
	s.mu.Unlock()
	s.reloadFromFile()
	s.mu.Lock()
	s.onPortChange = onPortChange
	s.mu.Unlock()
	go s.watchFile()
}

func (s *basicStore) effectivePort() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.port > 0 {
		return s.port
	}
	return s.defaultPort
}

func (s *basicStore) hasPassword() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.password != ""
}

func (s *basicStore) view() map[string]interface{} {
	s.mu.Lock()
	iface := s.iface
	defer s.mu.Unlock()
	ip, _ := interfaceIPByName(iface)
	return map[string]interface{}{
		"password":    s.password,
		"port":        s.effectivePortLocked(),
		"interface":   iface,
		"interfaceIP": ip,
		"interfaces":  listNetworkInterfaces(),
		"defaultPort": s.defaultPort,
		"configPath":  basicConfigPath,
		"hasPassword": s.password != "",
		"configFound": s.configExists,
	}
}

// selectedInterface 返回当前保存的出站网卡名（空表示自动选择）。
func (s *basicStore) selectedInterface() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.iface
}

// boundInterfaceIP 返回当前选中网卡的 IPv4 地址，供底层拨号器绑定源 IP。
func boundInterfaceIP() string {
	if basicSettings == nil {
		return ""
	}
	ip, _ := interfaceIPByName(basicSettings.selectedInterface())
	return ip
}

func (s *basicStore) effectivePortLocked() int {
	if s.port > 0 {
		return s.port
	}
	return s.defaultPort
}

func readBasicFile() (basicConfig, os.FileInfo, error) {
	info, err := os.Stat(basicConfigPath)
	if err != nil {
		return basicConfig{}, nil, err
	}
	data, err := os.ReadFile(basicConfigPath)
	if err != nil {
		return basicConfig{}, info, err
	}
	var cfg basicConfig
	if err := json.Unmarshal(data, &cfg); err != nil {
		return basicConfig{}, info, err
	}
	return cfg, info, nil
}

func writeBasicFile(cfg basicConfig) error {
	if err := os.MkdirAll(basicConfigDir, 0755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	tmp := filepath.Join(basicConfigDir, "."+basicConfigName+".tmp")
	if err := os.WriteFile(tmp, append(data, '\n'), 0600); err != nil {
		return err
	}
	return os.Rename(tmp, basicConfigPath)
}

// reloadFromFile 读取 config-set.json；文件不存在时恢复默认密码与默认端口。
func (s *basicStore) reloadFromFile() {
	cfg, info, err := readBasicFile()
	s.mu.Lock()
	prevPort := s.effectivePortLocked()
	hadPassword := s.password != ""
	existed := s.configExists
	if err != nil {
		s.password = ""
		s.port = 0
		s.iface = ""
		s.configExists = false
		s.configModTime = time.Time{}
		s.sessions = make(map[string]time.Time)
	} else {
		s.password = cfg.Password
		s.port = cfg.Port
		s.iface = cfg.Interface
		s.configExists = true
		s.configModTime = info.ModTime()
	}
	nowPort := s.effectivePortLocked()
	onPort := s.onPortChange
	onReset := s.onReset
	s.mu.Unlock()
	if err == nil && (!existed || prevPort != nowPort) {
		if onPort != nil && prevPort != nowPort {
			_ = onPort(nowPort)
		}
	}
	if err != nil && existed && hadPassword {
		// 用户删除了 config-set.json：立即恢复免密与默认端口。
		if onPort != nil && prevPort != nowPort {
			_ = onPort(nowPort)
		}
		if onReset != nil {
			onReset()
		}
	}
}

// watchFile 每秒检查配置文件是否被删除或外部修改，实现「删除文件即可重置密码」。
func (s *basicStore) watchFile() {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for range ticker.C {
		info, err := os.Stat(basicConfigPath)
		s.mu.Lock()
		changed := false
		if err != nil {
			changed = s.configExists
		} else {
			changed = !s.configExists || !info.ModTime().Equal(s.configModTime)
		}
		s.mu.Unlock()
		if changed {
			s.reloadFromFile()
		}
		s.pruneSessions()
	}
}

func (s *basicStore) pruneSessions() {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now()
	for k, exp := range s.sessions {
		if now.After(exp) {
			delete(s.sessions, k)
		}
	}
}

func (s *basicStore) createSession() string {
	var raw [24]byte
	_, _ = rand.Read(raw[:])
	token := hex.EncodeToString(raw[:])
	s.mu.Lock()
	s.sessions[token] = time.Now().Add(30 * 24 * time.Hour)
	s.mu.Unlock()
	return token
}

func (s *basicStore) validSession(token string) bool {
	if token == "" {
		return false
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	exp, ok := s.sessions[token]
	if !ok {
		return false
	}
	if time.Now().After(exp) {
		delete(s.sessions, token)
		return false
	}
	return true
}

func (s *basicStore) checkPassword(given string) bool {
	s.mu.Lock()
	pw := s.password
	s.mu.Unlock()
	if pw == "" {
		return true
	}
	return subtle.ConstantTimeCompare([]byte(given), []byte(pw)) == 1
}

func (s *basicStore) authorized(r *http.Request) bool {
	s.mu.Lock()
	pw := s.password
	s.mu.Unlock()
	if pw == "" {
		return true
	}
	token := r.Header.Get("X-WebBench-Session")
	if token == "" {
		if c, err := r.Cookie(sessionCookie); err == nil {
			token = c.Value
		}
	}
	if token == "" && strings.HasPrefix(r.Header.Get("Authorization"), "Bearer ") {
		token = strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer ")
	}
	return s.validSession(token)
}

func (s *basicStore) update(password string, port int, iface string) (map[string]interface{}, error) {
	if len(password) > 64 {
		return nil, fmt.Errorf("password must be 0-64 characters")
	}
	if port != 0 && (port < 1 || port > 65535) {
		return nil, fmt.Errorf("invalid port")
	}
	if _, err := interfaceIPByName(iface); err != nil {
		return nil, err
	}
	iface = strings.TrimSpace(iface)
	s.mu.Lock()
	oldPort := s.effectivePortLocked()
	prevPassword, prevPort, prevIface := s.password, s.port, s.iface
	s.password = password
	s.port = port
	s.iface = iface
	s.sessions = make(map[string]time.Time)
	newPort := s.effectivePortLocked()
	onPort := s.onPortChange
	s.mu.Unlock()
	if err := writeBasicFile(basicConfig{Password: password, Port: port, Interface: iface}); err != nil {
		// 写盘失败则回滚内存状态，避免重启后行为不一致。
		s.mu.Lock()
		s.password, s.port, s.iface = prevPassword, prevPort, prevIface
		s.mu.Unlock()
		return nil, fmt.Errorf("write config failed: %w", err)
	}
	s.mu.Lock()
	s.configExists = true
	if info, err := os.Stat(basicConfigPath); err == nil {
		s.configModTime = info.ModTime()
	}
	s.mu.Unlock()
	if onPort != nil && oldPort != newPort {
		if err := onPort(newPort); err != nil {
			return nil, fmt.Errorf("config saved, but listening on port %d failed: %w (Docker must map this port)", newPort, err)
		}
	}
	return s.view(), nil
}

// restore 删除 config-set.json 与 config 目录内的临时文件，恢复默认端口与免密。
func (s *basicStore) restore() error {
	s.mu.Lock()
	oldPort := s.effectivePortLocked()
	defaultPort := s.defaultPort
	onPort := s.onPortChange
	s.password = ""
	s.port = 0
	s.iface = ""
	s.sessions = make(map[string]time.Time)
	s.configExists = false
	s.configModTime = time.Time{}
	s.mu.Unlock()

	if entries, err := os.ReadDir(basicConfigDir); err == nil {
		for _, e := range entries {
			_ = os.RemoveAll(filepath.Join(basicConfigDir, e.Name()))
		}
	}
	if onPort != nil && oldPort != defaultPort {
		_ = onPort(defaultPort)
	}
	return nil
}

// isRemoteDispatchPath 限定远程下发可绕过控制台会话登录的路径范围。
// 管理类接口（基础设置、网卡、缓存、授权链接等）必须通过控制台登录鉴权，
// 避免伪造 X-WebBench-Remote: 1 绕过登录密码接管控制台。
func isRemoteDispatchPath(p string) bool {
	if p == "/api/health" || p == "/api/tasks" || p == "/api/stream" ||
		p == "/api/start" || p == "/api/stop" || p == "/api/adjust" ||
		p == "/api/status" || p == "/api/logs/clear" || p == "/api/export" {
		return true
	}
	return strings.HasPrefix(p, "/api/tasks/")
}

func (s *basicStore) authMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		p := r.URL.Path
		// 仅任务下发与状态查询由 X-WebBench-Token 独立鉴权，不受本实例登录密码影响。
		if r.Header.Get("X-WebBench-Remote") == "1" && isRemoteDispatchPath(p) {
			next.ServeHTTP(w, r)
			return
		}
		// 登录、状态与容器健康检查始终放行；静态资源用于渲染登录页。
		if p == "/api/auth/login" || p == "/api/auth/status" || p == "/api/auth/logout" || p == "/api/health" ||
			!strings.HasPrefix(p, "/api/") {
			next.ServeHTTP(w, r)
			return
		}
		if !s.authorized(r) {
			writeWebJSON(w, http.StatusUnauthorized, map[string]string{"error": "authentication required"})
			return
		}
		next.ServeHTTP(w, r)
	})
}

func (s *basicStore) registerAuthRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/auth/status", func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, http.StatusOK, map[string]interface{}{
			"authenticated": s.authorized(r),
			"hasPassword":   s.hasPassword(),
			"port":          s.effectivePort(),
		})
	})
	mux.HandleFunc("/api/auth/login", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var body struct {
			Password string `json:"password"`
		}
		_ = json.NewDecoder(io.LimitReader(r.Body, 1<<16)).Decode(&body)
		if !s.checkPassword(body.Password) {
			writeWebJSON(w, http.StatusUnauthorized, map[string]string{"error": "invalid password"})
			return
		}
		token := s.createSession()
		http.SetCookie(w, &http.Cookie{
			Name:     sessionCookie,
			Value:    token,
			Path:     "/",
			MaxAge:   30 * 24 * 3600,
			HttpOnly: true,
			SameSite: http.SameSiteLaxMode,
		})
		writeWebJSON(w, http.StatusOK, map[string]interface{}{"authenticated": true, "token": token})
	})
	mux.HandleFunc("/api/auth/logout", func(w http.ResponseWriter, r *http.Request) {
		token := r.Header.Get("X-WebBench-Session")
		if token == "" {
			if c, err := r.Cookie(sessionCookie); err == nil {
				token = c.Value
			}
		}
		s.mu.Lock()
		delete(s.sessions, token)
		s.mu.Unlock()
		http.SetCookie(w, &http.Cookie{Name: sessionCookie, Value: "", Path: "/", MaxAge: -1})
		writeWebJSON(w, http.StatusOK, map[string]bool{"ok": true})
	})
	mux.HandleFunc("/api/basic", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			writeWebJSON(w, http.StatusOK, s.view())
		case http.MethodPost:
			var body struct {
				Password  string `json:"password"`
				Port      int    `json:"port"`
				Interface string `json:"interface"`
			}
			if err := json.NewDecoder(io.LimitReader(r.Body, 1<<16)).Decode(&body); err != nil {
				writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
				return
			}
			view, err := s.update(body.Password, body.Port, body.Interface)
			if err != nil {
				writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
				return
			}
			writeWebJSON(w, http.StatusOK, view)
		default:
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		}
	})
	mux.HandleFunc("/api/interfaces", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		writeWebJSON(w, http.StatusOK, map[string]interface{}{
			"interfaces": listNetworkInterfaces(),
			"selected":   s.selectedInterface(),
		})
	})
	mux.HandleFunc("/api/interfaces/test", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var body struct {
			Name string `json:"name"`
		}
		if err := json.NewDecoder(io.LimitReader(r.Body, 1<<16)).Decode(&body); err != nil {
			writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
			return
		}
		writeWebJSON(w, http.StatusOK, testSelectedInterface(strings.TrimSpace(body.Name)))
	})
}

// listTempFiles 返回 config 目录中的临时文件（一键还原时清理）。
func listTempFiles() []string {
	entries, err := os.ReadDir(basicConfigDir)
	if err != nil {
		return nil
	}
	var out []string
	for _, e := range entries {
		if strings.HasPrefix(e.Name(), ".") || strings.HasSuffix(e.Name(), ".tmp") {
			out = append(out, filepath.Join(basicConfigDir, e.Name()))
		}
	}
	sort.Strings(out)
	return out
}
