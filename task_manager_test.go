package main

import (
	"bufio"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"testing"
)

func TestReadAndParseSSEFrame(t *testing.T) {
	input := ": connected\n\nevent: snapshot\ndata: {\"running\":true}\n\n"
	r := bufio.NewReader(strings.NewReader(input))
	frame, err := readSSEFrame(r)
	if err != nil {
		t.Fatalf("readSSEFrame: %v", err)
	}
	event, data := parseSSEFrame(frame)
	if event != "snapshot" || string(data) != `{"running":true}` {
		t.Fatalf("unexpected frame event=%q data=%q", event, string(data))
	}
	if _, err := readSSEFrame(r); err == nil {
		t.Fatalf("expected EOF after last frame")
	}
}

func TestTaskManagerCreateAndDelete(t *testing.T) {
	bin := filepath.Join(t.TempDir(), "webbenchmark-worker")
	if runtime.GOOS == "windows" {
		bin += ".exe"
	}
	build := exec.Command("go", "build", "-o", bin, ".")
	if out, err := build.CombinedOutput(); err != nil {
		t.Fatalf("build test binary: %v\n%s", err, string(out))
	}
	workerBinaryOverride = bin
	defer func() { workerBinaryOverride = "" }()

	m := newTaskManager(os.Getpid())
	defer m.closeAll()

	first, err := m.createTask(defaultGUIConfig(), "")
	if err != nil {
		t.Fatalf("create first task: %v", err)
	}
	second, err := m.createTask(defaultGUIConfig(), "")
	if err != nil {
		t.Fatalf("create second task: %v", err)
	}
	if first.id == second.id || first.port == second.port {
		t.Fatalf("tasks must have distinct id and port: %+v %+v", first, second)
	}
	list := m.list()
	if len(list.Tasks) != 2 || list.Tasks[0].ID != first.id || list.Tasks[1].ID != second.id {
		t.Fatalf("unexpected task list: %+v", list)
	}

	// 通过多任务 API 代理访问子任务状态，确认进程隔离生效。
	rec := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/tasks/"+second.id+"/status", nil)
	m.handler().ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("proxy status code=%d body=%s", rec.Code, rec.Body.String())
	}
	var snap webSnapshot
	if err := json.Unmarshal(rec.Body.Bytes(), &snap); err != nil {
		t.Fatalf("decode snapshot: %v", err)
	}
	if snap.Running {
		t.Fatalf("new task should not be running yet")
	}

	if err := m.deleteTask(first.id); err != nil {
		t.Fatalf("delete first task: %v", err)
	}
	list = m.list()
	if len(list.Tasks) != 1 || list.Tasks[0].ID != second.id {
		t.Fatalf("unexpected task list after delete: %+v", list)
	}
	rec = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodGet, "/api/tasks/"+first.id+"/status", nil)
	m.handler().ServeHTTP(rec, req)
	if rec.Code != http.StatusNotFound {
		t.Fatalf("deleted task should return 404, got %d", rec.Code)
	}

	// 删除最后一个任务后，GET /api/tasks 不应自动补建任务；
	// 并发 ensureAtLeastOne 也只能创建 1 个任务，避免前端出现重复标签。
	if err := m.deleteTask(second.id); err != nil {
		t.Fatalf("delete last task: %v", err)
	}
	rec = httptest.NewRecorder()
	m.handler().ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/tasks", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("list tasks code=%d", rec.Code)
	}
	var payload taskListPayload
	if err := json.Unmarshal(rec.Body.Bytes(), &payload); err != nil {
		t.Fatalf("decode list: %v", err)
	}
	if len(payload.Tasks) != 0 {
		t.Fatalf("empty list should stay empty, got %+v", payload.Tasks)
	}

	var wg sync.WaitGroup
	for i := 0; i < 6; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			m.ensureAtLeastOne()
		}()
	}
	wg.Wait()
	if got := len(m.list().Tasks); got != 1 {
		t.Fatalf("concurrent ensureAtLeastOne created %d tasks, want 1", got)
	}
}
