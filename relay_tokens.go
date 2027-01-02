package main

import (
	"context"
	"crypto/rand"
	"crypto/subtle"
	"encoding/json"
	"fmt"
	"math/big"
	"net/http"
	"strings"
	"time"
)

// bytesPerGB 与前端「条件停止 · 总下载量达到 X GB」保持同一换算口径。
const bytesPerGB = float64(1 << 30)

// relayToken 表示一条可独立分享、独立限流/限时的授权链接。
// 每条链接对应一个 token，服务端把它填进分享码的密码段。
type relayToken struct {
	ID            string   `json:"id"`
	Token         string   `json:"token"`
	Port          int      `json:"port"`
	Enabled       bool     `json:"enabled"`
	LimitGB       bool     `json:"limitGB"`
	MaxGB         float64  `json:"maxGB"`
	LimitMinutes  bool     `json:"limitMinutes"`
	MaxMinutes    int      `json:"maxMinutes"`
	LimitDate     bool     `json:"limitDate"`
	DeadlineLocal string   `json:"deadlineLocal,omitempty"`
	CreatedAtMs   int64    `json:"createdAtMs"`
	ExpireAtMs    int64    `json:"expireAtMs"`
	BytesUsed     uint64   `json:"bytesUsed"`
	Reason        string   `json:"reason,omitempty"`
	Codes         []string `json:"codes"`
	Status        string   `json:"status"`
	RemainingSec  int64    `json:"remainingSec"`
	RemainingGB   float64  `json:"remainingGB"`
}

type authTokenCtxKey struct{}

func authTokenFrom(r *http.Request) string {
	v, _ := r.Context().Value(authTokenCtxKey{}).(string)
	return v
}

func randomTokenValue() string {
	n, err := rand.Int(rand.Reader, big.NewInt(900000))
	if err != nil {
		return fmt.Sprintf("%06d", time.Now().UnixNano()%900000+100000)
	}
	return fmt.Sprintf("%06d", n.Int64()+100000)
}

// parseDeadlineLocal 按服务器本地时区解析日期+时刻（如 2026-12-31T18:30）。
func parseDeadlineLocal(s string) (int64, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0, fmt.Errorf("empty deadline")
	}
	for _, layout := range []string{"2006-01-02T15:04", "2006-01-02T15:04:05", "2006-01-02 15:04"} {
		if tm, err := time.ParseInLocation(layout, s, time.Local); err == nil {
			return tm.UnixMilli(), nil
		}
	}
	return 0, fmt.Errorf("invalid deadline %q", s)
}

func (m *taskManager) resetTokens() {
	m.relayMu.Lock()
	m.relayTokens = nil
	m.relayTokenSeq = 0
	m.relayPassword = ""
	m.relayMu.Unlock()
	m.broadcastTokens()
}

// tokenViewLocked 生成前端表格用的只读视图，状态与剩余量按当前时间实时计算。
func (m *taskManager) tokenViewLocked(t *relayToken, now time.Time) relayToken {
	v := *t
	port := m.tokenPortLocked(t)
	v.Port = port
	v.Codes = shareCodesFor(localIPv4Addresses(), port, t.Token)
	switch {
	case t.Reason == "traffic":
		v.Status = "exhausted"
	case t.Reason == "time":
		v.Status = "expired"
	case !t.Enabled:
		v.Status = "disabled"
	default:
		v.Status = "active"
	}
	if t.LimitMinutes || t.LimitDate {
		left := (t.ExpireAtMs - now.UnixMilli()) / 1000
		if left < 0 {
			left = 0
		}
		v.RemainingSec = left
	}
	if t.LimitGB {
		left := t.MaxGB - float64(t.BytesUsed)/bytesPerGB
		if left < 0 {
			left = 0
		}
		v.RemainingGB = left
	}
	return v
}

func (m *taskManager) tokenList() []relayToken {
	m.relayMu.Lock()
	defer m.relayMu.Unlock()
	now := time.Now()
	out := make([]relayToken, 0, len(m.relayTokens))
	for _, t := range m.relayTokens {
		out = append(out, m.tokenViewLocked(t, now))
	}
	return out
}

func (m *taskManager) tokensFrame() []byte {
	data, _ := json.Marshal(map[string]interface{}{"tokens": m.tokenList()})
	return []byte("event: tokens\ndata: " + string(data) + "\n\n")
}

func (m *taskManager) broadcastTokens() {
	m.broadcastFrame(m.tokensFrame())
}

// maybeBroadcastTokens 控制已用流量刷新频率，避免每 0.5 秒的 SSE 快照都触发一次广播。
func (m *taskManager) maybeBroadcastTokens() {
	m.relayMu.Lock()
	if time.Since(m.lastTokenBroadcast) < time.Second {
		m.relayMu.Unlock()
		return
	}
	m.lastTokenBroadcast = time.Now()
	m.relayMu.Unlock()
	m.broadcastTokens()
}

// syncPrimaryTokenLocked 让「客户端设置 → 访问密码/端口」与链接表格保持一致：
// 生成分享码时若该密码尚无对应链接（含空密码的免密链接），就自动建立一条无限制链接；
// 已有链接则同步其端口为当前客户端分享端口。
func (m *taskManager) syncPrimaryTokenLocked(password string, port int) {
	for _, t := range m.relayTokens {
		if t.Token == password {
			if port > 0 {
				t.Port = port
			}
			return
		}
	}
	m.relayTokenSeq++
	m.relayTokens = append(m.relayTokens, &relayToken{
		ID:          fmt.Sprintf("k%d", m.relayTokenSeq),
		Token:       password,
		Port:        port,
		Enabled:     true,
		CreatedAtMs: time.Now().UnixMilli(),
	})
}

// enforceTokenLimits 检查所有链接的时长/流量阈值；任一达标即关闭授权并结束相关测试。
func (m *taskManager) enforceTokenLimits() {
	now := time.Now()
	var closed []string
	m.relayMu.Lock()
	for _, t := range m.relayTokens {
		if !t.Enabled || t.Reason != "" {
			continue
		}
		reason := ""
		if t.LimitGB && t.MaxGB > 0 && float64(t.BytesUsed) >= t.MaxGB*bytesPerGB {
			reason = "traffic"
		}
		if reason == "" && (t.LimitMinutes || t.LimitDate) && t.ExpireAtMs > 0 && now.UnixMilli() >= t.ExpireAtMs {
			reason = "time"
		}
		if reason != "" {
			t.Reason, t.Enabled = reason, false
			closed = append(closed, t.Token)
		}
	}
	m.relayMu.Unlock()
	for _, token := range closed {
		m.stopTasksForToken(token)
	}
	if len(closed) > 0 {
		m.broadcastTokens()
	}
}

// addTokenUsage 累加某条链接下发的任务流量（传入增量），达到上限时关闭授权。
func (m *taskManager) addTokenUsage(token string, delta uint64) {
	if token == "" || delta == 0 {
		return
	}
	closed := false
	m.relayMu.Lock()
	for _, t := range m.relayTokens {
		if t.Token != token {
			continue
		}
		t.BytesUsed += delta
		if t.Enabled && t.Reason == "" && t.LimitGB && t.MaxGB > 0 && float64(t.BytesUsed) >= t.MaxGB*bytesPerGB {
			t.Reason, t.Enabled, closed = "traffic", false, true
		}
		break
	}
	m.relayMu.Unlock()
	if closed {
		m.stopTasksForToken(token)
		m.broadcastTokens()
	} else {
		m.maybeBroadcastTokens()
	}
}

// stopTasksForToken 结束由该链接下发的全部测试（不删除任务标签）。
func (m *taskManager) stopTasksForToken(token string) {
	m.mu.Lock()
	var urls []string
	var remotes []*managedTask
	for _, id := range m.order {
		t := m.tasks[id]
		if t == nil || t.authToken != token {
			continue
		}
		if t.remote {
			remotes = append(remotes, t)
		} else {
			urls = append(urls, t.baseURL()+"/api/stop")
		}
	}
	m.mu.Unlock()
	for _, u := range urls {
		req, err := http.NewRequest(http.MethodPost, u, nil)
		if err != nil {
			continue
		}
		client := &http.Client{Timeout: 2 * time.Second}
		if resp, e := client.Do(req); e == nil {
			_ = resp.Body.Close()
		}
	}
	for _, t := range remotes {
		_, _, _ = m.callRemote(relayServer{Host: t.host, Password: t.token, Scheme: t.scheme}, http.MethodPost,
			"/api/tasks/"+t.remoteID+"/stop", nil)
	}
}

// remoteAuthMiddleware 支持多条链接 token：任一有效 token 均可访问，
// 已停用/到期/流量耗尽的 token 立即返回 401。
func (m *taskManager) remoteAuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("X-WebBench-Remote") == "1" {
			m.enforceTokenLimits()
			m.relayMu.Lock()
			given := r.Header.Get("X-WebBench-Token")
			token, ok := "", false
			// 每条链接可使用独立端口，鉴权时只允许该端口上配置的链接通过。
			reqPort := requestPort(r)
			matched := make([]*relayToken, 0, len(m.relayTokens))
			for _, t := range m.relayTokens {
				if reqPort == 0 || m.tokenPortLocked(t) == reqPort {
					matched = append(matched, t)
				}
			}
			if len(matched) > 0 {
				now := time.Now().UnixMilli()
				for _, t := range matched {
					if !t.Enabled || t.Reason != "" || subtle.ConstantTimeCompare([]byte(t.Token), []byte(given)) != 1 {
						continue
					}
					if (t.LimitMinutes || t.LimitDate) && t.ExpireAtMs > 0 && now >= t.ExpireAtMs {
						continue
					}
					if t.LimitGB && t.MaxGB > 0 && float64(t.BytesUsed) >= t.MaxGB*bytesPerGB {
						continue
					}
					token, ok = t.Token, true
					break
				}
			} else if len(m.relayTokens) == 0 && (reqPort == 0 || reqPort == m.relayListenPort || reqPort == m.effectiveRelayPortLocked()) {
				if m.relayPassword != "" {
					ok = subtle.ConstantTimeCompare([]byte(given), []byte(m.relayPassword)) == 1
					if ok {
						token = m.relayPassword
					}
				} else {
					ok = true
				}
			}
			m.relayMu.Unlock()
			if !ok {
				writeWebJSON(w, http.StatusUnauthorized, map[string]string{"error": "invalid or expired token"})
				return
			}
			r = r.WithContext(context.WithValue(r.Context(), authTokenCtxKey{}, token))
		}
		next.ServeHTTP(w, r)
	})
}

type tokenAction struct {
	Action        string   `json:"action"`
	ID            string   `json:"id"`
	IDs           []string `json:"ids"`
	All           bool     `json:"all"`
	Token         string   `json:"token"`
	ClearToken    bool     `json:"clearToken,omitempty"`
	Port          *int     `json:"port"`
	Enabled       *bool    `json:"enabled"`
	LimitGB       *bool    `json:"limitGB"`
	MaxGB         *float64 `json:"maxGB"`
	LimitMinutes  *bool    `json:"limitMinutes"`
	MaxMinutes    *int     `json:"maxMinutes"`
	LimitDate     *bool    `json:"limitDate"`
	DeadlineLocal *string  `json:"deadlineLocal"`
}

// applyTokenPortLocked 校验并预开链接的独立分享端口；port=0 表示跟随全局分享端口。
func (m *taskManager) applyTokenPortLocked(a *tokenAction) (int, error) {
	if a.Port == nil || *a.Port == 0 {
		return 0, nil
	}
	port := *a.Port
	if port < 1 || port > 65535 {
		return 0, fmt.Errorf("invalid port")
	}
	if err := m.ensureRelayPortLocked(port); err != nil {
		return 0, err
	}
	return port, nil
}

// applyTokenAction 处理链接表格的新增/编辑/启停/批量停止授权/删除/重新授权。
func (m *taskManager) applyTokenAction(a tokenAction) ([]relayToken, error) {
	now := time.Now()
	var stopped []string
	m.relayMu.Lock()
	port, portErr := m.applyTokenPortLocked(&a)
	if portErr != nil {
		m.relayMu.Unlock()
		return nil, portErr
	}
	find := func(id string) *relayToken {
		for _, t := range m.relayTokens {
			if t.ID == id {
				return t
			}
		}
		return nil
	}
	refreshExpiry := func(t *relayToken) error {
		if t.LimitDate {
			ms, err := parseDeadlineLocal(t.DeadlineLocal)
			if err != nil {
				return err
			}
			t.ExpireAtMs = ms
		} else if t.LimitMinutes && t.MaxMinutes > 0 {
			t.ExpireAtMs = now.UnixMilli() + int64(t.MaxMinutes)*60000
		} else {
			t.ExpireAtMs = 0
		}
		return nil
	}
	applyFields := func(t *relayToken) error {
		if a.LimitGB != nil {
			t.LimitGB = *a.LimitGB
		}
		if a.MaxGB != nil {
			t.MaxGB = *a.MaxGB
		}
		if a.LimitMinutes != nil {
			t.LimitMinutes = *a.LimitMinutes
		}
		if a.MaxMinutes != nil {
			t.MaxMinutes = *a.MaxMinutes
		}
		if a.LimitDate != nil {
			t.LimitDate = *a.LimitDate
		}
		if a.DeadlineLocal != nil {
			t.DeadlineLocal = strings.TrimSpace(*a.DeadlineLocal)
		}
		if t.LimitGB && (t.MaxGB <= 0 || t.MaxGB > 1000000) {
			return fmt.Errorf("invalid maxGB")
		}
		if t.LimitMinutes && (t.MaxMinutes < 1 || t.MaxMinutes > 10080) {
			return fmt.Errorf("invalid maxMinutes")
		}
		if t.LimitDate {
			ms, err := parseDeadlineLocal(t.DeadlineLocal)
			if err != nil {
				return err
			}
			t.ExpireAtMs = ms
		}
		return refreshExpiry(t)
	}
	switch a.Action {
	case "create":
		token := strings.TrimSpace(a.Token)
		if token == "" && !a.ClearToken {
			token = randomTokenValue()
		}
		if len(token) > 16 {
			m.relayMu.Unlock()
			return nil, fmt.Errorf("token must be 1-16 characters")
		}
		for _, t := range m.relayTokens {
			if t.Token == token {
				m.relayMu.Unlock()
				return nil, fmt.Errorf("token already exists")
			}
		}
		t := &relayToken{ID: fmt.Sprintf("k%d", m.relayTokenSeq+1), Token: token, Port: port, Enabled: true, CreatedAtMs: now.UnixMilli()}
		m.relayTokenSeq++
		if err := applyFields(t); err != nil {
			m.relayMu.Unlock()
			return nil, err
		}
		m.relayTokens = append(m.relayTokens, t)
	case "update":
		t := find(a.ID)
		if t == nil {
			m.relayMu.Unlock()
			return nil, fmt.Errorf("token not found")
		}
		if a.ClearToken {
			for _, x := range m.relayTokens {
				if x.ID != t.ID && x.Token == "" {
					m.relayMu.Unlock()
					return nil, fmt.Errorf("token already exists")
				}
			}
			t.Token = ""
		} else if a.Token != "" {
			if len(a.Token) > 16 {
				m.relayMu.Unlock()
				return nil, fmt.Errorf("token must be 1-16 characters")
			}
			for _, x := range m.relayTokens {
				if x.ID != t.ID && x.Token == a.Token {
					m.relayMu.Unlock()
					return nil, fmt.Errorf("token already exists")
				}
			}
			t.Token = a.Token
		}
		if a.Enabled != nil {
			t.Enabled = *a.Enabled
			if *a.Enabled {
				t.Reason = ""
			} else {
				t.Reason = "manual"
				stopped = append(stopped, t.Token)
			}
		}
		if a.Port != nil {
			t.Port = port
		}
		if err := applyFields(t); err != nil {
			m.relayMu.Unlock()
			return nil, err
		}
	case "stop":
		ids := make(map[string]bool, len(a.IDs))
		for _, id := range a.IDs {
			ids[id] = true
		}
		for _, t := range m.relayTokens {
			if (a.All || ids[t.ID]) && t.Enabled {
				t.Enabled = false
				t.Reason = "manual"
				stopped = append(stopped, t.Token)
			}
		}
	case "reset":
		t := find(a.ID)
		if t == nil {
			m.relayMu.Unlock()
			return nil, fmt.Errorf("token not found")
		}
		t.Enabled, t.Reason, t.BytesUsed = true, "", 0
		t.CreatedAtMs = now.UnixMilli()
		if err := refreshExpiry(t); err != nil {
			m.relayMu.Unlock()
			return nil, err
		}
	case "delete":
		for i, t := range m.relayTokens {
			if t.ID == a.ID {
				if t.Enabled {
					stopped = append(stopped, t.Token)
				}
				m.relayTokens = append(m.relayTokens[:i], m.relayTokens[i+1:]...)
				break
			}
		}
	default:
		m.relayMu.Unlock()
		return nil, fmt.Errorf("unknown action %q", a.Action)
	}
	m.pruneRelayListenersLocked()
	m.relayMu.Unlock()
	// 手动停用或删除链接同样关闭授权并结束其下发的测试。
	for _, tok := range stopped {
		m.stopTasksForToken(tok)
	}
	m.broadcastTokens()
	return m.tokenList(), nil
}

// clearAllLogs 清空所有任务的后端运行日志，返回成功清理的任务数。
func (m *taskManager) clearAllLogs() int {
	m.mu.Lock()
	var urls []string
	var remotes []*managedTask
	for _, id := range m.order {
		t := m.tasks[id]
		if t == nil {
			continue
		}
		if t.remote {
			remotes = append(remotes, t)
		} else {
			urls = append(urls, t.baseURL()+"/api/logs/clear")
		}
	}
	m.mu.Unlock()
	cleared := 0
	for _, u := range urls {
		req, err := http.NewRequest(http.MethodPost, u, nil)
		if err != nil {
			continue
		}
		client := &http.Client{Timeout: 2 * time.Second}
		if resp, e := client.Do(req); e == nil {
			_ = resp.Body.Close()
			if resp.StatusCode == http.StatusOK {
				cleared++
			}
		}
	}
	for _, t := range remotes {
		_, status, err := m.callRemote(relayServer{Host: t.host, Password: t.token, Scheme: t.scheme}, http.MethodPost,
			"/api/tasks/"+t.remoteID+"/logs/clear", nil)
		if err == nil && status == http.StatusOK {
			cleared++
		}
	}
	return cleared
}
