# WebBenchmark Web Console / WebBenchmark 网页压测控制台

[![Docker Hub](https://img.shields.io/badge/Docker%20Hub-wc837%2Fwebbenchmark--web-blue?logo=docker)](https://hub.docker.com/r/wc837/webbenchmark-web)
[![Version](https://img.shields.io/badge/version-0.14.15-blue)](https://hub.docker.com/r/wc837/webbenchmark-web/tags)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![中文 / English](https://img.shields.io/badge/docs-%E4%B8%AD%E6%96%87%20%2F%20English-orange)](README.md)

> 基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 核心引擎的容器化 Web 压测工具：**六语言网页前端**、明暗主题、实时指标、自动并发爬坡、条件停止、多分享链接授权限制、登录密码与自定义端口、Base64 分享码、左侧抽屉任务菜单与 REST/SSE 接口。
>
> A containerized web benchmarking console on the [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 core engine: **six-language web UI**, light/dark themes, live telemetry, auto ramp-up, stop conditions, multi-link authorization limits, login password & custom port, Base64 share codes, left drawer task menu and REST/SSE APIs.

---

## 目录 / Contents

- [中文说明](#中文说明)
  - [核心特性](#核心特性)
  - [快速开始](#快速开始)
  - [Docker Hub 镜像使用说明](#docker-hub-镜像使用说明)
  - [压测宿主机服务](#压测宿主机服务)
  - [界面与功能说明](#界面与功能说明)
  - [客户端 / 服务端设置](#客户端--服务端设置)
  - [条件停止](#条件停止)
  - [配置项说明](#配置项说明)
  - [REST API](#rest-api)
  - [环境变量与命令行](#环境变量与命令行)
  - [注意事项与许可](#注意事项与许可)
- [English Documentation](#english-documentation)
  - [Features](#features)
  - [Quick Start](#quick-start-1)
  - [Docker Hub Image Guide](#docker-hub-image-guide)
  - [Benchmarking the Host Machine](#benchmarking-the-host-machine)
  - [Using the Web UI](#using-the-web-ui)
  - [Client & Server Settings](#client--server-settings)
  - [Stop Conditions](#stop-conditions)
  - [Configuration Reference](#configuration-reference)
  - [REST API](#rest-api-1)
  - [Environment Variables & CLI](#environment-variables--cli)
  - [Notes & License](#notes--license)

---

# 中文说明

## 核心特性

| 特性 | 说明 |
| --- | --- |
| **总仪表盘首页** | 打开即汇总所有本机与远程任务的当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、45 秒总速率曲线、进程 CPU、整机繁忙 CPU、softirq、内存占用与系统负载；下方任务表格支持行复选框、「暂停选中 / 暂停所有」、10 / 20 / 50 条每页与上一页 / 下一页，请求数带千分位分隔 |
| **客户端 / 服务端设置与远程下发** | 客户端可输入自定义或随机生成 6 位密码（0-16 位）与端口，生成 `IP:端口:密码` 分享码供复制；服务端一行一个粘贴分享码，在配置面板「目标主机」弹层中勾选本机与多台远程主机（支持全选 / 反选），一键同时下发任务；远程客户端自动新增标签显示实时任务，服务端同步建立远程标签并汇总到总仪表盘 |
| **多任务标签页** | 类浏览器标签栏，点击 `+` 新建独立任务并行压测并复制当前配置；标签按来源标注「本地任务 N」或「远程任务 N」，显示状态与实时速率，`×` 关闭即自动停止该任务；任务数不限 |
| **六语言一键切换** | 右上角切换简体中文 / English / 日本語 / Русский / 繁體中文 / Español，覆盖标题、表单、提示、阶段名、运行状态与日志；语言偏好保存在浏览器本地 |
| **浅色 / 深色主题切换** | 顶栏一键切换明暗主题，卡片、表格、曲线与日志配色同步适配；主题偏好本地保存 |
| **实时运行监控** | 当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、45 秒速率曲线 |
| **系统与进程指标** | 进程 CPU、整机繁忙 CPU、软中断 softirq、内存占用、系统负载 |
| **条件停止** | 按时长、指定时刻、总下载量、进程 CPU、进程内存、进程/系统内存比、系统内存、整机 CPU、失败请求数自动结束压测；默认均不启用 |
| **柠檬闪电图标** | 顶栏与浏览器标签页使用柠檬闪电 SVG 标识，明暗主题下均清晰 |
| **自动并发爬坡** | 不填线程数时自动从低并发逐级提升，寻找吞吐最高且稳定的并发；自动模式下支持 ± 微调，也可手动指定固定线程数 |
| **完整压测参数** | HTTP/1.1·2·3(QUIC)、自定义请求头(`Random<N>`)、POST/随机载荷、Referer、自定义 IP、订阅地址、随机 XFF、代理头伪造、连接复用、超时、IPv6、接收缓冲、raw 模式、协议探测 |
| **任务控制与导出** | 随时开始 / 停止，自动模式支持并发微调，日志清空，测试结果导出为 JSON / CSV |
| **单文件轻量镜像** | 多阶段构建，前端资源通过 `go:embed` 编入二进制，运行镜像基于 Alpine，约 18 MB，非 root 用户运行 |
| **兼容原版能力** | 镜像内二进制完整保留原版 CLI 与分布式 Master / Agent 模式 |

## 快速开始

### 1. 直接运行（Docker Hub 镜像）

```bash
docker run -d --name webbenchmark-web \
  -p 9445:9445 \
  wc837/webbenchmark-web:latest
```

浏览器打开 **http://localhost:9445** 即可使用。

### 2. 使用 docker-compose（推荐）

创建 `docker-compose.yml`：

```yaml
services:
  webbenchmark:
    image: wc837/webbenchmark-web:latest
    container_name: webbenchmark-web
    ports:
      - "9445:9445"
    environment:
      - WB_LISTEN=:9445
      - TZ=Asia/Shanghai
    extra_hosts:
      - "host.docker.internal:host-gateway"
    restart: unless-stopped
```

然后执行：

```bash
docker compose up -d
```

> 建议直接使用 `latest` 标签获取最新发布：`wc837/webbenchmark-web:latest`。

### 0.14.15 更新要点

- **基础设置与登录**：右上角 ⚙ → 左侧「基础设置」可设置登录密码、Web 控制台端口与压测出站网卡（含刷新与测试），保存至 `config/config-set.json`；设置密码后访问全部 API 与 SSE 需登录。忘记密码时删除 `config/config-set.json` 即可清除密码与自定义端口（后端每秒自动检测，无需重启），登录页「忘记密码？」悬浮提示同样说明该方法。
- **Docker 配置文件挂载**：`docker-compose.yml` 已挂载 `./config:/app/config`。首次使用宿主机目录时请确保容器用户（uid 10001）可写：`mkdir -p config && chmod 777 config`。若修改控制台端口，请同步修改 `-p` 或 compose 的端口映射。
- **分享码安全与授权**：复制分享码默认勾选 Base64 编码（无前缀标准 Base64）；服务端设置可直接粘贴明文或 Base64 分享码并即时解析添加。分享链接管理支持多选「批量停止授权」「全部停止授权」，授权限制支持流量、有效时长与日期+时刻三类条件，任一达标即关闭授权并结束测试。
- **界面调整与自适应**：设置页左侧标题 tab 顺序为「基础设置 → 客户端与服务端设置 → 清理缓存」，默认打开基础设置；客户端设置与分享码结果并排铺满、分享链接管理改为紧凑表格、服务端设置改为带备注的表格；全站自适应桌面/平板/手机；顶栏删除重复的 ☰ 按钮，logo 与标题左对齐；任务标签改为左侧抽屉式汉堡菜单（可小三角收起，含总仪表盘、+ 新建任务、多选关闭、关闭所有）；配置面板「目标主机」更名为「客户端」；所有页面底部展示项目版权来源。「清理缓存」新增「一键还原」。

- **无密码分享码修复**：访问密码留空时仅生成 `IP:端口:` 免密分享码，不再自动生成随机 token 覆盖分享码；「分享链接管理」仅管理带 token 或授权限制的链接，列名统一为「分享码」。
- **服务器备注与任务标签增强**：已添加服务器表格支持行内编辑备注（后端持久化至 `config/relay-servers.json`）、全选/反选与批量删除选中；任务标签支持重命名（本地持久化并实时同步总仪表盘），多选支持「开始选中」（仅本地任务）与「暂停选中」（含远程任务、不关闭标签）。
- **默认端口 9445**：Web 控制台默认监听端口、compose 映射与页面示例统一为 `9445`。
- **分享码实时同步与 IP 可编辑**：点击「生成分享码」后底部分享链接管理立即新增或更新对应链接（空密码显示「免密」，同密码复用不重复）；「分享码结果」的本机 IP 可手动编辑（IP/域名，逗号分隔多个），输入后 Base64 / 明文分享码实时刷新并可「恢复自动识别」；识别到内网 IP 时显示提示，建议改为公网 IP 或域名（仅刷新结果区）。清理缓存三按钮各有说明，三项授权限制输入框左右对齐，点击顶栏 Logo 返回首页。
- **服务器下载量、离线时长与分享链接端口**：「已添加服务器」表格新增「已用下载量」列与单行重置用量（持久化至 `config/relay-usage.json`），离线时按 1/5/15/30 分钟与 1/2/5/12/24/48/72 小时分档显示离线时长；「分享链接管理」新增「端口」列，支持每条链接独立对外端口与按请求端口隔离的 token 鉴权（需映射容器额外端口）。
- **压测出站网卡选择与登录页动效**：「基础设置」新增网卡下拉框、刷新网卡、测试网卡与保存设置四个功能位，选中网卡持久化至 `config/config-set.json` 并在底层 `net.Dialer.LocalAddr`（含 HTTP/3 QUIC UDP）绑定出站源 IP；「测试网卡」实际 GET Bing 随机图片并展示状态码/大小/耗时（Bing 域名白名单）。登录页加入柠檬闪电柔和光晕与轻微浮入动效（纯 CSS，尊重系统减少动态效果设置）。
- **安全与 BUG 修复**：修复伪造 `X-WebBench-Remote: 1` 绕过登录访问管理接口的高危漏洞、Bing 图片查询串转义 404、主控异步落盘关闭竞态与繁体中文保存文案；`go vet`、`go test -race` 与 Trivy 扫描全部通过。
- **iOS 风格日期限制与一键清理离线主机**：日期限制点击弹出 iOS UIDatePicker 风格日历（月份网格、今天描边、圆形选中、时/分滚轮、取消/确定），写回 `YYYY-MM-DDTHH:mm`；已添加服务器新增「一键清理离线主机」主操作，以及「批量清理 ▾」下拉中的离线 24h+/72h+/删除全部主机，均带数量提示与二次确认，未知上线时间主机不误入 24h/72h 分档。
- **备注贯穿使用链路与域名/IPv6/HTTPS 分享码**：服务器备注显示在「选择服务器」主机 chip 与「任务总览」远程任务中，格式「备注 IP:端口」；分享码支持域名、`[IPv6]`、可选 `http(s)://` 前缀与 Base64，服务端严格使用码内主机与端口（修复域名映射端口不一致），未写协议时 443 自动 HTTPS，客户端手填带端口/协议地址自动提取不重复拼接。
- **容器与依赖安全升级**：构建镜像升级至 `golang:1.26.12-alpine3.25` → `alpine:3.25.1`（并升级 busybox 至 1.38.0-r13），Go 依赖全量更新（含修复 `CVE-2025-68121` 的 Go 1.26 标准库、`quic-go v0.67.0`、`golang.org/x/crypto v0.62.0` 等）；Trivy 扫描镜像 Critical/High/Medium 均为 0。

## Docker Hub 镜像使用说明

官方发布镜像托管在 Docker Hub：**[https://hub.docker.com/r/wc837/webbenchmark-web](https://hub.docker.com/r/wc837/webbenchmark-web)**（公开仓库，无需登录即可拉取）。

| 项目 | 值 |
| --- | --- |
| 镜像名 | `wc837/webbenchmark-web` |
| 可用标签 | `latest`（跟随最新发布，推荐）、`0.14.15`（固定版本快照） |
| 版本摘要 | `sha256:c7fe6bff2845e90c2cdf6f09373bcca58358dfcf833be9de86d3b9d3a329e9c1` |
| 平台架构 | `linux/amd64` |

### 拉取与启动

```bash
docker pull wc837/webbenchmark-web:latest
docker run -d --name webbenchmark-web \
  -p 9445:9445 -e TZ=Asia/Shanghai --restart unless-stopped \
  wc837/webbenchmark-web:latest
curl http://localhost:9445/api/health
```

浏览器打开 **http://localhost:9445**；右上角可切换简体中文 / English / 日本語 / Русский / 繁體中文 / Español，并一键切换浅色 / 深色主题。若 9445 已被占用，把 `-p 9445:9445` 改为 `-p 19445:9445` 并访问 `http://localhost:19445`。

### 常用运维命令

`docker logs -f webbenchmark-web` 查看日志；`docker stop/start/restart/rm -f webbenchmark-web` 控制容器。

### 离线环境部署

无法访问 Docker Hub 时，可从 GitHub Release 下载 `webbenchmark-web-0.14.15-image.tar` 并导入：

```bash
docker load -i webbenchmark-web-0.14.15-image.tar
docker images wc837/webbenchmark-web
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

### 常见问题

- 目标填 `127.0.0.1` 无请求：容器内指向自身，改用 `host.docker.internal:<端口>` 或 `--network=host`。
- 吞吐偏低：bridge 有 NAT 开销，改用 host 网络并检查带宽、ulimit 与 conntrack。
- 需要 HTTPS：容器仅 HTTP，前置 Nginx / Caddy 反代并配置 TLS。

## 压测宿主机服务

容器有自己的网络命名空间，目标 URL 写成 `127.0.0.1` 指向的是容器自身，而不是宿主机。压测宿主机上的服务请选择以下任一方式：

| 方式 | 命令示例 | 目标地址写法 | 适用场景 |
| --- | --- | --- | --- |
| `host.docker.internal`（推荐） | 加 `--add-host=host.docker.internal:host-gateway` | `http://host.docker.internal:8000/` | Linux / macOS / Windows 通用，隔离性较好 |
| host 网络 | `--network=host`（无需 `-p`） | `http://127.0.0.1:8000/` | 最大吞吐、避免 NAT 开销 |
| 共享 Docker 网络 | 与目标服务加入同一自定义网络 | `http://服务名:端口/` | 目标也在容器中运行 |

## 界面与功能说明

**总仪表盘（首页）**：默认展示所有任务（本机 + 远程）的汇总速率卡、45 秒总速率曲线与总运行指标，向下滚动是任务表格，每行显示主机、任务、状态、目标地址、当前 / 平均 / 峰值速率、总下载量、完成请求、失败（超时/拒绝）、时长、并发 / 阶段、进程 CPU、整机 CPU / softirq、内存 / 系统内存与负载，并提供「查看 / 停止 / 关闭」操作。主机列标明「本地任务」或「远程任务（IP:端口）」，标签标题同样区分「本地任务 N」/「远程任务 N」，请求与失败数以千分位分隔显示。表格首列提供复选框与表头全选，可点击「暂停选中」或「暂停所有」批量停止运行中的任务（保留标签与历史指标）。表格默认每页 20 个任务，可切换 10 / 20 / 50 每页，支持上一页 / 下一页。

**客户端选择**（原「目标主机」）：位于配置面板最上方、目标地址之上，可先选客户端再填测试地址，默认显示「本机」；点击后向下展开多选弹层，包含本机与所有已登记的远程服务器（附在线状态圆点），提供「全选」「反选」与「已选 n / 总 m 台」计数，触发器显示「本机 +N 台」。点击「开始测试」时向所有勾选主机下发同一份配置；远程客户端自动新增任务标签并显示实时数据，服务端同步生成远程标签（`r` 前缀）并在总仪表盘汇总。

**左侧抽屉式任务菜单**：顶栏汉堡按钮与左侧小三角可展开/收起菜单；自上而下为「总仪表盘」→「+ 新建任务」→「任务标签」，最底部为「关闭所有」；任务标签支持多选后「关闭选中」。标签点击切换配置与仪表盘，`×` 自动停止并关闭该任务。每个本机任务由父进程分配独立端口并运行在独立子进程中，配置、指标、曲线、日志与导出互不干扰；切换标签不会中断实时数据，刷新页面后标签列表与配置自动恢复。页面下方分为左右两栏：

- **左侧：配置面板**：目标主机弹层多选、目标地址、并发模式、协议、请求头/POST、高级与爬坡参数、条件停止；高级选项中的「订阅地址」附有格式说明（响应正文为纯文本目标 URL 的 HTTP/HTTPS 链接，每 30 秒刷新）；开始/停止/恢复默认，配置保存在浏览器本地。
- **右侧：实时仪表盘**：连接与运行状态、六语言与主题切换、速率指标卡、实时速率曲线、系统资源、爬坡明细、日志与 JSON/CSV 导出。

**速率曲线刷新速率**：两条实时速率曲线（任务页与总仪表盘）共用同一个下拉选择，共 7 档：最近 45 秒·每 0.5 秒采样、90 秒·1 秒、180 秒·2 秒、270 秒·3 秒、450 秒·5 秒、900 秒·10 秒、1350 秒·15 秒。后端基础采样恒为 0.5 秒，前端按所选间隔分组聚合为恒定 90 个曲线点并据此节流重绘，档位保存在浏览器本地。

## 客户端 / 服务端设置

点击右上角 ⚙ 打开设置页：

- **客户端设置（0.14.11 修复，0.14.12 增加独立端口）**：点击「生成分享码」后「分享链接管理」必定实时出现对应链接记录（无密码时生成显示为「免密」的链接，同密码复用不重复）；输入 0-16 位访问密码（留空表示不校验；点击「随机生成 6 位」自动生成）与对外端口（默认当前 Web 控制台监听端口；若填写其他端口，后端会额外监听该端口，需确保容器已映射该端口）。还可勾选**流量限制**（GB）、**时间限制**（授权有效分钟数）与**日期限制**（日期 + 具体时刻，服务器本地时间）：生成/新增链接时生效，多个条件同时启用时**任一达标即关闭该链接授权并结束测试**。点击「生成分享码」后，底部显示可手动编辑的本机 IP（识别到内网 IP 时给出提示）、端口、密码与每条 `IP:端口:密码` 分享码，默认勾选 **Base64 编码**以避免明文暴露服务器信息，可切换明文并一键复制。
- **分享链接管理（表格框）**：可分享多个 token，每条链接独立统计。表格显示 token、端口（可行内编辑，按端口独立监听并隔离鉴权）、状态（生效中 / 已停用 / 流量用尽 / 已到期）、流量限制、时间限制、已用流量与剩余量，并提供首列多选「批量停止授权」「全部停止授权」，以及复制、编辑、启用/停用、重新授权（清零用量并重新计时）与删除操作；支持同一 `IP:端口` 下存在多条链接，服务端可分别添加并在「客户端」弹层中分别勾选。
- **服务端设置**：将明文或 Base64 分享码一行一个粘贴，输入时即时解析添加（也可点击「提交服务器」）；后端校验格式并检测在线状态，随后自动出现在配置面板的「客户端」弹层中。「已添加服务器」表格展示在线状态、离线时长分档、备注与累计「已用下载量」（支持单行重置用量）及全选/反选/批量删除。
- **基础设置**：设置登录密码（0–64 位）、Web 控制台端口（1–65535）与压测出站网卡，保存至 `config/config-set.json` 并立即重监听；设置密码后进入界面需登录，登录页「忘记密码？」悬浮说明指导删除该文件清除密码、自定义端口与网卡选择。网卡区包含下拉框、刷新网卡、测试网卡（GET Bing 随机图片验证连通性）与保存设置，并提示多网卡选错可能导致压测无法运行。
- **清理缓存**：「一键清理日志」「一键清理所有缓存」（不影响运行中的任务）与「一键还原」（删除 config 设置、密码、自定义端口及全部缓存/临时文件）。
- **版权信息**：所有页面底部标明本项目源于 `https://github.com/helloW3c/webbenchmark-web` 与 `https://github.com/maintell/webBenchmark`。


> 远程下发请求会携带 `X-WebBench-Remote: 1` 与 `X-WebBench-Token: <密码>`；任一条生效中的链接 token 匹配即放行，已停用、到期或流量耗尽的 token 返回 401。链接达到限制时后端自动停止该链接下发的全部测试（保留任务标签与历史数据）。容器部署时请确保分享码中的 IP:端口在对方网络可达（必要时使用 `--network=host` 或映射额外端口）。

## 条件停止

配置面板「条件停止」可勾选任意组合的自动停止阈值，**多个条件同时启用时任一达标即停止并结束测试**（不勾选则不启用）。触发后日志记录原因，仪表盘显示停止原因横幅，最终结果仍可导出 JSON / CSV。

| 条件 | 字段 | 说明 |
| --- | --- | --- |
| 运行时长 | `MaxDurationSec` | 秒 |
| 到达指定时间 | `StopAtEpochMs` / `StopAtClock` | 浏览器本地时间的 Unix 毫秒；所选时刻已过时自动顺延次日 |
| 总下载量 | `MaxDownloadGB` | GB（1 GB = 1024³ 字节） |
| 进程 CPU | `MaxProcCPUPct` | 进程 CPU 占比（%），多核可超过 100 |
| 进程内存 | `MaxProcMemMB` | 进程 RSS（MB） |
| 进程内存 / 系统内存 | `MaxProcMemPct` | 进程 RSS 占系统总内存百分比（%） |
| 系统内存使用率 | `MaxSysMemPct` | 系统内存已用百分比（%） |
| 整机 CPU | `MaxSysCPUPct` | 整机繁忙 CPU 百分比（%） |
| 失败请求数 | `MaxFailed` | 累计失败请求数 |

所有条件默认均不勾选，任一达标立即触发。

```bash
curl -X POST http://localhost:9445/api/start -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Stop":{"MaxDurationSec":300,"MaxDownloadGB":2,"MaxFailed":100}}'
```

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
| `GET` / `POST` | `/api/relay/client` | 读取 / 设置客户端密码与端口，返回本机 IP、端口与分享码列表 |
| `GET` / `POST` | `/api/relay/servers` | 读取 / 提交服务端分享码列表（一行一个，返回在线状态与错误行） |
| `GET` / `POST` | `/api/relay/tokens` | 读取 / 管理分享链接；`POST` 支持 `create` / `update` / `reset` / `delete`，可设 `limitGB`、`maxGB`、`limitMinutes`、`maxMinutes`、`enabled` |
| `POST` | `/api/cache/clear` | `{"scope":"logs"}` 清日志；`{"scope":"all"}` 额外清空后端服务器列表，配合前端本地数据清理还原初始状态 |
| `POST` | `/api/relay/dispatch` | 向勾选的远程主机下发 `{"hosts":["IP:端口:密码"],"config":{...}}` 并创建本地代理任务 |
| `GET` | `/api/tasks` | 任务列表；`POST` 新建任务（请求体为配置 JSON，返回 `id`） |
| `DELETE` | `/api/tasks/{id}` | 停止并删除指定任务 |
| `ANY` | `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export` | 单任务操作与导出；`/api/stream` 事件带 `id: {id}` 区分任务 |
| `GET` | `/api/status` | 获取当前完整快照（JSON） |
| `GET` | `/api/stream` | SSE 实时事件流，每 0.5 秒推送 `state` / `snapshot` 与 `log` 事件，并推送 `tasks`、`tokens`、`remote` 事件 |
| `POST` | `/api/start` | 启动压测，请求体为配置 JSON |
| `POST` | `/api/stop` | 停止当前压测 |
| `POST` | `/api/adjust` | 自动爬坡模式下微调并发，如 `{"factor":1.25,"label":"+25%"}` |
| `POST` | `/api/logs/clear` | 清空日志 |
| `GET` | `/api/export?format=csv` 或 `json` | 导出速率历史 |

示例：

```bash
curl -X POST http://localhost:9445/api/start \
  -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Protocol":"http1"}'

curl -s http://localhost:9445/api/status | jq '{running, stopReason, bytes, failed}'

# 多任务：新建任务并对 t2 启动压测
curl -X POST http://localhost:9445/api/tasks
curl -X POST http://localhost:9445/api/tasks/t2/start -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"NoProbe":true}'
```

## 环境变量与命令行

| 变量 / 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `WB_LISTEN` / `-web-listen` | `:9445` | Web 控制台监听地址 |
| `TZ` | — | 容器时区，如 `Asia/Shanghai` |
| `-web` | 镜像默认 CMD | 启动 Web 控制台 |
| `-h` | — | 查看完整命令行帮助 |

镜像入口为 `/usr/local/bin/webbenchmark`，默认执行 `-web`；覆盖命令即可使用原版 CLI 或分布式模式。

## 注意事项与许可

- **仅对自有或已获授权的目标压测**；高并发可能使服务不可用或触发风控，详见[上游免责声明](README.upstream.md)。
- 网络模式影响吞吐上限；压测公网目标时留意宿主机带宽与 conntrack。
- 分布式 Master / Agent 见[上游文档](README.upstream.md)；本项目基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark)，遵循 **MIT License**。
- 完整需求规格、交互规则、接口契约与验收标准见[需求规格说明书](REQUIREMENTS.md)。

---

# English Documentation

## Features

| Feature | Description |
| --- | --- |
| **Overview dashboard (home)** | Opens by default with aggregate current / average / peak throughput, total download, completed requests, failures (timeouts & rejections), elapsed time, concurrency and ramp phase, 45-second aggregate throughput chart, process CPU, whole-system busy CPU, softirq, memory usage and system load across all local and remote tasks; task table below has row checkboxes, Stop selected / Stop all actions, thousands-separated request counts, and 10 / 20 / 50 rows per page with previous / next navigation |
| **Client / server setup & remote dispatch** | Client enters a custom or randomly generated 6-digit password (0-16 chars) plus a port, then generates a copyable `IP:port:password` share code; server pastes one share code per line, picks local and multiple remote hosts in the **Target hosts** pop-up inside the config panel (Select all / Invert) and dispatches the same config at once; remote clients automatically add a live task tab, while the server mirrors it and aggregates metrics in the overview |
| **Multi-task tabs** | Browser-like tab bar: click `+` to create an independent parallel benchmark with copied settings; tabs are labeled "Local task N" or "Remote task N", show status and live rate, and `×` stops and closes that task; unlimited tasks |
| **Six-language switch** | Choose 简体中文 / English / 日本語 / Русский / 繁體中文 / Español in the top-right corner; every title, label, placeholder, hint, phase name, status badge and log message is localized. Preference is stored in the browser |
| **Light / dark theme** | One-click theme toggle in the top bar; cards, tables, chart and log colors adapt automatically and the choice is saved locally |
| **Live telemetry** | Current / average / peak throughput, total downloaded bytes, completed requests, failures (timeouts and rejections), elapsed time, concurrency and ramp phase, target IPs, and a 45-second throughput chart |
| **System & process metrics** | Process CPU, total busy CPU, softirq, memory usage and system load |
| **Stop conditions** | Auto-stop by duration, clock time, total download, process CPU/memory, process-to-system memory ratio, system memory, system CPU or failed request count; none enabled by default |
| **Lemon-bolt logo** | Custom lemon + lightning SVG icon in the top bar and browser tab, tuned for both themes |
| **Automatic concurrency ramp** | Leave concurrency at 0 to automatically find the highest stable throughput; fine-tune concurrency up/down during auto mode, or set a fixed thread count |
| **Complete benchmark options** | HTTP/1.1·2·3 (QUIC), custom headers (`Random<N>`), POST/random payloads, Referer, custom IPs, subscription URL, randomized XFF, proxy spoofing, connection reuse, timeout, IPv6, receive buffer, raw mode, protocol probe |
| **Control & export** | Start / stop at any time, live concurrency adjustment, clear logs, export results to JSON / CSV |
| **Small single-binary image** | Multi-stage build, static assets embedded with `go:embed`, Alpine runtime (~18 MB), non-root user |
| **Original feature parity** | The binary inside the image retains the original CLI and distributed Master / Agent modes |

## Quick Start

### 1. Run the Docker Hub image

```bash
docker run -d --name webbenchmark-web \
  -p 9445:9445 \
  wc837/webbenchmark-web:latest
```

Open **http://localhost:9445** in your browser.

### 2. docker-compose (recommended)

Create `docker-compose.yml`:

```yaml
services:
  webbenchmark:
    image: wc837/webbenchmark-web:latest
    container_name: webbenchmark-web
    ports:
      - "9445:9445"
    environment:
      - WB_LISTEN=:9445
      - TZ=Asia/Shanghai
    extra_hosts:
      - "host.docker.internal:host-gateway"
    restart: unless-stopped
```

Then run:

```bash
docker compose up -d
```

> Use the `latest` tag for the newest release: `wc837/webbenchmark-web:latest`.

### 0.14.15 Highlights

- **Basic Settings & login**: ⚙ → **Basic Settings** sets a login password and web console port, persisted in `config/config-set.json`. With a password set, all APIs and SSE require login. Delete `config/config-set.json` to clear both password and custom port (watched every second, no restart needed); the login page's **Forgot password?** hover tooltip explains this.
- **Docker config mount**: `docker-compose.yml` mounts `./config:/app/config`. On first run make the host directory writable by the container user (uid 10001): `mkdir -p config && chmod 777 config`. When changing the console port, update `-p` / compose port mapping accordingly.
- **Share-code privacy & authorization**: share-code copying defaults to prefix-free standard Base64; server settings accept plain and Base64 codes mixed and parse them as you type. The share-link table supports multi-select **Revoke selected** / **Revoke all**; authorization limits support traffic, validity duration and date+time, with any one closing the link and ending its tests.
- **UI changes & responsiveness**: settings sidebar order is **Basic Settings → Client & Server Settings → Clear Cache** (Basic Settings by default); client settings and share-code result sit side by side filling the width, share-link management uses a compact table, server settings becomes a table with notes; responsive across desktop/tablet/mobile; the duplicate hamburger button is removed and the logo/title stay on the left; task tabs become a collapsible left drawer (Overview Dashboard, + New Task, multi-select close, Close all); "Target hosts" is renamed to **Clients**; every page footer credits the upstream projects. **Clear Cache** adds **One-click restore**.

- **Password-less share-code fix**: leaving the access password empty now generates only the password-less `IP:port:` share code without creating a random token that overrides it; share-link management covers token/limit-authorized links only, with the column renamed to **Share code**.
- **Server notes & task-tab enhancements**: the saved-server table supports inline note editing (persisted in `config/relay-servers.json`), select all / invert and batch delete; task tabs support renaming (persisted locally and synced live to the overview) and multi-select **Start selected** (local tasks only) / **Pause selected** (including remote tasks, without closing tabs).
- **Default port 9445**: web console default listen port, compose mapping and examples now use `9445`.
- **Live share-link sync & editable IP**: clicking "Generate share code" immediately creates or updates the row in **Share link management** (an empty password shows **No password**, duplicate passwords reuse the row); the local IP in **Share code result** is editable (IP/domain, comma-separated), refreshing the Base64/plain share code live with a **Use auto-detected** button; a private-IP hint advises switching to a public IP or domain (result box only). Each clear-cache button explains its scope, all three authorization limit inputs are aligned, and the top-bar logo returns to the overview.
- **Server usage, offline buckets & per-link ports**: the **Saved servers** table adds a **Downloaded** column with a per-row reset (persisted in `config/relay-usage.json`) and bucketed offline duration (1/5/15/30 minutes, 1/2/5/12/24/48/72 hours); **Share link management** adds a **Port** column so each link can listen on its own external port with request-port-isolated token authentication (map the extra port in Docker).
- **Outbound interface selection & login motion**: Basic Settings adds an interface dropdown, **Refresh interfaces**, **Test interface** and **Save settings**; the selected NIC is persisted in `config/config-set.json` and bound as the outbound source IP at the `net.Dialer.LocalAddr` layer (including HTTP/3 QUIC UDP). **Test interface** downloads a real Bing random image and reports status, size and elapsed time (Bing-host-only allowlist). The login page gains a gentle lemon-bolt aura and subtle CSS entrance motion honoring `prefers-reduced-motion`.
- **Security & bug fixes**: fixed the high-severity `X-WebBench-Remote: 1` admin auth bypass, Bing image query-string escaping 404, master async persistence shutdown race and Traditional Chinese save label; `go vet`, `go test -race` and Trivy scans all pass.
- **iOS-style date picker & one-click offline host cleanup**: the date limit opens an iOS UIDatePicker-style sheet (month grid, today outline, circular selection, hour/minute wheels, Cancel / OK) and writes `YYYY-MM-DDTHH:mm`; Added servers gains a primary **Purge offline hosts** action plus a **Batch clean ▾** menu for offline 24h+/72h+ and Delete all, all with live counts and confirmation, while never-online hosts are excluded from the 24h/72h buckets.
- **Server notes & domain/IPv6/HTTPS share codes**: server notes appear in host-selector chips and overview remote task rows as "NOTE IP:PORT"; share codes support domains, bracketed `[IPv6]`, optional `http(s)://` prefixes and Base64, with the server strictly honoring the code host/port (fixing domain-mapped port mismatches), auto-HTTPS on port 443 and port/scheme extraction without duplication on the client.
- **Container & dependency security upgrade**: build base updated to `golang:1.26.12-alpine3.25` → `alpine:3.25.1` (with busybox upgraded to 1.38.0-r13); all Go dependencies upgraded (including the Go 1.26 stdlib fixing `CVE-2025-68121`, `quic-go v0.67.0`, `golang.org/x/crypto v0.62.0`). Trivy reports 0 Critical, 0 High and 0 Medium vulnerabilities.

## Docker Hub Image Guide

The official image is published on Docker Hub: **[https://hub.docker.com/r/wc837/webbenchmark-web](https://hub.docker.com/r/wc837/webbenchmark-web)** (public repository, no login required to pull).

| Item | Value |
| --- | --- |
| Image | `wc837/webbenchmark-web` |
| Tags | `latest` (tracks the newest release, recommended), `0.14.15` (pinned snapshot) |
| Digest | `sha256:c7fe6bff2845e90c2cdf6f09373bcca58358dfcf833be9de86d3b9d3a329e9c1` |
| Platform | `linux/amd64` |

### Pull & Run

```bash
docker pull wc837/webbenchmark-web:latest
docker run -d --name webbenchmark-web \
  -p 9445:9445 -e TZ=Asia/Shanghai --restart unless-stopped \
  wc837/webbenchmark-web:latest
curl http://localhost:9445/api/health
```

Open **http://localhost:9445** in your browser; switch between 简体中文 / English / 日本語 / Русский / 繁體中文 / Español and toggle the light / dark theme in the top-right corner. If port 9445 is taken, use `-p 19445:9445` and visit `http://localhost:19445`.

### Common Operations

`docker logs -f webbenchmark-web` follows logs; `docker stop/start/restart/rm -f webbenchmark-web` controls the container.

### Offline Deployment

When Docker Hub is unreachable, download `webbenchmark-web-0.14.15-image.tar` from the GitHub Release and load it:

```bash
docker load -i webbenchmark-web-0.14.15-image.tar
docker images wc837/webbenchmark-web
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

### Troubleshooting

- Target `127.0.0.1` times out: inside the container it is the container itself; use `host.docker.internal:<port>` or `--network=host`.
- Low throughput: bridge adds NAT overhead; try host networking and check bandwidth, ulimit and conntrack.
- HTTPS needed: the container serves HTTP only; put Nginx / Caddy with TLS in front.

## Benchmarking the Host Machine

A container has its own network namespace: `127.0.0.1` inside the container refers to the container itself, not the host. To benchmark a service running on the host, choose one of the following:

| Mode | Example command | Target URL | Notes |
| --- | --- | --- | --- |
| `host.docker.internal` (recommended) | Add `--add-host=host.docker.internal:host-gateway` | `http://host.docker.internal:8000/` | Works on Linux / macOS / Windows, keeps isolation |
| Host network | `--network=host` (omit `-p`) | `http://127.0.0.1:8000/` | Maximum throughput, no NAT overhead |
| Shared Docker network | Attach both containers to the same custom network | `http://service_name:port/` | When the target also runs in a container |

## Using the Web UI

**Overview dashboard (home)**: opens by default with aggregate rate cards, a 45-second aggregate throughput chart and aggregate system metrics for all local and remote tasks. Below is a task table showing host, task, status, target, current / average / peak rate, total download, completed requests, failures (timeout/rejected), elapsed time, concurrency / phase, process CPU, system CPU / softirq, memory / system memory and load, plus Open / Stop / Close actions. The host column shows "Local task" or "Remote task (IP:port)", tab titles use "Local task N" / "Remote task N", and request/failure counts use thousands separators. The first column has checkboxes plus a header select-all, with **Stop selected** and **Stop all** buttons to batch-stop running tasks while keeping their tabs and history. It defaults to 20 tasks per page, with 10 / 20 / 50 options and Previous / Next buttons.

**Client selection** (formerly "Target hosts"): at the very top of the configuration panel, above **Target URL**, so you pick clients first and fill in the test address afterwards; displaying "Local" by default; clicking it opens a downward pop-up with Local and every registered remote server (with online indicators), Select all / Invert buttons and an "n / m selected" counter, while the trigger shows "Local +N". Clicking **Start** dispatches the same config to every checked host; remote clients automatically add a live task tab and the server mirrors it (`r`-prefixed) in both the tab bar and the overview dashboard.

**Left drawer task menu**: a hamburger button in the top bar and a small triangle collapse/expand the left drawer; from top to bottom it has Overview Dashboard, + New Task, task tabs, and Close all at the bottom. Task tabs support multi-select and Close selected; `×` stops and closes a task. Each local task gets its own loopback port and runs in an isolated child process, with independent config, metrics, chart, logs and export; switching tabs never interrupts live data, and reloading restores the tab list and configs. Below it are two columns:

- **Left: Configuration**: target hosts pop-up, target, mode, protocol, headers/POST, advanced & ramp parameters, stop conditions; the Subscription URL field under Advanced includes a format hint (an HTTP/HTTPS link whose plain-text response body is a single target URL, refreshed every 30s); start/stop/reset, auto-saved in browser local storage.
- **Right: Live Dashboard**: connection & run status, language & theme switch, rate cards, live rate chart, system metrics, ramp table, logs and JSON/CSV export.

**Chart refresh rate**: both live rate charts (task view and overview dashboard) share one selector with 7 presets: last 45s / 0.5s, 90s / 1s, 180s / 2s, 270s / 3s, 450s / 5s, 900s / 10s and 1350s / 15s. Backend sampling stays at 0.5s; the frontend aggregates into a constant 90 points and throttles redraws accordingly. The preset is stored locally.

## Client & Server Settings

Click ⚙ in the top-right corner to open the settings page:

- **Client Settings**: enter a 0-16 character access password (empty = no authentication; click "Generate 6-digit" for a random one) and a public port (defaults to the current Web console listen port; specifying another port makes the backend listen on it as well, so map that port in Docker). Clicking "Generate share code" always creates a visible entry in the share-link table (a random token link is created when password and limits are empty). A **traffic limit** (GB), a **time limit** (authorization minutes) and a **date limit** (date + time, server local time) can be enabled; they apply when generating or adding links, and when both are enabled **meeting either one closes that link's authorization and ends its test**. "Generate share code" shows local IPs, port, password and every `IP:port:password` code; **Base64 encoding is checked by default** to avoid exposing server details, with a plain-text toggle.
- **Share link management (table)**: multiple tokens can be shared, each tracked independently. The table shows token, status (active / disabled / traffic exhausted / expired), traffic limit, time limit, traffic used and remaining, with a checkbox column for **Revoke selected** / **Revoke all**, plus copy, edit, enable/disable, re-authorize (reset usage and timer) and delete actions; multiple links on the same `IP:port` are supported and can be added and selected separately on the server side.
- **Server Settings**: paste plain or Base64 share codes from other clients, one per line; they are parsed and added as you type (Submit is also available); the backend validates formats and checks online status, it parses plain and Base64 codes as you type and adds them to the **Clients** pop-up in the configuration panel.
- **Basic Settings**: sets a login password (0–64 chars) and web console port (1–65535) saved in `config/config-set.json` with immediate re-listening; a password protects the UI with a login page whose **Forgot password?** hover tooltip explains deleting that file to clear password and custom port.
- **Clear cache**: "Clear all logs", "Clear all cache" (running tasks not affected) and **One-click restore** (deletes config settings, password, custom port and all caches / temp files).
- **Copyright**: every page footer credits `https://github.com/helloW3c/webbenchmark-web` and `https://github.com/maintell/webBenchmark`.


> Remote dispatch sends `X-WebBench-Remote: 1` and `X-WebBench-Token: <password>`; any active link token is accepted, while disabled, expired or exhausted tokens return 401. When a link hits a limit, the backend stops every test dispatched through that link (task tabs and history are kept). Ensure the `IP:port` in a share code is reachable from the dispatching host (use `--network=host` or publish the extra port when needed).

## Stop Conditions

Enable any combination of automatic stop thresholds in the **Stop Conditions** section. **OR logic: when multiple conditions are enabled, the first one reached stops and ends the test.** Unchecked conditions are ignored. The reason is logged and shown as a banner on the dashboard; final results remain exportable as JSON / CSV.

| Condition | Field | Notes |
| --- | --- | --- |
| Duration | `MaxDurationSec` | Seconds |
| Clock time | `StopAtEpochMs` / `StopAtClock` | Unix ms from the browser's local time; if already passed today, tomorrow is used |
| Total download | `MaxDownloadGB` | GB (1 GB = 1024³ bytes) |
| Process CPU | `MaxProcCPUPct` | Process CPU %, can exceed 100 on multi-core |
| Process memory | `MaxProcMemMB` | Process RSS (MB) |
| Process / system memory | `MaxProcMemPct` | RSS as % of total system memory |
| System memory usage | `MaxSysMemPct` | System memory used % |
| System CPU | `MaxSysCPUPct` | Whole-machine busy CPU % |
| Failed requests | `MaxFailed` | Cumulative failed request count |

No condition is enabled by default; any reached threshold triggers immediately.

```bash
curl -X POST http://localhost:9445/api/start -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Stop":{"MaxDurationSec":300,"MaxDownloadGB":2,"MaxFailed":100}}'
```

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
| `GET` / `POST` | `/api/relay/client` | Read / update client password and port; returns local IPs, port and share codes |
| `GET` / `POST` | `/api/relay/servers` | Read / submit server share codes (one per line); returns online status and invalid lines |
| `GET` / `POST` | `/api/relay/tokens` | Read / manage share links; `POST` supports `create` / `update` / `reset` / `delete` with `limitGB`, `maxGB`, `limitMinutes`, `maxMinutes`, `enabled` |
| `POST` | `/api/cache/clear` | `{"scope":"logs"}` clears logs; `{"scope":"all"}` also clears the backend server list, complementing frontend cache cleanup |
| `POST` | `/api/relay/dispatch` | Dispatch `{"hosts":["IP:port:password"],"config":{...}}` to remote hosts and create local proxy tasks |
| `GET` | `/api/tasks` | List tasks; `POST` creates one from a config JSON body and returns `id` |
| `DELETE` | `/api/tasks/{id}` | Stop and remove a task |
| `ANY` | `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export` | Per-task actions and export; `/api/stream` frames include `id: {id}` |
| `GET` | `/api/status` | Full current snapshot (JSON) |
| `GET` | `/api/stream` | SSE stream pushing `state` / `snapshot` and `log` events every 0.5s, plus `tasks`, `tokens` and `remote` events |
| `POST` | `/api/start` | Start a benchmark with a config JSON body |
| `POST` | `/api/stop` | Stop the running benchmark |
| `POST` | `/api/adjust` | Fine-tune concurrency in auto mode, e.g. `{"factor":1.25,"label":"+25%"}` |
| `POST` | `/api/logs/clear` | Clear log entries |
| `GET` | `/api/export?format=csv` or `json` | Export throughput history |

Example:

```bash
curl -X POST http://localhost:9445/api/start \
  -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"Protocol":"http1"}'

curl -s http://localhost:9445/api/status | jq '{running, stopReason, bytes, failed}'

# Multi-task: create a task, then start t2
curl -X POST http://localhost:9445/api/tasks
curl -X POST http://localhost:9445/api/tasks/t2/start -H 'Content-Type: application/json' \
  -d '{"Target":"http://host.docker.internal:8000/","Concurrency":4,"NoProbe":true}'
```

## Environment Variables & CLI

| Variable / Flag | Default | Description |
| --- | --- | --- |
| `WB_LISTEN` / `-web-listen` | `:9445` | Web console listen address |
| `TZ` | — | Container timezone, e.g. `Asia/Shanghai` |
| `-web` | image default CMD | Start the web console |
| `-h` | — | Print full CLI help |

The entrypoint is `/usr/local/bin/webbenchmark` with a default CMD of `-web`; override the command to use the original CLI or distributed mode.

## Notes & License

- **Only benchmark systems you own or are authorized to test**; high concurrency can disrupt a target — see the [upstream disclaimer](README.upstream.md).
- Network mode affects achievable throughput; watch host bandwidth and conntrack for external targets.
- Distributed Master / Agent: see [upstream docs](README.upstream.md). Based on [maintell/webBenchmark](https://github.com/maintell/webBenchmark), **MIT License**.
- Full functional requirements, interaction rules, API contract and acceptance criteria: see [REQUIREMENTS.md](REQUIREMENTS.md).
