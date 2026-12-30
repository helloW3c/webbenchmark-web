package main

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestBasicStoreAuthAndRestore(t *testing.T) {
	dir := t.TempDir()
	oldDir, oldName, oldPath := basicConfigDir, basicConfigName, basicConfigPath
	basicConfigDir = filepath.Join(dir, "config")
	basicConfigName = "config-set.json"
	basicConfigPath = filepath.Join(basicConfigDir, basicConfigName)
	defer func() {
		basicConfigDir, basicConfigName, basicConfigPath = oldDir, oldName, oldPath
	}()

	s := &basicStore{sessions: map[string]time.Time{}}
	s.init(8080, nil)
	if !s.authorized(httptest.NewRequest("GET", "/api/tasks", nil)) {
		t.Fatal("no password should allow anonymous access")
	}
	view, err := s.update("secret123", 9090)
	if err != nil {
		t.Fatal(err)
	}
	if view["hasPassword"] != true || view["port"] != 9090 {
		t.Fatalf("unexpected view: %+v", view)
	}
	if _, err := os.Stat(basicConfigPath); err != nil {
		t.Fatalf("config file missing: %v", err)
	}
	if s.authorized(httptest.NewRequest("GET", "/api/tasks", nil)) {
		t.Fatal("anonymous access must be denied when password set")
	}
	if !s.checkPassword("secret123") || s.checkPassword("wrong") {
		t.Fatal("password check failed")
	}
	tok := s.createSession()
	if !s.validSession(tok) {
		t.Fatal("session should be valid")
	}
	r := httptest.NewRequest("GET", "/api/tasks", nil)
	r.Header.Set("X-WebBench-Session", tok)
	if !s.authorized(r) {
		t.Fatal("session should authorize API access")
	}
	remote := httptest.NewRequest("GET", "/api/tasks", nil)
	remote.Header.Set("X-WebBench-Remote", "1")
	rec := httptest.NewRecorder()
	s.authMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(200)
	})).ServeHTTP(rec, remote)
	if rec.Code != 200 {
		t.Fatal("remote dispatch must bypass console login auth")
	}

	// 模拟用户删除 config/config-set.json 忘记密码。
	if err := os.Remove(basicConfigPath); err != nil {
		t.Fatal(err)
	}
	s.reloadFromFile()
	if s.hasPassword() || s.effectivePort() != 8080 || s.validSession(tok) {
		t.Fatalf("deleting config file should reset password, port and sessions: %+v", s.view())
	}
	if _, err := s.update("again", 8081); err != nil {
		t.Fatal(err)
	}
	if err := s.restore(); err != nil {
		t.Fatal(err)
	}
	if s.hasPassword() || s.effectivePort() != 8080 {
		t.Fatal("restore should clear password and custom port")
	}
	if _, err := os.Stat(basicConfigPath); !os.IsNotExist(err) {
		t.Fatalf("restore should delete config file, got %v", err)
	}
}
