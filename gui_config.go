package main

import (
	"fmt"
	"strings"
	"sync"
	"time"
)

// guiErrorHook 由图形界面安装，用于把核心压测过程中的错误实时展示到日志面板。
// 核心压测 goroutine 只做一次非阻塞投递，不等待 UI 线程。
var guiErrorHook func(string)

var (
	probeReportMu sync.RWMutex
	probeReport   string
)

func setProbeReport(s string) {
	probeReportMu.Lock()
	probeReport = s
	probeReportMu.Unlock()
}

func getProbeReport() string {
	probeReportMu.RLock()
	defer probeReportMu.RUnlock()
	return probeReport
}

// guiConfig 保存图形界面里的全部可编辑参数。
type guiConfig struct {
	Target       string
	Referer      string
	CustomIPs    string
	HeadersText  string
	PostContent  string
	SubscribeURL string
	CountryCode  string
	DNSServer    string

	Concurrency    int // 0 表示自动爬坡
	Protocol       string
	RandomPost     bool
	RandomPostSize int
	XForwardFor    bool
	ProxySpoof     bool
	NoReuse        bool
	IPv6           bool
	RawMode        bool
	NoProbe        bool
	DetectLocation bool
	TimeoutSec     int
	RecvBuf        int

	RampStep       float64
	RampGain       float64
	RampRefineGain float64
	RampWindow     int
	RampDuel       bool

	// 条件停止：任一启用的阈值达标即自动结束压测
	Stop stopConditions `json:"stop"`

	// 托盘与窗口行为
	CloseToTray    bool
	StartMinimized bool
	MinimizeToTray bool
	BalloonTips    bool
}

func defaultGUIConfig() guiConfig {
	return guiConfig{
		Concurrency:    0,
		Protocol:       "http1",
		RandomPost:     false,
		RandomPostSize: 1024,
		XForwardFor:    true,
		ProxySpoof:     false,
		NoReuse:        false,
		IPv6:           false,
		RawMode:        false,
		NoProbe:        false,
		DetectLocation: false,
		TimeoutSec:     30,
		RecvBuf:        0,
		CountryCode:    "cn",
		DNSServer:      "8.8.8.8",
		RampStep:       autoStep,
		RampGain:       autoMinGain,
		RampRefineGain: autoRefineGain,
		RampWindow:     int(autoWindow / time.Second),
		RampDuel:       true,
		CloseToTray:    true,
		StartMinimized: false,
		MinimizeToTray: true,
		BalloonTips:    true,
	}
}

// resetRunCounters 在每次开始新一轮压测时清零计数与自动爬坡状态。
func resetRunCounters() {
	stats.requests.Store(0)
	stats.failed.Store(0)
	stats.rawSent.Store(0)
	stats.bytes.Store(0)
	stats.timedOut.Store(0)
	stats.rejected.Store(0)
	errMu.Lock()
	seenError = make(map[string]struct{})
	lastError = ""
	errMu.Unlock()
	autoMu.Lock()
	autoOn = false
	autoLevel = 0
	autoPhase = ""
	autoNote = ""
	autoBest = 0
	autoBestConc = 0
	autoLow = 0
	autoHigh = 0
	autoSteps = nil
	fixedLevel = 0
	interactive = false
	autoMu.Unlock()
	activeRamp.Store(nil)
	targetURL.Store("")
	spoofAnnounce = sync.Once{}
}

// applyGUIConfig 把界面参数写入核心压测使用的全局变量，并做参数校验。
func applyGUIConfig(cfg guiConfig) error {
	*count = cfg.Concurrency
	*targetInput = strings.TrimSpace(cfg.Target)
	*postContent = cfg.PostContent
	*randomPost = cfg.RandomPost
	*randomPostSize = cfg.RandomPostSize
	*referer = strings.TrimSpace(cfg.Referer)
	*detectLocation = cfg.DetectLocation
	*xforwardfor = cfg.XForwardFor
	*proxySpoof = cfg.ProxySpoof
	*xforwardCountry = strings.TrimSpace(cfg.CountryCode)
	*subscribe = strings.TrimSpace(cfg.SubscribeURL)
	*noReuse = cfg.NoReuse
	*requestTimeout = cfg.TimeoutSec
	*forceIPv4 = !cfg.IPv6
	*forceIPv6 = cfg.IPv6
	*protoFlag = cfg.Protocol
	*noProbe = cfg.NoProbe
	*dnsServer = strings.TrimSpace(cfg.DNSServer)
	if *dnsServer == "" {
		*dnsServer = "8.8.8.8"
	}
	*rcvBuf = cfg.RecvBuf
	*rawMode = cfg.RawMode
	*rampStep = cfg.RampStep
	*rampGain = cfg.RampGain
	*rampRefineGain = cfg.RampRefineGain
	*rampWindow = cfg.RampWindow
	*rampDuelFlag = cfg.RampDuel

	customIP = nil
	for _, part := range strings.Split(cfg.CustomIPs, ",") {
		part = strings.TrimSpace(part)
		if part != "" {
			customIP = append(customIP, part)
		}
	}
	headers = nil
	for _, line := range strings.Split(cfg.HeadersText, "\n") {
		line = strings.TrimSpace(line)
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		if err := headers.Set(line); err != nil {
			return fmt.Errorf("请求头格式错误：%w（请使用 名称: 值 的格式）", err)
		}
	}

	if err := validateFlags(); err != nil {
		return fmt.Errorf("参数校验失败：%w", err)
	}
	if cfg.RawMode && cfg.Protocol != "http1" {
		return fmt.Errorf("原始吞吐模式仅支持 HTTP/1.1，请切换协议或关闭该选项")
	}
	if err := cfg.Stop.validate(time.Now()); err != nil {
		return err
	}
	if *subscribe == "" {
		target, err := resolveTarget()
		if err != nil {
			return fmt.Errorf("请先填写目标地址：%w", err)
		}
		if err := validateTarget(target); err != nil {
			return fmt.Errorf("目标地址无效：%w", err)
		}
	}
	resetRunCounters()
	return nil
}

// guiSnapshot 是一次界面刷新的只读快照，所有数据都在 UI 线程外采集完毕。
type guiSnapshot struct {
	Running     bool
	AvgRate     float64
	NowRate     float64
	PeakRate    float64
	Bytes       uint64
	Requests    uint64
	RawSent     uint64
	Failed      uint64
	TimedOut    uint64
	Rejected    uint64
	Elapsed     time.Duration
	Concurrency int
	ModeText    string
	PhaseText   string
	Target      string
	TargetIPs   string
	LastError   string
	ProcCPU     float64
	BusyCPU     float64
	RSSMB       float64
	History     []float64
}

func collectGUISnapshot(running bool, started time.Time, prevBytes uint64, prevTime time.Time, history []float64) guiSnapshot {
	loaded := stats.bytes.Load()
	now := time.Now()
	elapsed := now.Sub(started)
	if elapsed < 0 {
		elapsed = 0
	}
	var avg, nowRate float64
	if elapsed.Seconds() > 0 {
		avg = float64(loaded) / elapsed.Seconds()
	}
	if d := now.Sub(prevTime).Seconds(); d > 0 && loaded >= prevBytes {
		nowRate = float64(loaded-prevBytes) / d
	}

	view := modeSnapshot()
	phaseText := view.phase
	switch view.phase {
	case "climb":
		phaseText = "自动爬坡"
	case "refine":
		phaseText = "精细收敛"
	case "duel":
		phaseText = "峰值对决"
	case "settled":
		phaseText = "已稳定"
	case "fixed":
		phaseText = "固定并发"
	case "manual":
		phaseText = "手动调节"
	}
	if view.note != "" {
		phaseText += "（" + view.note + "）"
	}

	modeText := fmt.Sprintf("固定并发 %d", view.level)
	if view.isAuto {
		if view.phase == "settled" && view.best > 0 {
			modeText = fmt.Sprintf("自动最优 %d 并发（峰值 %s/s）", view.peakAt, readableBytes(view.best))
		} else if view.phase == "refine" && view.high > 0 {
			modeText = fmt.Sprintf("自动收敛 %d..%d（当前 %d）", view.low, view.high, view.level)
		} else {
			modeText = fmt.Sprintf("自动爬坡（当前 %d 并发）", view.level)
		}
	}

	procCPU, rssMB := selfProcess().sample()

	snap := guiSnapshot{
		Running:     running,
		AvgRate:     avg,
		NowRate:     nowRate,
		PeakRate:    maxFloat(history),
		Bytes:       loaded,
		Requests:    stats.requests.Load(),
		RawSent:     stats.rawSent.Load(),
		Failed:      stats.failed.Load(),
		TimedOut:    stats.timedOut.Load(),
		Rejected:    stats.rejected.Load(),
		Elapsed:     elapsed,
		Concurrency: view.level,
		ModeText:    modeText,
		PhaseText:   phaseText,
		Target:      getTargetURL(),
		LastError:   lastErrorMessage(),
		History:     append([]float64(nil), history...),
		RSSMB:       rssMB,
	}
	if procCPU > 0 {
		snap.ProcCPU = procCPU
	}
	return snap
}

func maxFloat(values []float64) float64 {
	var m float64
	for _, v := range values {
		if v > m {
			m = v
		}
	}
	return m
}

// formatElapsed 把运行时长格式化成中文易读形式。
func formatElapsed(d time.Duration) string {
	sec := int(d.Seconds())
	if sec < 60 {
		return fmt.Sprintf("%d 秒", sec)
	}
	if sec < 3600 {
		return fmt.Sprintf("%d 分 %d 秒", sec/60, sec%60)
	}
	return fmt.Sprintf("%d 小时 %d 分", sec/3600, (sec%3600)/60)
}
