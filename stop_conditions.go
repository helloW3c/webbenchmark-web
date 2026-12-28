package main

import (
	"fmt"
	"strconv"
	"time"
)

func stopNum(v float64) string {
	return strconv.FormatFloat(v, 'f', -1, 64)
}

// stopConditions 定义全部"条件停止"阈值。
// 每个数值字段为 0 时表示该条件未启用；多个条件同时启用时采用 OR 逻辑，
// 任一达标即自动结束当前压测并保留最终统计结果。
type stopConditions struct {
	MaxDurationSec int     `json:"maxDurationSec"` // 运行时长（秒）
	StopAtEpochMs  int64   `json:"stopAtEpochMs"`  // 到达指定时刻（Unix 毫秒，来自浏览器本地时间）
	StopAtClock    string  `json:"stopAtClock"`    // 仅用于日志展示的本地时刻，如 "18:30"
	MaxDownloadGB  float64 `json:"maxDownloadGB"`  // 总下载量（GB，1 GB = 1024^3 字节）
	MaxProcCPUPct  float64 `json:"maxProcCPUPct"`  // 进程 CPU 占用率（%，多核可超过 100）
	MaxProcMemMB   float64 `json:"maxProcMemMB"`   // 进程内存 RSS（MB）
	MaxProcMemPct  float64 `json:"maxProcMemPct"`  // 进程内存 / 系统总内存（%）
	MaxSysMemPct   float64 `json:"maxSysMemPct"`   // 系统内存使用率（%）
	MaxSysCPUPct   float64 `json:"maxSysCPUPct"`   // 整机 CPU 占用率（%）
	MaxFailed      uint64  `json:"maxFailed"`      // 失败请求数
	HoldSec        float64 `json:"holdSec"`        // CPU / 内存类阈值持续确认秒数（0 = 立即触发）
}

// stopHit 记录本次是由哪个条件触发的停止，供日志和前端国际化展示。
type stopHit struct {
	Key    string `json:"key"`
	Detail string `json:"detail"`
}

func (c stopConditions) count() int {
	n := 0
	if c.MaxDurationSec > 0 {
		n++
	}
	if c.StopAtEpochMs > 0 {
		n++
	}
	if c.MaxDownloadGB > 0 {
		n++
	}
	if c.MaxProcCPUPct > 0 {
		n++
	}
	if c.MaxProcMemMB > 0 {
		n++
	}
	if c.MaxProcMemPct > 0 {
		n++
	}
	if c.MaxSysMemPct > 0 {
		n++
	}
	if c.MaxSysCPUPct > 0 {
		n++
	}
	if c.MaxFailed > 0 {
		n++
	}
	return n
}

func (c stopConditions) validate(now time.Time) error {
	if c.MaxDurationSec < 0 || c.StopAtEpochMs < 0 || c.MaxDownloadGB < 0 ||
		c.MaxProcCPUPct < 0 || c.MaxProcMemMB < 0 || c.MaxProcMemPct < 0 ||
		c.MaxSysMemPct < 0 || c.MaxSysCPUPct < 0 || c.HoldSec < 0 {
		return fmt.Errorf("停止条件阈值不能为负数")
	}
	if c.MaxDurationSec > 30*24*3600 {
		return fmt.Errorf("运行时长上限为 30 天")
	}
	if c.MaxDownloadGB > 1e6 {
		return fmt.Errorf("总下载量阈值过大")
	}
	if c.MaxProcCPUPct > 10000 || c.MaxProcMemPct > 100 || c.MaxSysMemPct > 100 || c.MaxSysCPUPct > 100 {
		return fmt.Errorf("CPU / 内存百分比阈值超出范围")
	}
	if c.HoldSec > 60 {
		return fmt.Errorf("持续确认时长不能超过 60 秒")
	}
	// 允许 5 秒的浏览器与服务端时钟偏差，避免刚好到点时启动被误拒。
	if c.StopAtEpochMs > 0 && c.StopAtEpochMs < now.UnixMilli()-5000 {
		return fmt.Errorf("计划停止时间已过，请重新选择时间")
	}
	return nil
}

// evaluateStopConditions 检查所有启用的停止条件；holds 记录 CPU/内存类条件
// 连续超阈值的起始时刻，用于实现"持续 N 秒才触发"的防抖。
func evaluateStopConditions(c stopConditions, snap webSnapshot, holds map[string]time.Time, now time.Time) *stopHit {
	var hits []stopHit

	// 即时类条件：一旦达标立刻触发。
	if c.MaxDurationSec > 0 && snap.Elapsed >= float64(c.MaxDurationSec) {
		hits = append(hits, stopHit{"duration", fmt.Sprintf("%ds", c.MaxDurationSec)})
	}
	if c.StopAtEpochMs > 0 && now.UnixMilli() >= c.StopAtEpochMs {
		clock := c.StopAtClock
		if clock == "" {
			clock = time.UnixMilli(c.StopAtEpochMs).UTC().Format("15:04")
		}
		hits = append(hits, stopHit{"clock", clock})
	}
	if c.MaxDownloadGB > 0 && float64(snap.Bytes)/float64(uint64(1)<<30) >= c.MaxDownloadGB {
		hits = append(hits, stopHit{"download", stopNum(c.MaxDownloadGB) + " GB"})
	}
	if c.MaxFailed > 0 && snap.Failed >= c.MaxFailed {
		hits = append(hits, stopHit{"failed", fmt.Sprintf("%d", c.MaxFailed)})
	}

	// 持续确认类条件：CPU / 内存存在瞬时抖动，默认 0 秒即立即触发，
	// 设置 HoldSec > 0 后可要求连续超标足够久再停止。
	checkHold := func(key, detail string, over bool) {
		if !over {
			delete(holds, key)
			return
		}
		if c.HoldSec <= 0 {
			hits = append(hits, stopHit{key, detail})
			return
		}
		since, ok := holds[key]
		if !ok {
			holds[key] = now
			return
		}
		if now.Sub(since).Seconds() >= c.HoldSec {
			hits = append(hits, stopHit{key, detail})
		}
	}
	checkHold("procCPU", stopNum(c.MaxProcCPUPct)+"%", c.MaxProcCPUPct > 0 && snap.ProcCPU >= c.MaxProcCPUPct)
	checkHold("procMemMB", stopNum(c.MaxProcMemMB)+" MB", c.MaxProcMemMB > 0 && snap.RSSMB >= c.MaxProcMemMB)
	checkHold("procMemPct", stopNum(c.MaxProcMemPct)+"%", c.MaxProcMemPct > 0 && snap.ProcMemPct >= c.MaxProcMemPct)
	checkHold("sysMemPct", stopNum(c.MaxSysMemPct)+"%", c.MaxSysMemPct > 0 && snap.SysMemPct >= c.MaxSysMemPct)
	checkHold("sysCPU", stopNum(c.MaxSysCPUPct)+"%", c.MaxSysCPUPct > 0 && snap.BusyCPU >= c.MaxSysCPUPct)

	if len(hits) == 0 {
		return nil
	}
	// OR 语义：返回第一个达标条件（按检查顺序，即时类优先）。
	return &hits[0]
}
