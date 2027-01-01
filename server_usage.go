package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"sort"
)

// 每台已添加服务器的累计下发下载量与最后在线时间持久化到 config/relay-usage.json。
// 与 relay-servers.json 分开保存，避免前端编辑服务器列表时覆盖统计状态。
var serverUsagePath = "config/relay-usage.json"

type serverUsage struct {
	Host       string `json:"host"`
	BytesUsed  uint64 `json:"bytesUsed"`
	LastSeenMs int64  `json:"lastSeenMs"`
}

type serverUsageFile struct {
	Servers []serverUsage `json:"servers"`
}

func loadServerUsage() map[string]*serverUsage {
	out := make(map[string]*serverUsage)
	data, err := os.ReadFile(serverUsagePath)
	if err != nil {
		return out
	}
	var file serverUsageFile
	if err := json.Unmarshal(data, &file); err != nil {
		return out
	}
	for _, u := range file.Servers {
		if u.Host == "" {
			continue
		}
		v := u
		out[u.Host] = &v
	}
	return out
}

func saveServerUsage(usage map[string]*serverUsage) error {
	items := make([]serverUsage, 0, len(usage))
	for _, u := range usage {
		items = append(items, *u)
	}
	sort.Slice(items, func(i, j int) bool { return items[i].Host < items[j].Host })
	if err := os.MkdirAll(serverConfigDir, 0755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(serverUsageFile{Servers: items}, "", "  ")
	if err != nil {
		return err
	}
	tmp := filepath.Join(serverConfigDir, "."+filepath.Base(serverUsagePath)+".tmp")
	if err := os.WriteFile(tmp, append(data, '\n'), 0600); err != nil {
		return err
	}
	return os.Rename(tmp, serverUsagePath)
}

func clearServerUsageFile() error {
	err := os.Remove(serverUsagePath)
	if os.IsNotExist(err) {
		return nil
	}
	return err
}
