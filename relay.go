package main

import (
	"bufio"
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"
)

// relayServer 表示一条 share code 解析后的远程主机信息（host 形如 192.168.1.10:8080）。
// Key 为 host + ":" + password，使同一 IP:端口 下的多条 token 链接互不冲突。
type relayServer struct {
	Host     string `json:"host"`
	Password string `json:"password"`
	Key      string `json:"key"`
	Note     string `json:"note,omitempty"`
}

// relayServerEntry 用于前端展示与错误提示。
type relayServerEntry struct {
	Host     string `json:"host"`
	Password string `json:"password"`
	Key      string `json:"key"`
	Raw      string `json:"raw"`
	Note     string `json:"note,omitempty"`
	Online   bool   `json:"online"`
	Error    string `json:"error,omitempty"`
}

// relayClientInfo 是客户端设置页生成的本机连接信息。
type relayClientInfo struct {
	Password   string   `json:"password"`
	Port       int      `json:"port"`
	ListenPort int      `json:"listenPort"`
	IPs        []string `json:"ips"`
	Codes      []string `json:"codes"`
	Extra      bool     `json:"extra"`
}

// dispatchEntry 是单次远程任务下发结果。
type dispatchEntry struct {
	Host     string `json:"host"`
	LocalID  string `json:"localId"`
	RemoteID string `json:"remoteId"`
	Error    string `json:"error,omitempty"`
}

// parseShareCode 解析 "IP:端口:密码" 或该字符串的标准 Base64 编码。
// 密码允许为空，例如 "192.168.1.10:8080:"；明文与 Base64 可混用。
func parseShareCode(line string) (relayServer, error) {
	s := strings.TrimSpace(line)
	if rs, err := parseShareCodePlain(s); err == nil {
		return rs, nil
	}
	if decoded, err := base64.StdEncoding.DecodeString(s); err == nil {
		if rs, e := parseShareCodePlain(string(decoded)); e == nil {
			return rs, nil
		}
	}
	return relayServer{}, fmt.Errorf("invalid format, expected IP:PORT:PASSWORD or base64")
}

// parseShareCodePlain 仅解析明文 "IP:端口:密码"。
func parseShareCodePlain(line string) (relayServer, error) {
	s := strings.TrimSpace(line)
	s = strings.TrimPrefix(s, "http://")
	s = strings.TrimPrefix(s, "https://")
	s = strings.TrimRight(s, "/")
	if s == "" {
		return relayServer{}, fmt.Errorf("empty share code")
	}
	parts := strings.SplitN(s, ":", 3)
	if len(parts) < 2 {
		return relayServer{}, fmt.Errorf("invalid format, expected IP:PORT:PASSWORD")
	}
	host := strings.TrimSpace(parts[0])
	portStr := strings.TrimSpace(parts[1])
	pass := ""
	if len(parts) == 3 {
		pass = strings.TrimSpace(parts[2])
	}
	if host == "" {
		return relayServer{}, fmt.Errorf("missing host")
	}
	port, err := strconv.Atoi(portStr)
	if err != nil || port < 1 || port > 65535 {
		return relayServer{}, fmt.Errorf("invalid port %q", portStr)
	}
	if len(pass) > 16 {
		return relayServer{}, fmt.Errorf("password exceeds 16 characters")
	}
	h := net.JoinHostPort(host, strconv.Itoa(port))
	return relayServer{Host: h, Password: pass, Key: h + ":" + pass}, nil
}

// encodeShareCodeBase64 将明文分享码编码为无前缀的标准 Base64。
func encodeShareCodeBase64(plain string) string {
	return base64.StdEncoding.EncodeToString([]byte(plain))
}

// localIPv4Addresses 返回本机非回环 IPv4 地址，供生成分享码使用。
func localIPv4Addresses() []string {
	out := make([]string, 0, 4)
	ifaces, err := net.Interfaces()
	if err != nil {
		return []string{"127.0.0.1"}
	}
	for _, iface := range ifaces {
		if iface.Flags&net.FlagUp == 0 || iface.Flags&net.FlagLoopback != 0 {
			continue
		}
		addrs, err := iface.Addrs()
		if err != nil {
			continue
		}
		for _, a := range addrs {
			var ip net.IP
			switch v := a.(type) {
			case *net.IPNet:
				ip = v.IP
			case *net.IPAddr:
				ip = v.IP
			}
			if ip == nil || ip.IsLoopback() {
				continue
			}
			if v4 := ip.To4(); v4 != nil {
				out = append(out, v4.String())
			}
		}
	}
	if len(out) == 0 {
		return []string{"127.0.0.1"}
	}
	return out
}

func shareCodesFor(ips []string, port int, password string) []string {
	codes := make([]string, 0, len(ips))
	for _, ip := range ips {
		codes = append(codes, ip+":"+strconv.Itoa(port)+":"+password)
	}
	return codes
}

func (m *taskManager) setRelayListenPort(addr string) {
	_, portStr, err := net.SplitHostPort(addr)
	if err != nil {
		return
	}
	if p, err := strconv.Atoi(portStr); err == nil && p > 0 {
		m.relayMu.Lock()
		m.relayListenPort = p
		if m.relayPort == 0 {
			m.relayPort = p
		}
		m.relayMu.Unlock()
	}
}

func (m *taskManager) relayInfo() relayClientInfo {
	m.relayMu.Lock()
	defer m.relayMu.Unlock()
	port := m.relayPort
	if port == 0 {
		port = m.relayListenPort
	}
	ips := localIPv4Addresses()
	return relayClientInfo{
		Password:   m.relayPassword,
		Port:       port,
		ListenPort: m.relayListenPort,
		IPs:        ips,
		Codes:      shareCodesFor(ips, port, m.relayPassword),
		Extra:      m.relayExtraLn != nil,
	}
}

// updateRelayClient 保存客户端密码与端口，并按需开一个额外的对外监听端口。
func (m *taskManager) updateRelayClient(password string, port int) (relayClientInfo, error) {
	if len(password) > 16 {
		return relayClientInfo{}, fmt.Errorf("password must be 0-16 characters")
	}
	if port < 1 || port > 65535 {
		return relayClientInfo{}, fmt.Errorf("invalid port")
	}
	m.relayMu.Lock()
	if m.relayExtraLn != nil {
		_ = m.relayExtraLn.Close()
		m.relayExtraLn = nil
	}
	if port != m.relayListenPort {
		ln, err := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%d", port))
		if err != nil {
			m.relayMu.Unlock()
			return relayClientInfo{}, fmt.Errorf("listen port %d failed: %w", port, err)
		}
		m.relayExtraLn = ln
		go func() { _ = http.Serve(ln, m.handler()) }()
	}
	m.relayPassword = password
	m.relayPort = port
	m.syncPrimaryTokenLocked(password)
	ips := localIPv4Addresses()
	info := relayClientInfo{
		Password:   password,
		Port:       port,
		ListenPort: m.relayListenPort,
		IPs:        ips,
		Codes:      shareCodesFor(ips, port, password),
		Extra:      m.relayExtraLn != nil,
	}
	m.relayMu.Unlock()
	m.broadcastTokens()
	return info, nil
}

func (m *taskManager) setRelayServers(lines []string) []relayServerEntry {
	items := make([]serverConfigItem, 0, len(lines))
	for _, line := range lines {
		items = append(items, serverConfigItem{Code: strings.TrimSpace(line)})
	}
	return m.setRelayServerItems(items)
}

// setRelayServerItems 解析分享码与备注，去重、持久化并更新内存中的服务器列表。
func (m *taskManager) setRelayServerItems(items []serverConfigItem) []relayServerEntry {
	servers := make([]relayServer, 0, len(items))
	entries := make([]relayServerEntry, 0, len(items))
	persisted := make([]serverConfigItem, 0, len(items))
	seen := make(map[string]bool)
	for _, it := range items {
		line := strings.TrimSpace(it.Code)
		if line == "" {
			continue
		}
		note := normalizeServerNote(it.Note)
		rs, err := parseShareCode(line)
		if err != nil {
			entries = append(entries, relayServerEntry{Raw: line, Note: note, Error: err.Error()})
			continue
		}
		if seen[rs.Key] {
			continue
		}
		seen[rs.Key] = true
		rs.Note = note
		servers = append(servers, rs)
		persisted = append(persisted, serverConfigItem{Code: rs.Host + ":" + rs.Password, Note: note})
		entries = append(entries, relayServerEntry{Host: rs.Host, Password: rs.Password, Key: rs.Key, Raw: rs.Host + ":" + rs.Password, Note: note})
	}
	m.relayMu.Lock()
	m.relayServers = servers
	m.relayMu.Unlock()
	if len(persisted) == 0 {
		_ = clearServerConfig()
	} else {
		_ = saveServerConfig(persisted)
	}
	return entries
}

// loadPersistedServers 启动时从 config/relay-servers.json 恢复服务器列表与备注。
func (m *taskManager) loadPersistedServers() {
	items := loadServerConfig()
	servers := make([]relayServer, 0, len(items))
	seen := make(map[string]bool)
	for _, it := range items {
		rs, err := parseShareCode(it.Code)
		if err != nil || seen[rs.Key] {
			continue
		}
		seen[rs.Key] = true
		rs.Note = normalizeServerNote(it.Note)
		servers = append(servers, rs)
	}
	m.relayMu.Lock()
	m.relayServers = servers
	m.relayMu.Unlock()
}

func (m *taskManager) relayServersWithStatus() []relayServerEntry {
	m.relayMu.Lock()
	servers := append([]relayServer(nil), m.relayServers...)
	m.relayMu.Unlock()
	entries := make([]relayServerEntry, 0, len(servers))
	client := &http.Client{Timeout: 1500 * time.Millisecond}
	for _, rs := range servers {
		e := relayServerEntry{Host: rs.Host, Password: rs.Password, Key: rs.Key, Raw: rs.Host + ":" + rs.Password, Note: rs.Note}
		req, err := http.NewRequest(http.MethodGet, "http://"+rs.Host+"/api/health", nil)
		if err == nil {
			m.applyRemoteAuth(req, rs.Password)
			if resp, e2 := client.Do(req); e2 == nil {
				_, _ = io.Copy(io.Discard, resp.Body)
				_ = resp.Body.Close()
				e.Online = resp.StatusCode == http.StatusOK
			}
		}
		entries = append(entries, e)
	}
	return entries
}

// findRelayServer 按完整分享码 key 查找；兼容仅传 host 的旧调用。
func (m *taskManager) findRelayServer(key string) (relayServer, bool) {
	m.relayMu.Lock()
	defer m.relayMu.Unlock()
	for _, rs := range m.relayServers {
		if rs.Key == key || rs.Key == "" && rs.Host == key {
			return rs, true
		}
	}
	return relayServer{}, false
}

func (m *taskManager) applyRemoteAuth(req *http.Request, password string) {
	req.Header.Set("X-WebBench-Remote", "1")
	if password != "" {
		req.Header.Set("X-WebBench-Token", password)
	}
}

func (m *taskManager) callRemote(rs relayServer, method, path string, payload interface{}) ([]byte, int, error) {
	var body io.Reader
	if payload != nil {
		data, err := json.Marshal(payload)
		if err != nil {
			return nil, 0, err
		}
		body = bytes.NewReader(data)
	}
	req, err := http.NewRequest(method, "http://"+rs.Host+path, body)
	if err != nil {
		return nil, 0, err
	}
	if payload != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	m.applyRemoteAuth(req, rs.Password)
	client := &http.Client{Timeout: 8 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return nil, 0, err
	}
	defer resp.Body.Close()
	data, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	return data, resp.StatusCode, err
}

// dispatchRemote 向所选远程主机下发同一份配置并启动任务，同时建立本地代理任务。
func (m *taskManager) dispatchRemote(codes []string, cfg guiConfig) []dispatchEntry {
	out := make([]dispatchEntry, 0, len(codes))
	for _, code := range codes {
		rs, err := parseShareCode(code)
		if err != nil {
			out = append(out, dispatchEntry{Host: strings.TrimSpace(code), Error: err.Error()})
			continue
		}
		// 若已保存的服务器列表中存在相同分享码，以列表中的密码为准。
		if known, ok := m.findRelayServer(rs.Key); ok {
			rs = known
		}
		data, status, err := m.callRemote(rs, http.MethodPost, "/api/tasks", cfg)
		if err != nil {
			out = append(out, dispatchEntry{Host: rs.Host, Error: err.Error()})
			continue
		}
		if status != http.StatusOK {
			out = append(out, dispatchEntry{Host: rs.Host, Error: strings.TrimSpace(string(data))})
			continue
		}
		var created struct {
			ID string `json:"id"`
		}
		if err := json.Unmarshal(data, &created); err != nil || created.ID == "" {
			out = append(out, dispatchEntry{Host: rs.Host, Error: "invalid task id from remote"})
			continue
		}
		if _, status, err := m.callRemote(rs, http.MethodPost, "/api/tasks/"+created.ID+"/start", cfg); err != nil || status != http.StatusOK {
			out = append(out, dispatchEntry{Host: rs.Host, Error: fmt.Sprintf("remote start failed: %v", err)})
			continue
		}
		local, err := m.createRemoteTask(rs, created.ID, cfg)
		if err != nil {
			out = append(out, dispatchEntry{Host: rs.Host, RemoteID: created.ID, Error: err.Error()})
			continue
		}
		out = append(out, dispatchEntry{Host: rs.Host, LocalID: local.id, RemoteID: created.ID})
	}
	return out
}

func (m *taskManager) createRemoteTask(rs relayServer, remoteID string, cfg guiConfig) (*managedTask, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.seq++
	id := fmt.Sprintf("r%d", m.seq)
	t := &managedTask{
		id:        id,
		config:    cfg,
		client:    &http.Client{Timeout: 8 * time.Second},
		createdAt: time.Now(),
		remote:    true,
		host:      rs.Host,
		token:     rs.Password,
		remoteID:  remoteID,
		ready:     true,
	}
	m.tasks[id] = t
	m.order = append(m.order, id)
	m.broadcastTasksLocked()
	go m.forwardTaskStream(t)
	return t, nil
}

// stripSSEID 移除 SSE 帧内原有的 id 行，避免覆盖父进程注入的本地任务 id。
func stripSSEID(raw []byte) []byte {
	var out bytes.Buffer
	for _, line := range strings.Split(string(raw), "\n") {
		if strings.HasPrefix(line, "id:") {
			continue
		}
		out.WriteString(line)
		out.WriteByte('\n')
	}
	return bytes.TrimRight(out.Bytes(), "\n")
}

func writeEventStreamProxy(w http.ResponseWriter, resp *http.Response, localID string) {
	flusher, _ := w.(http.Flusher)
	reader := bufio.NewReader(resp.Body)
	for {
		raw, err := readSSEFrame(reader)
		if err != nil {
			return
		}
		frame := append([]byte("id: "+localID+"\n"), stripSSEID(raw)...)
		frame = append(frame, '\n', '\n')
		if _, err := w.Write(frame); err != nil {
			return
		}
		if flusher != nil {
			flusher.Flush()
		}
	}
}
