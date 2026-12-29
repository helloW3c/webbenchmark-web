package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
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
