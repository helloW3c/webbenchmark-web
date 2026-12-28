package main

import (
	"testing"
	"time"
)

func TestEvaluateStopConditions(t *testing.T) {
	now := time.Unix(1_700_000_000, 0)
	base := webSnapshot{
		Elapsed:    10,
		Bytes:      0,
		Failed:     0,
		ProcCPU:    10,
		RSSMB:      50,
		ProcMemPct: 2,
		SysMemPct:  20,
		BusyCPU:    15,
	}

	cases := []struct {
		name string
		cond stopConditions
		snap webSnapshot
		key  string
	}{
		{"none enabled by default", stopConditions{}, base, ""},
		{"duration not reached", stopConditions{MaxDurationSec: 60}, base, ""},
		{"duration reached", stopConditions{MaxDurationSec: 10}, base, "duration"},
		{"clock not reached", stopConditions{StopAtEpochMs: now.UnixMilli() + 1000}, base, ""},
		{"clock reached", stopConditions{StopAtEpochMs: now.UnixMilli(), StopAtClock: "12:00"}, base, "clock"},
		{"download 1GB", stopConditions{MaxDownloadGB: 1}, func() webSnapshot { s := base; s.Bytes = uint64(1) << 30; return s }(), "download"},
		{"download below", stopConditions{MaxDownloadGB: 1.5}, func() webSnapshot { s := base; s.Bytes = uint64(1) << 30; return s }(), ""},
		{"failed reached", stopConditions{MaxFailed: 5}, func() webSnapshot { s := base; s.Failed = 5; return s }(), "failed"},
		{"procCPU reached", stopConditions{MaxProcCPUPct: 80}, func() webSnapshot { s := base; s.ProcCPU = 80.5; return s }(), "procCPU"},
		{"procMemMB reached", stopConditions{MaxProcMemMB: 512}, func() webSnapshot { s := base; s.RSSMB = 600; return s }(), "procMemMB"},
		{"procMemPct reached", stopConditions{MaxProcMemPct: 10}, func() webSnapshot { s := base; s.ProcMemPct = 12; return s }(), "procMemPct"},
		{"sysMemPct reached", stopConditions{MaxSysMemPct: 85}, func() webSnapshot { s := base; s.SysMemPct = 90; return s }(), "sysMemPct"},
		{"sysCPU reached", stopConditions{MaxSysCPUPct: 90}, func() webSnapshot { s := base; s.BusyCPU = 95; return s }(), "sysCPU"},
		{"OR picks first hit", stopConditions{MaxDurationSec: 10, MaxFailed: 5}, func() webSnapshot { s := base; s.Failed = 9; return s }(), "duration"},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			hit := evaluateStopConditions(tc.cond, tc.snap, now)
			if tc.key == "" {
				if hit != nil {
					t.Fatalf("expected no hit, got %+v", hit)
				}
				return
			}
			if hit == nil || hit.Key != tc.key {
				t.Fatalf("expected key %q, got %+v", tc.key, hit)
			}
		})
	}
}

func TestStopConditionsValidate(t *testing.T) {
	now := time.Unix(1_700_000_000, 0)
	if err := (stopConditions{MaxFailed: 10, MaxDurationSec: 60}).validate(now); err != nil {
		t.Fatalf("valid config rejected: %v", err)
	}
	bad := []stopConditions{
		{MaxDurationSec: -1},
		{MaxSysMemPct: 101},
		{StopAtEpochMs: now.UnixMilli() - 60_000},
	}
	for _, c := range bad {
		if err := c.validate(now); err == nil {
			t.Fatalf("expected validation error for %+v", c)
		}
	}
}
