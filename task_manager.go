package main

import (
	"bufio"
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"os"
	"os/exec"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/shirou/gopsutil/process"
)

func fsSubWebStatic() (fs.FS, error) {
	return fs.Sub(webStaticFS, "web/static")
}

// managedTask 表示一个独立子进程中运行的压测任务。
// 核心压测引擎依赖进程级全局状态，因此每个任务拥有独立进程以获取完全隔离的
// 统计、自动爬坡、条件停止、日志与进程资源采样。
type managedTask struct {
	id        string
	config    guiConfig
	cmd       *exec.Cmd
	port      int
	client    *http.Client
	createdAt time.Time

	mu     sync.Mutex
	snap   webSnapshot
	ready  bool
	errMsg string
}

func (t *managedTask) baseURL() string {
	return fmt.Sprintf("http://127.0.0.1:%d", t.port)
}

func (t *managedTask) setSnap(snap webSnapshot) {
	t.mu.Lock()
	t.snap = snap
	t.mu.Unlock()
}

func (t *managedTask) getSnap() webSnapshot {
	t.mu.Lock()
	defer t.mu.Unlock()
	return t.snap
}

type taskSummary struct {
	ID         string    `json:"id"`
	Config     guiConfig `json:"config"`
	Running    bool      `json:"running"`
	NowRate    float64   `json:"nowRate"`
	Bytes      uint64    `json:"bytes"`
	Failed     uint64    `json:"failed"`
	Elapsed    float64   `json:"elapsed"`
	Target     string    `json:"target"`
	StopReason *stopHit  `json:"stopReason"`
	Ready      bool      `json:"ready"`
	Error      string    `json:"error"`
	CreatedAt  string    `json:"createdAt"`
}

type taskListPayload struct {
	Tasks []taskSummary `json:"tasks"`
}

type taskManager struct {
	mu          sync.Mutex
	tasks       map[string]*managedTask
	order       []string
	seq         int
	subscribers map[chan []byte]struct{}
	parentPID   int
}

func newTaskManager(parentPID int) *taskManager {
	return &taskManager{
		tasks:       make(map[string]*managedTask),
		subscribers: make(map[chan []byte]struct{}),
		parentPID:   parentPID,
	}
}

func (m *taskManager) broadcastFrame(frame []byte) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for ch := range m.subscribers {
		select {
		case ch <- frame:
		default:
		}
	}
}

func (m *taskManager) broadcastTasksLocked() {
	payload := m.listLocked()
	data, err := json.Marshal(payload)
	if err != nil {
		return
	}
	frame := append([]byte("event: tasks\ndata: "), data...)
	frame = append(frame, '\n', '\n')
	for ch := range m.subscribers {
		select {
		case ch <- frame:
		default:
		}
	}
}

func (m *taskManager) listLocked() taskListPayload {
	out := taskListPayload{Tasks: make([]taskSummary, 0, len(m.order))}
	for _, id := range m.order {
		t := m.tasks[id]
		if t == nil {
			continue
		}
		snap := t.getSnap()
		t.mu.Lock()
		ready, errMsg, cfg := t.ready, t.errMsg, t.config
		t.mu.Unlock()
		out.Tasks = append(out.Tasks, taskSummary{
			ID:         id,
			Config:     cfg,
			Running:    snap.Running,
			NowRate:    snap.NowRate,
			Bytes:      snap.Bytes,
			Failed:     snap.Failed,
			Elapsed:    snap.Elapsed,
			Target:     snap.Target,
			StopReason: snap.StopReason,
			Ready:      ready,
			Error:      errMsg,
			CreatedAt:  t.createdAt.UTC().Format(time.RFC3339),
		})
	}
	return out
}

func (m *taskManager) list() taskListPayload {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.listLocked()
}

func (m *taskManager) ensureAtLeastOne() {
	m.mu.Lock()
	empty := len(m.order) == 0
	m.mu.Unlock()
	if empty {
		_, _ = m.createTask(defaultGUIConfig())
	}
}

// workerBinaryOverride 仅供单元测试指定子进程可执行文件，正常运行时为空。
var workerBinaryOverride string

func reserveLoopbackPort() (int, error) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return 0, err
	}
	port := ln.Addr().(*net.TCPAddr).Port
	_ = ln.Close()
	return port, nil
}

func (m *taskManager) createTask(cfg guiConfig) (*managedTask, error) {
	exe := workerBinaryOverride
	if exe == "" {
		var err error
		exe, err = os.Executable()
		if err != nil {
			return nil, fmt.Errorf("无法定位可执行文件: %w", err)
		}
	}
	port, err := reserveLoopbackPort()
	if err != nil {
		return nil, fmt.Errorf("无法分配任务端口: %w", err)
	}
	addr := fmt.Sprintf("127.0.0.1:%d", port)
	args := []string{"-web", "-web-worker", "-web-listen", addr}
	if m.parentPID > 0 {
		args = append(args, "-worker-parent", strconv.Itoa(m.parentPID))
	}
	cmd := exec.Command(exe, args...)
	cmd.Stdout = io.Discard
	cmd.Stderr = io.Discard
	if err := cmd.Start(); err != nil {
		return nil, fmt.Errorf("启动任务进程失败: %w", err)
	}
	client := &http.Client{Timeout: 5 * time.Second}
	deadline := time.Now().Add(10 * time.Second)
	ready := false
	var lastErr error
	for time.Now().Before(deadline) {
		resp, err := client.Get("http://" + addr + "/api/health")
		if err == nil {
			_, _ = io.Copy(io.Discard, resp.Body)
			_ = resp.Body.Close()
			if resp.StatusCode == http.StatusOK {
				ready = true
				break
			}
		}
		lastErr = err
		if cmd.ProcessState != nil && cmd.ProcessState.Exited() {
			break
		}
		time.Sleep(80 * time.Millisecond)
	}
	if !ready {
		_ = cmd.Process.Kill()
		_ = cmd.Wait()
		if lastErr == nil {
			lastErr = fmt.Errorf("health check failed")
		}
		return nil, fmt.Errorf("任务进程启动超时: %w", lastErr)
	}

	m.mu.Lock()
	m.seq++
	id := fmt.Sprintf("t%d", m.seq)
	t := &managedTask{
		id:        id,
		config:    cfg,
		cmd:       cmd,
		port:      port,
		client:    client,
		createdAt: time.Now(),
	}
	t.ready = true
	m.tasks[id] = t
	m.order = append(m.order, id)
	m.broadcastTasksLocked()
	m.mu.Unlock()

	go m.forwardTaskStream(t)
	go m.reapWorker(t)
	return t, nil
}

// reapWorker 在任务子进程异常退出时回收资源，并检测父进程是否已消失。
func (m *taskManager) reapWorker(t *managedTask) {
	_ = t.cmd.Wait()
	t.mu.Lock()
	t.ready = false
	if t.errMsg == "" {
		t.errMsg = "worker exited"
	}
	t.mu.Unlock()
}

func (m *taskManager) get(id string) *managedTask {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.tasks[id]
}

func (m *taskManager) deleteTask(id string) error {
	m.mu.Lock()
	t := m.tasks[id]
	if t == nil {
		m.mu.Unlock()
		return fmt.Errorf("task not found")
	}
	delete(m.tasks, id)
	for i, v := range m.order {
		if v == id {
			m.order = append(m.order[:i], m.order[i+1:]...)
			break
		}
	}
	m.broadcastTasksLocked()
	m.mu.Unlock()

	// 先请求有序停止，再强制结束进程，确保不存在后台残留压测。
	req, err := http.NewRequest(http.MethodPost, t.baseURL()+"/api/stop", nil)
	if err == nil {
		if resp, e := t.client.Do(req); e == nil {
			_, _ = io.Copy(io.Discard, resp.Body)
			_ = resp.Body.Close()
		}
	}
	time.Sleep(120 * time.Millisecond)
	if t.cmd.Process != nil {
		_ = t.cmd.Process.Kill()
	}
	_ = t.cmd.Wait()
	return nil
}

func (m *taskManager) closeAll() {
	m.mu.Lock()
	ids := append([]string(nil), m.order...)
	m.mu.Unlock()
	for _, id := range ids {
		_ = m.deleteTask(id)
	}
}

// forwardTaskStream 订阅子任务的 SSE 流，缓存最新快照并向 Web 客户端转发。
// 每帧注入 id: <taskId>，前端据此把事件分发到对应标签页。
func (m *taskManager) forwardTaskStream(t *managedTask) {
	client := &http.Client{Timeout: 0}
	for {
		req, err := http.NewRequest(http.MethodGet, t.baseURL()+"/api/stream", nil)
		if err != nil {
			return
		}
		resp, err := client.Do(req)
		if err != nil {
			select {
			case <-time.After(500 * time.Millisecond):
			}
			if m.get(t.id) == nil {
				return
			}
			continue
		}
		if resp.StatusCode != http.StatusOK {
			_ = resp.Body.Close()
			if m.get(t.id) == nil {
				return
			}
			time.Sleep(500 * time.Millisecond)
			continue
		}

		reader := bufio.NewReader(resp.Body)
		for {
			raw, err := readSSEFrame(reader)
			if err != nil {
				break
			}
			if m.get(t.id) == nil {
				_ = resp.Body.Close()
				return
			}
			eventName, data := parseSSEFrame(raw)
			if eventName == "snapshot" || eventName == "state" {
				var snap webSnapshot
				if json.Unmarshal(data, &snap) == nil {
					t.setSnap(snap)
				}
			}
			frame := append([]byte("id: "+t.id+"\n"), raw...)
			frame = append(frame, '\n', '\n')
			m.broadcastFrame(frame)
		}
		_ = resp.Body.Close()
		if m.get(t.id) == nil {
			return
		}
		time.Sleep(500 * time.Millisecond)
	}
}

func readSSEFrame(r *bufio.Reader) ([]byte, error) {
	var buf bytes.Buffer
	for {
		line, err := r.ReadBytes('\n')
		if err != nil {
			if buf.Len() == 0 {
				return nil, err
			}
			return buf.Bytes(), nil
		}
		trimmed := strings.TrimRight(string(line), "\r\n")
		if trimmed == "" {
			if buf.Len() > 0 {
				return buf.Bytes(), nil
			}
			continue
		}
		if strings.HasPrefix(trimmed, ":") {
			// 忽略 SSE 注释行（如 ": connected"）
			continue
		}
		buf.Write(line)
	}
}

func parseSSEFrame(raw []byte) (string, []byte) {
	var eventName string
	var data []byte
	for _, line := range strings.Split(string(raw), "\n") {
		line = strings.TrimRight(line, "\r")
		if strings.HasPrefix(line, "event: ") {
			eventName = strings.TrimSpace(strings.TrimPrefix(line, "event: "))
		} else if strings.HasPrefix(line, "data: ") {
			data = append(data, []byte(strings.TrimPrefix(line, "data: "))...)
		}
	}
	return eventName, data
}

// proxyTask 将请求代理到指定任务的子进程，并按需重写导出文件名。
func (m *taskManager) proxyTask(w http.ResponseWriter, r *http.Request, id, apiPath string) {
	t := m.get(id)
	if t == nil {
		writeWebJSON(w, http.StatusNotFound, map[string]string{"error": "task not found"})
		return
	}
	target := t.baseURL() + apiPath
	if r.URL.RawQuery != "" {
		target += "?" + r.URL.RawQuery
	}
	var body io.Reader
	if r.Body != nil {
		defer r.Body.Close()
		body = r.Body
	}
	req, err := http.NewRequestWithContext(r.Context(), r.Method, target, body)
	if err != nil {
		writeWebJSON(w, http.StatusBadGateway, map[string]string{"error": err.Error()})
		return
	}
	if ct := r.Header.Get("Content-Type"); ct != "" {
		req.Header.Set("Content-Type", ct)
	}
	resp, err := t.client.Do(req)
	if err != nil {
		writeWebJSON(w, http.StatusBadGateway, map[string]string{"error": err.Error()})
		return
	}
	defer resp.Body.Close()
	for k, vals := range resp.Header {
		for _, v := range vals {
			w.Header().Add(k, v)
		}
	}
	if cd := w.Header().Get("Content-Disposition"); cd != "" {
		w.Header().Set("Content-Disposition", strings.ReplaceAll(cd, "webbenchmark-result", "webbenchmark-"+id+"-result"))
	}
	w.WriteHeader(resp.StatusCode)
	_, _ = io.Copy(w, resp.Body)
}

func (m *taskManager) handler() http.Handler {
	staticRoot, err := fsSubWebStatic()
	if err != nil {
		panic(err)
	}
	fileServer := http.FileServer(http.FS(staticRoot))
	mux := http.NewServeMux()

	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "ok", "version": version})
	})

	mux.HandleFunc("/api/tasks", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			m.ensureAtLeastOne()
			writeWebJSON(w, http.StatusOK, m.list())
		case http.MethodPost:
			var cfg guiConfig
			body, _ := io.ReadAll(io.LimitReader(r.Body, 1<<20))
			if len(strings.TrimSpace(string(body))) > 0 {
				if err := json.Unmarshal(body, &cfg); err != nil {
					writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
					return
				}
			} else {
				cfg = defaultGUIConfig()
			}
			task, err := m.createTask(cfg)
			if err != nil {
				writeWebJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
				return
			}
			writeWebJSON(w, http.StatusOK, map[string]string{"status": "created", "id": task.id})
		default:
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		}
	})

	mux.HandleFunc("/api/tasks/", func(w http.ResponseWriter, r *http.Request) {
		rest := strings.TrimPrefix(r.URL.Path, "/api/tasks/")
		parts := strings.SplitN(rest, "/", 2)
		id := parts[0]
		if id == "" || m.get(id) == nil {
			writeWebJSON(w, http.StatusNotFound, map[string]string{"error": "task not found"})
			return
		}
		if len(parts) == 1 {
			if r.Method == http.MethodDelete {
				if err := m.deleteTask(id); err != nil {
					writeWebJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
					return
				}
				writeWebJSON(w, http.StatusOK, map[string]string{"status": "deleted", "id": id})
				return
			}
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		apiPath := "/api/" + parts[1]
		switch apiPath {
		case "/api/start", "/api/stop", "/api/adjust", "/api/status", "/api/logs/clear", "/api/export", "/api/stream":
			m.proxyTask(w, r, id, apiPath)
		default:
			writeWebJSON(w, http.StatusNotFound, map[string]string{"error": "endpoint not found"})
		}
	})

	mux.HandleFunc("/api/stream", func(w http.ResponseWriter, r *http.Request) {
		flusher, ok := w.(http.Flusher)
		if !ok {
			http.Error(w, "streaming unsupported", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "text/event-stream; charset=utf-8")
		w.Header().Set("Cache-Control", "no-cache, no-transform")
		w.Header().Set("Connection", "keep-alive")
		w.Header().Set("X-Accel-Buffering", "no")
		w.WriteHeader(http.StatusOK)

		ch := make(chan []byte, 128)
		m.mu.Lock()
		m.subscribers[ch] = struct{}{}
		payload := m.listLocked()
		m.mu.Unlock()
		defer func() {
			m.mu.Lock()
			delete(m.subscribers, ch)
			m.mu.Unlock()
		}()

		data, _ := json.Marshal(payload)
		frame := append([]byte("event: tasks\ndata: "), data...)
		frame = append(frame, '\n', '\n')
		_, _ = w.Write(frame)
		_, _ = fmt.Fprint(w, ": connected\n\n")
		flusher.Flush()

		for {
			select {
			case <-r.Context().Done():
				return
			case frame := <-ch:
				if _, err := w.Write(frame); err != nil {
					return
				}
				flusher.Flush()
			}
		}
	})

	// 兼容旧版单任务 API：映射到当前第一个任务，也可用 ?task=tN 指定。
	legacy := func(apiPath string) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			m.ensureAtLeastOne()
			id := r.URL.Query().Get("task")
			if id == "" {
				m.mu.Lock()
				if len(m.order) > 0 {
					id = m.order[0]
				}
				m.mu.Unlock()
			}
			q := r.URL.Query()
			q.Del("task")
			r.URL.RawQuery = q.Encode()
			m.proxyTask(w, r, id, apiPath)
		}
	}
	mux.HandleFunc("/api/status", legacy("/api/status"))
	mux.HandleFunc("/api/start", legacy("/api/start"))
	mux.HandleFunc("/api/stop", legacy("/api/stop"))
	mux.HandleFunc("/api/adjust", legacy("/api/adjust"))
	mux.HandleFunc("/api/logs/clear", legacy("/api/logs/clear"))
	mux.HandleFunc("/api/export", legacy("/api/export"))

	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			http.NotFound(w, r)
			return
		}
		fileServer.ServeHTTP(w, r)
	})
	return mux
}

// workerParentAlive 供子进程周期性检测父进程是否仍然存在。
func workerParentAlive(pid int) bool {
	if pid <= 0 {
		return true
	}
	p, err := process.NewProcess(int32(pid))
	if err != nil {
		return false
	}
	running, err := p.IsRunning()
	return err == nil && running
}
