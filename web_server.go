package main

import (
	"context"
	"embed"
	"encoding/csv"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"

	"github.com/shirou/gopsutil/load"
	"github.com/shirou/gopsutil/mem"
)

//go:embed web/static/*
var webStaticFS embed.FS

func envOr(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

type webLogEntry struct {
	Time  string `json:"time"`
	Level string `json:"level"`
	Text  string `json:"text"`
}

type webRampStep struct {
	Conc    int     `json:"conc"`
	Rate    float64 `json:"rate"`
	PerConn float64 `json:"perConn"`
	Gain    float64 `json:"gain"`
	HasGain bool    `json:"hasGain"`
	Failed  uint64  `json:"failed"`
}

type webSnapshot struct {
	Running     bool           `json:"running"`
	StartedAt   string         `json:"startedAt"`
	Elapsed     float64        `json:"elapsed"`
	NowRate     float64        `json:"nowRate"`
	AvgRate     float64        `json:"avgRate"`
	PeakRate    float64        `json:"peakRate"`
	Bytes       uint64         `json:"bytes"`
	Requests    uint64         `json:"requests"`
	RawSent     uint64         `json:"rawSent"`
	RawMode     bool           `json:"rawMode"`
	Failed      uint64         `json:"failed"`
	TimedOut    uint64         `json:"timedOut"`
	Rejected    uint64         `json:"rejected"`
	Concurrency int            `json:"concurrency"`
	IsAuto      bool           `json:"isAuto"`
	Phase       string         `json:"phase"`
	Note        string         `json:"note"`
	Best        float64        `json:"best"`
	BestConc    int            `json:"bestConc"`
	Low         int            `json:"low"`
	High        int            `json:"high"`
	Steps       []webRampStep  `json:"steps"`
	Target      string         `json:"target"`
	TargetIPs   string         `json:"targetIPs"`
	ProbeReport string         `json:"probeReport"`
	LastError   string         `json:"lastError"`
	ProcCPU     float64        `json:"procCPU"`
	BusyCPU     float64        `json:"busyCPU"`
	SoftIRQ     float64        `json:"softIRQ"`
	RSSMB       float64        `json:"rssMB"`
	ProcMemPct  float64        `json:"procMemPct"`
	SysMemPct   float64        `json:"sysMemPct"`
	Load1       float64        `json:"load1"`
	History     []float64      `json:"history"`
	Logs        []webLogEntry  `json:"logs"`
	Config      guiConfig      `json:"config"`
	StopConfig  stopConditions `json:"stopConfig"`
	StopReason  *stopHit       `json:"stopReason"`
	CanAdjust   bool           `json:"canAdjust"`
}

type webState struct {
	mu          sync.Mutex
	running     bool
	started     time.Time
	prevBytes   uint64
	prevTime    time.Time
	lastRate    float64
	history     []float64
	logs        []webLogEntry
	subscribers map[chan []byte]struct{}
	config      guiConfig
	targetIPs   string
	cancel      context.CancelFunc
	lastResult  *webSnapshot
	prevCPU     cpuSample
	havePrevCPU bool
	self        procStat
	stopReason  *stopHit
}

func newWebState() *webState {
	return &webState{
		config:      defaultGUIConfig(),
		subscribers: make(map[chan []byte]struct{}),
		logs:        make([]webLogEntry, 0, 64),
		history:     make([]float64, 0, 90),
		self:        selfProcess(),
	}
}

func (s *webState) addLog(level, text string) {
	text = strings.TrimSpace(text)
	if text == "" {
		return
	}
	entry := webLogEntry{
		Time:  time.Now().Format("15:04:05"),
		Level: level,
		Text:  text,
	}
	s.mu.Lock()
	s.logs = append(s.logs, entry)
	if len(s.logs) > 300 {
		s.logs = append([]webLogEntry(nil), s.logs[len(s.logs)-300:]...)
	}
	s.mu.Unlock()
	s.broadcast("log", entry)
}

func (s *webState) broadcast(event string, payload interface{}) {
	data, err := json.Marshal(payload)
	if err != nil {
		return
	}
	frame := append([]byte("event: "+event+"\ndata: "), data...)
	frame = append(frame, '\n', '\n')
	s.mu.Lock()
	defer s.mu.Unlock()
	for ch := range s.subscribers {
		select {
		case ch <- frame:
		default:
			// 慢客户端丢弃这一帧，绝不阻塞压测主循环。
		}
	}
}

func (s *webState) snapshotLocked() webSnapshot {
	loaded := stats.bytes.Load()
	now := time.Now()
	var elapsed float64
	if s.running {
		elapsed = now.Sub(s.started).Seconds()
		if elapsed < 0 {
			elapsed = 0
		}
	} else if s.lastResult != nil {
		elapsed = s.lastResult.Elapsed
	}

	var avg float64
	if elapsed > 0 {
		avg = float64(loaded) / elapsed
	}
	nowRate := 0.0
	if s.running {
		nowRate = s.lastRate
	}

	var peak float64
	for _, v := range s.history {
		if v > peak {
			peak = v
		}
	}
	if s.lastResult != nil && s.lastResult.PeakRate > peak {
		peak = s.lastResult.PeakRate
	}

	view := modeSnapshot()
	steps := make([]webRampStep, 0, len(view.steps))
	for _, st := range view.steps {
		perConn := 0.0
		if st.conc > 0 {
			perConn = st.rate / float64(st.conc)
		}
		steps = append(steps, webRampStep{
			Conc:    st.conc,
			Rate:    st.rate,
			PerConn: perConn,
			Gain:    st.gain,
			HasGain: st.hasGain,
			Failed:  st.failed,
		})
	}

	curCPU, haveCPU := readCPUSample()
	busy, soft := cpuDelta(s.prevCPU, s.havePrevCPU, curCPU, haveCPU)
	s.prevCPU, s.havePrevCPU = curCPU, haveCPU
	procCPU, rssMB := s.self.sample()
	if procCPU < 0 {
		procCPU = 0
	}
	var sysMem, procMemPct float64
	if ms, err := mem.VirtualMemory(); err == nil && ms != nil {
		sysMem = ms.UsedPercent
		if ms.Total > 0 {
			procMemPct = rssMB / (float64(ms.Total) / (1 << 20)) * 100
		}
	}
	var load1 float64
	if ls, err := load.Avg(); err == nil && ls != nil {
		load1 = ls.Load1
	}

	logs := make([]webLogEntry, len(s.logs))
	copy(logs, s.logs)
	hist := make([]float64, len(s.history))
	copy(hist, s.history)

	startedAt := ""
	if s.running {
		startedAt = s.started.UTC().Format(time.RFC3339)
	} else if s.lastResult != nil {
		startedAt = s.lastResult.StartedAt
	}

	return webSnapshot{
		Running:     s.running,
		StartedAt:   startedAt,
		Elapsed:     elapsed,
		NowRate:     nowRate,
		AvgRate:     avg,
		PeakRate:    peak,
		Bytes:       loaded,
		Requests:    stats.requests.Load(),
		RawSent:     stats.rawSent.Load(),
		RawMode:     *rawMode,
		Failed:      stats.failed.Load(),
		TimedOut:    stats.timedOut.Load(),
		Rejected:    stats.rejected.Load(),
		Concurrency: view.level,
		IsAuto:      view.isAuto,
		Phase:       view.phase,
		Note:        view.note,
		Best:        view.best,
		BestConc:    view.peakAt,
		Low:         view.low,
		High:        view.high,
		Steps:       steps,
		Target:      getTargetURL(),
		TargetIPs:   s.targetIPs,
		ProbeReport: getProbeReport(),
		LastError:   lastErrorMessage(),
		ProcCPU:     procCPU,
		BusyCPU:     busy,
		SoftIRQ:     soft,
		RSSMB:       rssMB,
		ProcMemPct:  procMemPct,
		SysMemPct:   sysMem,
		Load1:       load1,
		History:     hist,
		Logs:        logs,
		Config:      s.config,
		StopConfig:  s.config.Stop,
		StopReason:  s.stopReason,
		CanAdjust:   view.isAuto && s.running && activeRamp.Load() != nil,
	}
}

func (s *webState) start(cfg guiConfig) error {
	s.mu.Lock()
	if s.running {
		s.mu.Unlock()
		return fmt.Errorf("benchmark is already running")
	}
	if err := applyGUIConfig(cfg); err != nil {
		s.mu.Unlock()
		return err
	}

	ctx, cancel := context.WithCancel(context.Background())
	s.running = true
	s.started = time.Now()
	s.prevBytes = 0
	s.prevTime = s.started
	s.lastRate = 0
	s.history = make([]float64, 0, 90)
	s.config = cfg
	s.targetIPs = ""
	s.cancel = cancel
	s.lastResult = nil
	s.stopReason = nil
	snap := s.snapshotLocked()
	s.mu.Unlock()

	s.addLog("info", fmt.Sprintf("benchmark started: %s", cfg.Target))
	// DNS 展示信息后台解析一次，避免阻塞刷新循环。
	go func() {
		ips := resolveTargetIPs()
		s.mu.Lock()
		if s.running {
			s.targetIPs = ips
		}
		s.mu.Unlock()
	}()
	s.broadcast("state", snap)

	go func() {
		err := runLocalBenchmark(ctx, cancel, false)
		s.mu.Lock()
		finalElapsed := time.Since(s.started).Seconds()
		s.running = false
		s.cancel = nil
		final := s.snapshotLocked()
		final.Elapsed = finalElapsed
		final.StartedAt = s.started.UTC().Format(time.RFC3339)
		if finalElapsed > 0 && final.AvgRate == 0 {
			final.AvgRate = float64(final.Bytes) / finalElapsed
		}
		s.lastResult = &final
		s.mu.Unlock()
		if err != nil {
			s.addLog("error", err.Error())
		}
		s.addLog("info", "benchmark finished")
		s.broadcast("state", final)
	}()
	return nil
}

func (s *webState) stop() error {
	s.mu.Lock()
	cancel := s.cancel
	if cancel == nil {
		s.mu.Unlock()
		return fmt.Errorf("no benchmark is running")
	}
	s.mu.Unlock()
	cancel()
	s.addLog("info", "stop requested")
	return nil
}

func (s *webState) adjust(factor float64, label string) error {
	if factor < 0.2 || factor > 3 {
		return fmt.Errorf("factor out of range")
	}
	ramp := activeRamp.Load()
	if ramp == nil {
		return fmt.Errorf("auto ramp is not active")
	}
	ramp.Adjust(factor, label)
	s.addLog("info", fmt.Sprintf("concurrency adjusted (%s)", label))
	return nil
}

func (s *webState) clearLogs() {
	s.mu.Lock()
	s.logs = nil
	s.mu.Unlock()
	s.broadcast("logs", []webLogEntry{})
}

func writeWebJSON(w http.ResponseWriter, status int, v interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func (s *webState) handler() http.Handler {
	mux := http.NewServeMux()
	staticRoot, err := fs.Sub(webStaticFS, "web/static")
	if err != nil {
		panic(err)
	}
	fileServer := http.FileServer(http.FS(staticRoot))

	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "ok", "version": version})
	})

	mux.HandleFunc("/api/status", func(w http.ResponseWriter, r *http.Request) {
		s.mu.Lock()
		snap := s.snapshotLocked()
		s.mu.Unlock()
		writeWebJSON(w, http.StatusOK, snap)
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

		ch := make(chan []byte, 64)
		s.mu.Lock()
		s.subscribers[ch] = struct{}{}
		snap := s.snapshotLocked()
		s.mu.Unlock()
		defer func() {
			s.mu.Lock()
			delete(s.subscribers, ch)
			s.mu.Unlock()
		}()

		initial, _ := json.Marshal(snap)
		_, _ = fmt.Fprintf(w, "event: snapshot\ndata: %s\n\n", initial)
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

	mux.HandleFunc("/api/start", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var cfg guiConfig
		body, _ := io.ReadAll(io.LimitReader(r.Body, 1<<20))
		if len(strings.TrimSpace(string(body))) == 0 {
			s.mu.Lock()
			cfg = s.config
			s.mu.Unlock()
		} else if err := json.Unmarshal(body, &cfg); err != nil {
			writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
			return
		}
		if err := s.start(cfg); err != nil {
			writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
			return
		}
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "started"})
	})

	mux.HandleFunc("/api/stop", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		if err := s.stop(); err != nil {
			writeWebJSON(w, http.StatusConflict, map[string]string{"error": err.Error()})
			return
		}
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "stopping"})
	})

	mux.HandleFunc("/api/adjust", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var req struct {
			Factor float64 `json:"factor"`
			Label  string  `json:"label"`
		}
		if err := json.NewDecoder(io.LimitReader(r.Body, 4096)).Decode(&req); err != nil {
			writeWebJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
			return
		}
		if req.Label == "" {
			req.Label = "manual"
		}
		if err := s.adjust(req.Factor, req.Label); err != nil {
			writeWebJSON(w, http.StatusConflict, map[string]string{"error": err.Error()})
			return
		}
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "adjusted"})
	})

	mux.HandleFunc("/api/logs/clear", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		s.clearLogs()
		writeWebJSON(w, http.StatusOK, map[string]string{"status": "cleared"})
	})

	mux.HandleFunc("/api/export", func(w http.ResponseWriter, r *http.Request) {
		s.mu.Lock()
		snap := s.snapshotLocked()
		s.mu.Unlock()
		format := strings.ToLower(r.URL.Query().Get("format"))
		if format == "csv" {
			w.Header().Set("Content-Type", "text/csv; charset=utf-8")
			w.Header().Set("Content-Disposition", "attachment; filename=webbenchmark-result.csv")
			cw := csv.NewWriter(w)
			_ = cw.Write([]string{"second", "rate_bytes_per_sec"})
			for i, v := range snap.History {
				_ = cw.Write([]string{strconv.Itoa(i + 1), strconv.FormatFloat(v, 'f', 2, 64)})
			}
			cw.Flush()
			return
		}
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.Header().Set("Content-Disposition", "attachment; filename=webbenchmark-result.json")
		_ = json.NewEncoder(w).Encode(snap)
	})

	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			http.NotFound(w, r)
			return
		}
		fileServer.ServeHTTP(w, r)
	})

	return mux
}

func runWebServer(listen string, worker bool, parentPID int) error {
	if !worker {
		return runMultiTaskWebServer(listen, parentPID)
	}
	state := newWebState()
	guiErrorHook = func(msg string) { state.addLog("error", msg) }

	go func() {
		ticker := time.NewTicker(500 * time.Millisecond)
		defer ticker.Stop()
		for range ticker.C {
			if parentPID > 0 && !workerParentAlive(parentPID) {
				os.Exit(0)
			}
			state.mu.Lock()
			running := state.running
			state.mu.Unlock()
			if !running {
				continue
			}
			state.mu.Lock()
			loaded := stats.bytes.Load()
			now := time.Now()
			var rate float64
			if d := now.Sub(state.prevTime).Seconds(); d > 0 && loaded >= state.prevBytes {
				rate = float64(loaded-state.prevBytes) / d
			}
			state.prevBytes, state.prevTime, state.lastRate = loaded, now, rate
			state.history = append(state.history, rate)
			if len(state.history) > 90 {
				state.history = append([]float64(nil), state.history[len(state.history)-90:]...)
			}
			snap := state.snapshotLocked()
			var hit *stopHit
			var cancel context.CancelFunc
			if state.config.Stop.count() > 0 {
				hit = evaluateStopConditions(state.config.Stop, snap, now)
				if hit != nil {
					state.stopReason = hit
					snap.StopReason = hit
					cancel = state.cancel
				}
			}
			state.mu.Unlock()
			state.broadcast("snapshot", snap)
			if hit != nil {
				state.addLog("warn", fmt.Sprintf("stop triggered: %s | %s", hit.Key, hit.Detail))
				if cancel != nil {
					cancel()
				}
			}
		}
	}()

	server := &http.Server{
		Addr:              listen,
		Handler:           state.handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}
	fmt.Fprintf(os.Stderr, "webBenchmark %s worker listening on %s\n", version, listen)
	return server.ListenAndServe()
}

type portReloadRequest struct {
	port int
	resp chan error
}

var portReloadCh = make(chan portReloadRequest, 1)

// requestWebConsolePort 在进程内立即把 Web 控制台切换到新监听端口。
func requestWebConsolePort(port int) error {
	req := portReloadRequest{port: port, resp: make(chan error, 1)}
	select {
	case portReloadCh <- req:
	case <-time.After(3 * time.Second):
		return fmt.Errorf("port reload timed out")
	}
	return <-req.resp
}

func runMultiTaskWebServer(listen string, parentPID int) error {
	manager := newTaskManager(parentPID)
	manager.setRelayListenPort(listen)
	manager.loadPersistedServers()
	manager.ensureAtLeastOne()

	_, portStr, err := net.SplitHostPort(listen)
	if err != nil {
		portStr = "9445"
	}
	basePort, _ := strconv.Atoi(portStr)
	if basePort <= 0 {
		basePort = 9445
	}
	basicSettings.init(basePort, requestWebConsolePort)

	// 授权时长/流量/日期到点后即使没有新的远程请求，也要主动关闭并结束相关测试。
	go func() {
		ticker := time.NewTicker(time.Second)
		defer ticker.Stop()
		for range ticker.C {
			manager.enforceTokenLimits()
		}
	}()

	// 定期探测已添加服务器的在线状态并广播，离线时长分档随之更新。
	go func() {
		ticker := time.NewTicker(15 * time.Second)
		defer ticker.Stop()
		for range ticker.C {
			manager.refreshRelayServers()
		}
	}()

	sigCh := make(chan os.Signal, 1)
	signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)
	go func() {
		<-sigCh
		manager.closeAll()
		os.Exit(0)
	}()

	ln, err := net.Listen("tcp", listen)
	if err != nil {
		return err
	}
	server := &http.Server{
		Handler:           manager.handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}
	fmt.Fprintf(os.Stderr, "webBenchmark %s multi-task web console listening on %s\n", version, listen)
	go func() { _ = server.Serve(ln) }()
	if configuredPort := basicSettings.effectivePort(); configuredPort != basePort {
		go func() { _ = requestWebConsolePort(configuredPort) }()
	}

	// 基础设置修改端口后立即重监听；失败时保留旧监听不中断服务。
	for req := range portReloadCh {
		addr := fmt.Sprintf(":%d", req.port)
		newLn, e := net.Listen("tcp", addr)
		if e != nil {
			req.resp <- e
			continue
		}
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		_ = server.Shutdown(ctx)
		cancel()
		server = &http.Server{
			Handler:           manager.handler(),
			ReadHeaderTimeout: 10 * time.Second,
		}
		ln = newLn
		manager.setRelayListenPort(addr)
		go func() { _ = server.Serve(ln) }()
		fmt.Fprintf(os.Stderr, "webBenchmark %s multi-task web console reloaded on %s\n", version, addr)
		req.resp <- nil
	}
	return nil
}
