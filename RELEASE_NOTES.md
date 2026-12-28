# Release 0.14.3-web / 发布说明

> 本文件可直接用作 GitHub Release 正文；中文在前，English 在后。
> This file is ready to paste as the GitHub Release body — Chinese first, English follows.

---

## 中文

### 发布概览

基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 核心压测引擎的容器化 Web 控制台，支持**六语言（简体中文 / English / 日本語 / Русский / 繁體中文 / Español）与明暗主题**。本版本 `0.14.3` 优化了**条件停止**（移除持续确认选项、默认不启用任何条件），并新增**柠檬闪电图标**。条件停止可按时长、指定时刻、总下载量、进程/整机 CPU、进程/系统内存与失败请求数自动结束压测。解压源码包后可直接 `docker compose up -d` 启动，也可直接拉取 Docker Hub 镜像运行。

- **版本号**：`0.14.3-web`（对应上游 `0.14`）
- **镜像地址**：`wc837/webbenchmark-web:latest`、`wc837/webbenchmark-web:0.14.3`
- **镜像摘要**：`sha256:eb4dcc4dd444fcd2ed169eabb51f9d32657f324d7283d8698dd276a7baf99ecf`
- **许可证**：MIT（见 `LICENSE`）

### 本次新增

| 模块 | 内容 |
| --- | --- |
| 多任务标签页 | 浏览器式标签栏：`+` 以当前配置新建独立子进程并行压测，标签显示状态与实时速率，`×` 自动停止并关闭该任务；任务数不限，配置与仪表盘按标签独立 |
| Web 控制台 | 六语言切换（简中 / 英 / 日 / 俄 / 繁中 / 西，偏好保存在浏览器本地）、配置面板、实时仪表盘、45 秒速率曲线、爬坡步进表、运行日志、JSON/CSV 导出 |
| 明暗主题 | 顶栏一键切换浅色 / 深色模式，卡片、表格、曲线与日志配色同步适配，偏好本地保存 |
| 条件停止 | 支持运行时长、到达指定时刻（浏览器本地时间）、总下载量（GB）、进程 CPU、进程内存（MB）、进程内存 / 系统内存（%）、系统内存使用率（%）、整机 CPU、失败请求数共 9 类阈值；OR 逻辑任一达标即停止，默认不启用任何条件，界面与日志以六语言显示停止原因 |
| 柠檬闪电图标 | 项目新增柠檬闪电 SVG 标识，用于顶栏与浏览器标签页 |
| 后端服务 | `web_server.go` 提供 REST + SSE（每 0.5 秒推送快照与日志）、任务启停、自动爬坡并发微调、日志清空与结果导出 |
| 容器化 | 多阶段 `Dockerfile`（`golang:1.21-alpine` → `alpine:3.20`）、`docker-compose.yml`、`.dockerignore`；非 root 用户运行、内置 CA 证书与时区数据 |
| 上游兼容 | 完整保留原版 CLI、HTTP/1.1·2·3、自动并发爬坡、自定义请求头与分布式 Master/Agent 能力 |
| 文档 | 中英双语 `README.md`、上游完整参考 `README.upstream.md`、本发布说明 |

### 快速开始

**方式一：直接拉取 Docker Hub 镜像**

```bash
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.3
```

浏览器打开 `http://localhost:8080`。

**方式二：解压源码包后用 compose 构建**

```bash
tar -xzf webbenchmark-docker-0.14.3.tar.gz
cd webbenchmark-docker-0.14.3
docker compose up -d --build
```

**方式三：离线加载镜像包**

```bash
docker load -i webbenchmark-web-0.14.3-image.tar
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.3
```

> 压测宿主机上的服务时，目标地址填 `http://host.docker.internal:<端口>/`，或在 `docker run` 中使用 `--network=host`。

### 发布包内容

| 文件 | 说明 |
| --- | --- |
| `webbenchmark-docker-0.14.3.tar.gz` | 完整源码 + 前端 + Docker 配置 + 双语文档（Linux/macOS） |
| `webbenchmark-docker-0.14.3.zip` | 同上（Windows 友好） |
| `webbenchmark-web-0.14.3-image.tar` | `docker save` 导出的离线镜像，可 `docker load` 直接运行 |
| `SHA256SUMS.txt` | 上述文件与文档的 SHA256 校验和 |

校验：

```bash
sha256sum -c SHA256SUMS.txt
```

### 使用须知

- **仅对自有或已获明确授权的目标进行压测**；高并发可能导致目标服务不可用或触发风控。详见 `README.upstream.md` 中的授权及免责声明。
- 容器网络模式（bridge / host）会显著影响可测吞吐上限。
- 详细参数、REST API 与环境变量参见 `README.md`。

### 在 GitHub 上发布

1. 新建仓库（例如 `webbenchmark-web`），将本目录内容推送到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Release 0.14.3-web: six-language web console with light/dark theme"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
2. 进入仓库 **Releases → Draft a new release**，Tag 填 `v0.14.3-web`，标题填 `0.14.3-web — 六语言 Web 压测控制台 · 明暗主题 · 条件停止 / Six-language Web Console with Themes & Stop Conditions`，正文粘贴本 `RELEASE_NOTES.md`。
3. 上传 `webbenchmark-docker-0.14.3.tar.gz`、`webbenchmark-docker-0.14.3.zip`、`SHA256SUMS.txt`（可选附离线镜像 tar）并发布。

命令行方式（已安装并登录 [gh](https://cli.github.com/) 时）：

```bash
gh release create v0.14.3-web \
  --title "0.14.3-web — 六语言 Web 压测控制台 · 明暗主题 · 条件停止 / Six-language Web Console with Themes & Stop Conditions" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.3.tar.gz \
  webbenchmark-docker-0.14.3.zip \
  SHA256SUMS.txt
```

---

## English

### Overview

A containerized Web console built on the [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 core engine, with **six languages (简体中文 / English / 日本語 / Русский / 繁體中文 / Español) and light / dark themes**. Version `0.14.3` refines **Stop Conditions** (removes the hold-time option, all conditions off by default) and adds a **lemon-bolt logo**. Stop Conditions can automatically end a benchmark by duration, clock time, total download, process/system CPU, process/system memory or failed request count. Extract the source archive and run `docker compose up -d`, or pull the ready-made image from Docker Hub.

- **Version**: `0.14.3-web` (upstream `0.14`)
- **Image**: `wc837/webbenchmark-web:latest`, `wc837/webbenchmark-web:0.14.3`
- **Image digest**: `sha256:eb4dcc4dd444fcd2ed169eabb51f9d32657f324d7283d8698dd276a7baf99ecf`
- **License**: MIT (see `LICENSE`)

### What's New

| Component | Details |
| --- | --- |
| Multi-task tabs | Browser-like tab bar: `+` creates an independent worker process with copied config for parallel benchmarking; tabs show status and live rate, `×` stops and closes that task; unlimited tasks, per-tab config and dashboard |
| Web console | Six-language switch (zh / en / ja / ru / zh-TW / es, saved in browser), configuration panel, live dashboard, 45-second throughput chart, ramp-step table, live logs, JSON/CSV export |
| Light / dark theme | One-click theme toggle; cards, tables, chart and log colors adapt automatically and the choice is saved locally |
| Stop conditions | 9 automatic stop thresholds: duration, clock time (browser local time), total download (GB), process CPU, process memory (MB), process/system memory (%), system memory usage (%), system CPU and failed request count; OR logic, none enabled by default, localized stop reason in UI and logs |
| Lemon-bolt logo | Custom lemon + lightning SVG icon used in the top bar and browser tab |
| Web backend | `web_server.go` with REST + SSE (0.5s snapshots & log events), start/stop, concurrency fine-tuning during auto ramp, log clearing, result export |
| Containerization | Multi-stage `Dockerfile` (`golang:1.21-alpine` → `alpine:3.20`), `docker-compose.yml`, `.dockerignore`; non-root user, CA certificates and tzdata included |
| Upstream parity | Full original CLI, HTTP/1.1·2·3, automatic concurrency ramp, custom headers, and distributed Master/Agent support |
| Documentation | Bilingual `README.md`, upstream reference `README.upstream.md`, these release notes |

### Quick Start

**Option 1: Pull from Docker Hub**

```bash
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.3
```

Open `http://localhost:8080` in your browser.

**Option 2: Extract source archive and build with compose**

```bash
tar -xzf webbenchmark-docker-0.14.3.tar.gz
cd webbenchmark-docker-0.14.3
docker compose up -d --build
```

**Option 3: Load the offline image**

```bash
docker load -i webbenchmark-web-0.14.3-image.tar
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.3
```

> To benchmark a service on the host machine, use `http://host.docker.internal:<port>/` as the target, or run the container with `--network=host`.

### Release Assets

| File | Description |
| --- | --- |
| `webbenchmark-docker-0.14.3.tar.gz` | Full source, web UI, Docker files and bilingual docs (Linux/macOS) |
| `webbenchmark-docker-0.14.3.zip` | Same contents (Windows-friendly) |
| `webbenchmark-web-0.14.3-image.tar` | Offline image exported with `docker save` |
| `SHA256SUMS.txt` | SHA256 checksums for all assets and docs |

Verify with:

```bash
sha256sum -c SHA256SUMS.txt
```

### Important Notes

- **Only benchmark systems you own or have explicit permission to test.** High concurrency can saturate a target and trigger protective controls; see the authorization & disclaimer in `README.upstream.md`.
- The container network mode (bridge / host) significantly affects achievable throughput.
- See `README.md` for the full configuration reference, REST API and environment variables.

### Publishing to GitHub

1. Create a new repository (e.g. `webbenchmark-web`) and push this directory to `main`:
   ```bash
   git init
   git add .
   git commit -m "Release 0.14.3-web: six-language web console with light/dark theme"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
2. Go to **Releases → Draft a new release**, set tag `v0.14.3-web`, title `0.14.3-web — Six-language Web Benchmark Console with Themes & Stop Conditions`, and paste this `RELEASE_NOTES.md` as the body.
3. Attach `webbenchmark-docker-0.14.3.tar.gz`, `webbenchmark-docker-0.14.3.zip`, and `SHA256SUMS.txt` (optionally the offline image tar), then publish.

Or via [gh](https://cli.github.com/) CLI:

```bash
gh release create v0.14.3-web \
  --title "0.14.3-web — Six-language Web Benchmark Console with Themes & Stop Conditions" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.3.tar.gz \
  webbenchmark-docker-0.14.3.zip \
  SHA256SUMS.txt
```
