# WebBenchmark Web Console — 需求规格说明书 / Software Requirements Specification

| 项目 / Item | 内容 / Value |
| --- | --- |
| 文档版本 / Doc version | `0.14.15-web`（2027-01-02） |
| 产品 / Product | WebBenchmark Web Console（Docker Hub: `wc837/webbenchmark-web`；GitHub: `helloW3c/webbenchmark-web`） |
| 上游引擎 / Upstream core | [maintell/webBenchmark](https://github.com/maintell/webBenchmark) v0.14（MIT） |
| 状态 / Status | 已实现并验收 / Implemented and verified |
| 读者 / Audience | 产品、研发、测试、部署运维 / Product, engineering, QA, operations |

> 本文档定义 `0.14.15-web` 的功能需求、交互规则、接口契约与验收标准。中文在前，English follows.

---

# 第一部分 中文

## 1. 背景与目标

已有的 Web 压测控制台支持多任务标签页、六语言界面、明暗主题与条件停止，但当并行任务数量增加、或需要把压测负载分摊到多台局域网主机时，操作者缺少「一屏掌握全局」的总览入口，也无法从一台控制端统一向多台机器下发任务。

`0.14.15-web` 的目标：

1. **全局可观测**：提供默认首页总仪表盘，汇总本机与所有远程任务的实时吞吐量、请求结果与资源指标，并以可分页表格检索全部任务。
2. **分布式可控**：提供客户端 / 服务端设置页，以分享码建立主机信任关系，支持从服务端勾选本机与多台远程主机并一键下发同一压测配置。
3. **多语言一致**：所有新增页面、状态、提示与表格字段在简体中文 / English / 日本語 / Русский / 繁體中文 / Español 六种语言中同步一致，并适配浅色 / 深色主题。

## 2. 范围与角色

| 角色 | 职责 |
| --- | --- |
| 服务端（控制端） | 运行 Web 控制台，配置远程服务器列表，选择目标主机并下发压测任务，查看总仪表盘与全部任务 |
| 客户端（受控端） | 设置访问密码与对外端口，生成分享码；接收服务端下发的任务，执行压测并回传实时指标 |
| 本机 | 每个实例默认包含的本地任务执行节点，始终可作为主机选择项 |

**包含**：总仪表盘、客户端设置、服务端设置、主机选择、远程任务下发与实时数据汇聚、既有单任务 / 多任务 / 条件停止能力的持续兼容。
**不包含**：跨公网的安全加密隧道、用户账号与权限体系、远程节点自动发现（当前通过分享码手工登记）、远程文件导出聚合。

## 3. 术语表

| 术语 | 定义 |
| --- | --- |
| 分享码 | 形如 `IP:端口:密码` 的字符串，用于唯一标识一台可访问的客户端；密码为空时写作 `IP:端口:` |
| 主机 | 本机或由服务端登记的一台远程客户端，用 `IP:端口` 区分 |
| 任务 | 一次压测执行实例；每个任务由独立子进程承载，拥有独立配置、指标、曲线、日志与导出 |
| 远程任务 | 服务端向远程主机下发后，在服务端创建的代理任务（ID 以 `r` 前缀标识），其指标由远程客户端实时推送 |
| SSE 帧 ID | `/api/stream` 聚合事件流中每帧的 `id: {taskId}` 字段，前端据此将事件分发到对应标签 |

## 4. 功能需求

### FR-01 总仪表盘（默认首页）

- **FR-01-1 首页定位**：用户打开控制台时默认展示总仪表盘，而非单个任务的配置 / 仪表盘视图；标签栏最左侧设置固定的「总仪表盘」标签，可随时返回。
- **FR-01-2 汇总指标**：实时汇总**所有本机与远程任务**的当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时与拒绝分桶）、运行时长、并发与爬坡阶段、进程 CPU、整机繁忙 CPU、softirq、内存占用与系统负载。速率与字节类指标为各任务求和；平均速率按总下载量 / 总运行时长加权；阶段不一致时显示「多阶段」。
- **FR-01-3 总速率曲线与刷新速率**：以 0.5 秒为基础采样聚合所有任务的实时速率，绘制总吞吐量曲线；曲线窗口 / 采样密度可选 7 档（45s/0.5s、90s/1s、180s/2s、270s/3s、450s/5s、900s/10s、1350s/15s），默认 45s/0.5s，按档位聚合为恒定 90 点并节流重绘，档位保存在浏览器本地。任务页实时速率曲线共用同一档位。
- **FR-01-4 任务总览表格**：汇总表格首列为行复选框（表头提供当前页全选），展示每个任务的主机、任务、状态、目标地址、当前 / 平均 / 峰值速率、总下载量、完成请求、失败数（超时 / 拒绝）、并发 / 阶段、资源指标与操作（查看 / 停止 / 关闭）。主机列区分「本地任务」与「远程任务（IP:端口）」，任务列与标签标题一致使用「本地任务 N」/「远程任务 N」；完成请求、失败请求与超时 / 拒绝数均带千分位分隔。
- **FR-01-5 分页控制**：默认 **20 个任务 / 页**，可切换 **10 / 20 / 50 个任务 / 页**；提供上一页、下一页与「第 X / Y 页 · 共 N 个任务」提示；切换每页条数后回到第 1 页。
- **FR-01-6 空态**：无任务时显示本地化空态提示，引导新建任务。
- **FR-01-7 批量暂停**：提供「暂停选中」与「暂停所有」按钮，仅对运行中的任务调用单任务停止接口，立即停止压测并保留标签、曲线与历史指标；已结束任务不重复发送停止请求，选中状态随任务列表刷新同步。

### FR-02 客户端设置

- **FR-02-1 访问密码**：允许自定义 **0–16 位**密码；0 位表示无需密码。提供「随机生成 6 位」按钮，生成 6 位数字密码。
- **FR-02-2 对外端口**：可输入 `1–65535` 的端口；若与控制台当前监听端口不同，后端额外监听该端口用于接收远程任务，保证分享码可直接连通。
- **FR-02-3 生成分享码**：点击「生成分享码」后，后端返回该实例所有可用本机 IPv4 地址对应的 `IP:端口:密码` 列表。
- **FR-02-4 结果展示与复制**：底部展示本机 IP、端口、密码与每条分享码，均提供一键复制按钮及复制成功 / 失败反馈。
- **FR-02-5 授权流量限制**：提供「流量限制」勾选与 GB 数值（1 GB = 1024³ 字节）。生成或新增分享链接时生效；该链接下发的任务累计下载量达到上限后，自动关闭该链接授权并停止由它下发的全部测试，保留任务标签与历史数据。
- **FR-02-6 授权时间限制**：提供「时间限制」勾选与授权有效分钟数，从链接生成 / 重新授权起算；到点自动关闭授权并结束相关测试。流量与时间同时启用时**任一达标即停止并结束测试**。
- **FR-02-7 多分享链接表格**：客户端授权功能提供表格框管理多个 token，显示 token、状态（生效中 / 已停用 / 流量用尽 / 已到期）、流量限制、时间限制、已用流量与剩余量；支持新增、复制分享码、编辑限制、启用/停用、重新授权（清零用量并重新计时）与删除；同一 `IP:端口` 下允许多个 token 链接。

### FR-03 服务端设置

- **FR-03-1 批量录入**：提供一个多行输入框，一行一个 `IP:端口:密码` 分享码；提交后后端逐行校验格式，非法行跳过并提示数量。
- **FR-03-2 服务器列表**：展示已登记服务器地址与在线 / 离线状态，支持单条移除；在线状态由后端探测得出。
- **FR-03-3 持久化**：服务器列表与客户端配置在实例内保持；页面刷新后仍可读取。

### FR-04 主机选择与远程下发

- **FR-04-1 目标主机弹层**：位于配置面板**最上方、目标地址之上**（先选客户端，后填测试地址），触发器**默认显示「本机」并仅勾选「本机」**；点击后向下展开多选弹层，列出本机与所有已登记远程服务器（含在线状态圆点），勾选远程主机后触发器显示「本机 +N 台」。同一 `IP:端口` 的多条链接以 `host · token` 区分列出并可分别勾选。
- **FR-04-2 全选 / 反选**：提供「全选」「反选」按钮与「已选 n / 总 m 台」计数。
- **FR-04-3 一键下发**：点击「开始测试」后，将当前表单配置同时下发至所有勾选主机；本机按既有流程创建本地任务，远程主机按分享码建立带鉴权的任务。
- **FR-04-4 客户端自动建标签**：客户端收到任务后自动新增任务标签并展示实时指标、曲线与日志，状态与总仪表盘同步。
- **FR-04-5 服务端远程标签与汇总**：服务端对每台远程主机创建代理任务标签（ID 以 `r` 前缀标识），通过转发远程 SSE 流（帧 `id` 重写为本地任务 ID）汇聚实时数据，并纳入总仪表盘与表格。
- **FR-04-6 鉴权**：远程请求携带 `X-WebBench-Remote: 1` 与 `X-WebBench-Token`；任一条生效中的分享链接 token 匹配即放行，已停用、到期或流量耗尽的 token 返回 `401 Unauthorized`，使用常量时间比较防止时序侧信道。

### FR-05 既有能力兼容

- **FR-05-1 多任务标签页**：点击 `+` 以当前配置新建独立子进程任务，标签按来源显示「本地任务 N」或「远程任务 N」、状态与实时速率，`×` 自动停止并关闭任务，任务数不限，刷新后恢复标签与配置。
- **FR-05-2 条件停止**：9 类阈值（时长、指定时刻、总下载量 GB、进程 CPU、进程内存 MB、进程内存 / 系统内存 %、系统内存 %、整机 CPU、失败请求数），OR 逻辑任一达标即停，**默认全不选**，触发原因以六语言展示。
- **FR-05-3 六语言与主题**：285 个国际化键在六种语言中一一对应、零缺失；明暗主题覆盖所有页面、表格、曲线与日志。
- **FR-05-4 压测参数与导出**：完整支持 HTTP/1.1·2·3(QUIC)、自动并发爬坡、自定义请求头、POST / 随机载荷、raw 模式等；单任务支持 JSON / CSV 导出，旧版 REST 端点保持兼容。

### FR-06 订阅地址说明与清理缓存

- **FR-06-1 订阅地址说明**：任务标签页「高级选项 → 订阅地址」下方提供格式说明，明确需填写响应正文为纯文本单个目标 URL 的 HTTP/HTTPS 链接、每 30 秒自动刷新且优先于「目标地址」；六语言同步。
- **FR-06-2 一键清理日志**：右上角设置页提供「一键清理日志」，清空全部任务的后端与前端运行日志，不影响任务、曲线与配置。
- **FR-06-3 一键清理所有缓存**：提供「一键清理所有缓存」，需二次确认；清空浏览器本地配置、任务草稿、日志、语言 / 主题、主机列表、选中状态、曲线档位，以及后端日志与服务器列表，刷新后回到初始状态；**不停止或删除正在运行的任务**。

### FR-07 基础设置、登录鉴权与一键还原（0.14.9）

| 编号 | 需求 |
| --- | --- |
| FR-07-1 | 设置页左侧提供「客户端与服务端设置」「基础设置」「清理缓存」三个标题 tab |
| FR-07-2 | 基础设置可设置 0–64 位登录密码与 1–65535 控制台监听端口，持久化至 `config/config-set.json`；保存后立即重监听并跳转 |
| FR-07-3 | 设置密码后所有 `/api/*`（含 SSE）需登录，会话通过 cookie 与 `X-WebBench-Session` 保持；`X-WebBench-Remote: 1` 远程请求由 token 独立鉴权 |
| FR-07-4 | 登录页「忘记密码？」悬浮说明指导删除 `config/config-set.json`；后端每秒检测文件删除，自动清除密码与自定义端口并恢复默认监听，无需重启 |
| FR-07-5 | 清理缓存「一键还原」删除 `config/config-set.json`、清空浏览器本地全部缓存与后端日志/服务器列表/链接，恢复初始状态 |

### FR-08 分享码安全、日期限制与批量停权（0.14.9）

| 编号 | 需求 |
| --- | --- |
| FR-08-1 | 客户端复制分享码默认勾选 Base64 编码（无前缀标准 Base64），可切换明文 |
| FR-08-2 | 服务端设置接受明文与 Base64 分享码混合输入，输入时即时解析添加/更新服务器列表 |
| FR-08-3 | 点击「生成分享码」后「分享链接管理」必须出现对应链接记录 |
| FR-08-4 | 授权限制新增「日期限制」（日期 + 具体时刻，服务器本地时间），与流量/时长任一达标即关闭授权并结束相关测试 |
| FR-08-5 | 分享链接管理支持多选「批量停止授权」与「全部停止授权」 |

### FR-09 左侧抽屉菜单与版权信息（0.14.9）

| 编号 | 需求 |
| --- | --- |
| FR-09-1 | 任务标签为左侧抽屉式菜单，小三角可收起到最左侧（顶栏不再设重复 ☰ 按钮）；顺序为总仪表盘、+ 新建任务、任务标签、底部关闭所有 |
| FR-09-2 | 任务标签支持多选后「关闭选中」与「关闭所有」 |
| FR-09-3 | 所有页面底部版权信息指向 `https://github.com/helloW3c/webbenchmark-web` 与 `https://github.com/maintell/webBenchmark` |
| FR-09-4 | 压测配置「目标主机」更名为「客户端」，六语言同步一致 |

### FR-10 设置页布局、全站自适应与默认端口（0.14.10）

| 编号 | 需求 |
| --- | --- |
| FR-10-1 | 设置页左侧 tab 顺序为基础设置 → 客户端与服务端设置 → 清理缓存，默认打开基础设置 |
| FR-10-2 | 客户端表单与分享码结果并排铺满；分享链接管理压缩为 6 列紧凑表格；服务端设置改为带备注的表格；消除右侧大片留白 |
| FR-10-3 | 所有页面在桌面 / 平板 / 手机宽度下自适应、无横向溢出；窄屏抽屉折叠为图标条并可覆盖展开 |
| FR-10-4 | 顶栏与登录页 logo、标题左对齐；删除重复的 ☰ 按钮，保留抽屉小三角 |
| FR-10-5 | Web 控制台默认监听端口由 `8080` 改为 `9445`，Go 默认值、Dockerfile、compose 与示例同步 |

### FR-11 服务器备注、任务标签管理与无密码分享修复（0.14.10）

| 编号 | 需求 |
| --- | --- |
| FR-11-1 | 访问密码留空点击「生成分享码」仅展示 `IP:端口:` 分享码，不自动生成随机 token 覆盖；分享链接管理列名统一为「分享码」，六语言同步 |
| FR-11-2 | 服务器表格支持行内编辑备注（最长 60 字），后端持久化至 `config/relay-servers.json`；`/api/relay/servers` 兼容字符串与 `{code, note}` |
| FR-11-3 | 服务器表格支持全选、反选与批量删除选中 |
| FR-11-4 | 任务标签支持重命名并本地持久化，总仪表盘任务名实时同步 |
| FR-11-5 | 任务标签多选支持「开始选中」（仅本地任务，按标签草稿配置）与「暂停选中」（含远程任务，仅停止不关闭标签） |

### FR-12 分享码实时同步、本机 IP 可编辑与设置页打磨（0.14.11）

| 编号 | 需求 |
| --- | --- |
| FR-12-1 | 点击「生成分享码」后「分享链接管理」实时新增或更新对应链接；访问密码留空时创建显示为「免密」的链接，相同密码复用不重复；编辑链接支持将密码清空改回免密，并同步套用流量/时长/日期限制 |
| FR-12-2 | 「分享码结果」的本机 IP 为可编辑输入框，支持 IP 或域名、多个以逗号分隔；输入后底部 Base64 / 明文分享码实时刷新，并提供「恢复自动识别」；自定义地址仅影响结果区，不改动链接管理表格 |
| FR-12-3 | 自动识别到内网/私有 IP 时显示六语言提示，引导用户改为公网 IP 或域名；使用自定义地址时显示作用范围提示 |
| FR-12-4 | 清理缓存三个按钮各自附带影响范围说明；流量/时长/日期三项限制输入框左右对齐；点击顶栏 Logo 或标题返回总仪表盘首页 |

### FR-13 服务器用量与离线时长、分享链接独立端口（0.14.12）

| 编号 | 需求 |
| --- | --- |
| FR-13-1 | 「已添加服务器」表格新增「已用下载量」列，按本控制台下发至该服务器的任务下载字节增量累计，并支持单行重置；用量与最后在线时间持久化至 `config/relay-usage.json`，一键还原 / 清理缓存时一并清空 |
| FR-13-2 | 后台每 15 秒探测服务器在线状态并广播；离线后按 1/5/15/30 分钟与 1/2/5/12/24/48/72 小时分档显示离线时长（超过 72 小时显示「离线 72 小时以上」），六语言同步 |
| FR-13-3 | 「分享链接管理」新增「端口」列，支持行内编辑每条链接对外监听端口；后端按端口启动监听并依据请求端口做 token 鉴权隔离，未指定端口（0）的链接跟随全局分享端口，删除链接后自动关闭不再使用的额外端口 |

### FR-14 出站网卡选择、连通性测试与登录页动效（0.14.13）

| 编号 | 需求 |
| --- | --- |
| FR-14-1 | 基本设置提供网卡下拉框、刷新网卡、测试网卡与保存设置四个功能位；列出所有非回环网卡及 IPv4，默认自动选择，选中网卡持久化至 `config/config-set.json` 的 `interface` 字段 |
| FR-14-2 | 所选网卡在底层 `net.Dialer.LocalAddr` 绑定出站源 IP，覆盖 HTTP/1.1、HTTP/2、HTTP/3（QUIC UDP 独立绑定），保留 `-i` / `-4/-6` / `-rcvbuf` 语义且不改变分享码本机 IP 识别 |
| FR-14-3 | 测试网卡用所选网卡 GET Bing 每日图片接口解析随机图片地址并实际下载，校验 HTTP 200 与字节非空，显示状态码、大小与耗时；图片 URL 限定 Bing 域名白名单，10 秒超时且串行执行 |
| FR-14-4 | 网卡选择处显示六语言风险提示，说明多网卡选错可能导致程序无法运行并建议先测试；登录页加入柠檬闪电柔和动效（纯 CSS、≤0.6s、支持 `prefers-reduced-motion`、不影响登录逻辑） |
| FR-14-5 | 安全约束：远程下发 header `X-WebBench-Remote: 1` 仅允许访问任务下发路径白名单，管理类接口必须经控制台会话鉴权 |

### FR-15 iOS 风格日期限制选择器与一键删除离线主机（0.14.14）

| 编号 | 需求 |
| --- | --- |
| FR-15-1 | 授权限制「日期限制」点击后弹出 iOS UIDatePicker 风格日历面板：月份标题与前后切换、周标题、42 格日期网格、圆形选中与今天描边、独立时/分滚轮列、取消与确定；确认后写回 `YYYY-MM-DDTHH:mm`，取消 / Esc / 遮罩点击不改动原值 |
| FR-15-2 | 「已添加服务器」提供 4 项一键删除：一键清理离线主机、删除离线 24 小时以上主机、删除离线 72 小时以上主机、删除全部主机；离线时长基于 `config/relay-usage.json` 的最后在线时间，从未上线主机按离线处理但不计入 24h/72h 分档 |
| FR-15-3 | UI 主次分层：主工具栏保留「一键清理离线主机」与全选/反选/删除选中，其余危险操作收进「批量清理 ▾」下拉菜单并实时显示匹配数量与服务器在线统计；所有一键删除均需二次确认并显示删除数量 |
| FR-15-4 | 新增 21 个国际化键 × 6 语言，弹层在桌面居中、移动端贴底，四视口零横向溢出 |

### FR-16 服务器备注使用链路展示与域名/IPv6/HTTPS 分享码（0.14.15）

| 编号 | 需求 |
| --- | --- |
| FR-16-1 | 服务器备注在「压测配置 → 客户端 → 选择服务器」主机 chip 与「任务总览」远程任务行显示为「备注 IP:端口」；无备注时仅 IP:端口，同 IP:端口 多条密码附加「· 密码」 |
| FR-16-2 | 分享码格式为 `[http(s)://]HOST:端口:密码`，HOST 支持 IPv4、域名与 `[IPv6]` 方括号字面量，明文与 Base64 均可；严格校验 host 与端口，域名小写规范化，裸 IPv6 提示需加方括号 |
| FR-16-3 | 服务端健康探测、远程下发、SSE 代理与停权清理严格使用分享码内主机与端口；支持 `https://` 前缀或未写协议时端口 443 自动 HTTPS，HTTPS 允许自签证书以兼容内网域名映射反代 |
| FR-16-4 | 客户端「本机 IP / 域名」支持手填域名、IPv6、带端口或 `https://` 前缀；IPv6 自动加方括号，地址自带端口时覆盖对外端口而不重复拼接，分享结果展示实际端口集合；六语言提示同步更新 |

## 5. 非功能需求

| 类别 | 要求 |
| --- | --- |
| 实时性 | 任务快照与 SSE 推送间隔 0.5 秒；总仪表盘渲染合并节流（同一 0.5 秒窗口内多路 snapshot 只重建一次表格与曲线），避免任务数增加时前端 CPU 成倍上升 |
| 隔离性 | 每个任务在独立子进程中运行并分配独立 loopback 端口；单任务异常不影响其他任务与父进程 |
| 资源 | 镜像 `linux/amd64`、非 root 运行、约 18 MB；前端资源 `go:embed` 内嵌，无外部静态文件依赖 |
| 安全 | 远程下发支持密码鉴权；分享码不外泄密码以外的敏感信息；仅限授权目标压测 |
| 可用性 | 已发布 Docker Hub 镜像 `0.14.15` / `latest` 与 GitHub Release `v0.14.15-web`（源码包、离线镜像、SHA256 校验和） |

## 6. 交互规则与边界条件

| 场景 | 预期行为 |
| --- | --- |
| 密码超过 16 位 | 拒绝提交并提示「密码不能超过 16 位」 |
| 端口不在 1–65535 | 拒绝提交并提示「请输入 1-65535 的端口」 |
| 分享码格式非法 | 跳过该行并提示跳过行数，不影响合法行 |
| 未勾选任何主机即开始 | 仅合法勾选主机执行；若无勾选则不产生远程下发 |
| 远程主机离线 | 该主机下发失败并记录原因，其他在线主机继续执行 |
| 远程任务关闭 | 服务端删除本地代理任务并请求远程客户端停止对应任务 |
| 每页条数切换 | 页数重算并回到第 1 页；上一页在第 1 页、下一页在末页时禁用 |
| 切换语言 / 主题 | 总仪表盘、表格、设置页、目标主机弹层与提示文案同步更新，偏好保存在浏览器本地 |
| 批量暂停含已结束任务 | 只对运行中的任务发送停止请求，已结束任务不触发 409 冲突，提示实际停止数量 |
| 点击弹层外部或按 Esc | 目标主机弹层自动收起，弹层内的全选 / 反选与勾选不关闭弹层 |
| 关闭全部标签后新建 | 允许 0 个任务标签；此时点击 `+` 只新建 1 个任务，前端标签与后端任务列表始终一致，关闭操作不受 SSE `tasks` 事件与本地状态竞态影响 |
| 非 HTTPS 环境复制分享码 | Clipboard API 不可用时自动降级为文本选区复制，成功显示「已复制」，不出现「复制失败」 |
| 启用流量 / 时间限制但未填有效值 | 拒绝提交并提示「启用条件时请填写有效数值」 |
| 链接流量达到上限或授权到期 | 该链接状态变为「流量用尽」/「已到期」，自动停止其下发的全部测试（保留标签与历史），后续使用该 token 的远程请求返回 401；其他链接不受影响 |
| 多个授权条件同时启用 | OR 逻辑，任一达标即关闭授权并结束测试 |
| 同一 IP:端口 多个 token | 服务端可保存并在主机弹层分别勾选、分别下发；已保存服务器以 `host:token` 为唯一键 |
| 点击「一键清理所有缓存」 | 二次确认后清空本地与后端缓存并刷新，正在运行的任务继续执行；点击「一键清理日志」仅清空日志并提示清理的任务数 |
| 切换曲线刷新速率 | 两处曲线选择器与提示文案同步，曲线窗口与重绘节流按所选档位生效，刷新页面后档位保留 |

## 7. 接口契约

| 方法 | 路径 | 请求 / 响应 |
| --- | --- | --- |
| `GET` / `POST` | `/api/relay/client` | 读取 / 设置 `{ "password": string(0..16), "port": int(1..65535) }`；返回 `ips`、`port`、`password`、`shareCodes` |
| `GET` / `POST` | `/api/relay/servers` | 读取 / 设置 `{ "servers": ["IP:端口:密码", ...] }`；返回含 `online` 状态与 `key`（`host:token`）的服务器列表 |
| `GET` / `POST` | `/api/relay/tokens` | 读取 / 管理分享链接；`POST` 请求 `{ "action": "create\|update\|reset\|delete", "id", "token", "enabled", "limitGB", "maxGB", "limitMinutes", "maxMinutes" }`，返回完整链接列表（`status`、`bytesUsed`、`remainingSec`、`remainingGB`、`codes`） |
| `POST` | `/api/cache/clear` | `{ "scope": "logs"\|"all" }`；清日志，`all` 额外清空后端服务器列表；返回清理的任务数 |
| `POST` | `/api/relay/dispatch` | `{ "hosts": ["IP:端口", ...], "config": {...} }`；返回每台主机的下发结果 |
| `GET` / `POST` | `/api/tasks` | 列出任务 / 新建任务并返回 `id`；远程请求需带 `X-WebBench-Remote` 与 `X-WebBench-Token` |
| `DELETE` | `/api/tasks/{id}` | 停止并删除任务，远程任务同步通知客户端 |
| `ANY` | `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export` | 单任务操作与导出 |
| `GET` | `/api/stream` | 聚合 SSE 事件流（0.5 秒，帧带 `id: {taskId}`），包含 `tasks`、`snapshot`、`logs`、`tokens`、`remote` 事件 |
| `POST` | `/api/start` `/api/stop` `/api/adjust` | 兼容旧端点，映射到首个任务 |
| `GET` | `/api/health` `/api/status` `/api/export?format=csv\|json` | 健康检查、快照与速率历史导出 |

## 8. 验收标准

- [ ] **AC-01** 打开首页即见总仪表盘，汇总指标包含 FR-01-2 全部字段，45 秒总速率曲线可见。
- [ ] **AC-02** 任务表格默认每页 20 条，可切换 10 / 20 / 50，上一页 / 下一页与页码提示正确。
- [ ] **AC-03** 客户端随机生成密码为 6 位数字；自定义与随机密码均限制 0–16 位；分享码可在底部复制。
- [ ] **AC-04** 服务端一行一个粘贴分享码后，服务器列表显示正确在线状态；非法行被跳过并提示。
- [ ] **AC-05** 配置面板「目标主机」弹层默认仅「本机」，全选 / 反选、已选计数与「本机 +N 台」正确；勾选本机与远程主机后点击开始，两端均新增任务标签并同步实时速率。
- [ ] **AC-06** 总仪表盘表格包含远程任务行及其主机标识，远程任务指标随 SSE 实时更新。
- [ ] **AC-07** 密码非空的远程客户端拒绝错误 token（401），正确 token 可下发。
- [ ] **AC-08** 六种语言下所有新增文案无键名泄漏，明暗主题切换无样式异常，浏览器控制台 JS 错误为 0。
- [ ] **AC-09** Go 单元测试通过；Docker 镜像构建与容器冒烟验证通过；`sha256sum -c SHA256SUMS.txt` 校验通过。
- [ ] **AC-10** 连续关闭全部标签后点击 `+` 只出现 1 个标签；快速双击关闭只关闭 1 个标签；前端标签与 `/api/tasks` 返回一致；HTTP 非安全上下文下分享码与本机 IP / 端口 / 密码均可成功复制。
- [ ] **AC-11** 任务总览表格首列复选框与表头全选可用，「暂停选中」与「暂停所有」能停止所有运行中的本地与远程任务且不产生 409；主机列与标签标题正确区分本地任务 / 远程任务，请求数以千分位显示；多路 SSE 下同窗口仅触发一次总仪表盘渲染。
- [ ] **AC-12** 「目标主机」位于目标地址上方；订阅地址说明在六语言下均显示且内容正确。
- [ ] **AC-13** 客户端可新增、复制、编辑、启停、重新授权与删除多个分享链接；同一 `IP:端口` 的多条链接在服务端互不覆盖且可分别下发。
- [ ] **AC-14** 设置流量上限并下发压测后，累计下载量达标时链接状态变为「流量用尽」、任务自动停止、复用 token 返回 401，其他链接保持生效；授权时长到期时同样自动关闭授权并结束测试；两条件同时启用为 OR 逻辑。
- [ ] **AC-15** 「一键清理日志」清空全部任务日志；「一键清理所有缓存」二次确认后清空本地数据并回到初始状态，运行中的任务不受影响。
- [ ] **AC-16** 两条实时速率曲线提供且联动 7 档刷新速率，提示文案与窗口 / 采样密度同步，档位刷新后保留；六语言下 285 键零差异、无键名泄漏，控制台 JS 错误为 0。

## 9. 约束与免责

**仅对自有或已获明确授权的目标压测。** 高并发可能使目标服务不可用或触发风控；多任务与多主机并行会成倍消耗 CPU、内存与网络，请配合条件停止与资源监控使用。基于 maintell/webBenchmark，遵循 MIT License。

---

# Part 2 English

## 1. Background and Goals

The existing web benchmarking console provides multi-task tabs, six languages, light/dark themes and stop conditions. As parallel task counts grow and load must be spread across multiple LAN hosts, operators lack a single "whole picture" entry point and a way to dispatch one configuration to many machines from one control console.

`0.14.10-web` goals:

1. **Global observability**: an aggregate overview dashboard as the default landing page, summarizing live throughput, request outcomes and resource metrics for all local and remote tasks, with a paginated task table.
2. **Distributed control**: client/server settings pages that establish host trust via share codes, allowing the server to select the local machine plus multiple remote hosts and dispatch one benchmark configuration in one click.
3. **Language parity**: all new pages, statuses, hints and table columns localized consistently across 简体中文 / English / 日本語 / Русский / 繁體中文 / Español, in both light and dark themes.

## 2. Scope and Roles

| Role | Responsibility |
| --- | --- |
| Server (controller) | Runs the console, configures remote servers, selects target hosts, dispatches tasks, and views the overview dashboard and all tasks |
| Client (worker host) | Sets an access password and public port, generates a share code, receives dispatched tasks, executes benchmarks and streams live metrics back |
| Local host | The local task execution node included in every instance by default; always selectable |

**In scope**: overview dashboard, client settings, server settings, host selection, remote task dispatch and live metric aggregation, continued compatibility with existing single/multi-task, stop conditions and APIs.
**Out of scope**: encrypted public-internet tunnels, user accounts and RBAC, automatic node discovery (hosts are registered manually via share codes), aggregated remote file export.

## 3. Glossary

| Term | Definition |
| --- | --- |
| Share code | A string of the form `IP:port:password` identifying one reachable client; empty password is written `IP:port:` |
| Host | The local machine or a registered remote client, distinguished by `IP:port` |
| Task | One benchmark execution instance isolated in its own child process with independent config, metrics, chart, logs and export |
| Remote task | A proxy task created on the server for a dispatched remote host (ID prefixed `r`) whose metrics are streamed from the remote client |
| SSE frame ID | The `id: {taskId}` field on each frame of the aggregated `/api/stream` event stream, used by the UI to route events to the matching tab |

## 4. Functional Requirements

### FR-01 Overview Dashboard (Default Home)

- **FR-01-1 Landing view**: opening the console shows the overview dashboard by default, not a single task's config/dashboard; a pinned "Overview Dashboard" tab sits at the far left of the tab bar for quick return.
- **FR-01-2 Aggregate metrics**: summarizes **all local and remote tasks** — current / average / peak throughput, downloaded bytes, completed requests, failed requests (timeout and rejected buckets), elapsed time, concurrency and ramp phase, process CPU, total busy CPU, softirq, memory usage and system load. Rate and byte metrics are summed; average rate is weighted by total bytes / total elapsed; mixed phases display "Mixed phases".
- **FR-01-3 Aggregate chart and refresh rate**: samples summed live throughput every 0.5 s and plots it; the window / sampling density is selectable from 7 presets (45s/0.5s, 90s/1s, 180s/2s, 270s/3s, 450s/5s, 900s/10s, 1350s/15s), default 45s/0.5s. Each preset aggregates into a constant 90 points and throttles redraws; the choice is stored locally. The task-view live chart shares the same preset.
- **FR-01-4 Task table**: first column holds row checkboxes (with a header select-all for the current page), followed by host, task, status, target, current / average / peak rate, downloaded bytes, completed requests, failures (timeout / rejected), concurrency / phase, resource metrics and actions (Open / Stop / Close). The host column shows "Local task" or "Remote task (IP:port)", tab titles and task cells use "Local task N" / "Remote task N", and completed / failed / timeout / rejected counts use thousands separators.
- **FR-01-5 Pagination**: **20 tasks per page** by default, switchable to **10 / 20 / 50**, with Previous / Next buttons and a "Page X / Y · N tasks" indicator; changing page size resets to page 1.
- **FR-01-6 Empty state**: a localized hint invites creating a task when none exist.
- **FR-01-7 Batch stop**: "Stop selected" and "Stop all" buttons call the per-task stop endpoint only for running tasks, immediately stopping benchmarks while retaining tabs, charts and history; finished tasks are not sent duplicate stop requests, and selection stays in sync with the task list.

### FR-02 Client Settings

- **FR-02-1 Access password**: custom **0–16 character** password; empty means no authentication. A "Generate 6-digit" button produces a 6-digit numeric password.
- **FR-02-2 Public port**: accepts ports `1–65535`; when different from the current console listen port, the backend additionally listens on that port so the share code is directly reachable.
- **FR-02-3 Share code generation**: clicking "Generate share code" returns one `IP:port:password` share code per detected local IPv4 address.
- **FR-02-4 Display and copy**: the bottom area shows local IP, port, password and each share code with one-click copy and success/failure feedback.
- **FR-02-5 Authorization traffic limit**: a **Traffic limit** checkbox with a GB value (1 GB = 1024³ bytes), applied when generating or adding share links. When the accumulated download of tasks dispatched through that link reaches the limit, its authorization closes automatically and all its tests are stopped; tabs and history are kept.
- **FR-02-6 Authorization time limit**: a **Time limit** checkbox with validity in minutes counted from link creation / re-authorization. On expiry the authorization closes and related tests end. With both conditions enabled, **meeting either one stops and ends the test**.
- **FR-02-7 Multi-link table**: a table in client authorization manages multiple tokens, showing token, status (active / disabled / traffic exhausted / expired), traffic limit, time limit, traffic used and remaining; supports add, copy share code, edit limits, enable/disable, re-authorize (reset usage and timer) and delete. Multiple token links on the same `IP:port` are allowed.

### FR-03 Server Settings

- **FR-03-1 Bulk entry**: a multi-line input accepts one `IP:port:password` share code per line; on submit, each line is validated, invalid lines are skipped and reported by count.
- **FR-03-2 Server list**: displays registered addresses with online/offline status and supports removing individual entries; status is probed by the backend.
- **FR-03-3 Persistence**: server list and client configuration persist within the instance and survive page reloads.

### FR-04 Host Selection and Remote Dispatch

- **FR-04-1 Target hosts pop-up**: located at the **very top of the configuration panel, above Target URL** (pick clients first, then enter the test address); the trigger **displays "Local" with only Local checked by default**. Clicking opens a downward multi-select pop-up listing Local and every registered remote server with online indicators; when remote hosts are checked, the trigger displays "Local +N". Multiple links on the same `IP:port` are listed as `host · token` and can be checked separately.
- **FR-04-2 Select all / Invert**: provides "Select all" and "Invert" buttons plus an "n / m selected" counter.
- **FR-04-3 One-click dispatch**: clicking "Start" applies the current form config to every checked host; local execution follows the existing flow, remote hosts receive authenticated task creation requests.
- **FR-04-4 Automatic client tab**: upon receiving a task, the client automatically adds a task tab showing live metrics, chart and logs, synchronized with the overview.
- **FR-04-5 Server proxy tab and aggregation**: the server creates a proxy task tab per remote host (ID prefixed `r`), forwards the remote SSE stream with each frame `id` rewritten to the local task ID, and includes these tasks in the overview dashboard and table.
- **FR-04-6 Authentication**: remote requests carry `X-WebBench-Remote: 1` and `X-WebBench-Token`; any active share-link token is accepted, while disabled, expired or exhausted tokens return `401 Unauthorized`, compared in constant time to avoid timing side channels.

### FR-05 Compatibility with Existing Capabilities

- **FR-05-1 Multi-task tabs**: `+` creates an independent child-process task with copied config, the tab is labeled "Local task N" or "Remote task N" and shows status and live rate, `×` stops and closes it, task count is unlimited, and tabs/configs restore on reload.
- **FR-05-2 Stop conditions**: 9 thresholds (duration, clock time, total download GB, process CPU, process memory MB, process/system memory %, system memory %, system CPU, failed requests), OR logic, **all disabled by default**, localized stop reason.
- **FR-05-3 Six languages and themes**: 285 i18n keys match exactly across all six languages with zero missing keys; light/dark themes cover every page, table, chart and log.
- **FR-05-4 Benchmark options and export**: HTTP/1.1·2·3 (QUIC), automatic concurrency ramp, custom headers, POST/random payloads, raw mode and more; per-task JSON / CSV export; legacy REST endpoints remain compatible.

### FR-06 Subscription URL Hint and Cache Clearing

- **FR-06-1 Subscription URL hint**: a hint below Advanced options → Subscription URL states that an HTTP/HTTPS link whose plain-text response body is a single target URL is required, refreshed every 30s and taking precedence over Target URL; localized in all six languages.
- **FR-06-2 Clear all logs**: a "Clear all logs" button in the settings page wipes backend and frontend run logs for all tasks without touching tasks, charts or config.
- **FR-06-3 Clear all cache**: a "Clear all cache" button requiring confirmation wipes browser-local config, task drafts, logs, language / theme, host list, selection, chart preset, plus backend logs and server list, then reloads to the initial state; **running tasks are neither stopped nor deleted**.

### FR-07 Basic Settings, Login Auth and One-Click Restore (0.14.9)

| ID | Requirement |
| --- | --- |
| FR-07-1 | Settings page uses left sidebar tabs: Client & Server Settings, Basic Settings, Clear Cache |
| FR-07-2 | Basic Settings configures a 0–64 char login password and 1–65535 console port persisted in `config/config-set.json`; saving immediately re-listens and redirects |
| FR-07-3 | With a password set, all `/api/*` (including SSE) require login via cookie + `X-WebBench-Session`; `X-WebBench-Remote: 1` requests use independent token auth |
| FR-07-4 | Login page "Forgot password?" hover tooltip explains deleting `config/config-set.json`; the backend watches the file every second and auto-restores password-less access and the default port without restart |
| FR-07-5 | One-click restore deletes `config/config-set.json`, browser-local data, backend logs, server list and tokens |

### FR-08 Share-Code Privacy, Date Limit and Batch Revoke (0.14.9)

| ID | Requirement |
| --- | --- |
| FR-08-1 | Share-code copying defaults to prefix-free standard Base64, with a plain-text toggle |
| FR-08-2 | Server settings accept mixed plain and Base64 codes and parse them as you type |
| FR-08-3 | Clicking "Generate share code" must create a visible entry in the share-link table |
| FR-08-4 | Authorization limits add a Date limit (date + time, server local time); meeting any of traffic / duration / date closes the link and ends its tests |
| FR-08-5 | Share-link table supports multi-select Revoke selected and Revoke all |

### FR-09 Left Drawer Menu and Copyright (0.14.9)

| ID | Requirement |
| --- | --- |
| FR-09-1 | Task tabs become a left drawer with a hamburger button and a small triangle to collapse; order is Overview Dashboard, + New Task, task tabs, Close all at the bottom |
| FR-09-2 | Task tabs support multi-select Close selected and Close all |
| FR-09-3 | Every page footer credits `https://github.com/helloW3c/webbenchmark-web` and `https://github.com/maintell/webBenchmark` |
| FR-09-4 | "Target hosts" is renamed to **Clients** with exact six-language parity |

### FR-10 Settings Layout, Responsiveness and Default Port (0.14.10)

| ID | Requirement |
| --- | --- |
| FR-10-1 | Settings sidebar order is Basic Settings → Client & Server Settings → Clear Cache; Basic Settings is the default pane |
| FR-10-2 | Client form and share-code result fill two balanced columns; share-link management uses a compact 6-column table; server settings uses a table with notes; no large empty column on either side |
| FR-10-3 | All pages adapt to desktop, tablet and mobile viewports without horizontal overflow; narrow screens collapse the drawer to an icon bar that can overlay-expand |
| FR-10-4 | Top bar and login view logo/title are left-aligned; the duplicate hamburger button is removed while the drawer collapse triangle remains |
| FR-10-5 | Web console default listen port changes from `8080` to `9445` in Go flags, Dockerfile, compose and all examples |

### FR-11 Server Notes, Task-Tab Controls and Password-less Share Fix (0.14.10)

| ID | Requirement |
| --- | --- |
| FR-11-1 | Clicking "Generate share code" with an empty password shows only the `IP:port:` code without creating a random token; share-link management column is renamed to **Share code** across all six languages |
| FR-11-2 | Saved-server table supports inline note editing (max 60 chars) persisted in `config/relay-servers.json`; `/api/relay/servers` accepts both strings and `{code, note}` objects |
| FR-11-3 | Server table supports select all, invert and batch delete selected |
| FR-11-4 | Task tabs support renaming, persisted locally and synced live to the overview table |
| FR-11-5 | Multi-selected task tabs support **Start selected** (local tasks using saved drafts) and **Pause selected** (including remote tasks, stopping without closing tabs) |

### FR-12 Live Share-link Sync, Editable Local IP and Settings Polish (0.14.11)

| ID | Requirement |
| --- | --- |
| FR-12-1 | Clicking "Generate share code" immediately creates or updates the row in **Share link management**; an empty password creates a **No password** link, duplicate passwords reuse the existing row, and editing a link can clear its password back to password-less, applying traffic/duration/date limits immediately |
| FR-12-2 | The local IP in **Share code result** is an editable field accepting IP or domain, comma-separated for multiple; typing refreshes the Base64/plain share code live, with a **Use auto-detected** button; custom addresses affect the result box only and do not alter the link table |
| FR-12-3 | When a private LAN IP is detected, a six-language hint advises changing it to a public IP or domain; a scope hint is shown when a custom address is used |
| FR-12-4 | Each of the three cache-clear buttons explains its scope; traffic, duration and date limit inputs are left/right aligned; clicking the top-bar logo or title returns to the Overview Dashboard |

### FR-13 Server Usage, Offline Buckets and Per-link Share Ports (0.14.12)

| ID | Requirement |
| --- | --- |
| FR-13-1 | The **Saved servers** table adds a **Downloaded** column accumulating the bytes downloaded by tasks dispatched to each server, with a per-row reset; usage and last-seen timestamps persist in `config/relay-usage.json` and are cleared by one-click restore / cache clearing |
| FR-13-2 | Server reachability is probed and broadcast every 15 seconds; offline duration is shown in buckets of 1/5/15/30 minutes and 1/2/5/12/24/48/72 hours (shown as "offline 72+ hours" beyond that) consistently across six languages |
| FR-13-3 | **Share link management** adds a **Port** column with inline editing per link; the backend listens on each port and isolates token authentication by request port, links without an explicit port (0) follow the global share port, and unused extra listeners are closed when links are removed |

### FR-14 Outbound Interface Selection, Connectivity Test and Login Motion (0.14.13)

| ID | Requirement |
| --- | --- |
| FR-14-1 | Basic Settings exposes four controls: interface dropdown, Refresh interfaces, Test interface and Save settings; lists all non-loopback NICs with IPv4, defaults to auto-select, and persists the choice in `config/config-set.json` (`interface`) |
| FR-14-2 | The selected NIC is bound as the outbound source IP via `net.Dialer.LocalAddr` across HTTP/1.1, HTTP/2 and HTTP/3 (QUIC UDP bound separately), preserving `-i` / `-4/-6` / `-rcvbuf` semantics and leaving share-code local IP detection unchanged |
| FR-14-3 | Test interface uses the selected NIC to GET the Bing daily image API and download the random image, verifying HTTP 200 and non-empty bytes with status, size and elapsed time; image URL restricted to a Bing-host allowlist, 10 s timeout and serialized |
| FR-14-4 | Six-language guidance warns that picking the wrong NIC on multi-NIC hosts may prevent the program from running and recommends testing first; login page adds gentle lemon-bolt CSS motion (≤0.6 s, honors `prefers-reduced-motion`, no impact on login logic) |
| FR-14-5 | Security: `X-WebBench-Remote: 1` is allowed only on the task-dispatch path allowlist; admin APIs always require console session authentication |

### FR-15 iOS-Style Date Limit Picker and One-Click Offline Host Cleanup (0.14.14)

| ID | Requirement |
| --- | --- |
| FR-15-1 | Clicking "Date limit" in Authorization Limits opens an iOS UIDatePicker-style sheet: month header with previous/next navigation, weekday row, 42-day grid with circular selection and today outline, separate hour/minute wheel columns, Cancel and OK; confirming writes `YYYY-MM-DDTHH:mm`, while Cancel / Esc / backdrop click leaves the value unchanged |
| FR-15-2 | "Added servers" provides 4 one-click delete actions: Purge offline hosts, Delete offline 24h+ hosts, Delete offline 72h+ hosts, and Delete all hosts; offline duration is based on the last-seen timestamp in `config/relay-usage.json`, and never-online hosts count as offline but are excluded from the 24h/72h buckets |
| FR-15-3 | UI hierarchy: the primary toolbar keeps "Purge offline hosts" with Select all / Invert / Delete selected, while the remaining destructive actions live in a "Batch clean ▾" dropdown with live match counts and an online/offline summary; every bulk delete requires confirmation displaying the exact count |
| FR-15-4 | Adds 21 i18n keys × 6 languages; sheets center on desktop and dock to the bottom on mobile with zero horizontal overflow across four viewports |

### FR-16 Server Notes in Usage Flow and Domain/IPv6/HTTPS Share Codes (0.14.15)

| ID | Requirement |
| --- | --- |
| FR-16-1 | Server notes appear in "Benchmark config → Client → Select server" host chips and "Task overview" remote task rows as "NOTE IP:PORT"; without a note only IP:PORT is shown, and multiple passwords on the same IP:port append "· PASSWORD" |
| FR-16-2 | Share codes follow `[http(s)://]HOST:PORT:PASSWORD`, where HOST is IPv4, a domain name or a bracketed `[IPv6]` literal, in plain text or Base64; host and port are strictly validated, domains are lowercased and bare IPv6 returns a bracket hint |
| FR-16-3 | Health probing, remote dispatch, SSE proxying and stop/cleanup strictly use the host and port from the share code; `https://` prefix or port 443 without a prefix selects HTTPS, and self-signed certificates are accepted for internal domain-mapping reverse proxies |
| FR-16-4 | Client "Local IP / domain" accepts domains, IPv6, ported addresses and `https://` prefixes; IPv6 is auto-bracketed, address-supplied ports override the default external port without duplication, and share results show the actual port set; six-language guidance is updated accordingly |

## 5. Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| Real-time | Task snapshots and SSE push every 0.5 s; overview rendering is coalesced so multiple snapshots in one 0.5 s window rebuild the table and chart only once, keeping front-end CPU flat as task count grows |
| Isolation | Each task runs in a separate child process on its own loopback port; a failing task does not affect others or the parent |
| Footprint | `linux/amd64` image, non-root user, ~18 MB; frontend embedded via `go:embed`, no external static assets |
| Security | Password authentication for remote dispatch; no sensitive data beyond the password in share codes; authorized targets only |
| Availability | Published Docker Hub tags `0.14.15` / `latest` and GitHub Release `v0.14.15-web` with source archives, offline image and SHA256 checksums |

## 6. Interaction Rules and Edge Cases

| Scenario | Expected behavior |
| --- | --- |
| Password longer than 16 chars | Reject with "Password must be 0-16 characters" |
| Port outside 1–65535 | Reject with "Enter a port between 1 and 65535" |
| Malformed share code line | Skip that line, report the skipped count, keep valid lines |
| Starting with no hosts selected | Only checked hosts execute; no dispatch when none selected |
| Remote host offline | Mark that host failed with a reason; other online hosts continue |
| Closing a remote task | Delete the local proxy task and request the remote client to stop its task |
| Changing page size | Recompute page count and reset to page 1; Previous disabled on page 1, Next disabled on last page |
| Switching language / theme | Overview, table, settings, target hosts pop-up and messages update together; preferences saved locally |
| Batch stop including finished tasks | Only running tasks receive stop requests; finished tasks do not trigger 409 conflicts, and the message reports the actual stopped count |
| Clicking outside the pop-up or pressing Esc | Target hosts pop-up closes; clicking Select all / Invert or checkboxes inside keeps it open |
| Creating after closing all tabs | Zero task tabs are allowed; clicking `+` from empty creates exactly 1 task; frontend tabs and backend task list stay consistent regardless of SSE `tasks` event ordering |
| Copying share codes over plain HTTP | When the Clipboard API is unavailable, fall back to text-selection copy and show "Copied" instead of a failure |
| Enabling a limit without a valid value | Reject with "Enter a valid value when enabling a condition" |
| Link traffic limit reached or authorization expired | Status becomes "traffic exhausted" / "expired", all tests dispatched through it stop (tabs and history kept), further remote requests with that token return 401, other links stay active |
| Multiple authorization conditions enabled | OR logic: meeting either one closes the authorization and ends the test |
| Multiple tokens on one IP:port | The server stores and lists them separately in the host pop-up and dispatches to each; saved servers use `host:token` as the unique key |
| Clicking "Clear all cache" | After confirmation, local and backend caches are cleared and the page reloads while running tasks continue; "Clear all logs" only clears logs and reports the number of tasks cleared |
| Changing the chart refresh rate | Both selectors and hints update together, window / sampling density and redraw throttling follow the preset, and the choice survives a page reload |

## 7. API Contract

| Method | Path | Request / Response |
| --- | --- | --- |
| `GET` / `POST` | `/api/relay/client` | Read / set `{ "password": string(0..16), "port": int(1..65535) }`; returns `ips`, `port`, `password`, `shareCodes` |
| `GET` / `POST` | `/api/relay/servers` | Read / set `{ "servers": ["IP:port:password", ...] }`; returns server list with `online` status and `key` (`host:token`) |
| `GET` / `POST` | `/api/relay/tokens` | Read / manage share links; `POST` takes `{ "action": "create\|update\|reset\|delete", "id", "token", "enabled", "limitGB", "maxGB", "limitMinutes", "maxMinutes" }` and returns the full link list (`status`, `bytesUsed`, `remainingSec`, `remainingGB`, `codes`) |
| `POST` | `/api/cache/clear` | `{ "scope": "logs"\|"all" }`; clears logs, `all` also clears the backend server list; returns the number of tasks cleared |
| `POST` | `/api/relay/dispatch` | `{ "hosts": ["IP:port", ...], "config": {...} }`; returns per-host dispatch results |
| `GET` / `POST` | `/api/tasks` | List tasks / create one and return `id`; remote requests require `X-WebBench-Remote` and `X-WebBench-Token` |
| `DELETE` | `/api/tasks/{id}` | Stop and remove a task; remote tasks notify the client |
| `ANY` | `/api/tasks/{id}/start\|stop\|adjust\|status\|logs/clear\|export` | Per-task actions and export |
| `GET` | `/api/stream` | Aggregated SSE stream (0.5 s, frames tagged `id: {taskId}`), with `tasks`, `snapshot`, `logs`, `tokens` and `remote` events |
| `POST` | `/api/start` `/api/stop` `/api/adjust` | Legacy endpoints mapped to the first task |
| `GET` | `/api/health` `/api/status` `/api/export?format=csv\|json` | Health check, snapshot and rate history export |

## 8. Acceptance Criteria

- [ ] **AC-01** Home opens directly on the overview dashboard with every FR-01-2 metric and a visible 45-second aggregate chart.
- [ ] **AC-02** Task table defaults to 20 rows/page, switches among 10 / 20 / 50, with correct Previous / Next and page indicator.
- [ ] **AC-03** Random client password is a 6-digit number; custom and random passwords are limited to 0–16 chars; share codes are copyable from the bottom area.
- [ ] **AC-04** Server accepts one share code per line, shows correct online status and skips invalid lines with a count.
- [ ] **AC-05** Target hosts pop-up in the config panel defaults to Local only; Select all / Invert, selected counter and "Local +N" trigger work; dispatching to local + remote creates tabs on both ends with synchronized live rates.
- [ ] **AC-06** Overview table includes remote task rows with host labels; remote metrics update live over SSE.
- [ ] **AC-07** A remote client with a non-empty password rejects a wrong token (401) and accepts the correct token.
- [ ] **AC-08** All six languages show no raw i18n keys on new pages; light/dark themes render cleanly; zero browser JS errors.
- [ ] **AC-09** Go unit tests pass; Docker image build and container smoke test pass; `sha256sum -c SHA256SUMS.txt` passes.
- [ ] **AC-10** Closing all tabs then clicking `+` yields exactly 1 tab; double-clicking a close button removes only 1 tab; frontend tabs match `/api/tasks`; share codes and local IP / port / password copy successfully on plain HTTP.
- [ ] **AC-11** Task table row checkboxes and header select-all work; "Stop selected" and "Stop all" stop every running local and remote task without 409 responses; host column and tab titles distinguish local vs remote tasks, request counts use thousands separators, and concurrent SSE snapshots trigger only one overview render per window.
- [ ] **AC-12** Target hosts sits above Target URL; the subscription URL hint is present and correct in all six languages.
- [ ] **AC-13** Multiple share links can be added, copied, edited, enabled/disabled, re-authorized and deleted; multiple links on the same `IP:port` do not collide on the server side and can be dispatched separately.
- [ ] **AC-14** After setting a traffic limit and dispatching a test, reaching the limit turns the link to "traffic exhausted", stops the task, makes token reuse return 401 and leaves other links active; expiry behaves the same; with both conditions enabled OR logic applies.
- [ ] **AC-15** "Clear all logs" wipes logs of all tasks; "Clear all cache" after confirmation wipes local data and returns to the initial state without affecting running tasks.
- [ ] **AC-16** Both live rate charts offer and share 7 refresh presets with synchronized hints, window / sampling density and throttling; the preset survives a reload; 285 i18n keys have exact parity across six languages with no raw keys and zero browser JS errors.

## 9. Constraints and Disclaimer

**Only benchmark systems you own or have explicit permission to test.** High concurrency can saturate a target and trigger protective controls; multi-task and multi-host parallelism multiply CPU, memory and network consumption — use stop conditions and resource monitoring. Based on maintell/webBenchmark, **MIT License**.
