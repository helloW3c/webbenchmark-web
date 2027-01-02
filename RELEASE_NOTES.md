# Release 0.14.15-web 发布说明 / Release Notes

> 本文件可直接用作 GitHub Release 正文；中文在前，English 在后。当前发布版本为 `0.14.15-web`。
> This file is ready to paste as the GitHub Release body — Chinese first, English follows. The published release is `0.14.15-web`.

---

## 中文

### 本次更新（0.14.15-web）

本轮让服务器备注贯穿主机选择与任务总览的远程任务展示，并全面支持域名、IPv6 与 HTTPS 分享码（含域名映射端口不一致的修复）；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **服务器备注贯穿使用链路** | 「已添加服务器」中的备注现在显示于「压测配置 → 客户端 → 选择服务器」的主机 chip 以及「任务总览」的远程任务行，格式统一为「备注 IP:端口」（无备注时仍仅显示 IP:端口）；同一 IP:端口 存在多条密码时附加「· 密码」区分。修改备注后主机选择与总览即时刷新 |
| **分享码支持域名与 IPv6** | 分享码解析重构为 `[http(s)://]HOST:端口:密码`：HOST 可为 IPv4、域名或 `[IPv6]` 方括号字面量，支持明文与 Base64；后端严格校验域名字符与 IPv6 写法，裸 IPv6 明确提示需加方括号；域名自动小写规范化，持久化往返保持协议与端口 |
| **域名映射端口与 HTTPS 处理** | 服务端探测健康、远程任务下发、SSE 代理与停权/清理严格使用分享码中的主机与端口（不再替换为本机监听端口），解决域名映射外部端口与监听端口不一致的问题；支持可选 `https://` 前缀，未写协议时端口 443 自动使用 HTTPS，其余使用 HTTP；HTTPS 客户端允许自签证书以兼容内网反代（与压测出站一致） |
| **客户端分享地址智能规范化** | 「本机 IP / 域名」支持手填域名、IPv6 或带端口/协议的地址（逗号分隔）；IPv6 自动加方括号；地址自带端口时提取为该分享码端口（不重复拼接「对外端口」），`https://` 前缀保留并在分享结果「对外端口」展示实际端口集合；内网提示同步适配带端口与 IPv6 地址 |

验证：Go 1.26.12 下 `go vet` 零警告、全量单元测试通过（新增域名/IPv6/HTTPS 解析、持久化与 TLS 远程调用用例）；Trivy 镜像扫描 0 Critical / 0 High / 0 Medium；Playwright 端到端覆盖双实例真实远程下发、HTTPS 反代映射端口（外部端口 ≠ 远端监听端口）探测与下发、备注在主机 chip 与任务总览的展示、客户端域名/IPv6/带端口/https 分享码生成与 Base64 一致性、服务端域名/IPv6/HTTPS 持久化、六语言与明暗主题、1440/1024/768/390 四视口零横向溢出，JS 错误 0；容器冒烟正常。

---

### 0.14.14-web 更新内容（历史版本）

本轮将授权限制的「日期限制」改为 iOS 风格日历 + 时分选择器，并在「已添加服务器」新增一键删除离线主机与按离线时长分档清理功能，同时按主次重新组织工具栏与二次确认；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **iOS 风格日期限制选择器** | 「客户端与服务端设置 → 授权限制 → 日期限制」由原生 `datetime-local` 改为点击弹出的 iOS UIDatePicker 风格面板：月份标题与左右切换、周标题、42 格日期网格、圆形选中高亮与今天描边、独立时/分滚轮列、底部「取消 / 确定」工具栏；确定后写回 `YYYY-MM-DDTHH:mm`，与后端 `parseDeadlineLocal` 及分享链接日期限制完全兼容，取消或 Esc / 点击遮罩不改动原值 |
| **一键删除离线主机** | 「已添加服务器」新增 4 项批量清理：**一键清理离线主机**（主操作）、**删除离线 24 小时以上主机**、**删除离线 72 小时以上主机**、**删除全部主机**；离线时长依据 `config/relay-usage.json` 的最后在线时间，从未上线过的主机按离线处理但不计入 24h/72h 分档，避免误删 |
| **UI 主次分层与二次确认** | 工具栏只保留常用主操作「一键清理离线主机」与全选/反选/删除选中；24h+/72h+/删除全部主机收进带警示色的「批量清理 ▾」下拉菜单，菜单项实时显示匹配主机数量，并附「共 N 台 · 在线 X · 离线 Y」统计；所有一键删除均弹出 iOS 风格确认框并显示将删除数量，取消不产生任何改动 |
| **六语言与自适应** | 新增 21 个国际化键 × 6 语言（简中 / English / 日本語 / Русский / 繁體中文 / Español），六语言 394 键零差异；弹层桌面居中、移动端贴底，1440/1024/768/390 四视口零横向溢出 |

验证：Go 1.26.12 下 `go vet` 零警告、全量单元测试通过；Trivy 镜像扫描 0 Critical / 0 High / 0 Medium；Playwright 端到端覆盖 iOS 日历弹出、月份切换、日期与时分选择、取消/确定、日期限制入库、4 项一键删除的确认/取消/精确数量与未知在线时间主机保护、六语言与明暗主题、四视口零横向溢出，JS 错误 0；容器冒烟与 `/api/interfaces` 正常。

---

### 0.14.13-web 更新内容（历史版本）

本轮在「基本设置」新增底层压测出站网卡选择（下拉框、刷新网卡、测试网卡、保存设置四功能位）与多网卡风险提示，美化登录页并加入克制的柔和动效，同时完成全项目 BUG 与高危漏洞审计修复；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **基本设置新增压测出站网卡** | 设置页「基础设置」新增四个功能位：**网卡下拉框**、**刷新网卡**、**测试网卡**与**保存设置**。下拉框列出所有非回环网卡及 IPv4 地址，默认「自动选择（系统默认）」；选中的网卡名保存至 `config/config-set.json` 的 `interface` 字段，一键还原 / 删除配置文件即恢复自动选择 |
| **底层网卡绑定（不破坏原架构）** | 在 `net.Dialer.LocalAddr` 绑定所选网卡 IPv4 作为出站源 IP，覆盖 HTTP/1.1、HTTP/2 与 HTTP/3（QUIC UDP 独立绑定）；保留 `-i` 自定义目标 IP、`-4/-6` 地址族与 `-rcvbuf` 原有语义，IPv6 目标不误绑 IPv4，分享码本机 IP 识别逻辑保持不变 |
| **刷新与测试网卡** | 「刷新网卡」重新枚举本机网卡，便于临时调试新增网卡后快速选择；「测试网卡」用所选网卡依次 GET Bing 每日图片接口与随机图片本身，校验 HTTP 200 与图片字节非空，显示状态码、图片大小与耗时（超时 10 秒，串行执行，图片 URL 限定 Bing 域名白名单防 SSRF） |
| **多网卡风险提示** | 网卡选择处提供六语言提示，说明多网卡环境需正确选择发起压测的网卡（绑定出站源 IP），选错可能导致请求无法发出或无法到达目标，并建议先用「测试网卡」验证 Bing 随机图片 GET 成功 |
| **登录页柔和动效** | 沿用柠檬闪电 Logo 与明暗主题，加入低饱和径向光晕、登录卡片轻微浮入（≤0.6s）、Logo 微光与输入框聚焦 / 按钮悬停微反馈；纯 CSS 实现，支持 `prefers-reduced-motion`，不新增依赖、不改变登录逻辑 |
| **安全与 BUG 修复** | 修复伪造 `X-WebBench-Remote: 1` 可绕过控制台登录访问 `/api/basic` 等管理接口的高危鉴权漏洞（远程放行限定为任务下发路径白名单）；修复 Bing 图片相对路径查询串被转义导致 HTTP 404 的问题；修复主控异步任务历史落盘未在关闭时等待导致的丢失与临时目录清理竞态；修复繁体中文「保存设置」文案串语言问题 |

验证：Go 1.26.12 下 `go vet` 零警告、`go test -race` 全绿、连续三次全量单元测试通过；Trivy 源码/依赖与镜像扫描 Critical / High / Medium 均为 0；Playwright 端到端覆盖网卡四功能位、真实 Bing 随机图片下载（HTTP 200、333090 字节）、网卡选择与配置持久化、伪造远程 header 不能访问管理接口（`/api/basic` 401、`/api/tasks` 200）、登录页动效与登录流程、六语言与明暗主题、1440/1024/768/390 四视口零横向溢出，JS 错误 0；容器冒烟与 `/api/interfaces` 正常。

---

### 0.14.12-web 更新内容（历史版本）

本轮为服务器设置补充累计下载量与离线时长分档，并为分享链接管理新增端口列与每条链接独立监听端口（端口级 token 鉴权隔离）；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **服务器已用下载量** | 「服务端设置 → 已添加服务器」表格新增「已用下载量」列，按本控制台向该服务器下发任务的实际下载字节增量累计，支持单行「重置用量」；用量与最后在线时间持久化至 `config/relay-usage.json`，容器重启与跨浏览器仍保留，一键还原 / 清理缓存时一并重置 |
| **服务器离线时长分档** | 后端每 15 秒探测服务器在线状态并广播，离线后按 `1 / 5 / 15 / 30 分钟`、`1 / 2 / 5 / 12 / 24 / 48 / 72 小时` 分档显示离线时长（超过 72 小时显示「离线 72 小时以上」），六语言同步且不影响在线状态展示 |
| **分享链接独立端口与端口列** | 「分享链接管理」表格新增「端口」列，支持行内编辑每条链接的对外监听端口；后端按端口分别启动监听并依据请求端口做 token 鉴权隔离，不同端口的链接互不串联（端口留空 / 0 时跟随全局分享端口），Docker 部署需同步映射对应端口 |
| **六语言与自适应** | 新增 8 个国际化键 × 6 语言，简中 / English / 日本語 / Русский / 繁體中文 / Español 零差异，明暗主题与 1440 / 1024 / 768 / 390 四档视口适配 |

验证：Go 1.26.12 编译通过，单元测试通过（仅已知上游 `TestProgressAggregation` TempDir 清理偶发竞态，单独运行通过）；Playwright 端到端覆盖新列六语言文案、明暗主题与四视口零横向溢出，JS 错误 0；Docker 镜像构建、容器冒烟测试与 Trivy 安全扫描通过。

---

### 0.14.11-web 更新内容（历史版本）

本轮修复「生成分享码」后底部分享链接管理未实时新增的问题，并将本机 IP 改为可手动编辑、实时刷新分享码，同时补充内网 IP 提示、清理缓存按钮说明与设置页对齐优化；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **分享链接管理实时同步** | 点击「生成分享码」后，底部分享链接管理立即新增或更新对应链接；访问密码留空也会生成显示为「免密」的链接，相同密码复用而不产生重复行，编辑链接支持改回免密，并同步套用本次设置的流量 / 时长 / 日期限制 |
| **本机 IP 可编辑与内网提示** | 「分享码结果」的本机 IP 改为可手动编辑输入框（支持 IP 或域名，多个以逗号分隔），输入后底部「分享码（Base64 编码 / 明文）」实时刷新，并提供「恢复自动识别」按钮；当自动识别到内网 IP 时显示提示，引导用户改为公网 IP 或域名。自定义地址仅实时刷新结果区分享码，不改动链接管理中的分享码 |
| **清理缓存按钮说明** | 「一键清理日志」「一键清理所有缓存」「一键还原」三个按钮各自附带说明，明确各自影响范围（日志、浏览器本地缓存与服务器列表、config 设置与全部授权链接），便于按需选择 |
| **授权限制对齐与设置页 UI** | 流量限制、时间限制、日期限制三个输入框左右完全对齐；分享结果区字段等宽、随机密码按钮不换行，卡片标题与层次更清晰 |
| **Logo 返回首页** | 点击顶栏柠檬闪电 Logo 或标题即返回总仪表盘首页并回到顶部 |
| **六语言同步** | 新增 10 个国际化键 × 6 语言，简中 / English / 日本語 / Русский / 繁體中文 / Español 零差异，明暗主题与四档视口适配 |
| **容器与依赖安全升级** | 构建镜像由 `golang:1.21-alpine` / `alpine:3.20` 升级至 `golang:1.26.12-alpine3.25` / `alpine:3.25.1`（并升级 busybox 至 1.38.0-r13），Go 工具链与全部依赖更新到安全版本；修复 `COPY /out/webbenchmark` 层因 Go 1.21.13 与旧依赖引入的 `CVE-2025-68121`（Critical）等 56 项漏洞，并适配 `quic-go v0.67.0` 的 `http3.Transport` / `*quic.Conn` API |

验证：Go 全量测试通过（新增 `TestPasswordlessShareCodeSyncsLinkTable`；另有已知上游 `TestProgressAggregation` TempDir 清理偶发竞态）；Playwright 端到端覆盖空密码生成即入表、自定义 IP 实时 Base64 刷新与恢复自动识别、内网提示、非空密码复用与编辑改免密、缓存说明、三项限制右边缘对齐（896.42px 一致）、Logo 回首页、六语言与明暗主题、1440/1024/768/390 四视口，JS 错误 0；Trivy 扫描新镜像 Critical / High / Medium 全部为 0，容器冒烟测试通过。

---

### 0.14.10-web 更新内容（历史版本）

本轮集中修复无密码分享码 BUG，并重构设置页布局、增强服务器与任务标签管理，全站适配桌面 / 平板 / 手机屏幕；已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **设置页顺序与布局重构** | 左侧标题 tab 顺序改为「基础设置 → 客户端与服务端设置 → 清理缓存」，默认打开基础设置；客户端表单与分享码结果并排铺满，消除右侧大片留白；分享链接管理由 9 列压缩为 6 列紧凑表格（合并授权限制与流量列），服务端设置改为带备注的表格，设置页各卡片全宽自适应 |
| **全站自适应与顶栏简化** | 所有页面在桌面、平板与手机宽度下自适应，表格横向滚动、窄屏抽屉折叠为图标条并可展开覆盖；删除顶栏左上角重复的 ☰ 按钮，保留抽屉小三角 ◀；顶栏与登录页 logo、标题统一左对齐 |
| **无密码分享码 BUG 修复** | 访问密码留空点击「生成分享码」仅展示 `IP:端口:` 免密分享码，不再自动生成随机 token 覆盖分享码；「分享链接管理」仅管理带 token 或授权限制的链接，表头「Token」统一改名为「分享码」（六语言同步） |
| **服务器备注与批量管理** | 服务器列表新增备注列，支持行内编辑备注（最长 60 字），后端持久化至 `config/relay-servers.json`，容器重启与换浏览器后仍保留；表格支持全选 / 反选 / 批量删除选中；`/api/relay/servers` 同时兼容纯分享码字符串与 `{code, note}` 对象 |
| **任务标签重命名与批量操作** | 任务标签支持重命名（本地持久化，刷新后保留），总仪表盘任务名实时同步；多选后新增「开始选中」（仅本地任务，按标签草稿配置启动）与「暂停选中」（含远程代理任务，仅停止不关闭标签） |
| **默认端口 9445** | Web 控制台默认监听端口由 `8080` 改为 `9445`，同步 `main.go`、`Dockerfile`、`docker-compose.yml`、前端默认值与全部文档示例 |
| **六语言同步** | 国际化字典由 325 键扩充至 344 键，六语言零差异，明暗主题适配 |

验证：Go 测试通过（仅已知上游 `TestProgressAggregation` TempDir 清理偶发竞态）；Playwright 端到端覆盖设置页顺序与两列布局、无密码分享码、Base64/明文切换、分享码列名、服务器备注持久化与全选/反选/批量删除、任务重命名与总览同步、批量开始/暂停、4 档视口无横向溢出、六语言与主题，JS 错误 0。

---

### 0.14.9-web 更新内容（历史版本）

本轮围绕**登录鉴权、配置持久化、分享码安全与界面布局**做集中增强，已构建、验证并同步发布至 Docker Hub 与 GitHub Release。

| 项目 | 内容 |
| --- | --- |
| **设置页左侧标题 tab** | 设置页改为左侧导航 + 右侧内容，包含「客户端与服务端设置」「基础设置」「清理缓存」三个标题 tab |
| **基础设置与登录鉴权** | 新增登录密码（0–64 位）与 Web 控制台自定义端口（1–65535），保存至 `config/config-set.json`；设置密码后所有 `/api/*`（含 SSE）需登录，会话令牌通过 cookie + `X-WebBench-Session` 保持；远程下发由 `X-WebBench-Token` 独立鉴权不受影响。登录页提供「忘记密码？」悬浮说明，指导删除 `config/config-set.json` 即可清除密码与自定义端口；后端每秒监测文件，删除后自动恢复免密与默认端口并重新监听，无需重启 |
| **自定义端口立即生效** | 保存基础设置后在进程内立即重监听新端口并自动跳转到新地址（Docker 部署需同步映射该端口）；一键还原或删除 config 文件后回到启动端口 |
| **分享链接管理修复与批量停权** | 修复点击「生成分享码」后链接管理未出现对应记录的问题（无密码/无限制时也会自动建立随机 token 链接）；表格新增首列复选框，支持「批量停止授权」「全部停止授权」，停用即结束该链接下发的全部测试 |
| **Base64 分享码** | 客户端分享码复制区新增「Base64 编码分享码」勾选，**默认选中**，将 `IP:端口:密码` 编码为标准无前缀 Base64，避免明文暴露服务器信息；服务端设置支持明文与 Base64 混合输入，输入时即时解析添加/更新服务器列表 |
| **授权日期限制** | 客户端授权限制新增「日期限制」（日期 + 具体时刻，按服务器本地时间）；与流量限制、有效时长并存时任一达标即关闭链接授权并结束测试 |
| **一键还原** | 清理缓存新增「一键还原」：删除 `config/config-set.json`（清除密码与自定义端口）、清空浏览器全部本地缓存与后端日志/服务器列表/链接并还原到初始状态 |
| **左侧抽屉式任务菜单** | 任务标签改为左侧抽屉：顶部汉堡按钮与小三角可收起到最左侧；顺序为「总仪表盘」→「+ 新建任务」→「任务标签」→ 底部「关闭所有」；任务标签支持多选后「关闭选中」 |
| **版权信息** | 所有页面底部展示版权信息，指向 `https://github.com/helloW3c/webbenchmark-web` 与 `https://github.com/maintell/webBenchmark` |
| **命名与六语言同步** | 压测配置中「目标主机」统一改为「客户端」；国际化字典由 285 键扩充至 325 键，六语言零差异，明暗主题适配 |

验证：141 项 Go 测试通过（另有 1 项上游 `TestProgressAggregation` TempDir 清理竞态在 0.14.7 基线上同样失败）；双实例 Playwright 端到端覆盖抽屉收起/多选关闭/关闭所有、设置页三个 tab、生成分享码即出现链接记录、默认 Base64 复制与明文切换、日期限制、批量/全部停止授权、基础设置密码与动态端口切换、登录与忘记密码悬浮说明、删除 config 文件自动重置、一键还原、服务端明文/Base64 实时添加、六语言与主题，JS 错误 0；Docker 镜像构建与容器冒烟通过。

---

### 发布概览

基于 [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 核心压测引擎的容器化 Web 控制台。`0.14.5` 起提供**总仪表盘首页**、**客户端 / 服务端设置**与**主机选择及远程任务下发**三大能力；`0.14.6` 修复分享码复制与任务标签竞态；`0.14.7` 重构目标主机选择并加入批量暂停与渲染节流。`0.14.8` 聚焦**客户端授权的精细化治理与交互体验**（每条分享链接独立设置流量上限与授权时长、多 token 分享链接表格、目标主机上移、订阅地址格式说明、一键清理缓存与实时曲线 7 档刷新速率）。`0.14.9` 聚焦**登录鉴权、配置持久化、分享码安全与界面重构**：新增 `config/config-set.json` 持久化登录密码与自定义控制台端口、设置页左侧标题 tab、默认 Base64 分享码与服务端实时解析、日期限制与批量停权、一键还原，以及左侧抽屉式任务菜单与全站版权信息。`0.14.10` 聚焦**设置页布局重构、全站自适应、无密码分享码修复、服务器备注与任务标签增强，并将默认端口改为 9445**。`0.14.11` 聚焦**分享链接管理实时同步、本机 IP 可编辑与内网提示、清理缓存说明与授权限制对齐**。`0.14.12` 聚焦**服务器已用下载量、离线时长分档与分享链接独立端口**。`0.14.13` 聚焦**底层出站网卡选择、Bing 随机图片连通性测试、登录页柔和动效与安全漏洞修复**。本版本 `0.14.14` 聚焦**iOS 风格日期限制日历与一键删除离线主机**。本版本 `0.14.15` 聚焦**服务器备注贯穿使用链路与域名/IPv6/HTTPS 分享码支持**。

随本版本同步发布中英双语[需求规格说明书](REQUIREMENTS.md)，包含功能需求、交互规则、接口契约与验收标准。

- **版本号**：`0.14.15-web`（对应上游 `0.14`）
- **镜像地址**：`wc837/webbenchmark-web:latest`、`wc837/webbenchmark-web:0.14.11`
- **镜像摘要**：`sha256:c7fe6bff2845e90c2cdf6f09373bcca58358dfcf833be9de86d3b9d3a329e9c1`
- **许可证**：MIT（见 `LICENSE`）

### 0.14.8-web 更新内容（历史版本）

| 项目 | 内容 |
| --- | --- |
| **客户端授权流量限制** | 客户端设置新增「流量限制」勾选与 GB 数值；生成或新增分享链接时生效，压测累计下载量达到该链接上限后自动关闭该链接授权，并停止由它下发的全部测试（保留任务标签与历史数据） |
| **客户端授权时间限制** | 新增「时间限制」勾选与授权有效分钟数；从链接生成 / 重新授权起算，到点自动关闭授权并结束相关测试。流量与时间同时启用时**任一达标即停止并结束测试** |
| **多 token 分享链接表格** | 客户端授权功能新增表格框，可分享与管理多个 token：显示 token、状态（生效中 / 已停用 / 流量用尽 / 已到期）、流量限制、时间限制、已用流量与剩余量，支持新增、复制分享码、编辑限制、启用/停用、重新授权（清零用量并重新计时）与删除；支持同一 `IP:端口` 下多条链接，服务端可分别添加与勾选 |
| **目标主机位置优化** | 「目标主机」从配置面板底部移到**目标地址上方**，可先选客户端再填测试地址；弹层改为向下展开，避免遮挡 |
| **订阅地址格式说明** | 任务标签页「高级选项 → 订阅地址」新增说明：需为响应正文是纯文本单个目标 URL 的 HTTP/HTTPS 链接，每 30 秒刷新并优先于目标地址 |
| **清理缓存** | 右上角设置页新增「一键清理日志」（清空全部任务的后端与前端日志）与「一键清理所有缓存」（清空浏览器本地配置、任务草稿、日志、语言/主题、主机列表、曲线档位及后端日志与服务器列表并刷新回初始状态），不影响正在运行的任务 |
| **实时速率曲线刷新速率** | 任务页与总仪表盘两条曲线共用 7 档下拉：最近 45 秒·每 0.5 秒、90 秒·1 秒、180 秒·2 秒、270 秒·3 秒、450 秒·5 秒、900 秒·10 秒、1350 秒·15 秒采样；后端 0.5 秒基础采样不变，前端按档位聚合为恒定 90 点并节流重绘 |
| **六语言与接口** | 国际化字典由 233 键扩充至 285 键，六语言零差异；新增 `GET/POST /api/relay/tokens`、`POST /api/cache/clear` 与 SSE `tokens` 事件 |

验证：138 项 Go 测试通过（另有 1 项上游 `TestProgressAggregation` 的 TempDir 清理竞态在 0.14.7 基线上同样失败，与本轮改动无关）；双实例 Playwright 端到端覆盖六语言、主题、链接表格增删改、同一 IP 多链接下发、流量上限自动关闭授权（实测达 0.003 GB 后状态变为「流量用尽」、任务停止、复用返回 401、其他链接仍生效）、曲线档位联动与清理缓存；Docker 镜像构建与容器冒烟通过。

---

### 0.14.7 更新（历史版本）

| 项目 | 内容 |
| --- | --- |
| **目标主机选择重构** | 移除标签栏下方横排的主机条，改到配置面板「开始测试」上方，做成**「目标主机」弹层多选**：触发器默认显示「本机」，勾选远程后显示「本机 +N 台」；弹层内列出本机与全部远程服务器（附在线状态圆点），提供「全选」「反选」与「已选 n / 总 m 台」计数，点击外部或按 Esc 收起。配置面板空间更宽裕，标签栏也更整洁 |
| **任务总览批量暂停** | 任务总览表格首列新增行复选框与表头全选，并提供「暂停选中」「暂停所有」按钮；对勾选任务批量调用停止接口，仅处理运行中任务，保留标签与历史数据，已结束任务不会重复请求或报错 |
| **本地 / 远程任务命名** | 总仪表盘表格主机列显示「本地任务」或「远程任务（IP:端口）」；任务列与标签标题统一为「本地任务 N」/「远程任务 N」，来源一目了然 |
| **数值千分位** | 完成请求、失败数、超时 / 拒绝分桶统一加千分位分隔（如 `183,224`），便于快速读数；计数逻辑保持不变 |
| **总仪表盘渲染节流** | N 个任务的 snapshot 原本在同一 0.5 秒窗口各触发一次整表 DOM 重建与曲线重绘，现合并为每个窗口只渲染一次，显著降低多任务场景下的浏览器 CPU 占用 |
| **交互修复** | 从总仪表盘点击当前已激活的任务标签可正常返回任务视图 |
| **六语言同步** | 国际化字典由 221 键扩充至 233 键，简中 / 英 / 日 / 俄 / 繁中 / 西六种语言零差异，明暗主题同步适配 |

### 关于「完成请求数」与「CPU 占用」的排查结论

| 排查项 | 实测结论 |
| --- | --- |
| 完成请求数偏高 | **计数准确，非重复计数**：稳定目标服务器实收 183,190 次，页面显示 183,224 次，差值仅为停止瞬间的在途请求。小响应体下高并发 QPS 本就可达十万级 |
| 程序 CPU 占用大于旧版 | **后端压测引擎无异常**：同等负载下 0.14.4 与 0.14.6 的 CPU 时间分别为 8.02s 与 8.14s，吞吐一致，父进程 CPU 接近 0。变化来自前端——总仪表盘在任务较多时每 0.5 秒重复重建整张表格，本版本已合并节流 |

### 0.14.6 修复

| 问题 | 修复内容 |
| --- | --- |
| **分享码复制失败** | 原先仅调用受安全上下文限制的 Clipboard API，在 HTTP 局域网访问或嵌入预览中会报「复制失败，请手动复制」；现优先使用 Clipboard API，不可用时自动降级为文本选区复制，分享码与本机 IP / 端口 / 密码均可一键复制 |
| **任务标签重复 / 同时关闭两个** | 根因是关闭标签时前端用删除前的数组下标 `splice`，与后端 SSE 推送的权威 `tasks` 列表竞态，导致误删其他标签并让前后端任务数不一致，全部关闭后新建会出现两个标签；现改为按任务 ID 幂等移除、去除关闭最后一个标签时的自动补建、对新建 / 关闭操作加防重入，并原子化后端 `ensureAtLeastOne`；允许 0 个任务标签，点击 `+` 始终只新建 1 个任务 |

### 0.14.5 新增能力

| 模块 | 内容 |
| --- | --- |
| **总仪表盘（默认首页）** | 打开即汇总所有本机与远程任务的当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、45 秒总速率曲线、进程 CPU、整机繁忙 CPU、softirq、内存占用与系统负载；标签栏最左侧固定「总仪表盘」入口 |
| **任务总览表格与分页** | 表格展示主机、任务、状态、目标地址、速率与资源指标以及「查看 / 停止 / 关闭」操作；默认 20 个任务 / 页，可切换 10 / 20 / 50 个任务 / 页，支持上一页 / 下一页与页码提示 |
| **客户端设置** | 自定义 0–16 位密码或一键随机生成 6 位数字密码；设置对外端口（1–65535，非当前监听端口时后端额外监听）；生成并展示本机 IP、端口、密码与 `IP:端口:密码` 分享码，均支持一键复制 |
| **服务端设置** | 多行输入框一行一个粘贴分享码，后端逐行校验格式并跳过非法行；服务器列表显示在线 / 离线状态并支持单条移除 |
| **远程任务下发** | 在配置面板「目标主机」中勾选本机与多台远程主机后，点击「开始测试」同时下发同一配置；客户端收到后自动新增任务标签显示实时数据，服务端同步建立远程标签（`r` 前缀）并汇入总仪表盘 |
| **远程鉴权与流转发** | 远程请求携带 `X-WebBench-Remote` 与 `X-WebBench-Token`，客户端密码非空时常量时间比对，不匹配返回 401；服务端转发远程 SSE 并将帧 `id` 重写为本地任务 ID，保证多标签数据不串扰 |
| **新增 API** | `GET/POST /api/relay/client`、`GET/POST /api/relay/servers`、`POST /api/relay/dispatch`；`/api/tasks` 支持带鉴权头的远程调用 |

### 既有能力

| 模块 | 内容 |
| --- | --- |
| 多任务标签页 | 类浏览器标签栏，点击 `+` 新建独立子进程任务并复制当前配置；标签显示状态与实时速率，`×` 自动停止并关闭该任务；任务数不限，刷新后标签与配置自动恢复 |
| 条件停止 | 运行时长、到达指定时刻（浏览器本地时间）、总下载量（GB）、进程 CPU、进程内存（MB）、进程内存 / 系统内存（%）、系统内存使用率（%）、整机 CPU、失败请求数共 9 类阈值；OR 逻辑任一达标即停止，**默认不启用任何条件**，触发原因以六语言显示在日志与横幅中 |
| 六语言与明暗主题 | 简体中文 / English / 日本語 / Русский / 繁體中文 / Español 一键切换；明暗主题同步适配卡片、表格、曲线与日志，偏好本地保存 |
| 实时运行监控 | 单任务当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、45 秒速率曲线、进程 CPU、整机繁忙 CPU、softirq、内存占用与系统负载 |
| 柠檬闪电图标 | 柠檬 + 闪电 SVG 标识，用于顶栏与浏览器标签页，明暗主题下均清晰 |
| 自动并发爬坡 | 线程数填 `0` 自动寻找吞吐最高且稳定的并发，支持 ± 微调，也可指定固定线程数 |
| 完整压测参数 | HTTP/1.1·2·3(QUIC)、自定义请求头(`Random<N>`)、POST/随机载荷、Referer、自定义 IP、订阅地址、随机 XFF、代理头伪造、连接复用、超时、IPv6、接收缓冲、raw 模式、协议探测 |
| 任务控制与导出 | 随时开始 / 停止，自动模式支持并发微调，日志清空，单任务结果导出为 JSON / CSV |
| 容器化与上游兼容 | 多阶段 `Dockerfile`（`golang:1.21-alpine` → `alpine:3.20`）、`docker-compose.yml`、`.dockerignore`；非 root 用户运行；完整保留原版 CLI 与分布式 Master / Agent 能力 |
| 文档 | 中英双语 `README.md`、需求规格 `REQUIREMENTS.md`、上游完整参考 `README.upstream.md`、本发布说明 |

### 快速开始

**方式一：直接拉取 Docker Hub 镜像**

```bash
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

浏览器打开 `http://localhost:9445`，默认进入总仪表盘；点击标签栏 `+` 新建并行任务，点击右上角 ⚙ 配置客户端 / 服务端。

**方式二：解压源码包后用 compose 构建**

```bash
tar -xzf webbenchmark-docker-0.14.15.tar.gz
cd webbenchmark-docker-0.14.10
docker compose up -d --build
```

**方式三：离线加载镜像包**

```bash
docker load -i webbenchmark-web-0.14.15-image.tar
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

> 压测宿主机上的服务时，目标地址填 `http://host.docker.internal:<端口>/`，或在 `docker run` 中使用 `--network=host`。
> 多主机远程下发时，请确保各客户端的对外端口在局域网可达（Docker 需映射该端口或使用 host 网络）。

### 发布包内容

| 文件 | 说明 |
| --- | --- |
| `webbenchmark-docker-0.14.15.tar.gz` | 完整源码 + 前端 + Docker 配置 + 双语文档与需求规格（Linux/macOS） |
| `webbenchmark-docker-0.14.15.zip` | 同上（Windows 友好） |
| `webbenchmark-web-0.14.15-image.tar` | `docker save` 导出的离线镜像，可 `docker load` 直接运行 |
| `SHA256SUMS.txt` | 上述文件的 SHA256 校验和 |

校验：

```bash
sha256sum -c SHA256SUMS.txt
```

### 使用须知

- **仅对自有或已获明确授权的目标进行压测**；高并发可能导致目标服务不可用或触发风控。详见 `README.upstream.md` 中的授权及免责声明。
- 每个任务运行在独立子进程中，同时运行大量任务或同时向多台主机下发会成倍增加 CPU、内存与网络消耗，请结合条件停止与系统资源监控使用。
- 分享码包含访问密码，请仅在可信网络内传递；远程鉴权为共享密码模式，不含用户账号体系。
- 容器网络模式（bridge / host）会显著影响可测吞吐上限。
- 详细参数、REST API、环境变量与验收标准参见 `README.md` 与 `REQUIREMENTS.md`。

### 在 GitHub 上发布

1. 将本目录推送到 `main` 分支：
   ```bash
   git add .
   git commit -m "Release 0.14.15-web: server notes in usage flow and domain/IPv6/HTTPS share codes"
   git push -u origin main
   ```
2. 进入仓库 **Releases → Draft a new release**，Tag 填 `v0.14.15-web`，标题填 `0.14.15-web — 备注贯穿使用链路与域名/IPv6/HTTPS 支持 / Server Notes & Domain/IPv6/HTTPS Share Codes`，正文粘贴本 `RELEASE_NOTES.md`。
3. 上传 `webbenchmark-docker-0.14.15.tar.gz`、`webbenchmark-docker-0.14.15.zip`、`SHA256SUMS.txt`（可选附离线镜像 tar）并发布。

命令行方式（已安装并登录 [gh](https://cli.github.com/) 时）：

```bash
gh release create v0.14.15-web \
  --title "0.14.15-web — 备注贯穿使用链路与域名/IPv6/HTTPS 支持 / Server Notes & Domain/IPv6/HTTPS Share Codes" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.15.tar.gz \
  webbenchmark-docker-0.14.15.zip \
  webbenchmark-web-0.14.15-image.tar \
  SHA256SUMS.txt
```

---

## English

### Updated in 0.14.15-web

This release surfaces server notes in the host selector and remote task overview, and adds full domain, IPv6 and HTTPS share-code support including domain-mapped port fixes; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Server notes across the usage flow** | Notes set in "Added servers" now appear in "Benchmark config → Client → Select server" host chips and in "Task overview" remote task rows as "NOTE IP:PORT" (or just IP:PORT when no note is set); hosts sharing the same IP:port with different passwords append "· PASSWORD". Updating a note refreshes the host bar and overview immediately |
| **Domain and IPv6 share codes** | Share code parsing is rebuilt as `[http(s)://]HOST:PORT:PASSWORD`: HOST can be IPv4, a domain name, or a bracketed `[IPv6]` literal, in plain text or Base64. Host characters and IPv6 syntax are validated strictly, bare IPv6 returns a clear bracket hint, and domain names are lowercased and normalized across persistence reloads |
| **Domain-mapped ports and HTTPS** | Health probing, remote task dispatch, SSE proxying and stop/cleanup strictly use the host and port from the share code rather than replacing them with the local listen port, fixing domain-mapping port mismatches. Optional `https://` prefix is supported; without a prefix, port 443 implies HTTPS and other ports use HTTP. The HTTPS client allows self-signed certificates for internal reverse proxies (consistent with benchmark outbound requests) |
| **Smart client share-address normalization** | "Local IP / domain" accepts domains, IPv6 or addresses with an explicit port / scheme (comma-separated). IPv6 is automatically bracketed; an address-supplied port overrides the default external port instead of being appended twice, `https://` is preserved, and the share result shows the actual port set. Private-address guidance also handles ported and IPv6 addresses |

Validation: `go vet` clean and full Go test suite pass with Go 1.26.12 (including new domain/IPv6/HTTPS parsing, persistence and TLS remote-call tests); Trivy image scan reports 0 Critical, 0 High and 0 Medium; Playwright E2E covers two live instances with real remote dispatch, HTTPS reverse-proxy port mapping (external port differing from the remote listen port), notes in host chips and task overview, client domain/IPv6/ported/https share-code generation with Base64 consistency, server-side domain/IPv6/HTTPS persistence, six languages, light/dark themes and four viewports with zero horizontal overflow and 0 JS errors; container smoke test passes.

---

### Updated in 0.14.14-web (previous release)

This release replaces the authorization date limit with an iOS-style calendar and time picker, adds one-click offline host cleanup with duration-based buckets to Added servers, and restructures the toolbar hierarchy with explicit confirmation; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **iOS-style date limit picker** | "Client & Server Settings → Authorization Limits → Date limit" replaces native `datetime-local` with a click-to-open iOS UIDatePicker-style sheet: month header with previous/next navigation, weekday row, 42-day grid with circular selection and today outline, separate hour/minute wheel columns, and a bottom Cancel / OK toolbar. Confirming writes `YYYY-MM-DDTHH:mm`, fully compatible with `parseDeadlineLocal` and share-link date limits; Cancel, Esc or backdrop click leaves the value untouched |
| **One-click offline host cleanup** | "Added servers" gains 4 bulk actions: **Purge offline hosts** (primary), **Delete offline 24h+ hosts**, **Delete offline 72h+ hosts**, and **Delete all hosts**. Offline duration comes from the last-seen timestamp in `config/relay-usage.json`; hosts that have never been seen online count as offline but are excluded from the 24h/72h buckets to avoid accidental deletion |
| **UI hierarchy & confirmation** | The toolbar keeps only the common primary action **Purge offline hosts** alongside Select all / Invert / Delete selected; 24h+, 72h+ and Delete all are tucked into a warning-tinted **Batch clean ▾** dropdown with live match counts, plus a "N total · X online · Y offline" summary. Every bulk delete opens an iOS-style confirmation dialog showing the exact number of hosts to remove; cancelling makes no changes |
| **Six languages & responsiveness** | Adds 21 i18n keys × 6 languages (Simplified Chinese / English / Japanese / Russian / Traditional Chinese / Spanish) with 394 keys matching across all six; sheets center on desktop and dock to the bottom on mobile, with zero horizontal overflow at 1440/1024/768/390 viewports |

Validation: `go vet` clean and full Go test suite pass with Go 1.26.12; Trivy image scan reports 0 Critical, 0 High and 0 Medium; Playwright E2E covers the iOS sheet popup, month navigation, date and hour/minute selection, cancel/confirm, date limit persistence, all four bulk-delete actions with confirmation/cancellation/exact counts and never-online host protection, six languages, light/dark themes and four viewports with zero horizontal overflow and 0 JS errors; container smoke test and `/api/interfaces` pass.

---

### Updated in 0.14.13-web (previous release)

This release adds low-level outbound interface selection to Basic Settings (dropdown, refresh, test and save) with multi-NIC guidance, polishes the login page with gentle motion, and completes a project-wide bug and high-severity vulnerability audit; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Outbound interface in Basic Settings** | Basic Settings now provides four controls in one place: **interface dropdown**, **Refresh interfaces**, **Test interface**, and **Save settings**. The dropdown lists every non-loopback NIC with its IPv4 address and defaults to **Auto-select (system default)**. The selected interface name is persisted in `config/config-set.json` (`interface`) and cleared by one-click restore / deleting the config file |
| **Low-level binding without architectural changes** | `net.Dialer.LocalAddr` binds the selected NIC's IPv4 as the outbound source IP across HTTP/1.1, HTTP/2 and HTTP/3 (QUIC UDP bound separately). Existing `-i` custom target IP, `-4/-6` family and `-rcvbuf` semantics are preserved; IPv6 targets are never bound to an IPv4 NIC, and share-code local IP detection is unchanged |
| **Refresh & test interface** | **Refresh interfaces** re-enumerates local NICs so newly attached interfaces can be picked up immediately; **Test interface** uses the selected NIC to GET the Bing daily image API and then download the random image itself, verifying HTTP 200 and non-empty bytes with status, size and elapsed time (10 s timeout, serialized, Bing-host-only allowlist to prevent SSRF) |
| **Multi-NIC guidance** | Six-language guidance next to the selector explains that multi-NIC hosts must pick the correct interface for benchmark traffic (source IP binding), since a wrong choice may stop requests from leaving or reaching the target, and recommends **Test interface** to verify a Bing random image GET first |
| **Gentle login-page motion** | Keeps the lemon-bolt logo and light/dark themes, adding a low-saturation radial aura, a subtle card entrance (≤0.6 s), a soft logo glow and focus/hover micro-feedback; pure CSS, honors `prefers-reduced-motion`, no new dependencies and no change to login logic |
| **Security & bug fixes** | Fixed a high-severity auth bypass where a forged `X-WebBench-Remote: 1` header granted access to console admin APIs such as `/api/basic` (remote bypass is now restricted to task-dispatch paths); fixed URL query escaping that caused Bing random image GET to return 404; fixed unwaited async task-history persistence on master shutdown that could lose the last write and cause TempDir cleanup races; fixed the Traditional Chinese "Save settings" label falling back to Spanish |

Validation: `go vet` clean, `go test -race` green and three consecutive full Go test runs pass with Go 1.26.12; Trivy source/dependency and image scans report 0 Critical, 0 High and 0 Medium; Playwright E2E verifies all four interface controls, a real Bing random image download (HTTP 200, 333090 bytes), interface persistence, forged remote header rejection (`/api/basic` 401, `/api/tasks` 200), login animation and login flow, six languages, light/dark themes and 1440/1024/768/390 viewports with zero horizontal overflow and 0 JS errors; container smoke test and `/api/interfaces` pass.

---

### Updated in 0.14.12-web (previous release)

This release adds cumulative downloaded usage and bucketed offline duration to server settings, plus a port column and per-link listening ports with port-level token authentication isolation in share-link management; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Server downloaded usage** | The **Saved servers** table gains a **Downloaded** column, accumulating the actual bytes downloaded by tasks dispatched from this console to each server, with a per-row **Reset usage** action. Usage and last-seen timestamps persist in `config/relay-usage.json` across container restarts and browsers, and are cleared by one-click restore / cache clearing |
| **Bucketed offline duration** | Server reachability is probed and broadcast every 15 seconds; once offline, duration is displayed in buckets of `1 / 5 / 15 / 30 minutes` and `1 / 2 / 5 / 12 / 24 / 48 / 72 hours` (shown as "offline 72+ hours" beyond that), consistent across all six languages without affecting online status |
| **Per-link port & port column** | **Share link management** adds a **Port** column with inline editing for each link's external listening port. The backend listens per port and isolates token authentication by request port, so links on different ports never cross-authorize (blank / 0 follows the global share port); map the extra port in Docker deployments |
| **Six-language parity & responsiveness** | 8 new i18n keys × 6 languages with exact parity, light/dark themes and 1440 / 1024 / 768 / 390 viewports |

Validation: builds with Go 1.26.12 and passes unit tests (only the known upstream `TestProgressAggregation` TempDir cleanup race remains, passing in isolation); Playwright E2E verifies the new columns across six languages, light/dark themes and four viewports with no horizontal overflow and 0 JS errors; Docker image build, container smoke test and Trivy security scan pass.

---

### Updated in 0.14.11-web (previous release)

This release fixes the missing live row in **Share link management** after clicking "Generate share code", makes the local IP editable with live share-code refresh, adds a private-LAN IP hint, explains the three cache-clear buttons and aligns the authorization limit inputs; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Live share-link sync** | Clicking "Generate share code" now immediately creates or updates the corresponding row in **Share link management** below; an empty password also creates a link displayed as **No password**, duplicate passwords reuse the existing row, and editing a link can clear its password back to password-less. Authorization limits are applied immediately |
| **Editable local IP & private-IP hint** | The local IP in **Share code result** becomes an editable field (IP or domain, comma-separated for multiple). Typing refreshes the **Share code (Base64 / plain)** below in real time, with a **Use auto-detected** button. When a private LAN IP is detected, a hint advises changing it to a public IP or domain. Custom addresses only refresh the result box and do not alter the share codes in the link table |
| **Clear-cache button explanations** | Each of the three buttons (**Clear all logs**, **Clear all cache**, **One-click restore**) now carries its own explanation of what is removed (logs, browser cache & server list, config settings & all share links) so users can choose confidently |
| **Aligned authorization limits & settings UI** | Traffic, duration and date limit inputs are fully left/right aligned; share-result fields share equal widths, the random-password button no longer wraps, and card headers have clearer hierarchy |
| **Logo returns home** | Clicking the lemon-bolt logo or title in the top bar returns to the Overview Dashboard and scrolls to the top |
| **Six-language parity** | 10 new i18n keys × 6 languages with exact parity, light/dark themes and four viewport widths |
| **Container & dependency security upgrade** | Build base updated from `golang:1.21-alpine` / `alpine:3.20` to `golang:1.26.12-alpine3.25` / `alpine:3.25.1` (busybox upgraded to 1.38.0-r13), with the Go toolchain and all dependencies refreshed to secure versions; fixes `CVE-2025-68121` (Critical) and 55 other findings in the `COPY /out/webbenchmark` layer caused by Go 1.21.13 and stale dependencies, adapting to `quic-go v0.67.0` (`http3.Transport` / `*quic.Conn`) |

Validation: full Go test suite passes (adds `TestPasswordlessShareCodeSyncsLinkTable`; known upstream `TestProgressAggregation` TempDir cleanup race remains); Playwright E2E covers password-less link creation, custom IP live Base64 refresh and auto-detection restore, private-IP hint, password reuse and edit-to-password-less, cache explanations, exact right-edge alignment of all three limit inputs, logo home navigation, six languages and themes, and 1440/1024/768/390 viewports, with 0 JS errors; Trivy reports 0 Critical, 0 High and 0 Medium findings on the rebuilt image, and container smoke tests pass.

---

### Updated in 0.14.10-web (previous release)

This release fixes the password-less share-code bug, redesigns the settings layout, adds server notes and task-tab controls, and makes every view responsive across desktop, tablet and mobile; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Settings order & layout redesign** | Sidebar tab order is now **Basic Settings → Client & Server Settings → Clear Cache** (Basic Settings by default); client form and share-code result sit side by side filling the width; share-link management is condensed from 9 to 6 columns; server settings becomes a table with notes; all settings cards are full-width and adaptive |
| **Responsive layout & simplified top bar** | All pages adapt to desktop/tablet/mobile widths with scrollable tables and a collapsible icon drawer on narrow screens; the duplicate top-left hamburger button is removed while the drawer triangle ◀ remains; logo and title are left-aligned in both the top bar and the login view |
| **Password-less share-code fix** | Clicking "Generate share code" with an empty password now shows only the password-less `IP:port:` code without creating a random token that overrides it; share-link management covers token/limit-authorized links only, with the **Token** column renamed to **Share code** across all six languages |
| **Server notes & batch management** | Saved servers gain an inline-editable note column (up to 60 chars) persisted in `config/relay-servers.json`, surviving container restarts and browsers; select all / invert / batch delete selected; `/api/relay/servers` accepts both plain share-code strings and `{code, note}` objects |
| **Task-tab rename & batch controls** | Task tabs can be renamed (persisted locally and synced live to the overview); multi-select adds **Start selected** (local tasks from their saved drafts) and **Pause selected** (including remote proxy tasks, stopping without closing tabs) |
| **Default port 9445** | The web console default listen port changes from `8080` to `9445`, synchronized across `main.go`, `Dockerfile`, `docker-compose.yml`, frontend defaults and all documentation examples |
| **Six-language parity** | i18n dictionary grows from 325 to 344 keys with exact parity and light/dark theme support |

Validation: Go tests pass (except the known upstream `TestProgressAggregation` TempDir cleanup race); Playwright E2E covers settings order and two-column layout, password-less share codes, Base64/plain toggle, share-code column naming, server-note persistence and batch selection, task rename and overview sync, batch start/pause, four viewport widths with no horizontal overflow, six languages and themes, with 0 JS errors.

---

### Updated in 0.14.9-web (previous release)

This release focuses on **login authentication, persistent configuration, share-code privacy and layout redesign**; built, verified and published to Docker Hub and GitHub Release.

| Item | Details |
| --- | --- |
| **Settings sidebar tabs** | Settings now uses a left navigation + right content layout with three titled tabs: **Client & Server Settings**, **Basic Settings**, and **Clear Cache** |
| **Basic Settings & login auth** | Adds a login password (0–64 chars) and a custom web console port (1–65535) persisted in `config/config-set.json`. Once a password is set, all `/api/*` endpoints (including SSE) require login; sessions are held via cookie + `X-WebBench-Session`. Remote dispatch uses `X-WebBench-Token` and is unaffected. The login page offers a **Forgot password?** hover tooltip explaining that deleting `config/config-set.json` clears password and custom port; the backend watches the file every second and automatically restores password-less access and the default port without a restart |
| **Instant custom port** | Saving Basic Settings immediately re-listens on the new port inside the running process and redirects the browser (Docker must map the new port); restore / config deletion returns to the startup port |
| **Share-link fix & batch revoke** | Fixes missing link-table entries after clicking "Generate share code" (a random token link is now created even without a password/limits). The table gains a checkbox column with **Revoke selected** and **Revoke all**, stopping all tests dispatched through revoked links |
| **Base64 share codes** | Share-code copy adds a **Base64-encode share code** checkbox, **checked by default**, encoding `IP:port:password` as standard prefix-free Base64 to avoid exposing server details; server settings accept plain and Base64 codes mixed and add them as you type |
| **Date limit for authorization** | Client authorization limits add a **Date limit** (date + time, server local time); combined with traffic and duration limits, meeting any one closes the link authorization and ends its tests |
| **One-click restore** | Clear Cache adds **One-click restore**: deletes `config/config-set.json` (clears password and custom port), browser-local data, backend logs, server list and tokens, returning to the initial state |
| **Left drawer task menu** | Task tabs become a left drawer with a hamburger button and a small triangle to collapse to the far left; order is **Overview Dashboard** → **+ New Task** → **Task tabs** → **Close all** at the bottom; task tabs support multi-select and **Close selected** |
| **Copyright** | Every page footer credits `https://github.com/helloW3c/webbenchmark-web` and `https://github.com/maintell/webBenchmark` |
| **Naming & six-language parity** | "Target hosts" is renamed to **Clients**; the i18n dictionary grows from 285 to 325 keys with exact parity and light/dark theme support |

Validation: 141 Go tests pass (one upstream `TestProgressAggregation` TempDir cleanup race fails identically on the 0.14.7 baseline); two-instance Playwright E2E covers drawer collapse/multi-select/close all, three settings tabs, link creation on Generate share code, default Base64 copy and plain toggle, date limit, batch/all revoke, password and dynamic port switch, login and forgot-password tooltip, config-file deletion auto-reset, one-click restore, instant plain/Base64 server addition, six languages and themes, with 0 JS errors; Docker image build and container smoke test pass.

---

### Release Overview

A containerized web benchmarking console built on the [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14 core engine. Since `0.14.5` it ships three major capabilities: an **Overview Dashboard** as the default landing page, **Client / Server Settings**, and **Host Selection with Remote Task Dispatch**; `0.14.6` fixed share-code copy and tab race issues; `0.14.7` redesigned the host picker and added batch stop and render coalescing. `0.14.8` focused on **fine-grained client authorization and usability**: per-link traffic and duration limits, a multi-token share link table, a repositioned host picker, a subscription-URL format hint, one-click cache clearing and **7 chart refresh-rate presets**. The `0.14.9` release focused on **login authentication, persistent configuration, share-code privacy and layout redesign**: `config/config-set.json` for a login password and custom console port, settings sidebar tabs, default Base64 share codes with instant server-side parsing, date limits and batch revoke, one-click restore, and a collapsible left drawer task menu with footer credits. The `0.14.10` release focused on **settings layout redesign, full responsiveness, the password-less share-code fix, server notes and task-tab enhancements, and the new default port 9445**. The `0.14.11` release focused on **live share-link sync, editable local IP with private-IP hints, clear-cache explanations and aligned authorization limits**. The `0.14.12` release focused on **server downloaded usage, bucketed offline duration and per-link share ports**. The `0.14.13` release focused on **low-level outbound interface selection, Bing random-image connectivity testing, gentle login motion and security fixes**. The `0.14.14` release focused on **the iOS-style date limit calendar and one-click offline host cleanup**. This `0.14.15` release focuses on **server notes across the usage flow and domain/IPv6/HTTPS share-code support**.

A bilingual [Software Requirements Specification](REQUIREMENTS.md) ships with this release, covering functional requirements, interaction rules, API contract and acceptance criteria.

- **Version**: `0.14.15-web` (based on upstream `0.14`)
- **Image**: `wc837/webbenchmark-web:latest`, `wc837/webbenchmark-web:0.14.11`
- **Digest**: `sha256:c7fe6bff2845e90c2cdf6f09373bcca58358dfcf833be9de86d3b9d3a329e9c1`
- **License**: MIT (see `LICENSE`)

### Updated in 0.14.8-web (previous release)

| Item | Details |
| --- | --- |
| **Client authorization traffic limit** | A **Traffic limit** checkbox with a GB value in client settings, applied when generating or adding share links. Once a link's dispatched tests reach the limit, that link's authorization closes automatically and all tests dispatched through it are stopped (task tabs and history are kept) |
| **Client authorization time limit** | A **Time limit** checkbox with an authorization validity in minutes, counted from link creation / re-authorization. On expiry the authorization closes and related tests end. With both conditions enabled, **meeting either one stops and ends the test** |
| **Multi-token share link table** | A new table in client authorization can share and manage multiple tokens: token, status (active / disabled / traffic exhausted / expired), traffic limit, time limit, traffic used and remaining, with add, copy share code, edit limits, enable/disable, re-authorize (reset usage and timer) and delete. Multiple links on the same `IP:port` are supported and can be added / selected separately on the server side |
| **Host picker repositioned** | **Target hosts** moved from the bottom of the config panel to **above Target URL**, so clients are chosen before the test address; the popover now opens downwards |
| **Subscription URL hint** | Advanced options → Subscription URL now explains the required format: an HTTP/HTTPS link whose plain-text response body is a single target URL, refreshed every 30s and taking precedence over Target URL |
| **Clear cache** | The settings page adds **Clear all logs** (backend and frontend logs of all tasks) and **Clear all cache** (browser-local config, task drafts, logs, language/theme, host list, chart preset, backend logs and server list, then reload to the initial state); running tasks are not affected |
| **Live chart refresh rate** | Both charts share a 7-preset selector: last 45s / 0.5s, 90s / 1s, 180s / 2s, 270s / 3s, 450s / 5s, 900s / 10s and 1350s / 15s sampling. Backend sampling stays at 0.5s; the frontend aggregates into a constant 90 points and throttles redraws |
| **Six languages & APIs** | i18n dictionary grows from 233 to 285 keys with exact parity; new `GET/POST /api/relay/tokens`, `POST /api/cache/clear` and an SSE `tokens` event |

Validation: 138 Go tests pass (one upstream `TestProgressAggregation` TempDir cleanup race fails identically on the 0.14.7 baseline and is unrelated); two-instance Playwright E2E covers six languages, themes, link table CRUD, same-IP multi-link dispatch, traffic-limit auto-close (measured: status became "traffic exhausted" at 0.003 GB, task stopped, reuse returned 401, other links stayed active), chart preset sync and cache clearing; Docker image build and container smoke test pass.

---

### Updated in 0.14.7 (previous release)

| Item | Details |
| --- | --- |
| **Redesigned host picker** | The horizontal host bar under the tab bar is gone. A **Target hosts** popover now sits above the Start button in the config panel: the trigger shows `Local` by default and `Local +N` when remote hosts are checked; the popover lists local plus every registered remote server (with online status dots), Select all / Invert and a selected counter, and closes on outside click or Esc. Saves tab-bar space and keeps the config panel tidy |
| **Batch stop from the task table** | The overview table gains a row-checkbox column with a header select-all, plus **Stop selected** and **Stop all** buttons. Only running tasks are stopped; tabs and historical metrics are preserved, and already-finished tasks are not re-requested or errored |
| **Local / remote naming** | The host column shows `Local task` or `Remote task (IP:port)`; the task column and tab titles use `Local task N` / `Remote task N`, making the task source obvious |
| **Thousands separators** | Completed requests, failures and timeout / rejected buckets are formatted with thousands separators (e.g. `183,224`) for quick reading; counting logic is unchanged |
| **Overview render coalescing** | Previously each task's snapshot rebuilt the whole table and redrew the chart inside the same 0.5-second window. Renders are now coalesced to once per window, significantly reducing browser CPU usage with many tasks |
| **Interaction fix** | Clicking the already-active task tab from the overview dashboard now returns to the task view |
| **Six-language parity** | i18n dictionary grows from 221 to 233 keys with exact parity across 简体中文 / English / 日本語 / Русский / 繁體中文 / Español; light and dark themes adapted |

### Investigation: request counts and CPU usage

| Item | Measured result |
| --- | --- |
| High completed-request counts | **Counts are accurate, not double-counted**: a stable target server received 183,190 requests while the UI reported 183,224 — the delta is only in-flight requests at stop time. With small response bodies, high concurrency legitimately reaches hundreds of thousands of requests |
| Higher CPU than earlier versions | **The benchmark engine is fine**: under the same load 0.14.4 and 0.14.6 consumed 8.02 s and 8.14 s of CPU with identical throughput, and the parent process used near-zero CPU. The difference came from the UI re-rendering the entire overview table every 0.5 s per task; this release coalesces those renders |

### Fixed in 0.14.6

| Issue | Fix |
| --- | --- |
| **Share code copy failed** | Copying relied solely on the Clipboard API, which is blocked outside secure contexts (plain HTTP LAN access or embedded preview) and showed "Copy failed, please copy manually"; it now uses the Clipboard API when available and falls back to text-selection copy, so share codes and local IP / port / password copy reliably |
| **Duplicate tabs / two tabs closed at once** | Closing a tab used a stale array index with `splice`, racing with the backend's authoritative SSE `tasks` event, deleting an unrelated tab and desynchronizing frontend and backend; clicking `+` after closing all tabs then produced two tabs. Removal is now idempotent by task ID, auto-creating a filler task on last close is removed, new/close actions are guarded against re-entry, and backend `ensureAtLeastOne` is atomic. Zero tabs are allowed and `+` always creates exactly one task |

### New in 0.14.5

| Module | Details |
| --- | --- |
| **Overview Dashboard (default home)** | Aggregates all local and remote tasks: current / average / peak throughput, downloaded bytes, completed requests, failed requests (timeout and rejected buckets), elapsed time, concurrency and ramp phase, 45-second aggregate throughput chart, process CPU, total busy CPU, softirq, memory usage and system load; a pinned "Overview Dashboard" tab sits at the far left |
| **Task Table & Pagination** | Columns for host, task, status, target, throughput and resource metrics plus Open / Stop / Close actions; **20 tasks per page** by default, switchable to **10 / 20 / 50**, with Previous / Next and page indicator |
| **Client Settings** | Custom 0–16 char password or one-click random 6-digit numeric password; public port (1–65535, with an extra listener when different from the console port); displays local IP, port, password and `IP:port:password` share codes with one-click copy |
| **Server Settings** | Multi-line input accepting one share code per line with format validation and invalid-line skipping; server list shows online / offline status and supports removal |
| **Remote Dispatch** | After checking local and remote hosts in the **Target hosts** popover, clicking Start dispatches the same config to all of them; the client automatically adds a live task tab, while the server creates a proxy tab (`r` prefix) aggregated into the overview |
| **Remote Auth & Stream Forwarding** | Remote requests carry `X-WebBench-Remote` and `X-WebBench-Token`; non-empty client passwords are compared in constant time (401 on mismatch); the server forwards remote SSE with frame `id` rewritten to the local task ID |
| **New APIs** | `GET/POST /api/relay/client`, `GET/POST /api/relay/servers`, `POST /api/relay/dispatch`; authenticated remote calls on `/api/tasks` |

### Existing Capabilities

| Module | Details |
| --- | --- |
| Multi-task tabs | Browser-like tab bar: `+` creates an independent child-process benchmark with copied settings; each tab shows status and live rate, `×` stops and closes it; unlimited tasks, restored after reload |
| Stop conditions | 9 thresholds — duration, clock time (browser local time), total download (GB), process CPU, process memory (MB), process/system memory (%), system memory (%), system CPU and failed requests; OR logic, **none enabled by default**, localized stop reason |
| Six languages & themes | One-click switch across 简体中文 / English / 日本語 / Русский / 繁體中文 / Español; light/dark theme adapts cards, tables, charts and logs; preferences saved locally |
| Live telemetry | Current / average / peak throughput, downloaded bytes, completed and failed requests (timeout and rejected buckets), elapsed time, concurrency and ramp phase, 45-second chart, process CPU, total busy CPU, softirq, memory usage and system load |
| Lemon-bolt logo | Custom lemon + lightning SVG in the top bar and browser tab |
| Automatic concurrency ramp | Leave concurrency at `0` to find the highest stable throughput; ± fine-tuning or a fixed thread count |
| Full benchmark options | HTTP/1.1·2·3 (QUIC), custom headers (`Random<N>`), POST/random payloads, Referer, custom IPs, randomized XFF, IPv6, receive buffer, raw mode, protocol probe and more |
| Control & export | Start / stop anytime, clear logs, export per-task JSON / CSV |
| Container & upstream compatibility | Multi-stage `Dockerfile` (`golang:1.21-alpine` → `alpine:3.20`), `docker-compose.yml`, `.dockerignore`; non-root user; original CLI and distributed Master / Agent modes retained |
| Documentation | Bilingual `README.md`, requirements spec `REQUIREMENTS.md`, upstream reference `README.upstream.md`, these release notes |

### Quick Start

**Option 1: Pull from Docker Hub**

```bash
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

Open `http://localhost:9445` for the overview dashboard; click `+` to add a parallel task, or ⚙ for client/server settings.

**Option 2: Build from the source archive**

```bash
tar -xzf webbenchmark-docker-0.14.15.tar.gz
cd webbenchmark-docker-0.14.10
docker compose up -d --build
```

**Option 3: Load the offline image**

```bash
docker load -i webbenchmark-web-0.14.15-image.tar
docker run -d --name webbenchmark-web -p 9445:9445 wc837/webbenchmark-web:latest
```

> To benchmark a service on the host machine, use `http://host.docker.internal:<port>/` or `--network=host`.
> For multi-host dispatch, ensure each client's public port is reachable on the LAN (map the port in Docker or use host networking).

### Release Assets

| File | Description |
| --- | --- |
| `webbenchmark-docker-0.14.15.tar.gz` | Full source + frontend + Docker config + bilingual docs and requirements spec (Linux/macOS) |
| `webbenchmark-docker-0.14.15.zip` | Same contents (Windows friendly) |
| `webbenchmark-web-0.14.15-image.tar` | Offline image exported with `docker save` |
| `SHA256SUMS.txt` | SHA256 checksums of the archives |

```bash
sha256sum -c SHA256SUMS.txt
```

### Notes & Disclaimer

- **Only benchmark systems you own or have explicit permission to test.** High concurrency can saturate a target and trigger protective controls; see `README.upstream.md`.
- Each task runs in an isolated child process; many parallel tasks or multi-host dispatch multiply CPU, memory and network usage — use stop conditions and resource monitoring.
- Share codes contain the access password: exchange them only on trusted networks. Remote auth uses a shared password, not user accounts.
- Container network mode (bridge / host) significantly affects achievable throughput.
- See `README.md` and `REQUIREMENTS.md` for full parameters, REST API, environment variables and acceptance criteria.

### Publishing to GitHub

1. Push this directory to `main`:
   ```bash
   git add .
   git commit -m "Release 0.14.15-web: server notes in usage flow and domain/IPv6/HTTPS share codes"
   git push -u origin main
   ```
2. In the repository, open **Releases → Draft a new release**, set tag `v0.14.15-web`, title `0.14.15-web — 备注贯穿使用链路与域名/IPv6/HTTPS 支持 / Server Notes & Domain/IPv6/HTTPS Share Codes`, and paste this `RELEASE_NOTES.md` as the body.
3. Upload `webbenchmark-docker-0.14.15.tar.gz`, `webbenchmark-docker-0.14.15.zip`, `SHA256SUMS.txt` (optionally the offline image tar) and publish.

With [gh](https://cli.github.com/) authenticated:

```bash
gh release create v0.14.15-web \
  --title "0.14.15-web — 备注贯穿使用链路与域名/IPv6/HTTPS 支持 / Server Notes & Domain/IPv6/HTTPS Share Codes" \
  --notes-file RELEASE_NOTES.md \
  webbenchmark-docker-0.14.15.tar.gz \
  webbenchmark-docker-0.14.15.zip \
  webbenchmark-web-0.14.15-image.tar \
  SHA256SUMS.txt
```
