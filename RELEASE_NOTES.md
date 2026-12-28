# Release 0.14.4-web / 发布说明

> 本文件可直接用作 GitHub Release 正文；中文在前，English 在后。
> This file is ready to paste as the GitHub Release body — Chinese first, English follows.

---

## 中文

### 发布概览

基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 核心压测引擎的容器化 Web 控制台，支持**六语言（简体中文 / English / 日本語 / Русский / 繁體中文 / Español）与明暗主题**。本版本 `0.14.4` 新增**多任务标签页**：像浏览器一样点击 `+` 即可新建独立任务并行压测，每个任务拥有独立配置、仪表盘、日志与导出，点击 `×` 自动停止并关闭该任务；所有语言同步一致。此前版本已具备条件停止（9 类阈值、默认全不选、OR 逻辑）与柠檬闪电图标。解压源码包后可直接 `docker compose up -d` 启动，也可直接拉取 Docker Hub 镜像运行。

- **版本号**：`0.14.4-web`（对应上游 `0.14`）
- **镜像地址**：`wc837/webbenchmark-web:latest`、`wc837/webbenchmark-web:0.14.4`
- **镜像摘要**：`sha256:30f16b91720884f3e0eb352fc476ba59102bb7d2d5d1920dd6553953ae0f7b7e`
- **许可证**：MIT（见 `LICENSE`）

### 本次新增：多任务标签页

| 模块 | 内容 |
| --- | --- |
| 浏览器式标签栏 | 顶部标签栏展示全部任务；点击 `+` 以当前配置新建任务，点击标签切换其配置与实时仪表盘，标签显示运行状态与实时速率，`×` 自动停止并关闭该任务；顶栏徽章显示当前运行任务总数，任务数不限 |
| 独立进程隔离 | 每个标签由父进程分配独立 loopback 端口并启动独立子进程执行压测，互不干扰；单个任务异常或停止不影响其他任务 |
| 实时事件聚合 | 父进程聚合各任务 SSE 事件流，帧携带 `id: {taskId}`；前端按任务 ID 分发到对应标签的速率曲线、指标卡与日志，切换标签不丢失实时数据 |
| 多任务 REST API | 新增 `GET/POST /api/tasks`、`DELETE /api/tasks/{id}` 与 `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export`；旧端点 `/api/start`、`/api/stop`、`/api/status` 等兼容映射到首个任务 |
| 六语言与主题同步 | 标签栏、新建提示、运行计数、徽章与相关状态文案在简中 / 英 / 日 / 俄 / 繁中 / 西六种语言中同步一致，并适配浅色 / 深色主题 |
| 刷新恢复 | 标签列表与配置保存在浏览器本地，刷新页面后自动恢复并重新订阅各任务实时状态 |

### 既有能力

| 模块 | 内容 |
| --- | --- |
| 六语言切换 | 简体中文 / English / 日本語 / Русский / 繁體中文 / Español 一键切换，覆盖标题、表单、提示、阶段名、运行状态与日志；偏好保存在浏览器本地 |
| 浅色 / 深色主题 | 顶栏一键切换明暗主题，卡片、表格、曲线与日志配色同步适配，偏好本地保存 |
| 实时运行监控 | 当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、目标 IP、45 秒速率曲线、进程 CPU、整机繁忙 CPU、softirq、内存占用与系统负载 |
| 条件停止 | 运行时长、到达指定时刻（浏览器本地时间）、总下载量（GB）、进程 CPU、进程内存（MB）、进程内存 / 系统内存（%）、系统内存使用率（%）、整机 CPU、失败请求数共 9 类阈值；OR 逻辑任一达标即停止，**默认不启用任何条件**，触发原因以六语言显示在日志与横幅中 |
| 柠檬闪电图标 | 柠檬 + 闪电 SVG 标识，用于顶栏与浏览器标签页，明暗主题下均清晰 |
| 自动并发爬坡 | 不填线程数时自动从低并发逐级提升，寻找吞吐最高且稳定的并发；自动模式下支持 ± 微调，也可手动指定固定线程数 |
| 完整压测参数 | HTTP/1.1·2·3(QUIC)、自定义请求头(`Random<N>`)、POST/随机载荷、Referer、自定义 IP、订阅地址、随机 XFF、代理头伪造、连接复用、超时、IPv6、接收缓冲、raw 模式、协议探测 |
| 任务控制与导出 | 随时开始 / 停止，自动模式支持并发微调，日志清空，测试结果导出为 JSON / CSV |
| 容器化与上游兼容 | 多阶段 `Dockerfile`（`golang:1.21-alpine` → `alpine:3.20`）、`docker-compose.yml`、`.dockerignore`；非 root 用户运行，内置 CA 证书与时区数据；完整保留原版 CLI 与分布式 Master / Agent 能力 |
| 文档 | 中英双语 `README.md`、上游完整参考 `README.upstream.md`、本发布说明 |

### 快速开始

**方式一：直接拉取 Docker Hub 镜像**

```bash
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.4
```

浏览器打开 `http://localhost:8080`，点击标签栏 `+` 即可新建并行任务。

**方式二：解压源码包后用 compose 构建**

```bash
tar -xzf webbenchmark-docker-0.14.4.tar.gz
cd webbenchmark-docker-0.14.4
docker compose up -d --build
```

**方式三：离线加载镜像包**

```bash
docker load -i webbenchmark-web-0.14.4-image.tar
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.4
```

> 压测宿主机上的服务时，目标地址填 `http://host.docker.internal:<端口>/`，或在 `docker run` 中使用 `--network=host`。

### 发布包内容

| 文件 | 说明 |
| --- | --- |
| `webbenchmark-docker-0.14.4.tar.gz` | 完整源码 + 前端 + Docker 配置 + 双语文档（Linux/macOS） |
| `webbenchmark-docker-0.14.4.zip` | 同上（Windows 友好） |
| `webbenchmark-web-0.14.4-image.tar` | `docker save` 导出的离线镜像，可 `docker load` 直接运行 |
| `SHA256SUMS.txt` | 上述文件与文档的 SHA256 校验和 |

校验：

```bash
sha256sum -c SHA256SUMS.txt
```

### 使用须知

- **仅对自有或已获明确授权的目标进行压测**；高并发可能导致目标服务不可用或触发风控。详见 `README.upstream.md` 中的授权及免责声明。
- 每个任务运行在独立子进程中，同时运行大量任务会成倍增加 CPU、内存与网络消耗，请结合条件停止与系统资源监控使用。
- 容器网络模式（bridge / host）会显著影响可测吞吐上限。
- 详细参数、REST API 与环境变量参见 `README.md`。

### 在 GitHub 上发布

1. 将本目录推送到 `main` 分支：
   ```bash
   git add .
   git commit -m "Release 0.14.4-web: multi-task tabs with isolated worker processes"
   git push -u origin main
   ```
2. 进入仓库 **Releases → Draft a new release**，Tag 填 `v0.14.4-web`，标题填 `0.14.4-web — 多任务标签页 Web 压测控制台 / Multi-task Web Benchmark Console`，正文粘贴本 `RELEASE_NOTES.md`。
3. 上传 `webbenchmark-docker-0.14.4.tar.gz`、`webbenchmark-docker-0.14.4.zip`、`SHA256SUMS.txt`（可选附离线镜像 tar）并发布。

命令行方式（已安装并登录 [gh](https://cli.github.com/) 时）：

```bash
gh release create v0.14.4-web \
  --title "0.14.4-web — 多任务标签页 Web 压测控制台 / Multi-task Web Benchmark Console" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.4.tar.gz \
  webbenchmark-docker-0.14.4.zip \
  webbenchmark-web-0.14.4-image.tar \
  SHA256SUMS.txt
```

---

## English

### Overview

A containerized Web console built on the [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 core engine, with **six languages (简体中文 / English / 日本語 / Русский / 繁體中文 / Español) and light / dark themes**. Version `0.14.4` introduces **multi-task tabs**: click `+` like in a browser to create an independent parallel benchmark; each task keeps its own configuration, dashboard, logs and export, and clicking `×` stops and closes that task. All six languages are updated consistently. Previous releases already included Stop Conditions (9 thresholds, all off by default, OR logic) and the lemon-bolt logo. Extract the source archive and run `docker compose up -d`, or pull the ready-made image from Docker Hub.

- **Version**: `0.14.4-web` (upstream `0.14`)
- **Image**: `wc837/webbenchmark-web:latest`, `wc837/webbenchmark-web:0.14.4`
- **Image digest**: `sha256:30f16b91720884f3e0eb352fc476ba59102bb7d2d5d1920dd6553953ae0f7b7e`
- **License**: MIT (see `LICENSE`)

### What's New in 0.14.4: Multi-task Tabs

| Component | Details |
| --- | --- |
| Browser-like tab bar | The top tab bar lists all tasks; click `+` to create a new task with the current config, click a tab to switch its config and live dashboard, and click `×` to stop and close that task. Tabs show status and live throughput, the top badge shows the number of running tasks, and there is no task limit |
| Isolated worker processes | The parent process assigns a dedicated loopback port and launches an independent child process per task; tasks never interfere with each other, and stopping or crashing one task does not affect the others |
| Aggregated live events | The parent aggregates SSE streams from all tasks with `id: {taskId}` frames; the frontend dispatches events by task ID to the matching chart, metric cards and logs, so switching tabs never loses live data |
| Multi-task REST API | Adds `GET/POST /api/tasks`, `DELETE /api/tasks/{id}` and `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export`; legacy endpoints (`/api/start`, `/api/stop`, `/api/status`, etc.) remain compatible with the first task |
| Six languages & themes | Tab bar labels, creation hints, running count, badges and status messages are translated consistently across 简体中文 / English / 日本語 / Русский / 繁體中文 / Español and styled for both light and dark themes |
| Reload recovery | The task list and per-task configs are saved in browser local storage; reloading the page restores tabs and re-subscribes to their live streams |

### Existing Capabilities

| Component | Details |
| --- | --- |
| Six-language switch | Choose 简体中文 / English / 日本語 / Русский / 繁體中文 / Español in the top-right corner; every title, label, placeholder, hint, phase name, status badge and log message is localized |
| Light / dark theme | One-click theme toggle in the top bar; cards, tables, chart and log colors adapt automatically |
| Live telemetry | Current / average / peak throughput, total downloaded bytes, completed requests, failures (timeouts and rejections), elapsed time, concurrency and ramp phase, target IPs, 45-second throughput chart, process CPU, total busy CPU, softirq, memory usage and system load |
| Stop conditions | 9 automatic stop thresholds: duration, clock time (browser local time), total download (GB), process CPU, process memory (MB), process/system memory (%), system memory usage (%), system CPU and failed request count; OR logic, **none enabled by default**, localized stop reason in UI and logs |
| Lemon-bolt logo | Custom lemon + lightning SVG icon in the top bar and browser tab, tuned for both themes |
| Automatic concurrency ramp | Leave concurrency at 0 to automatically find the highest stable throughput; fine-tune concurrency up/down during auto mode, or set a fixed thread count |
| Complete benchmark options | HTTP/1.1·2·3 (QUIC), custom headers (`Random<N>`), POST/random payloads, Referer, custom IPs, subscription URL, randomized XFF, proxy spoofing, connection reuse, timeout, IPv6, receive buffer, raw mode, protocol probe |
| Control & export | Start / stop at any time, live concurrency adjustment, clear logs, export results to JSON / CSV |
| Container & upstream parity | Multi-stage `Dockerfile` (`golang:1.21-alpine` → `alpine:3.20`), `docker-compose.yml`, `.dockerignore`; non-root user, CA certificates and tzdata; full original CLI and distributed Master / Agent support |
| Documentation | Bilingual `README.md`, upstream reference `README.upstream.md`, these release notes |

### Quick Start

**Option 1: Pull from Docker Hub**

```bash
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.4
```

Open `http://localhost:8080` in your browser and click `+` in the tab bar to add a parallel task.

**Option 2: Extract source archive and build with compose**

```bash
tar -xzf webbenchmark-docker-0.14.4.tar.gz
cd webbenchmark-docker-0.14.4
docker compose up -d --build
```

**Option 3: Load the offline image**

```bash
docker load -i webbenchmark-web-0.14.4-image.tar
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.4
```

> To benchmark a service on the host machine, use `http://host.docker.internal:<port>/` as the target, or run the container with `--network=host`.

### Release Assets

| File | Description |
| --- | --- |
| `webbenchmark-docker-0.14.4.tar.gz` | Full source, web UI, Docker files and bilingual docs (Linux/macOS) |
| `webbenchmark-docker-0.14.4.zip` | Same contents (Windows-friendly) |
| `webbenchmark-web-0.14.4-image.tar` | Offline image exported with `docker save` |
| `SHA256SUMS.txt` | SHA256 checksums for all assets and docs |

Verify with:

```bash
sha256sum -c SHA256SUMS.txt
```

### Important Notes

- **Only benchmark systems you own or have explicit permission to test.** High concurrency can saturate a target and trigger protective controls; see the authorization & disclaimer in `README.upstream.md`.
- Each task runs in its own child process; running many tasks in parallel multiplies CPU, memory and network usage — combine Stop Conditions with system resource monitoring.
- The container network mode (bridge / host) significantly affects achievable throughput.
- See `README.md` for the full configuration reference, REST API and environment variables.

### Publishing to GitHub

1. Push this directory to `main`:
   ```bash
   git add .
   git commit -m "Release 0.14.4-web: multi-task tabs with isolated worker processes"
   git push -u origin main
   ```
2. Go to **Releases → Draft a new release**, set tag `v0.14.4-web`, title `0.14.4-web — Multi-task Web Benchmark Console`, and paste this `RELEASE_NOTES.md` as the body.
3. Attach `webbenchmark-docker-0.14.4.tar.gz`, `webbenchmark-docker-0.14.4.zip`, and `SHA256SUMS.txt` (optionally the offline image tar), then publish.

Or via [gh](https://cli.github.com/) CLI:

```bash
gh release create v0.14.4-web \
  --title "0.14.4-web — 多任务标签页 Web 压测控制台 / Multi-task Web Benchmark Console" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.4.tar.gz \
  webbenchmark-docker-0.14.4.zip \
  webbenchmark-web-0.14.4-image.tar \
  SHA256SUMS.txt
```
