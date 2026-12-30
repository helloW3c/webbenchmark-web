package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
)

// 服务器分享码与备注持久化到工作目录下的 config/relay-servers.json。
// 该目录由 docker-compose.yml 挂载，容器重启后服务器列表与备注仍然保留。
var (
	serverConfigDir  = "config"
	serverConfigName = "relay-servers.json"
	serverConfigPath = "config/relay-servers.json"
)

type serverConfigItem struct {
	Code string `json:"code"`
	Note string `json:"note,omitempty"`
}

type serverConfigFile struct {
	Servers []serverConfigItem `json:"servers"`
}

const maxServerNoteRunes = 60

func normalizeServerNote(note string) string {
	r := []rune(strings.TrimSpace(note))
	if len(r) > maxServerNoteRunes {
		r = r[:maxServerNoteRunes]
	}
	return string(r)
}

func loadServerConfig() []serverConfigItem {
	data, err := os.ReadFile(serverConfigPath)
	if err != nil {
		return nil
	}
	var file serverConfigFile
	if err := json.Unmarshal(data, &file); err != nil {
		return nil
	}
	out := make([]serverConfigItem, 0, len(file.Servers))
	for _, it := range file.Servers {
		code := strings.TrimSpace(it.Code)
		if code == "" {
			continue
		}
		out = append(out, serverConfigItem{Code: code, Note: normalizeServerNote(it.Note)})
	}
	return out
}

func saveServerConfig(items []serverConfigItem) error {
	if err := os.MkdirAll(serverConfigDir, 0755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(serverConfigFile{Servers: items}, "", "  ")
	if err != nil {
		return err
	}
	tmp := filepath.Join(serverConfigDir, "."+serverConfigName+".tmp")
	if err := os.WriteFile(tmp, append(data, '\n'), 0600); err != nil {
		return err
	}
	return os.Rename(tmp, serverConfigPath)
}

func clearServerConfig() error {
	err := os.Remove(serverConfigPath)
	if os.IsNotExist(err) {
		return nil
	}
	return err
}
