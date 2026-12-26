# WebBenchmark Web Console / WebBenchmark 网页压测控制台

[![Docker Hub](https://img.shields.io/badge/Docker%20Hub-wc837%2Fwebbenchmark--web-blue?logo=docker)](https://hub.docker.com/r/wc837/webbenchmark-web)
[![Version](https://img.shields.io/badge/version-0.14.1-brightgreen)](https://hub.docker.com/r/wc837/webbenchmark-web/tags)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![中文 / English](https://img.shields.io/badge/docs-%E4%B8%AD%E6%96%87%20%2F%20English-orange)](README.md)

> 基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 核心压测引擎构建的容器化 Web 压测工具：带**中英文双语网页前端**、实时指标仪表盘、自动并发爬坡与 REST/SSE 接口。
>
> A containerized web benchmarking console built on the [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 core engine, featuring a **bilingual Chinese / English web UI**, live dashboard, automatic concurrency ramp-up, and REST/SSE APIs.

---

## 目录 / Contents

- [中文说明](#中文说明)
  - [核心特性](#核心特性)
  - [快速开始](#快速开始)
  - [Docker Hub 镜像使用说明](#docker-hub-镜像使用说明)
  - [压测宿主机服务](#压测宿主机服务)
  - [界面与功能说明](#界面与功能说明)
  - [配置项说明](#配置项说明)
  - [REST API](#rest-api)
  - [环境变量与命令行](#环境变量与命令行)
  - [从源码构建](#从源码构建)
  - [注意事项与许可](#注意事项与许可)
- [English Documentation](#english-documentation)
  - [Features](#features)
  - [Quick Start](#quick-start-1)
  - [Docker Hub Image Guide](#docker-hub-image-guide)
  - [Benchmarking the Host Machine](#benchmarking-the-host-machine)
  - [Using the Web UI](#using-the-web-ui)
  - [Configuration Reference](#configuration-reference)
  - [REST API](#rest-api-1)
  - [Environment Variables & CLI](#environment-variables--cli)
  - [Build from Source](#build-from-source)
  - [Notes & License](#notes--license)

---

# 中文说明

## 核心特性

| 特性 | 说明 |
| --- | --- |
| **六语言一键切换** | 右上角切换简体中文 / English / 日本語 / Русский / 繁體中文 / Español，覆盖标题、表单、提示、阶段名、运行状态与日志；语言偏好保存在浏览器本地 |
| **浅色 / 深色主题切换** | 顶栏一键切换明暗主题，卡片、表格、曲线与日志配色同步适配；主题偏好本地保存 |
| **实时运行监控** | 当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、目标 IP、45 秒速率曲线 |
| **系统与进程指标** | 进程 CPU、整机繁忙 CPU、软中断 softirq、内存占用、系统负载 |
| **自动并发爬坡** | 不填线程数时自动从低并发逐级提升，寻找吞吐最高且稳定的并发；自动模式下支持 ± 微调，也可手动指定固定线程数 |
| **完整压测参数** | HTTP/1.1、HTTP/2、HTTP/3(QUIC)、自定义请求头（支持 `Random<N>` 随机值）、POST 与随机载荷、Referer、自定义 IP、订阅地址、随机 X-Forwarded-For、代理头伪造、连接复用、空闲超时、IPv6、接收缓冲、raw 套接字节流模式、协议探测 |
| **任务控制与导出** | 随时开始 / 停止，自动模式支持并发微调，日志清空，测试结果导出为 JSON / CSV |
| **单文件轻量镜像** | 多阶段构建，前端资源通过 `go:embed` 编入二进制，运行镜像基于 Alpine，约 18 MB，非 root 用户运行 |
| **兼容原版能力** | 镜像内二进制完整保留原版 CLI 与分布式 Master / Agent 模式 |

## 快速开始

### 1. 直接运行（Docker Hub 镜像）

```bash
docker run -d --name webbenchmark-web \
  -p 8080:8080 \
  wc837/webbenchmark-web:latest
```

浏览器打开 **http://localhost:8080** 即可使用。

### 2. 使用 docker-compose（推荐）

创建 `docker-compose.yml`：

```yaml
services:
  webbenchmark:
    image: wc837/webbenchmark-web:latest
    container_name: webbenchmark-web
    ports:
      - "8080:8080"
    environment:
      - WB_LISTEN=:8080
      - TZ=Asia/Shanghai
    extra_hosts:
      - "host.docker.internal:host-gateway"
    restart: unless-stopped
```

然后执行：

```bash
docker compose up -d
```

> 建议固定版本标签以保证可复现：`wc837/webbenchmark-web:0.14.1`。

## Docker Hub 镜像使用说明

官方发布镜像托管在 Docker Hub：**[https://hub.docker.com/r/wc837/webbenchmark-web](https://hub.docker.com/r/wc837/webbenchmark-web)**（公开仓库，无需登录即可拉取）。

| 项目 | 值 |
| --- | --- |
| 镜像名 | `wc837/webbenchmark-web` |
| 可用标签 | `latest`（跟随最新发布）、`0.14.1`（固定版本，推荐生产使用） |
| 版本摘要 | `sha256:621538e335580810cd0fb68a2c716f8edf9d2eda2396215c869abd03f7aaf606` |
| 平台架构 | `linux/amd64` |
| 默认入口 | `/usr/local/bin/webbenchmark -web`（Web 控制台） |
| 运行用户 | 非 root（`webbench`，UID 10001） |

### 拉取与启动

```bash
# 1. 拉取镜像（推荐固定版本标签）
docker pull wc837/webbenchmark-web:0.14.1

# 2. 后台启动 Web 控制台
docker run -d --name webbenchmark-web \
  -p 8080:8080 \
  -e TZ=Asia/Shanghai \
  --restart unless-stopped \
  wc837/webbenchmark-web:0.14.1

# 3. 确认服务就绪
curl http://localhost:8080/api/health
```

浏览器打开 **http://localhost:8080**；右上角可切换简体中文 / English / 日本語 / Русский / 繁體中文 / Español，并一键切换浅色 / 深色主题。若 8080 已被占用，把 `-p 8080:8080` 改为 `-p 18080:8080` 并访问 `http://localhost:18080`。

### 常用运维命令

| 操作 | 命令 |
| --- | --- |
| 查看实时日志 | `docker logs -f webbenchmark-web` |
| 停止 / 启动 / 重启 | `docker stop webbenchmark-web` / `docker start webbenchmark-web` / `docker restart webbenchmark-web` |
| 删除容器 | `docker rm -f webbenchmark-web` |
| 升级到最新版本 | `docker pull wc837/webbenchmark-web:latest && docker rm -f webbenchmark-web && docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:latest` |
| 修改监听端口 | `docker run -d --name webbenchmark-web -p 18080:18080 -e WB_LISTEN=:18080 wc837/webbenchmark-web:0.14.1` |
| 以命令行模式运行 | `docker run --rm --network=host --entrypoint="" wc837/webbenchmark-web:0.14.1 /usr/local/bin/webbenchmark -s http://127.0.0.1:8000/ -c 4 -noprobe` |
| 查看全部参数 | `docker run --rm --entrypoint="" wc837/webbenchmark-web:0.14.1 /usr/local/bin/webbenchmark -h` |

### 离线环境部署

无法访问 Docker Hub 时，可从 GitHub Release 下载 `webbenchmark-web-0.14.1-image.tar` 并导入：

```bash
docker load -i webbenchmark-web-0.14.1-image.tar
docker images wc837/webbenchmark-web
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.1
```

### 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| 浏览器打不开页面 | 检查容器是否运行 `docker ps`、端口是否被占用（换 `-p 18080:8080`）、防火墙是否放行 |
| 目标填 `127.0.0.1` 无请求或超时 | 容器内的 `127.0.0.1` 指向容器自身；请改用 `host.docker.internal:<端口>` 或使用 `--network=host`，详见下节 |
| 压测吞吐远低于预期 | bridge 模式有 NAT 开销；改用 `--network=host` 并检查宿主机带宽、ulimit 与 conntrack 上限 |
| 拉取报 `rate limit exceeded` | Docker Hub 匿名拉取限流，执行 `docker login` 后重试，或使用离线镜像包 |
| 需要 HTTPS 访问 | 容器仅提供 HTTP；在前面加 Nginx / Caddy 反向代理并配置 TLS |

## 压测宿主机服务

容器有自己的网络命名空间，目标 URL 写成 `127.0.0.1` 指向的是容器自身，而不是宿主机。压测宿主机上的服务请选择以下任一方式：

| 方式 | 命令示例 | 目标地址写法 | 适用场景 |
| --- | --- | --- | --- |
| `host.docker.internal`（推荐） | `docker run -d -p 8080:8080 --add-host=host.docker.internal:host-gateway wc837/webbenchmark-web:latest` | `http://host.docker.internal:8000/` | Linux / macOS / Windows 通用，隔离性较好 |
| host 网络 | `docker run -d --network=host -e WB_LISTEN=:8080 wc837/webbenchmark-web:latest` | `http://127.0.0.1:8000/` | 追求最大吞吐、避免 NAT 开销；此时无需 `-p` |
| 共享 Docker 网络 | 与目标服务加入同一个自定义网络 | `http://服务名:端口/` | 目标服务也在容器中运行 |

## 界面与功能说明

页面分为左右两栏：

- **左侧：配置面板**
  - 基本参数：目标地址、运行模式（自动爬坡 / 固定线程数）、协议（HTTP/1.1、HTTP/2、HTTP/3）、Referer、自定义目标 IP、请求头、POST 内容
  - 高级选项：随机载荷、随机 X-Forwarded-For、伪造代理头、不复用连接、空闲超时、IPv6、接收缓冲、raw 模式、协议探测、自动爬坡参数
  - 按钮：开始测试、停止、恢复默认；配置自动保存在浏览器本地
- **右侧：实时仪表盘**
  - 顶部状态条：连接状态、运行状态、运行时间、六语言下拉选择与浅色 / 深色主题切换按钮
  - 核心指标卡：当前速率、平均速率、峰值速率、总下载量、完成请求、失败数
  - 实时速率曲线（最近 45 秒）与系统资源指标
  - 自动爬坡步进明细表与运行日志
  - 导出 JSON / CSV、清空日志

## 配置项说明

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| 目标地址 `Target` | 空 | 完整 URL，例如 `http://example.com/` 或 `https://example.com/file.bin` |
| 并发数 `Concurrency` | `0`（自动） | `0` 启用自动爬坡；大于 `0` 时使用固定线程数 |
| 协议 `Protocol` | `http1` | `http1` / `http2` / `http3`（HTTP/3 需目标支持 QUIC） |
| 请求头 `HeadersText` | 空 | 每行一条 `名称: 值`，值支持 `Random16` 等随机串 |
| POST 内容 `PostContent` | 空 | 非空时使用 POST 方法；配合 `RandomPost` 每次请求生成随机内容 |
| 随机载荷大小 `RandomPostSize` | `1024` | 随机 POST 字节数 |
| 空闲超时 `TimeoutSec` | `30` | 秒；`0` 表示不超时 |
| 随机 XFF `XForwardFor` | `true` | 随机化 `X-Forwarded-For` 与 `X-Real-IP` |
| 不复用连接 `NoReuse` | `false` | 每个请求都新建 TCP 连接 |
| 强制 IPv6 `IPv6` | `false` | 默认使用 IPv4 |
| 接收缓冲 `RecvBuf` | `0` | 单连接内核接收缓冲上限（字节），`0` 为内核自动调整 |
| raw 模式 `RawMode` | `false` | 仅测套接字吞吐，不解析状态码（仅 TCP + HTTP/1.1） |
| 协议探测 `NoProbe` | `false` | 启动时先做一次协议能力探测，不污染压测计数 |
| 爬坡步进 `RampStep` | `1.5` | 自动爬坡的并发放大倍数 |
| 爬坡窗口 `RampWindow` | `4` 秒 | 单个测量窗口时长 |
| 爬坡增益 `RampGain` / `RampRefineGain` | `0.1` / `0.03` | 爬升阶段 / 精调阶段的相对增益阈值 |
| 爬坡对决 `RampDuel` | `true` | 定稿前对比当前并发与高一档并发的实测吞吐 |

## REST API

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/health` | 健康检查 |
| `GET` | `/api/status` | 获取当前完整快照（JSON） |
| `GET` | `/api/stream` | SSE 实时事件流，每 0.5 秒推送 `state` 与 `log` 事件 |
| `POST` | `/api/start` | 启动压测，请求体为配置 JSON |
| `POST` | `/api/stop` | 停止当前压测 |
| `POST` | `/api/adjust` | 自动爬坡模式下微调并发，如 `{"factor":1.25,"label":"+25%"}` |
| `POST` | `/api/logs/clear` | 清空日志 |
| `GET` | `/api/export?format=csv` 或 `json` | 导出速率历史 |

示例：

```bash
curl -X POST http://localhost:8080/api/start \
  -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Protocol":"http1"}'

curl -s http://localhost:8080/api/status | jq '{running, nowRate, avgRate, peakRate, requests, failed}'
curl -X POST http://localhost:8080/api/stop
```

## 环境变量与命令行

| 变量 / 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `WB_LISTEN` / `-web-listen` | `:8080` | Web 控制台监听地址 |
| `TZ` | — | 容器时区，如 `Asia/Shanghai` |
| `-web` | 镜像默认 CMD | 启动 Web 控制台 |
| `-h` | — | 查看完整命令行帮助 |

镜像入口为 `/usr/local/bin/webbenchmark`，默认执行 `-web`。也可覆盖命令使用原版 CLI 或分布式模式：

```bash
# 命令行压测
docker run --rm --network=host wc837/webbenchmark-web:latest \
  -s http://127.0.0.1:8000/ -c 4 -noprobe

# 查看全部参数
docker run --rm --entrypoint="" wc837/webbenchmark-web:latest /usr/local/bin/webbenchmark -h
```

## 从源码构建

```bash
git clone https://github.com/maintell/webBenchmark.git
cd webBenchmark
docker build -t webbenchmark-web:latest .
docker compose up -d
```

构建分两阶段：`golang:1.21-alpine` 编译静态二进制，`alpine:3.20` 作为运行环境（含 CA 证书与时区数据，非 root 用户 `webbench` 运行）。

## 注意事项与许可

- **仅对自有或已获明确授权的目标进行压测**。高并发出于性能测试目的，可能使目标服务不可用或触发风控；使用前请阅读[上游授权及免责声明](README.upstream.md)。
- 容器网络模式会显著影响可测得的吞吐上限；压测公网目标时请留意宿主机带宽与 conntrack 限制。
- 分布式 Master / Agent 部署说明见[上游完整文档](README.upstream.md)。
- 本项目基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark)，遵循 **MIT License**（见 `LICENSE`）。

---

# English Documentation

## Features

| Feature | Description |
| --- | --- |
| **Six-language switch** | Choose 简体中文 / English / 日本語 / Русский / 繁體中文 / Español in the top-right corner; every title, label, placeholder, hint, phase name, status badge and log message is localized. Preference is stored in the browser |
| **Light / dark theme** | One-click theme toggle in the top bar; cards, tables, chart and log colors adapt automatically and the choice is saved locally |
| **Live telemetry** | Current / average / peak throughput, total downloaded bytes, completed requests, failures (timeouts and rejections), elapsed time, concurrency and ramp phase, target IPs, and a 45-second throughput chart |
| **System & process metrics** | Process CPU, total busy CPU, softirq, memory usage and system load |
| **Automatic concurrency ramp** | Leave concurrency at 0 to automatically find the highest stable throughput; fine-tune concurrency up/down during auto mode, or set a fixed thread count |
| **Complete benchmark options** | HTTP/1.1, HTTP/2, HTTP/3 (QUIC), custom headers with `Random<N>` values, POST and random payloads, Referer, custom target IPs, subscription URL, randomized X-Forwarded-For, proxy header spoofing, connection reuse, idle timeout, IPv6, receive buffer, raw socket mode, protocol probe |
| **Control & export** | Start / stop at any time, live concurrency adjustment, clear logs, export results to JSON / CSV |
| **Small single-binary image** | Multi-stage build, static assets embedded with `go:embed`, Alpine runtime (~18 MB), non-root user |
| **Original feature parity** | The binary inside the image retains the original CLI and distributed Master / Agent modes |

## Quick Start

### 1. Run the Docker Hub image

```bash
docker run -d --name webbenchmark-web \
  -p 8080:8080 \
  wc837/webbenchmark-web:latest
```

Open **http://localhost:8080** in your browser.

### 2. docker-compose (recommended)

Create `docker-compose.yml`:

```yaml
services:
  webbenchmark:
    image: wc837/webbenchmark-web:latest
    container_name: webbenchmark-web
    ports:
      - "8080:8080"
    environment:
      - WB_LISTEN=:8080
      - TZ=Asia/Shanghai
    extra_hosts:
      - "host.docker.internal:host-gateway"
    restart: unless-stopped
```

Then run:

```bash
docker compose up -d
```

> Pin the version tag for reproducible deployments: `wc837/webbenchmark-web:0.14.1`.

## Docker Hub Image Guide

The official image is published on Docker Hub: **[https://hub.docker.com/r/wc837/webbenchmark-web](https://hub.docker.com/r/wc837/webbenchmark-web)** (public repository, no login required to pull).

| Item | Value |
| --- | --- |
| Image | `wc837/webbenchmark-web` |
| Tags | `latest` (tracks the newest release), `0.14.1` (pinned version, recommended for production) |
| Digest | `sha256:621538e335580810cd0fb68a2c716f8edf9d2eda2396215c869abd03f7aaf606` |
| Platform | `linux/amd64` |
| Default entrypoint | `/usr/local/bin/webbenchmark -web` (web console) |
| Runtime user | non-root (`webbench`, UID 10001) |

### Pull & Run

```bash
# 1. Pull the image (pinned version recommended)
docker pull wc837/webbenchmark-web:0.14.1

# 2. Start the web console in the background
docker run -d --name webbenchmark-web \
  -p 8080:8080 \
  -e TZ=Asia/Shanghai \
  --restart unless-stopped \
  wc837/webbenchmark-web:0.14.1

# 3. Verify readiness
curl http://localhost:8080/api/health
```

Open **http://localhost:8080** in your browser; switch between 简体中文 / English / 日本語 / Русский / 繁體中文 / Español and toggle the light / dark theme in the top-right corner. If port 8080 is taken, use `-p 18080:8080` and visit `http://localhost:18080`.

### Common Operations

| Task | Command |
| --- | --- |
| Follow logs | `docker logs -f webbenchmark-web` |
| Stop / start / restart | `docker stop webbenchmark-web` / `docker start webbenchmark-web` / `docker restart webbenchmark-web` |
| Remove container | `docker rm -f webbenchmark-web` |
| Upgrade to latest | `docker pull wc837/webbenchmark-web:latest && docker rm -f webbenchmark-web && docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:latest` |
| Change listen port | `docker run -d --name webbenchmark-web -p 18080:18080 -e WB_LISTEN=:18080 wc837/webbenchmark-web:0.14.1` |
| Run CLI mode | `docker run --rm --network=host --entrypoint="" wc837/webbenchmark-web:0.14.1 /usr/local/bin/webbenchmark -s http://127.0.0.1:8000/ -c 4 -noprobe` |
| List all flags | `docker run --rm --entrypoint="" wc837/webbenchmark-web:0.14.1 /usr/local/bin/webbenchmark -h` |

### Offline Deployment

When Docker Hub is unreachable, download `webbenchmark-web-0.14.1-image.tar` from the GitHub Release and load it:

```bash
docker load -i webbenchmark-web-0.14.1-image.tar
docker images wc837/webbenchmark-web
docker run -d --name webbenchmark-web -p 8080:8080 wc837/webbenchmark-web:0.14.1
```

### Troubleshooting

| Symptom | Cause & Fix |
| --- | --- |
| Page will not open | Check `docker ps`, verify the port is not in use (try `-p 18080:8080`), and confirm firewall rules |
| Target `127.0.0.1` gets no requests / times out | Inside the container `127.0.0.1` is the container itself; use `host.docker.internal:<port>` or `--network=host` (see below) |
| Throughput far below expected | Bridge mode adds NAT overhead; use `--network=host` and check host bandwidth, ulimit and conntrack limits |
| `rate limit exceeded` on pull | Docker Hub anonymous pull limit; run `docker login` and retry, or use the offline image archive |
| HTTPS access required | The container serves HTTP only; put an Nginx / Caddy reverse proxy with TLS in front |

## Benchmarking the Host Machine

A container has its own network namespace: `127.0.0.1` inside the container refers to the container itself, not the host. To benchmark a service running on the host, choose one of the following:

| Mode | Example command | Target URL | Notes |
| --- | --- | --- | --- |
| `host.docker.internal` (recommended) | `docker run -d -p 8080:8080 --add-host=host.docker.internal:host-gateway wc837/webbenchmark-web:latest` | `http://host.docker.internal:8000/` | Works on Linux / macOS / Windows, keeps isolation |
| Host network | `docker run -d --network=host -e WB_LISTEN=:8080 wc837/webbenchmark-web:latest` | `http://127.0.0.1:8000/` | Maximum throughput, no NAT overhead; omit `-p` |
| Shared Docker network | Attach both containers to the same custom network | `http://service_name:port/` | When the target also runs in a container |

## Using the Web UI

The page has two columns:

- **Left: Configuration**
  - Basic: target URL, mode (auto ramp / fixed threads), protocol (HTTP/1.1, HTTP/2, HTTP/3), Referer, custom target IPs, headers, POST body
  - Advanced: random payload, randomized X-Forwarded-For, proxy header spoofing, no connection reuse, idle timeout, IPv6, receive buffer, raw mode, protocol probe, auto-ramp parameters
  - Actions: Start, Stop, Reset defaults; configuration is auto-saved in browser local storage
- **Right: Live Dashboard**
  - Status bar: connection state, running state, elapsed time, six-language selector and light / dark theme toggle
  - Metric cards: current / average / peak rate, total download, completed requests, failures
  - 45-second throughput chart and system resource gauges
  - Auto-ramp step table and live log stream
  - Export JSON / CSV, clear logs

## Configuration Reference

| Field | Default | Description |
| --- | --- | --- |
| Target | empty | Full URL, e.g. `http://example.com/` or `https://example.com/file.bin` |
| Concurrency | `0` (auto) | `0` enables auto ramp; `> 0` fixes the thread count |
| Protocol | `http1` | `http1` / `http2` / `http3` (HTTP/3 requires QUIC support) |
| Headers | empty | One `Name: Value` per line; values support `Random16` etc. |
| POST content | empty | Uses POST when non-empty; combine with `RandomPost` for unique bodies |
| Random POST size | `1024` | Size of random POST payload in bytes |
| Idle timeout | `30` sec | `0` disables the timeout |
| Random XFF | `true` | Randomize `X-Forwarded-For` and `X-Real-IP` |
| No connection reuse | `false` | Open a new TCP connection per request |
| Force IPv6 | `false` | IPv4 is used by default |
| Receive buffer | `0` | Per-connection kernel receive buffer cap in bytes; `0` = auto-tune |
| Raw mode | `false` | Raw socket throughput only, no status codes (TCP + HTTP/1.1 only) |
| No probe | `false` | Skip startup protocol capability probe |
| Ramp step | `1.5` | Multiplicative concurrency step in auto mode |
| Ramp window | `4` sec | Duration of one measurement window |
| Ramp gain / refine gain | `0.1` / `0.03` | Relative improvement threshold while climbing / refining |
| Ramp duel | `true` | Compare the chosen concurrency with one step above before settling |

## REST API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/status` | Full current snapshot (JSON) |
| `GET` | `/api/stream` | SSE event stream, pushing `state` and `log` events every 0.5s |
| `POST` | `/api/start` | Start a benchmark with a config JSON body |
| `POST` | `/api/stop` | Stop the running benchmark |
| `POST` | `/api/adjust` | Fine-tune concurrency in auto mode, e.g. `{"factor":1.25,"label":"+25%"}` |
| `POST` | `/api/logs/clear` | Clear log entries |
| `GET` | `/api/export?format=csv` or `json` | Export throughput history |

Example:

```bash
curl -X POST http://localhost:8080/api/start \
  -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Protocol":"http1"}'

curl -s http://localhost:8080/api/status | jq '{running, nowRate, avgRate, peakRate, requests, failed}'
curl -X POST http://localhost:8080/api/stop
```

## Environment Variables & CLI

| Variable / Flag | Default | Description |
| --- | --- | --- |
| `WB_LISTEN` / `-web-listen` | `:8080` | Web console listen address |
| `TZ` | — | Container timezone, e.g. `Asia/Shanghai` |
| `-web` | image default CMD | Start the web console |
| `-h` | — | Print full CLI help |

The entrypoint is `/usr/local/bin/webbenchmark` with a default CMD of `-web`. Override the command to use the original CLI or distributed mode:

```bash
# CLI benchmark
docker run --rm --network=host wc837/webbenchmark-web:latest \
  -s http://127.0.0.1:8000/ -c 4 -noprobe

# Full flag list
docker run --rm --entrypoint="" wc837/webbenchmark-web:latest /usr/local/bin/webbenchmark -h
```

## Build from Source

```bash
git clone https://github.com/maintell/webBenchmark.git
cd webBenchmark
docker build -t webbenchmark-web:latest .
docker compose up -d
```

The Dockerfile uses two stages: `golang:1.21-alpine` to build a static binary, and `alpine:3.20` as the runtime (with CA certificates, tzdata, and a non-root `webbench` user).

## Notes & License

- **Only benchmark systems you own or have explicit permission to test.** High concurrency can saturate or disrupt a target and trigger rate-limiting protections; read the [upstream authorization & disclaimer](README.upstream.md) before use.
- The container network mode significantly affects achievable throughput; watch host bandwidth and conntrack limits when testing external targets.
- Distributed Master / Agent deployment is documented in the [upstream reference](README.upstream.md).
- Based on [maintell/webBenchmark](https://github.com/maintell/webBenchmark), licensed under the **MIT License** (see `LICENSE`).
