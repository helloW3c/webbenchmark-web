'use strict';

const I18N = {
  zh: {
    docTitle: 'WebBenchmark · 网页服务器性能测试',
    appTitle: '网页服务器性能测试',
    appSubtitle: '基于 maintell/webBenchmark 核心引擎 · Docker Web 控制台',
    connecting: '连接中…',
    connected: '实时连接',
    reconnecting: '重连中…',
    idle: '空闲',
    running: '运行中',
    stopping: '停止中',
    finished: '已结束',
    configTitle: '压测配置',
    resetDefaults: '恢复默认',
    target: '目标地址',
    targetPlaceholder: 'http://127.0.0.1:9445/ 或 https://example.com/',
    optional: '可选，留空',
    mode: '并发模式',
    modeAuto: '自动爬坡（推荐）',
    logStarted: '已开始压测',
    logFinished: '压测已结束',
    logStopRequested: '已请求停止',
    logAdjusted: '已手动调节并发',
    modeFixed: '固定线程数',
    concurrency: '线程数',
    concurrencyTip: '0 表示自动爬坡；固定模式下为同时并发的请求数',
    protocol: '协议',
    groupRequest: '请求选项',
    referer: 'Referer',
    headers: '自定义请求头',
    headersTip: '每行一条，格式：名称: 值；支持 Random<N> 生成随机字符',
    postContent: 'POST 内容',
    postPlaceholder: '留空则使用 GET 请求',
    randomPost: '随机 POST 载荷',
    detectLocation: '跟随 Location 跳转',
    randomSize: '随机载荷大小 (字节)',
    groupAdvanced: '高级选项',
    customIPs: '自定义目标 IP',
    customIPsTip: '可填多个 IP，用英文逗号分隔；端口仍取自目标地址',
    subscribe: '订阅地址',
    countryCode: '国家代码',
    dnsServer: 'DNS 服务器',
    xff: '随机 X-Forwarded-For',
    proxySpoof: '伪造代理头',
    noReuse: '每次新建连接',
    ipv6: '强制 IPv6',
    rawMode: '原始吞吐模式',
    noProbe: '跳过协议探测',
    timeout: '空闲超时 (秒)',
    recvBuf: '接收缓冲 (字节)',
    groupRamp: '自动爬坡参数',
    rampStep: '并发增长倍数',
    rampWindow: '测量窗口 (秒)',
    rampGain: '爬坡增益门槛',
    rampRefineGain: '收敛增益门槛',
    rampDuel: '稳定前进行峰值对决',
    start: '开始测试',
    stop: '停止测试',
    decrease: '并发 −',
    increase: '并发 +',
    exportJson: '导出 JSON',
    exportCsv: '导出 CSV',
    nowRate: '当前速率',
    avgRate: '平均速率',
    peakRate: '峰值速率',
    chartTitle: '实时速率曲线',
    chartHint: '最近 45 秒 · 每 0.5 秒采样',
    noData: '暂无速率数据，开始测试后实时更新',
    statsTitle: '运行指标',
    volume: '总下载量',
    requests: '完成请求',
    rawRequests: '已发送请求',
    failed: '失败请求',
    elapsed: '运行时长',
    concurrencyNow: '当前并发',
    breakdown: '超时 / 拒绝',
    targetNow: '目标地址',
    targetIPs: '目标 IP',
    procCPU: '进程 CPU',
    sysCPU: '整机 CPU / 软中断',
    memory: '进程内存 / 系统内存',
    loadAvg: '系统负载 (1m)',
    rampTitle: '自动爬坡明细',
    colConc: '并发',
    colRate: '窗口速率',
    colPerConn: '每连接速率',
    colGain: '相对峰值',
    colFailed: '失败',
    logsTitle: '运行日志',
    clearLogs: '清空日志',
    noLogs: '暂无日志',
    phase_climb: '自动爬坡',
    phase_refine: '精细收敛',
    phase_duel: '峰值对决',
    phase_settled: '已稳定',
    phase_fixed: '固定并发',
    phase_manual: '手动调节',
    msgStarted: '已开始压测',
    msgStartFailed: '启动失败：',
    msgStopped: '已发送停止指令',
    msgStopFailed: '停止失败：',
    msgAdjustFailed: '并发调节失败：',
    msgReset: '已恢复默认配置',
    msgNeedTarget: '请先填写目标地址（或订阅地址）',
    msgNeedAuto: '仅自动爬坡模式支持并发微调',
    msgNoConn: '未连接到服务端，请检查网络或刷新页面',
    themeToggle: '切换深色 / 浅色主题',
    themeLight: '浅色模式',
    themeDark: '深色模式',
    rampBest: '最优 {conc} 并发 · 峰值 {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: '条件停止',
    stopEnabledHint: '已启用 {n} 项',
    stopNone: '未启用',
    stopDuration: '运行时长达到',
    stopClock: '到达指定时间',
    stopDownload: '总下载量达到',
    stopProcCPU: '进程 CPU 达到',
    stopProcMemMB: '进程内存达到',
    stopProcMemPct: '进程内存 / 系统内存达到',
    stopSysMemPct: '系统内存使用率达到',
    stopSysCPU: '整机 CPU 达到',
    stopFailed: '失败请求达到',
    stopNote: '多个条件同时启用时，任一达标即停止并结束测试；默认不启用任何条件。',
    stopLocalTime: '本地时间',
    stopClockTip: '若当前已过该时刻，自动按次日计算',
    stopSec: '秒', stopGB: 'GB', stopMB: 'MB', stopPct: '%', stopTimes: '次',
    stopReasonTitle: '条件触发停止',
    stopTrigger_duration: '运行时长达到 {detail}',
    stopTrigger_clock: '到达设定时间 {detail}',
    stopTrigger_download: '总下载量达到 {detail}',
    stopTrigger_procCPU: '进程 CPU 达到 {detail}',
    stopTrigger_procMemMB: '进程内存达到 {detail}',
    stopTrigger_procMemPct: '进程内存 / 系统内存达到 {detail}',
    stopTrigger_sysMemPct: '系统内存使用率达到 {detail}',
    stopTrigger_sysCPU: '整机 CPU 达到 {detail}',
    stopTrigger_failed: '失败请求达到 {detail}',
    logStopTriggered: '已触发条件停止',
    msgNeedClock: '已勾选“到达指定时间”，请选择具体时刻',
    msgStopClockPast: '计划停止时间已过，请重新选择',
    msgNeedStopValue: '请为已启用的停止条件填写大于 0 的阈值',
    tabBarLabel: '任务标签', tabNew: '新建任务', tabClose: '关闭任务', tabName: '任务 {n}',
    tabNoTarget: '未设置目标', tabRunning: '运行中', tabFinished: '已结束', tabError: '异常',
    tabsRunning: '{n} 个任务运行中', msgTaskCreated: '已新建任务，配置已复制', msgTaskClosed: '已关闭任务',
    unitS: '秒', unitM: '分', unitH: '时',
    overviewTab: '总仪表盘',
    overviewChartTitle: '总实时速率曲线',
    overviewStatsTitle: '总运行指标',
    overviewTableTitle: '任务总览',
    overviewTaskCount: '任务总数',
    overviewHostCount: '主机数',
    overviewMixedPhase: '多阶段',
    colHost: '主机',
    colTask: '任务',
    colStatus: '状态',
    colNowRate: '当前速率',
    colAvgRate: '平均速率',
    colPeakRate: '峰值速率',
    colFailedDetail: '失败 (超时/拒绝)',
    colConcPhase: '并发 / 阶段',
    colActions: '操作',
    pageSize: '每页显示',
    itemsPerPage: '个任务',
    prevPage: '上一页',
    nextPage: '下一页',
    pageInfo: '第 {page} / {total} 页 · 共 {count} 个任务',
    noTasks: '暂无任务，点击「新建任务」开始',
    statusRunning: '运行中',
    statusFinished: '已结束',
    statusError: '异常',
    statusIdle: '空闲',
    actionOpen: '查看',
    actionStop: '停止',
    actionClose: '关闭',
    localHost: '本机',
    hostSelect: '客户端',
    hostAll: '全选',
    hostInvert: '反选',
    hostSummary: '已选 {n}/{total} 台',
    hostOnline: '在线',
    hostOffline: '离线',
    settingsTitle: '设置',
    settingsBack: '返回总仪表盘',
    clientSettings: '客户端设置',
    clientDesc: '设置访问密码与对外端口，生成分享码后供服务端添加。密码 0-16 位，0 位表示无需密码。',
    clientPassword: '访问密码（0-16 位）',
    randomPassword: '随机生成 6 位',
    clientPort: '对外端口',
    generateShare: '生成分享码',
    localIP: '本机 IP',
    localIPEditable: '本机 IP / 域名（可编辑）',
    shareIPPlaceholder: '输入 IP / 域名 / IPv6（可带端口或 https://），逗号分隔',
    btnResetShareIP: '恢复自动识别',
    sharePrivateIPHint: '当前识别到的可能是内网 IP（如 192.168.x.x / 10.x.x.x），其他网络的服务端可能无法访问。请手动改为公网 IP 或域名；此处修改仅实时刷新本结果区的分享码。',
    shareCustomIPHint: '已使用自定义 IP / 域名 / IPv6（可带端口或 https://，自动提取端口不重复拼接）；仅实时刷新本结果区的分享码，不影响下方「分享链接管理」中的分享码。',
    tokenPasswordless: '免密',
    homeTooltip: '返回总仪表盘',
    cacheLogsDesc: '仅清空所有任务的运行日志（后端与前端），不影响任务、分享码、服务器列表与登录配置。',
    cacheAllDesc: '清空浏览器本地缓存（语言、主题、任务草稿、日志、主机选择）与后端日志、已添加服务器列表并刷新；不影响运行中的任务、密码与分享码。',
    cacheRestoreDesc: '彻底还原：删除 config/config-set.json（清除登录密码与自定义端口）、清空分享链接、服务器列表、浏览器本地缓存与后端日志并刷新。',
    shareCode: '分享码（IP:端口:密码）',
    copyShare: '复制分享码',
    copied: '已复制',
    copyFailed: '复制失败，请手动复制',
    clientGenOk: '分享码已生成，可复制给服务端',
    clientGenFail: '生成失败：',
    serverSettings: '服务端设置',
    serverDesc: '将其他客户端生成的分享码（明文或 Base64）粘贴到下方，输入时即时解析添加；可在「客户端」中勾选并远程下发任务。',
    serverCodesLabel: '服务器分享码（一行一个）',
    saveServers: '提交服务器',
    serverSaved: '已保存 {n} 台服务器',
    serverInvalid: '{n} 行格式有误，已跳过',
    serverEmpty: '尚未添加服务器',
    removeServer: '移除',
    msgDispatchOk: '已向 {n} 台主机下发任务',
    msgDispatchFail: '远程下发失败：',
    msgRemoteReceived: '收到远程任务：{host}',
    msgPasswordTooLong: '密码不能超过 16 位',
    msgPortInvalid: '请输入 1-65535 的端口',
    hostPicked: '本机 +{n} 台',
    localTask: '本地任务',
    remoteTask: '远程任务（{host}）',
    tabLocalName: '本地任务 {n}',
    tabRemoteName: '远程任务 {n}',
    pauseSelected: '暂停选中',
    pauseAll: '暂停所有',
    msgPausedSelected: '已暂停 {n} 个任务',
    msgPausedAll: '已暂停所有运行中的任务（{n} 个）',
    msgNoTasksSelected: '请先勾选要暂停的任务',
    checkAllTasks: '全选当前页任务',
    selectedTasks: '已选 {n} 个',
    drawerToggle: "展开/收起任务菜单",
    drawerCollapse: "收起/展开菜单",
    drawerCloseSelected: "关闭选中",
    drawerCloseAll: "关闭所有",
    settingsRelayTab: "客户端与服务端设置",
    settingsBasicTab: "基础设置",
    settingsCacheTab: "清理缓存",
    basicSettings: "基础设置",
    basicDesc: "设置登录密码、Web 控制台监听端口与压测出站网卡；配置保存在 config/config-set.json。",
    basicPassword: "登录密码（留空则不启用登录）",
    basicPort: "Web 控制台端口",
    basicHint: "保存后立即切换到新端口（Docker 需同步映射该端口）并应用所选网卡。忘记密码时删除 config 文件夹中的 config-set.json 即可清除密码、自定义端口与网卡选择。",
    basicInterface: "压测出站网卡",
    basicInterfaceAuto: "自动选择（系统默认）",
    basicInterfaceNone: "未检测到可用网卡，请点击刷新网卡",
    basicInterfaceHint: "多网卡环境请选择用于发起压测请求的网卡（绑定出站源 IP）。选择错误可能导致压测请求无法发出或无法访问目标，建议先点击「测试网卡」验证能否 GET 到 Bing 随机图片。「自动选择」由系统决定出站网卡。",
    btnRefreshInterfaces: "刷新网卡",
    btnTestInterface: "测试网卡",
    btnTestInterfaceBusy: "测试中…",
    msgInterfaceRefresh: "已刷新网卡列表，共 {n} 个可用网卡",
    msgInterfaceTestOK: "网卡测试成功 · HTTP {status} · 图片 {bytes} 字节 · 耗时 {ms} ms",
    msgInterfaceTestFail: "网卡测试失败：{err}",
    msgInterfaceMissing: "所选网卡已不存在，请刷新网卡后重新选择",
    saveBasic: "保存设置",
    showPassword: "显示",
    hidePassword: "隐藏",
    msgBasicSaved: "基础设置已保存",
    msgBasicFail: "保存失败：",
    msgPortChanged: "端口已切换至 {n}，请通过新端口访问",
    loginTitle: "请输入访问密码",
    loginDesc: "本控制台已启用密码保护，请输入密码后进入。",
    loginPasswordPlaceholder: "访问密码",
    btnLogin: "登录",
    forgotPassword: "忘记密码？",
    forgotPasswordTip: "进入 config 文件夹删除 config-set.json 文件，即可清除登录密码与自定义端口，然后刷新页面。",
    msgLoginFail: "密码错误，请重试",
    msgLoginRequired: "请输入密码",
    shareBase64: "Base64 编码分享码（隐藏服务器信息）",
    shareCodePlain: "分享码（IP:端口:密码）",
    shareCodeBase64: "分享码（Base64 编码）",
    limitDate: "日期限制",
    btnStopSelectedTokens: "批量停止授权",
    btnStopAllTokens: "全部停止授权",
    msgTokensStopped: "已停止 {n} 条链接授权",
    msgNoTokensSelected: "请先勾选分享链接",
    btnRestore: "一键还原",
    restoreConfirm: "一键还原将删除 config/config-set.json（清除密码与自定义端口）、清空全部缓存与临时文件并刷新页面，确定继续？",
    msgRestored: "已还原到初始状态，即将刷新页面",
    copyrightPrefix: "本项目源于",
    copyrightAnd: "与",
    msgServerAutoSaved: "已自动添加/更新 {n} 台服务器",
    subscribeTip: "需填写一个 HTTP/HTTPS 链接，其响应正文为纯文本的单个目标 URL（如 http://127.0.0.1:9445/）；每 30 秒自动刷新，填写后优先于「目标地址」。",
    chartPreset: "刷新速率",
    chartOpt: "最近 {sec} 秒 · 每 {step} 秒采样",
    clientLimits: "授权限制",
    clientLimitsDesc: "生成或新增分享链接时生效；每条链接独立统计，任一条件达标即关闭该链接授权并结束测试。",
    limitTraffic: "流量限制",
    limitTime: "时间限制",
    limitMinutesUnit: "分钟",
    limitHint: "多个条件同时启用时，任一达标即停止并结束测试；1 GB = 1073741824 字节；日期按服务器本地时间判定。",
    cancelEdit: "取消编辑",
    saveToken: "保存链接",
    btnAddToken: "新增链接",
    tokenTableTitle: "分享链接管理",
    tokenTableDesc: "每条链接对应一个独立分享码，可分别启用、停用、复制、编辑、重新授权与删除；支持同一 IP:端口 下分享多个分享码。",
    refresh: "刷新",
    colToken: "分享码",
    shareResultTitle: "分享码结果",
    colTokenLimits: "授权限制",
    colTokenTraffic: "流量（已用 / 剩余）",
    serverTableTitle: "已添加服务器",
    colServerNote: "备注",
    colServerCode: "分享码",
    colServerStatus: "状态",
    colServerUsage: '已用下载量',
    colTokenPort: '端口',
    btnResetUsage: '重置用量',
    offlineFor: '离线 {n}以上',
    unitMinute: '分钟',
    unitHour: '小时',
    msgUsageReset: '已重置该服务器下载量',
    msgPortUpdated: '端口已更新',
    btnServerAll: "全选",
    btnServerInvert: "反选",
    btnServerDeleteSelected: "删除选中",
    btnEditNote: "编辑备注",
    btnSaveNote: "保存",
    btnCancelNote: "取消",
    serverNoNote: "无备注",
    serverNotePlaceholder: "输入备注（最多 60 字）",
    drawerStartSelected: "开始选中",
    drawerPauseSelected: "暂停选中",
    tabRename: "重命名任务",
    tabRenamePrompt: "请输入新的任务名称（留空恢复默认）：",
    colTokenStatus: "状态",
    colTokenUsed: "已用流量",
    colTokenRemain: "剩余",
    btnCopyToken: "复制",
    btnDisableToken: "停用",
    btnEnableToken: "启用",
    btnDeleteToken: "删除",
    btnResetToken: "重新授权",
    btnEditToken: "编辑",
    tokenStatus_active: "生效中",
    tokenStatus_disabled: "已停用",
    tokenStatus_exhausted: "流量用尽",
    tokenStatus_expired: "已到期",
    tokenUnlimited: "不限",
    tokenNoTokens: "暂无分享链接，点击「新增链接」创建",
    tokenTimeLeft: "剩余 {n}",
    tokenTrafficLeft: "剩余 {n} GB",
    msgTokenAdded: "已新增分享链接",
    msgTokenUpdated: "分享链接已更新",
    msgTokenDeleted: "分享链接已删除",
    msgTokenReset: "已重新授权",
    msgTokenDuplicate: "该 token 已存在",
    msgTokenInvalid: "参数无效",
    msgTokenNeedValue: "启用条件时请填写有效数值",
    msgAuthClosed: "授权已关闭：{reason}（已结束相关测试）",
    reasonTraffic: "流量达到上限",
    reasonTime: "授权时间到达",
    tokenConfirmDelete: "确定删除该分享链接？",
    cacheTitle: "清理缓存",
    cacheDesc: "一键清理运行日志，或清空浏览器本地全部缓存还原到最初状态；不会影响正在运行的任务。",
    btnClearAllLogs: "一键清理日志",
    btnClearCache: "一键清理所有缓存",
    msgLogsCleared: "已清理 {n} 个任务的日志",
    msgCacheCleared: "已清理全部缓存，即将刷新页面",
    cacheConfirm: "此操作将清空浏览器本地配置、任务草稿、日志、语言/主题、主机列表等缓存并刷新页面（不影响正在运行的任务），确定继续？",
    msgCacheFail: "清理失败：",
    btnCancel: "取消",
    btnConfirm: "确定",
    confirmTitle: "确认操作",
    btnConfirmDelete: "确认删除",
    datePickerTitle: "选择截止日期时间",
    datePickerPlaceholder: "点击选择日期与时间",
    datePickerTime: "时间",
    datePickerWeekdays: "日,一,二,三,四,五,六",
    datePickerMonth: "{y} 年 {m} 月",
    btnPurgeOffline: "一键清理离线主机",
    btnBatchClean: "批量清理",
    menuPurge24h: "删除离线 24 小时以上主机",
    menuPurge72h: "删除离线 72 小时以上主机",
    menuDeleteAll: "删除全部主机",
    serverStats: "共 {total} 台 · 在线 {online} · 离线 {offline}",
    confirmPurgeOffline: "将删除 {n} 台离线服务器，确定继续？",
    confirmPurge24h: "将删除 {n} 台离线 24 小时以上的服务器，确定继续？",
    confirmPurge72h: "将删除 {n} 台离线 72 小时以上的服务器，确定继续？",
    confirmDeleteAll: "将删除全部 {n} 台服务器，确定继续？",
    msgServersPurged: "已清理 {n} 台服务器",
    msgNoServersToPurge: "没有符合条件的服务器",
  },
  en: {
    docTitle: 'WebBenchmark · Web Server Performance Test',
    appTitle: 'Web Server Benchmark',
    appSubtitle: 'Powered by maintell/webBenchmark core · Docker Web Console',
    connecting: 'Connecting…',
    connected: 'Live',
    reconnecting: 'Reconnecting…',
    idle: 'Idle',
    running: 'Running',
    stopping: 'Stopping',
    finished: 'Finished',
    configTitle: 'Benchmark Configuration',
    resetDefaults: 'Reset Defaults',
    target: 'Target URL',
    targetPlaceholder: 'http://127.0.0.1:9445/ or https://example.com/',
    optional: 'Optional, leave blank',
    mode: 'Concurrency Mode',
    modeAuto: 'Auto ramp',
    logStarted: 'Benchmark started',
    logFinished: 'Benchmark finished',
    logStopRequested: 'Stop requested',
    logAdjusted: 'Concurrency adjusted',
    modeFixed: 'Fixed threads',
    concurrency: 'Threads',
    concurrencyTip: '0 = auto ramp; fixed mode uses this many concurrent requests',
    protocol: 'Protocol',
    groupRequest: 'Request Options',
    referer: 'Referer',
    headers: 'Custom Headers',
    headersTip: 'One per line: Name: Value; supports Random<N> placeholders',
    postContent: 'POST Body',
    postPlaceholder: 'Leave blank for GET',
    randomPost: 'Random POST payload',
    detectLocation: 'Follow Location redirect',
    randomSize: 'Random payload size (bytes)',
    groupAdvanced: 'Advanced Options',
    customIPs: 'Custom Target IPs',
    customIPsTip: 'Comma separated IPs; port still comes from the target URL',
    subscribe: 'Subscribe URL',
    countryCode: 'Country Code',
    dnsServer: 'DNS Server',
    xff: 'Random X-Forwarded-For',
    proxySpoof: 'Spoof proxy headers',
    noReuse: 'New connection per request',
    ipv6: 'Force IPv6',
    rawMode: 'Raw socket throughput',
    noProbe: 'Skip protocol probe',
    timeout: 'Idle Timeout (sec)',
    recvBuf: 'Receive Buffer (bytes)',
    groupRamp: 'Auto Ramp Parameters',
    rampStep: 'Concurrency step factor',
    rampWindow: 'Measurement window (sec)',
    rampGain: 'Climb gain threshold',
    rampRefineGain: 'Refine gain threshold',
    rampDuel: 'Peak duel before settling',
    start: 'Start Test',
    stop: 'Stop Test',
    decrease: 'Concurrency −',
    increase: 'Concurrency +',
    exportJson: 'Export JSON',
    exportCsv: 'Export CSV',
    nowRate: 'Current Rate',
    avgRate: 'Average Rate',
    peakRate: 'Peak Rate',
    chartTitle: 'Live Throughput Chart',
    chartHint: 'Last 45s · sampled every 0.5s',
    noData: 'No throughput data yet — start a test to see live updates',
    statsTitle: 'Runtime Metrics',
    volume: 'Total Downloaded',
    requests: 'Completed Requests',
    rawRequests: 'Sent Requests',
    failed: 'Failed Requests',
    elapsed: 'Elapsed Time',
    concurrencyNow: 'Concurrency',
    breakdown: 'Timeout / Rejected',
    targetNow: 'Target',
    targetIPs: 'Target IPs',
    procCPU: 'Process CPU',
    sysCPU: 'System CPU / SoftIRQ',
    memory: 'Process RSS / System Mem',
    loadAvg: 'Load Average (1m)',
    rampTitle: 'Auto Ramp Steps',
    colConc: 'Conc',
    colRate: 'Window Rate',
    colPerConn: 'Per-Conn Rate',
    colGain: 'vs Peak',
    colFailed: 'Failed',
    logsTitle: 'Event Log',
    clearLogs: 'Clear Logs',
    noLogs: 'No log entries',
    phase_climb: 'Climbing',
    phase_refine: 'Refining',
    phase_duel: 'Peak duel',
    phase_settled: 'Settled',
    phase_fixed: 'Fixed',
    phase_manual: 'Manual',
    msgStarted: 'Benchmark started',
    msgStartFailed: 'Start failed: ',
    msgStopped: 'Stop requested',
    msgStopFailed: 'Stop failed: ',
    msgAdjustFailed: 'Adjust failed: ',
    msgReset: 'Defaults restored',
    msgNeedTarget: 'Please enter a target URL (or subscribe URL) first',
    msgNeedAuto: 'Concurrency adjustment is available in auto ramp mode only',
    msgNoConn: 'Not connected to server — check the network or reload',
    themeToggle: 'Toggle dark / light theme',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
    rampBest: 'Best {conc} conc · peak {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: 'Stop Conditions',
    stopEnabledHint: '{n} active',
    stopNone: 'None',
    stopDuration: 'Duration reaches',
    stopClock: 'At clock time',
    stopDownload: 'Total download reaches',
    stopProcCPU: 'Process CPU reaches',
    stopProcMemMB: 'Process memory reaches',
    stopProcMemPct: 'Process / system memory reaches',
    stopSysMemPct: 'System memory usage reaches',
    stopSysCPU: 'System CPU reaches',
    stopFailed: 'Failed requests reach',
    stopNote: 'When multiple conditions are enabled, any one match stops the test. None are enabled by default.',
    stopLocalTime: 'local time',
    stopClockTip: 'If the time has already passed today, tomorrow is used automatically',
    stopSec: 's', stopGB: 'GB', stopMB: 'MB', stopPct: '%', stopTimes: 'reqs',
    stopReasonTitle: 'Stopped by condition',
    stopTrigger_duration: 'Duration reached {detail}',
    stopTrigger_clock: 'Reached scheduled time {detail}',
    stopTrigger_download: 'Total download reached {detail}',
    stopTrigger_procCPU: 'Process CPU reached {detail}',
    stopTrigger_procMemMB: 'Process memory reached {detail}',
    stopTrigger_procMemPct: 'Process / system memory reached {detail}',
    stopTrigger_sysMemPct: 'System memory usage reached {detail}',
    stopTrigger_sysCPU: 'System CPU reached {detail}',
    stopTrigger_failed: 'Failed requests reached {detail}',
    logStopTriggered: 'Stop condition triggered',
    msgNeedClock: 'Clock time is enabled; please pick a time',
    msgStopClockPast: 'Scheduled stop time has passed; please choose another time',
    msgNeedStopValue: 'Enter a value greater than 0 for every enabled stop condition',
    tabBarLabel: 'Task tabs', tabNew: 'New task', tabClose: 'Close task', tabName: 'Task {n}',
    tabNoTarget: 'No target set', tabRunning: 'Running', tabFinished: 'Finished', tabError: 'Error',
    tabsRunning: '{n} running', msgTaskCreated: 'New task created with copied settings', msgTaskClosed: 'Task closed',
    unitS: 's', unitM: 'm', unitH: 'h',
    overviewTab: 'Overview Dashboard',
    overviewChartTitle: 'Aggregate Throughput Chart',
    overviewStatsTitle: 'Aggregate Metrics',
    overviewTableTitle: 'Tasks Overview',
    overviewTaskCount: 'Total tasks',
    overviewHostCount: 'Hosts',
    overviewMixedPhase: 'Mixed phases',
    colHost: 'Host',
    colTask: 'Task',
    colStatus: 'Status',
    colNowRate: 'Current rate',
    colAvgRate: 'Average rate',
    colPeakRate: 'Peak rate',
    colFailedDetail: 'Failed (timeout/rejected)',
    colConcPhase: 'Concurrency / Phase',
    colActions: 'Actions',
    pageSize: 'Show per page',
    itemsPerPage: 'tasks',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageInfo: 'Page {page} / {total} · {count} tasks',
    noTasks: 'No tasks yet, click "+ New task" to start',
    statusRunning: 'Running',
    statusFinished: 'Finished',
    statusError: 'Error',
    statusIdle: 'Idle',
    actionOpen: 'Open',
    actionStop: 'Stop',
    actionClose: 'Close',
    localHost: 'Local',
    hostSelect: 'Clients',
    hostAll: 'Select all',
    hostInvert: 'Invert',
    hostSummary: '{n}/{total} selected',
    hostOnline: 'Online',
    hostOffline: 'Offline',
    settingsTitle: 'Settings',
    settingsBack: 'Back to Overview',
    clientSettings: 'Client Settings',
    clientDesc: 'Set an access password and public port, then generate a share code for the server. Password 0-16 chars; empty means no password.',
    clientPassword: 'Access password (0-16 chars)',
    randomPassword: 'Generate 6-digit',
    clientPort: 'Public port',
    generateShare: 'Generate share code',
    localIP: 'Local IP',
    localIPEditable: 'Local IP / domain (editable)',
    shareIPPlaceholder: 'Enter IP / domain / IPv6 (optionally with port or https://), comma-separated',
    btnResetShareIP: 'Use auto-detected',
    sharePrivateIPHint: 'The detected address may be a private LAN IP (e.g. 192.168.x.x / 10.x.x.x) unreachable from the server. Edit it to a public IP or domain; changes only refresh the share code in this result box.',
    shareCustomIPHint: 'Using a custom IP / domain / IPv6 (optionally with port or https://; port is extracted without duplication). Only the share code in this result box is refreshed; the share links table below is unchanged.',
    tokenPasswordless: 'No password',
    homeTooltip: 'Back to overview',
    cacheLogsDesc: 'Clear only run logs (backend and browser) of all tasks; tasks, share codes, server list and login config stay intact.',
    cacheAllDesc: 'Clear browser-local cache (language, theme, drafts, logs, host selection), backend logs and saved server list, then reload; running tasks, password and share codes stay intact.',
    cacheRestoreDesc: 'Full restore: delete config/config-set.json (clears login password and custom port), wipe share links, server list, browser cache and backend logs, then reload.',
    shareCode: 'Share code (IP:port:password)',
    copyShare: 'Copy share code',
    copied: 'Copied',
    copyFailed: 'Copy failed, please copy manually',
    clientGenOk: 'Share code generated; copy it to the server',
    clientGenFail: 'Generation failed:',
    serverSettings: 'Server Settings',
    serverDesc: 'Paste share codes (plain or Base64) from other clients, one per line; they are parsed and added as you type. Select clients to dispatch tasks.',
    serverCodesLabel: 'Server share codes (one per line)',
    saveServers: 'Save servers',
    serverSaved: 'Saved {n} server(s)',
    serverInvalid: '{n} invalid line(s) skipped',
    serverEmpty: 'No servers added',
    removeServer: 'Remove',
    msgDispatchOk: 'Dispatched to {n} host(s)',
    msgDispatchFail: 'Remote dispatch failed:',
    msgRemoteReceived: 'Remote task received: {host}',
    msgPasswordTooLong: 'Password must be 0-16 characters',
    msgPortInvalid: 'Enter a port between 1 and 65535',
    hostPicked: 'Local +{n}',
    localTask: 'Local task',
    remoteTask: 'Remote task ({host})',
    tabLocalName: 'Local task {n}',
    tabRemoteName: 'Remote task {n}',
    pauseSelected: 'Stop selected',
    pauseAll: 'Stop all',
    msgPausedSelected: 'Stopped {n} task(s)',
    msgPausedAll: 'Stopped all running tasks ({n})',
    msgNoTasksSelected: 'Select tasks to stop first',
    checkAllTasks: 'Select all tasks on this page',
    selectedTasks: '{n} selected',
    drawerToggle: "Toggle task menu",
    drawerCollapse: "Collapse/expand menu",
    drawerCloseSelected: "Close selected",
    drawerCloseAll: "Close all",
    settingsRelayTab: "Client & Server Settings",
    settingsBasicTab: "Basic Settings",
    settingsCacheTab: "Clear Cache",
    basicSettings: "Basic Settings",
    basicDesc: "Set the login password, web console listening port and outbound benchmark interface; saved in config/config-set.json.",
    basicPassword: "Login password (blank disables login)",
    basicPort: "Web console port",
    basicHint: "Saving immediately switches to the new port (Docker must map it) and applies the selected interface. Delete config/config-set.json to clear the password, custom port and interface selection.",
    basicInterface: "Outbound interface for benchmarks",
    basicInterfaceAuto: "Auto-select (system default)",
    basicInterfaceNone: "No usable interface detected; click Refresh interfaces",
    basicInterfaceHint: "On multi-NIC hosts, choose the interface used to send benchmark requests (binds the outbound source IP). A wrong choice may prevent requests from leaving or reaching the target; use Test interface to verify a Bing random image GET succeeds. Auto-select lets the system decide.",
    btnRefreshInterfaces: "Refresh interfaces",
    btnTestInterface: "Test interface",
    btnTestInterfaceBusy: "Testing…",
    msgInterfaceRefresh: "Interfaces refreshed: {n} available",
    msgInterfaceTestOK: "Interface test passed · HTTP {status} · {bytes} bytes · {ms} ms",
    msgInterfaceTestFail: "Interface test failed: {err}",
    msgInterfaceMissing: "Selected interface no longer exists; refresh and choose again",
    saveBasic: "Save settings",
    showPassword: "Show",
    hidePassword: "Hide",
    msgBasicSaved: "Basic settings saved",
    msgBasicFail: "Save failed: ",
    msgPortChanged: "Port switched to {n}; access the console on the new port",
    loginTitle: "Enter access password",
    loginDesc: "This console is password protected. Enter your password to continue.",
    loginPasswordPlaceholder: "Access password",
    btnLogin: "Log in",
    forgotPassword: "Forgot password?",
    forgotPasswordTip: "Delete config-set.json inside the config folder to clear the login password and custom port, then reload the page.",
    msgLoginFail: "Incorrect password, please retry",
    msgLoginRequired: "Please enter the password",
    shareBase64: "Base64-encode share code (hide server info)",
    shareCodePlain: "Share code (IP:port:password)",
    shareCodeBase64: "Share code (Base64 encoded)",
    limitDate: "Date limit",
    btnStopSelectedTokens: "Revoke selected",
    btnStopAllTokens: "Revoke all",
    msgTokensStopped: "Revoked {n} link(s)",
    msgNoTokensSelected: "Select links first",
    btnRestore: "One-click restore",
    restoreConfirm: "Restore deletes config/config-set.json (clears password and custom port), all caches and temporary files, then reloads. Continue?",
    msgRestored: "Restored to initial state, reloading…",
    copyrightPrefix: "Based on",
    copyrightAnd: "and",
    msgServerAutoSaved: "Automatically added/updated {n} server(s)",
    subscribeTip: "Enter an HTTP/HTTPS URL whose response body is a single plain-text target URL (e.g. http://127.0.0.1:9445/). Refreshed every 30s; takes precedence over Target URL.",
    chartPreset: "Refresh rate",
    chartOpt: "Last {sec}s · sampled every {step}s",
    clientLimits: "Authorization limits",
    clientLimitsDesc: "Applied when generating or adding share links; each link is tracked separately, and meeting any condition closes that link's authorization and ends its test.",
    limitTraffic: "Traffic limit",
    limitTime: "Time limit",
    limitMinutesUnit: "min",
    limitHint: "When multiple conditions are enabled, meeting any one stops and ends the test; 1 GB = 1073741824 bytes; dates use server local time.",
    cancelEdit: "Cancel edit",
    saveToken: "Save link",
    btnAddToken: "Add link",
    tokenTableTitle: "Share link management",
    tokenTableDesc: "Each link has its own share code and can be enabled, disabled, copied, edited, re-authorized or deleted; multiple share codes on the same IP:port are supported.",
    refresh: "Refresh",
    colToken: "Share code",
    shareResultTitle: "Share code result",
    colTokenLimits: "Authorization limits",
    colTokenTraffic: "Traffic (used / left)",
    serverTableTitle: "Saved servers",
    colServerNote: "Note",
    colServerCode: "Share code",
    colServerStatus: "Status",
    colServerUsage: 'Downloaded',
    colTokenPort: 'Port',
    btnResetUsage: 'Reset usage',
    offlineFor: 'Offline {n}+',
    unitMinute: 'min',
    unitHour: 'h',
    msgUsageReset: 'Server download usage reset',
    msgPortUpdated: 'Port updated',
    btnServerAll: "Select all",
    btnServerInvert: "Invert",
    btnServerDeleteSelected: "Delete selected",
    btnEditNote: "Edit note",
    btnSaveNote: "Save",
    btnCancelNote: "Cancel",
    serverNoNote: "No note",
    serverNotePlaceholder: "Enter a note (max 60 chars)",
    drawerStartSelected: "Start selected",
    drawerPauseSelected: "Pause selected",
    tabRename: "Rename task",
    tabRenamePrompt: "Enter a new task name (leave blank to reset):",
    colTokenStatus: "Status",
    colTokenUsed: "Traffic used",
    colTokenRemain: "Remaining",
    btnCopyToken: "Copy",
    btnDisableToken: "Disable",
    btnEnableToken: "Enable",
    btnDeleteToken: "Delete",
    btnResetToken: "Re-authorize",
    btnEditToken: "Edit",
    tokenStatus_active: "Active",
    tokenStatus_disabled: "Disabled",
    tokenStatus_exhausted: "Traffic exhausted",
    tokenStatus_expired: "Expired",
    tokenUnlimited: "Unlimited",
    tokenNoTokens: "No share links yet, click Add link to create one",
    tokenTimeLeft: "{n} left",
    tokenTrafficLeft: "{n} GB left",
    msgTokenAdded: "Share link added",
    msgTokenUpdated: "Share link updated",
    msgTokenDeleted: "Share link deleted",
    msgTokenReset: "Re-authorized",
    msgTokenDuplicate: "This token already exists",
    msgTokenInvalid: "Invalid parameters",
    msgTokenNeedValue: "Enter a valid value when enabling a condition",
    msgAuthClosed: "Authorization closed: {reason} (related tests ended)",
    reasonTraffic: "Traffic limit reached",
    reasonTime: "Authorization time expired",
    tokenConfirmDelete: "Delete this share link?",
    cacheTitle: "Clear cache",
    cacheDesc: "Clear all run logs, or wipe all browser-local cache to restore the initial state; running tasks are not affected.",
    btnClearAllLogs: "Clear all logs",
    btnClearCache: "Clear all cache",
    msgLogsCleared: "Cleared logs of {n} task(s)",
    msgCacheCleared: "All cache cleared, reloading…",
    cacheConfirm: "This clears locally stored config, task drafts, logs, language/theme, host list and reloads the page (running tasks are not affected). Continue?",
    msgCacheFail: "Clear failed: ",
    btnCancel: "Cancel",
    btnConfirm: "OK",
    confirmTitle: "Confirm action",
    btnConfirmDelete: "Delete",
    datePickerTitle: "Select deadline",
    datePickerPlaceholder: "Click to pick date and time",
    datePickerTime: "Time",
    datePickerWeekdays: "Sun,Mon,Tue,Wed,Thu,Fri,Sat",
    datePickerMonth: "{m} {y}",
    btnPurgeOffline: "Purge offline hosts",
    btnBatchClean: "Batch clean",
    menuPurge24h: "Delete offline 24h+ hosts",
    menuPurge72h: "Delete offline 72h+ hosts",
    menuDeleteAll: "Delete all hosts",
    serverStats: "{total} total · {online} online · {offline} offline",
    confirmPurgeOffline: "Delete {n} offline server(s)? Continue?",
    confirmPurge24h: "Delete {n} server(s) offline for 24h+? Continue?",
    confirmPurge72h: "Delete {n} server(s) offline for 72h+? Continue?",
    confirmDeleteAll: "Delete all {n} server(s)? Continue?",
    msgServersPurged: "Removed {n} server(s)",
    msgNoServersToPurge: "No matching servers",
  },
  ja: {
    docTitle: 'WebBenchmark · Webサーバー性能試験',
    appTitle: 'Webサーバー性能試験',
    appSubtitle: 'maintell/webBenchmark コアエンジン · Docker Web コンソール',
    connecting: '接続中…',
    connected: 'ライブ接続',
    reconnecting: '再接続中…',
    idle: '待機中',
    running: '実行中',
    stopping: '停止中',
    finished: '完了',
    configTitle: 'ベンチマーク設定',
    resetDefaults: '既定値に戻す',
    target: '対象 URL',
    targetPlaceholder: 'http://127.0.0.1:9445/ または https://example.com/',
    optional: '任意（空欄可）',
    mode: '並列モード',
    modeAuto: '自動ランプアップ（推奨）',
    logStarted: 'ベンチマーク開始',
    logFinished: 'ベンチマーク完了',
    logStopRequested: '停止要求',
    logAdjusted: '並列数を手動調整',
    modeFixed: '固定スレッド数',
    concurrency: 'スレッド数',
    concurrencyTip: '0 = 自動ランプアップ；固定モードでは同時リクエスト数',
    protocol: 'プロトコル',
    groupRequest: 'リクエスト設定',
    referer: 'Referer',
    headers: 'カスタムヘッダー',
    headersTip: '1行に1つ「名前: 値」；Random<N> でランダム文字列',
    postContent: 'POST 本文',
    postPlaceholder: '空欄の場合は GET リクエスト',
    randomPost: 'ランダム POST ペイロード',
    detectLocation: 'Location リダイレクトに従う',
    randomSize: 'ランダムペイロードサイズ (バイト)',
    groupAdvanced: '詳細設定',
    customIPs: 'カスタム対象 IP',
    customIPsTip: 'カンマ区切りで複数指定可；ポートは対象 URL から取得',
    subscribe: '購読 URL',
    countryCode: '国コード',
    dnsServer: 'DNS サーバー',
    xff: 'ランダム X-Forwarded-For',
    proxySpoof: 'プロキシヘッダーを偽装',
    noReuse: 'リクエストごとに新規接続',
    ipv6: 'IPv6 を強制',
    rawMode: '生ソケットスループット',
    noProbe: 'プロトコル探索をスキップ',
    timeout: 'アイドルタイムアウト (秒)',
    recvBuf: '受信バッファ (バイト)',
    groupRamp: '自動ランプアップ設定',
    rampStep: '並列数増加倍率',
    rampWindow: '計測ウィンドウ (秒)',
    rampGain: '上昇ゲイン閾値',
    rampRefineGain: '収束ゲイン閾値',
    rampDuel: '確定前にピーク対決を実施',
    start: '試験開始',
    stop: '試験停止',
    decrease: '並列数 −',
    increase: '並列数 +',
    exportJson: 'JSON をエクスポート',
    exportCsv: 'CSV をエクスポート',
    nowRate: '現在のスループット',
    avgRate: '平均スループット',
    peakRate: 'ピークスループット',
    chartTitle: 'リアルタイムスループット推移',
    chartHint: '直近 45 秒 · 0.5 秒ごとにサンプリング',
    noData: 'データなし — 試験を開始すると更新されます',
    statsTitle: '実行指標',
    volume: '総ダウンロード量',
    requests: '完了リクエスト',
    rawRequests: '送信リクエスト',
    failed: '失敗リクエスト',
    elapsed: '経過時間',
    concurrencyNow: '現在の並列数',
    breakdown: 'タイムアウト / 拒否',
    targetNow: '対象 URL',
    targetIPs: '対象 IP',
    procCPU: 'プロセス CPU',
    sysCPU: 'システム CPU / SoftIRQ',
    memory: 'プロセス RSS / システムメモリ',
    loadAvg: '負荷平均 (1分)',
    rampTitle: '自動ランプアップ詳細',
    colConc: '並列数',
    colRate: 'ウィンドウ速度',
    colPerConn: '接続あたり速度',
    colGain: 'ピーク比',
    colFailed: '失敗',
    logsTitle: 'イベントログ',
    clearLogs: 'ログをクリア',
    noLogs: 'ログなし',
    phase_climb: '上昇中',
    phase_refine: '調整中',
    phase_duel: 'ピーク対決',
    phase_settled: '安定',
    phase_fixed: '固定',
    phase_manual: '手動',
    msgStarted: 'ベンチマークを開始しました',
    msgStartFailed: '開始に失敗しました：',
    msgStopped: '停止を要求しました',
    msgStopFailed: '停止に失敗しました：',
    msgAdjustFailed: '並列数の調整に失敗しました：',
    msgReset: '既定設定に戻しました',
    msgNeedTarget: '先に対象 URL（または購読 URL）を入力してください',
    msgNeedAuto: '並列数調整は自動ランプアップモードのみ利用可能です',
    msgNoConn: 'サーバーに接続されていません — ネットワークを確認するか再読み込みしてください',
    themeToggle: 'ダーク / ライトテーマを切り替え',
    themeLight: 'ライトモード',
    themeDark: 'ダークモード',
    rampBest: '最適 {conc} 並列 · ピーク {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: '停止条件',
    stopEnabledHint: '{n} 件有効',
    stopNone: '未設定',
    stopDuration: '実行時間が到達',
    stopClock: '指定時刻に到達',
    stopDownload: '総ダウンロード量が到達',
    stopProcCPU: 'プロセス CPU が到達',
    stopProcMemMB: 'プロセスメモリが到達',
    stopProcMemPct: 'プロセス / システムメモリ比が到達',
    stopSysMemPct: 'システムメモリ使用率が到達',
    stopSysCPU: 'システム全体 CPU が到達',
    stopFailed: '失敗リクエスト数が到達',
    stopNote: '複数条件を有効にした場合、いずれか一つでも達成すると停止します。初期状態ではすべて無効です。',
    stopLocalTime: 'ローカル時刻',
    stopClockTip: '本日すでに過ぎた時刻の場合は自動的に翌日として扱います',
    stopSec: '秒', stopGB: 'GB', stopMB: 'MB', stopPct: '%', stopTimes: '件',
    stopReasonTitle: '条件により停止',
    stopTrigger_duration: '実行時間 {detail} に到達',
    stopTrigger_clock: '指定時刻 {detail} に到達',
    stopTrigger_download: '総ダウンロード量 {detail} に到達',
    stopTrigger_procCPU: 'プロセス CPU {detail} に到達',
    stopTrigger_procMemMB: 'プロセスメモリ {detail} に到達',
    stopTrigger_procMemPct: 'プロセス / システムメモリ比 {detail} に到達',
    stopTrigger_sysMemPct: 'システムメモリ使用率 {detail} に到達',
    stopTrigger_sysCPU: 'システム CPU {detail} に到達',
    stopTrigger_failed: '失敗リクエスト {detail} 件に到達',
    logStopTriggered: '停止条件が発動',
    msgNeedClock: '指定時刻が有効です。時刻を選択してください',
    msgStopClockPast: '停止予定時刻が過ぎています。再選択してください',
    msgNeedStopValue: '有効な停止条件には 0 より大きい値を入力してください',
    tabBarLabel: 'タブ', tabNew: '新規タスク', tabClose: 'タスクを閉じる', tabName: 'タスク {n}',
    tabNoTarget: '対象未設定', tabRunning: '実行中', tabFinished: '終了', tabError: '異常',
    tabsRunning: '{n} 件実行中', msgTaskCreated: '設定をコピーして新規タスクを作成しました', msgTaskClosed: 'タスクを閉じました',
    unitS: '秒', unitM: '分', unitH: '時間',
    overviewTab: '総合ダッシュボード',
    overviewChartTitle: '合計リアルタイム速度グラフ',
    overviewStatsTitle: '合計実行指標',
    overviewTableTitle: 'タスク一覧',
    overviewTaskCount: 'タスク総数',
    overviewHostCount: 'ホスト数',
    overviewMixedPhase: '複数フェーズ',
    colHost: 'ホスト',
    colTask: 'タスク',
    colStatus: '状態',
    colNowRate: '現在速度',
    colAvgRate: '平均速度',
    colPeakRate: 'ピーク速度',
    colFailedDetail: '失敗 (タイムアウト/拒否)',
    colConcPhase: '同時数 / フェーズ',
    colActions: '操作',
    pageSize: '1ページあたり',
    itemsPerPage: 'タスク',
    prevPage: '前へ',
    nextPage: '次へ',
    pageInfo: '{page} / {total} ページ · 全 {count} 件',
    noTasks: 'タスクがありません。「新規タスク」をクリック',
    statusRunning: '実行中',
    statusFinished: '完了',
    statusError: 'エラー',
    statusIdle: '待機',
    actionOpen: '表示',
    actionStop: '停止',
    actionClose: '閉じる',
    localHost: 'ローカル',
    hostSelect: 'クライアント',
    hostAll: 'すべて選択',
    hostInvert: '反転選択',
    hostSummary: '{n}/{total} 台選択',
    hostOnline: 'オンライン',
    hostOffline: 'オフライン',
    settingsTitle: '設定',
    settingsBack: 'ダッシュボードへ戻る',
    clientSettings: 'クライアント設定',
    clientDesc: 'アクセスパスワードと公開ポートを設定し、共有コードを生成してサーバーに登録します。パスワードは0〜16文字、空欄は認証なし。',
    clientPassword: 'アクセスパスワード（0〜16文字）',
    randomPassword: '6桁を自動生成',
    clientPort: '公開ポート',
    generateShare: '共有コードを生成',
    localIP: 'ローカル IP',
    localIPEditable: 'ローカル IP / ドメイン（編集可）',
    shareIPPlaceholder: 'IP / ドメイン / IPv6 を入力（ポート・https:// 可、カンマ区切り）',
    btnResetShareIP: '自動検出に戻す',
    sharePrivateIPHint: '検出されたアドレスはローカル IP（192.168.x.x / 10.x.x.x など）の可能性があり、サーバーから接続できない場合があります。公開 IP またはドメインに手動変更してください。変更はこの結果欄の共有コードのみに反映されます。',
    shareCustomIPHint: 'カスタム IP / ドメイン / IPv6 を使用中です（ポート・https:// 可、ポートは重複せず自動抽出）。この結果欄の共有コードのみ更新され、下の「共有リンク管理」には影響しません。',
    tokenPasswordless: 'パスワードなし',
    homeTooltip: 'ダッシュボードに戻る',
    cacheLogsDesc: '全タスクの実行ログ（サーバー・ブラウザー）のみを消去します。タスク、共有コード、サーバー一覧、ログイン設定はそのまま保持されます。',
    cacheAllDesc: 'ブラウザーのローカルキャッシュ（言語・テーマ・下書き・ログ・ホスト選択）、サーバー側ログと登録済みサーバー一覧を消去して再読み込みします。実行中のタスク・パスワード・共有コードは保持されます。',
    cacheRestoreDesc: '完全リセット：config/config-set.json を削除（ログインパスワード・カスタムポートを消去）し、共有リンク、サーバー一覧、ブラウザーキャッシュ、サーバー側ログをすべて消去して再読み込みます。',
    shareCode: '共有コード (IP:ポート:パスワード)',
    copyShare: '共有コードをコピー',
    copied: 'コピーしました',
    copyFailed: 'コピー失敗、手動でコピーしてください',
    clientGenOk: '共有コードを生成しました。サーバーに貼り付けてください',
    clientGenFail: '生成に失敗：',
    serverSettings: 'サーバー設定',
    serverDesc: '他のクライアントの共有コード（平文または Base64）を1行に1台貼り付けると入力時に自動追加されます。「クライアント」で選んでリモート実行できます。',
    serverCodesLabel: 'サーバー共有コード（1行に1台）',
    saveServers: 'サーバーを登録',
    serverSaved: '{n} 台のサーバーを保存',
    serverInvalid: '無効な行が {n} 件あります',
    serverEmpty: 'サーバー未登録',
    removeServer: '削除',
    msgDispatchOk: '{n} 台のホストにタスクを送信',
    msgDispatchFail: 'リモート送信失敗：',
    msgRemoteReceived: 'リモートタスクを受信：{host}',
    msgPasswordTooLong: 'パスワードは16文字以内',
    msgPortInvalid: '1〜65535 のポートを入力',
    hostPicked: 'ローカル +{n} 台',
    localTask: 'ローカルタスク',
    remoteTask: 'リモートタスク（{host}）',
    tabLocalName: 'ローカルタスク {n}',
    tabRemoteName: 'リモートタスク {n}',
    pauseSelected: '選択を停止',
    pauseAll: 'すべて停止',
    msgPausedSelected: '{n} 件のタスクを停止しました',
    msgPausedAll: '実行中の全タスクを停止しました（{n} 件）',
    msgNoTasksSelected: '停止するタスクを選択してください',
    checkAllTasks: 'このページの全タスクを選択',
    selectedTasks: '{n} 件選択',
    drawerToggle: "タスクメニューの開閉",
    drawerCollapse: "メニューを折りたたむ／展開",
    drawerCloseSelected: "選択を閉じる",
    drawerCloseAll: "すべて閉じる",
    settingsRelayTab: "クライアント／サーバー設定",
    settingsBasicTab: "基本設定",
    settingsCacheTab: "キャッシュ消去",
    basicSettings: "基本設定",
    basicDesc: "ログインパスワード、Web コンソールの待ち受けポート、ベンチマーク送出ネットワークインターフェスを設定します（config/config-set.json に保存）。",
    basicPassword: "ログインパスワード（空欄でログイン無効）",
    basicPort: "Web コンソールポート",
    basicHint: "保存すると新しいポートへ即座に切り替わり（Docker ではポートマッピングが必要）、選択したインターフェスが適用されます。パスワードを忘れた場合は config/config-set.json を削除してください。",
    basicInterface: "ベンチマーク送出インターフェス",
    basicInterfaceAuto: "自動選択（システム既定）",
    basicInterfaceNone: "利用可能なインターフェスがありません。「インターフェスを更新」を押してください",
    basicInterfaceHint: "複数 NIC の環境では、ベンチマーク要求を送出するインターフェス（送信元 IP をバインド）を選択してください。誤った選択は要求の送出失敗や到達不能を招きます。「インターフェスをテスト」で Bing のランダム画像を GET できるか確認してください。",
    btnRefreshInterfaces: "インターフェスを更新",
    btnTestInterface: "インターフェスをテスト",
    btnTestInterfaceBusy: "テスト中…",
    msgInterfaceRefresh: "インターフェスを更新しました：{n} 件利用可能",
    msgInterfaceTestOK: "テスト成功 · HTTP {status} · 画像 {bytes} バイト · {ms} ms",
    msgInterfaceTestFail: "テスト失敗：{err}",
    msgInterfaceMissing: "選択したインターフェスが見つかりません。更新してから再選択してください",
    saveBasic: "設定を保存",
    showPassword: "表示",
    hidePassword: "隠す",
    msgBasicSaved: "基本設定を保存しました",
    msgBasicFail: "保存に失敗：",
    msgPortChanged: "ポートを {n} に切り替えました",
    loginTitle: "アクセスパスワードを入力",
    loginDesc: "このコンソールはパスワードで保護されています。",
    loginPasswordPlaceholder: "アクセスパスワード",
    btnLogin: "ログイン",
    forgotPassword: "パスワードをお忘れですか？",
    forgotPasswordTip: "config フォルダー内の config-set.json を削除すると、ログインパスワードとカスタムポートが解除されます。その後ページを再読み込みしてください。",
    msgLoginFail: "パスワードが違います",
    msgLoginRequired: "パスワードを入力してください",
    shareBase64: "共有コードを Base64 エンコード（サーバー情報を隠す）",
    shareCodePlain: "共有コード（IP:ポート:パスワード）",
    shareCodeBase64: "共有コード（Base64 エンコード）",
    limitDate: "日時制限",
    btnStopSelectedTokens: "選択した認証を停止",
    btnStopAllTokens: "すべての認証を停止",
    msgTokensStopped: "{n} 件のリンク認証を停止しました",
    msgNoTokensSelected: "先にリンクを選択してください",
    btnRestore: "ワンクリック復元",
    restoreConfirm: "config/config-set.json を削除し、パスワード・カスタムポート・全キャッシュと一時ファイルを消去して再読み込みします。続けますか？",
    msgRestored: "初期状態に復元しました。再読み込みします",
    copyrightPrefix: "本プロジェクトは次に基づきます",
    copyrightAnd: "および",
    msgServerAutoSaved: "{n} 台のサーバーを自動追加／更新しました",
    subscribeTip: "レスポンス本文が単一のプレーンテキスト目標 URL（例: http://127.0.0.1:9445/）である HTTP/HTTPS リンクを入力してください。30 秒ごとに更新され、「ターゲット URL」より優先されます。",
    chartPreset: "更新間隔",
    chartOpt: "直近 {sec} 秒 · {step} 秒ごとにサンプリング",
    clientLimits: "認可制限",
    clientLimitsDesc: "共有リンクの生成・追加時に適用されます。各リンクは個別に集計され、いずれかの条件に達するとそのリンクの認可を閉じ、テストを終了します。",
    limitTraffic: "トラフィック制限",
    limitTime: "時間制限",
    limitMinutesUnit: "分",
    limitHint: "複数の条件を有効にした場合、いずれか一つに達した時点で停止しテストを終了します。1 GB = 1073741824 バイト。日時はサーバー現地時間です。",
    cancelEdit: "編集をキャンセル",
    saveToken: "リンクを保存",
    btnAddToken: "リンクを追加",
    tokenTableTitle: "共有リンク管理",
    tokenTableDesc: "各リンクは独立した共有コードを持ち、有効化・無効化・コピー・編集・再認可・削除ができます。同一 IP:ポート で複数の共有コードを共有できます。",
    refresh: "更新",
    colToken: "共有コード",
    shareResultTitle: "共有コード結果",
    colTokenLimits: "認証制限",
    colTokenTraffic: "トラフィック（使用済み / 残り）",
    serverTableTitle: "登録済みサーバー",
    colServerNote: "メモ",
    colServerCode: "共有コード",
    colServerStatus: "状態",
    colServerUsage: 'ダウンロード量',
    colTokenPort: 'ポート',
    btnResetUsage: '使用量をリセット',
    offlineFor: 'オフライン {n} 以上',
    unitMinute: '分',
    unitHour: '時間',
    msgUsageReset: 'サーバーのダウンロード量をリセットしました',
    msgPortUpdated: 'ポートを更新しました',
    btnServerAll: "すべて選択",
    btnServerInvert: "反転",
    btnServerDeleteSelected: "選択を削除",
    btnEditNote: "メモを編集",
    btnSaveNote: "保存",
    btnCancelNote: "キャンセル",
    serverNoNote: "メモなし",
    serverNotePlaceholder: "メモを入力（最大 60 文字）",
    drawerStartSelected: "選択を開始",
    drawerPauseSelected: "選択を一時停止",
    tabRename: "タスク名を変更",
    tabRenamePrompt: "新しいタスク名を入力してください（空欄で既定に戻す）：",
    colTokenStatus: "状態",
    colTokenUsed: "使用トラフィック",
    colTokenRemain: "残り",
    btnCopyToken: "コピー",
    btnDisableToken: "無効化",
    btnEnableToken: "有効化",
    btnDeleteToken: "削除",
    btnResetToken: "再認可",
    btnEditToken: "編集",
    tokenStatus_active: "有効",
    tokenStatus_disabled: "無効",
    tokenStatus_exhausted: "トラフィック上限",
    tokenStatus_expired: "期限切れ",
    tokenUnlimited: "無制限",
    tokenNoTokens: "共有リンクがありません。「リンクを追加」で作成してください",
    tokenTimeLeft: "残り {n}",
    tokenTrafficLeft: "残り {n} GB",
    msgTokenAdded: "共有リンクを追加しました",
    msgTokenUpdated: "共有リンクを更新しました",
    msgTokenDeleted: "共有リンクを削除しました",
    msgTokenReset: "再認可しました",
    msgTokenDuplicate: "このトークンは既に存在します",
    msgTokenInvalid: "パラメータが無効です",
    msgTokenNeedValue: "条件を有効にする場合は有効な値を入力してください",
    msgAuthClosed: "認可を閉じました：{reason}（関連テストを終了）",
    reasonTraffic: "トラフィック上限に到達",
    reasonTime: "認可時間に到達",
    tokenConfirmDelete: "この共有リンクを削除しますか？",
    cacheTitle: "キャッシュの消去",
    cacheDesc: "実行ログを一括消去、またはブラウザー上の全キャッシュを消去して初期状態に戻します。実行中のタスクには影響しません。",
    btnClearAllLogs: "ログを一括消去",
    btnClearCache: "全キャッシュを消去",
    msgLogsCleared: "{n} 件のタスクのログを消去しました",
    msgCacheCleared: "全キャッシュを消去しました。ページを再読み込みします",
    cacheConfirm: "ブラウザー内の設定・タスク下書き・ログ・言語/テーマ・ホスト一覧などのキャッシュを消去し、ページを再読み込みします（実行中のタスクには影響しません）。続けますか？",
    msgCacheFail: "消去に失敗：",
    btnCancel: "キャンセル",
    btnConfirm: "確定",
    confirmTitle: "操作の確認",
    btnConfirmDelete: "削除する",
    datePickerTitle: "期限日時を選択",
    datePickerPlaceholder: "クリックして日時を選択",
    datePickerTime: "時刻",
    datePickerWeekdays: "日,月,火,水,木,金,土",
    datePickerMonth: "{y}年 {m}月",
    btnPurgeOffline: "オフラインホストを一括削除",
    btnBatchClean: "一括クリーン",
    menuPurge24h: "オフライン24時間以上を削除",
    menuPurge72h: "オフライン72時間以上を削除",
    menuDeleteAll: "全ホストを削除",
    serverStats: "合計 {total} 台 · オンライン {online} · オフライン {offline}",
    confirmPurgeOffline: "オフラインのサーバー {n} 台を削除します。続行しますか？",
    confirmPurge24h: "24時間以上オフラインのサーバー {n} 台を削除しますか？",
    confirmPurge72h: "72時間以上オフラインのサーバー {n} 台を削除しますか？",
    confirmDeleteAll: "すべてのサーバー {n} 台を削除しますか？",
    msgServersPurged: "{n} 台のサーバーを削除しました",
    msgNoServersToPurge: "対象のサーバーはありません",
  },
  ru: {
    docTitle: 'WebBenchmark · Тест производительности веб-сервера',
    appTitle: 'Тест производительности веб-сервера',
    appSubtitle: 'На базе ядра maintell/webBenchmark · Docker Web-консоль',
    connecting: 'Подключение…',
    connected: 'Подключено',
    reconnecting: 'Переподключение…',
    idle: 'Ожидание',
    running: 'Выполняется',
    stopping: 'Остановка',
    finished: 'Завершено',
    configTitle: 'Настройки теста',
    resetDefaults: 'Сбросить настройки',
    target: 'Целевой URL',
    targetPlaceholder: 'http://127.0.0.1:9445/ или https://example.com/',
    optional: 'Необязательно',
    mode: 'Режим конкуренции',
    modeAuto: 'Автоматическое наращивание (рекомендуется)',
    logStarted: 'Тест запущен',
    logFinished: 'Тест завершён',
    logStopRequested: 'Запрошена остановка',
    logAdjusted: 'Конкуренция изменена вручную',
    modeFixed: 'Фиксированное число потоков',
    concurrency: 'Потоки',
    concurrencyTip: '0 = автонаращивание; в фиксированном режиме — число одновременных запросов',
    protocol: 'Протокол',
    groupRequest: 'Параметры запроса',
    referer: 'Referer',
    headers: 'Пользовательские заголовки',
    headersTip: 'По одному на строку: Имя: Значение; поддерживается Random<N>',
    postContent: 'Тело POST',
    postPlaceholder: 'Оставьте пустым для GET',
    randomPost: 'Случайная нагрузка POST',
    detectLocation: 'Следовать перенаправлению Location',
    randomSize: 'Размер случайной нагрузки (байт)',
    groupAdvanced: 'Дополнительные параметры',
    customIPs: 'Свои IP цели',
    customIPsTip: 'Несколько IP через запятую; порт берётся из URL',
    subscribe: 'URL подписки',
    countryCode: 'Код страны',
    dnsServer: 'DNS-сервер',
    xff: 'Случайный X-Forwarded-For',
    proxySpoof: 'Подмена прокси-заголовков',
    noReuse: 'Новое соединение на каждый запрос',
    ipv6: 'Принудительный IPv6',
    rawMode: 'Сырой пропуск сокета',
    noProbe: 'Пропустить проверку протокола',
    timeout: 'Таймаут простоя (сек)',
    recvBuf: 'Буфер приёма (байт)',
    groupRamp: 'Параметры автонаращивания',
    rampStep: 'Множитель шага конкуренции',
    rampWindow: 'Окно измерения (сек)',
    rampGain: 'Порог прироста на подъёме',
    rampRefineGain: 'Порог прироста при уточнении',
    rampDuel: 'Сравнение пика перед завершением',
    start: 'Начать тест',
    stop: 'Остановить тест',
    decrease: 'Конкуренция −',
    increase: 'Конкуренция +',
    exportJson: 'Экспорт JSON',
    exportCsv: 'Экспорт CSV',
    nowRate: 'Текущая скорость',
    avgRate: 'Средняя скорость',
    peakRate: 'Пиковая скорость',
    chartTitle: 'График пропускной способности',
    chartHint: 'Последние 45 с · замер каждые 0,5 с',
    noData: 'Нет данных — начните тест для обновления',
    statsTitle: 'Показатели выполнения',
    volume: 'Всего загружено',
    requests: 'Выполнено запросов',
    rawRequests: 'Отправлено запросов',
    failed: 'Ошибок',
    elapsed: 'Время работы',
    concurrencyNow: 'Текущая конкуренция',
    breakdown: 'Таймауты / Отказы',
    targetNow: 'Цель',
    targetIPs: 'IP цели',
    procCPU: 'CPU процесса',
    sysCPU: 'CPU системы / SoftIRQ',
    memory: 'RSS процесса / Память системы',
    loadAvg: 'Средняя нагрузка (1 мин)',
    rampTitle: 'Шаги автонаращивания',
    colConc: 'Потоки',
    colRate: 'Скорость окна',
    colPerConn: 'На соединение',
    colGain: 'К пику',
    colFailed: 'Ошибок',
    logsTitle: 'Журнал событий',
    clearLogs: 'Очистить журнал',
    noLogs: 'Записей нет',
    phase_climb: 'Наращивание',
    phase_refine: 'Уточнение',
    phase_duel: 'Сравнение пика',
    phase_settled: 'Стабилизация',
    phase_fixed: 'Фиксированно',
    phase_manual: 'Вручную',
    msgStarted: 'Тест запущен',
    msgStartFailed: 'Не удалось запустить: ',
    msgStopped: 'Остановка запрошена',
    msgStopFailed: 'Не удалось остановить: ',
    msgAdjustFailed: 'Не удалось изменить конкуренцию: ',
    msgReset: 'Настройки сброшены',
    msgNeedTarget: 'Сначала укажите целевой URL (или URL подписки)',
    msgNeedAuto: 'Изменение конкуренции доступно только в режиме автонаращивания',
    msgNoConn: 'Нет соединения с сервером — проверьте сеть или обновите страницу',
    themeToggle: 'Переключить тёмную / светлую тему',
    themeLight: 'Светлая тема',
    themeDark: 'Тёмная тема',
    rampBest: 'Лучший режим: {conc} потоков · пик {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: 'Условия остановки',
    stopEnabledHint: 'Активно: {n}',
    stopNone: 'Нет',
    stopDuration: 'Длительность достигнет',
    stopClock: 'В заданное время',
    stopDownload: 'Общий объём загрузки достигнет',
    stopProcCPU: 'CPU процесса достигнет',
    stopProcMemMB: 'Память процесса достигнет',
    stopProcMemPct: 'Память процесса / системы достигнет',
    stopSysMemPct: 'Использование ОЗУ достигнет',
    stopSysCPU: 'CPU всей системы достигнет',
    stopFailed: 'Ошибочных запросов достигнет',
    stopNote: 'При включении нескольких условий остановка происходит при выполнении любого из них. По умолчанию все условия отключены.',
    stopLocalTime: 'местное время',
    stopClockTip: 'Если время уже прошло сегодня, автоматически используется завтрашний день',
    stopSec: 'с', stopGB: 'ГБ', stopMB: 'МБ', stopPct: '%', stopTimes: 'запр.',
    stopReasonTitle: 'Остановлено по условию',
    stopTrigger_duration: 'Длительность достигла {detail}',
    stopTrigger_clock: 'Наступило заданное время {detail}',
    stopTrigger_download: 'Общий объём загрузки достиг {detail}',
    stopTrigger_procCPU: 'CPU процесса достиг {detail}',
    stopTrigger_procMemMB: 'Память процесса достигла {detail}',
    stopTrigger_procMemPct: 'Память процесса / системы достигла {detail}',
    stopTrigger_sysMemPct: 'Использование ОЗУ достигло {detail}',
    stopTrigger_sysCPU: 'CPU системы достиг {detail}',
    stopTrigger_failed: 'Ошибочных запросов достигло {detail}',
    logStopTriggered: 'Сработало условие остановки',
    msgNeedClock: 'Включено заданное время, выберите момент',
    msgStopClockPast: 'Заданное время уже прошло, выберите другое',
    msgNeedStopValue: 'Укажите значение больше 0 для всех включённых условий',
    tabBarLabel: 'Вкладки', tabNew: 'Новая задача', tabClose: 'Закрыть задачу', tabName: 'Задача {n}',
    tabNoTarget: 'Цель не задана', tabRunning: 'Выполняется', tabFinished: 'Завершена', tabError: 'Ошибка',
    tabsRunning: 'Выполняется задач: {n}', msgTaskCreated: 'Новая задача создана с текущими настройками', msgTaskClosed: 'Задача закрыта',
    unitS: 'с', unitM: 'мин', unitH: 'ч',
    overviewTab: 'Общая панель',
    overviewChartTitle: 'Сводный график скорости',
    overviewStatsTitle: 'Сводные показатели',
    overviewTableTitle: 'Обзор задач',
    overviewTaskCount: 'Всего задач',
    overviewHostCount: 'Хосты',
    overviewMixedPhase: 'Разные фазы',
    colHost: 'Хост',
    colTask: 'Задача',
    colStatus: 'Статус',
    colNowRate: 'Текущая скорость',
    colAvgRate: 'Средняя скорость',
    colPeakRate: 'Пиковая скорость',
    colFailedDetail: 'Ошибки (таймаут/отказ)',
    colConcPhase: 'Параллелизм / Фаза',
    colActions: 'Действия',
    pageSize: 'На странице',
    itemsPerPage: 'задач',
    prevPage: 'Назад',
    nextPage: 'Вперёд',
    pageInfo: 'Стр. {page} / {total} · {count} задач',
    noTasks: 'Нет задач — нажмите «Новая задача»',
    statusRunning: 'Выполняется',
    statusFinished: 'Завершена',
    statusError: 'Ошибка',
    statusIdle: 'Ожидание',
    actionOpen: 'Открыть',
    actionStop: 'Остановить',
    actionClose: 'Закрыть',
    localHost: 'Локальный',
    hostSelect: 'Клиенты',
    hostAll: 'Выбрать все',
    hostInvert: 'Инвертировать',
    hostSummary: 'Выбрано {n}/{total}',
    hostOnline: 'В сети',
    hostOffline: 'Не в сети',
    settingsTitle: 'Настройки',
    settingsBack: 'К общей панели',
    clientSettings: 'Настройки клиента',
    clientDesc: 'Задайте пароль и внешний порт, затем создайте код доступа для сервера. Пароль 0–16 символов; пустой = без пароля.',
    clientPassword: 'Пароль доступа (0–16 симв.)',
    randomPassword: 'Сгенерировать 6 цифр',
    clientPort: 'Внешний порт',
    generateShare: 'Создать код доступа',
    localIP: 'Локальный IP',
    localIPEditable: 'Локальный IP / домен (редактируемый)',
    shareIPPlaceholder: 'IP / домен / IPv6 (с портом или https://), через запятую',
    btnResetShareIP: 'Автоопределение',
    sharePrivateIPHint: 'Обнаруженный адрес может быть внутренним IP (например 192.168.x.x / 10.x.x.x), недоступным для сервера. Укажите публичный IP или домен вручную; изменение обновляет только код в этой области результата.',
    shareCustomIPHint: 'Используется пользовательский IP / домен / IPv6 (с портом или https://; порт извлекается без дублирования). Обновляется только код в этой области; таблица ссылок ниже не меняется.',
    tokenPasswordless: 'Без пароля',
    homeTooltip: 'На главную панель',
    cacheLogsDesc: 'Очистить только журналы всех задач (сервер и браузер); задачи, коды доступа, список серверов и настройки входа сохраняются.',
    cacheAllDesc: 'Очистить локальный кэш браузера (язык, тема, черновики, журналы, выбор узлов), журналы сервера и список серверов, затем перезагрузить; запущенные задачи, пароль и коды доступа сохраняются.',
    cacheRestoreDesc: 'Полный сброс: удалить config/config-set.json (пароль и порт), очистить ссылки, список серверов, кэш браузера и журналы сервера, затем перезагрузить.',
    shareCode: 'Код доступа (IP:порт:пароль)',
    copyShare: 'Копировать код',
    copied: 'Скопировано',
    copyFailed: 'Не удалось скопировать',
    clientGenOk: 'Код создан — скопируйте его на сервер',
    clientGenFail: 'Ошибка создания:',
    serverSettings: 'Настройки сервера',
    serverDesc: 'Вставьте коды других клиентов (обычные или Base64), по одному на строку — они добавляются при вводе. Выберите клиентов для отправки задач.',
    serverCodesLabel: 'Коды серверов (по одному на строку)',
    saveServers: 'Сохранить серверы',
    serverSaved: 'Сохранено серверов: {n}',
    serverInvalid: 'Пропущено неверных строк: {n}',
    serverEmpty: 'Серверы не добавлены',
    removeServer: 'Удалить',
    msgDispatchOk: 'Задачи отправлены на хостов: {n}',
    msgDispatchFail: 'Ошибка удалённой отправки:',
    msgRemoteReceived: 'Получена удалённая задача: {host}',
    msgPasswordTooLong: 'Пароль не длиннее 16 символов',
    msgPortInvalid: 'Укажите порт 1–65535',
    hostPicked: 'Локальный +{n}',
    localTask: 'Локальная задача',
    remoteTask: 'Удалённая задача ({host})',
    tabLocalName: 'Локальная задача {n}',
    tabRemoteName: 'Удалённая задача {n}',
    pauseSelected: 'Остановить выбранные',
    pauseAll: 'Остановить все',
    msgPausedSelected: 'Остановлено задач: {n}',
    msgPausedAll: 'Остановлены все активные задачи ({n})',
    msgNoTasksSelected: 'Сначала выберите задачи',
    checkAllTasks: 'Выбрать все задачи на странице',
    selectedTasks: 'Выбрано: {n}',
    drawerToggle: "Открыть/закрыть меню задач",
    drawerCollapse: "Свернуть/развернуть меню",
    drawerCloseSelected: "Закрыть выбранные",
    drawerCloseAll: "Закрыть все",
    settingsRelayTab: "Клиент и сервер",
    settingsBasicTab: "Основные настройки",
    settingsCacheTab: "Очистка кэша",
    basicSettings: "Основные настройки",
    basicDesc: "Пароль входа, порт веб-консоли и сетевой интерфейс для исходящих запросов; сохраняются в config/config-set.json.",
    basicPassword: "Пароль входа (пусто — без входа)",
    basicPort: "Порт веб-консоли",
    basicHint: "Сохранение сразу переключает порт (в Docker пробросьте новый порт) и применяет выбранный интерфейс. Удалите config/config-set.json, чтобы сбросить пароль, порт и выбор интерфейса.",
    basicInterface: "Сетевой интерфейс для нагрузки",
    basicInterfaceAuto: "Автовыбор (по умолчанию)",
    basicInterfaceNone: "Интерфейсы не найдены; нажмите «Обновить интерфейсы»",
    basicInterfaceHint: "При нескольких сетевых картах выберите интерфейс, с которого отправляются запросы нагрузки (привязка исходного IP). Неверный выбор может помешать отправке запросов; проверьте его кнопкой «Тест интерфейса» через загрузку случайного изображения Bing.",
    btnRefreshInterfaces: "Обновить интерфейсы",
    btnTestInterface: "Тест интерфейса",
    btnTestInterfaceBusy: "Проверка…",
    msgInterfaceRefresh: "Интерфейсы обновлены: доступно {n}",
    msgInterfaceTestOK: "Тест пройден · HTTP {status} · {bytes} байт · {ms} мс",
    msgInterfaceTestFail: "Тест не пройден: {err}",
    msgInterfaceMissing: "Выбранный интерфейс больше не существует; обновите список",
    saveBasic: "Сохранить настройки",
    showPassword: "Показать",
    hidePassword: "Скрыть",
    msgBasicSaved: "Настройки сохранены",
    msgBasicFail: "Ошибка сохранения: ",
    msgPortChanged: "Порт изменён на {n}",
    loginTitle: "Введите пароль доступа",
    loginDesc: "Консоль защищена паролем. Введите пароль для входа.",
    loginPasswordPlaceholder: "Пароль доступа",
    btnLogin: "Войти",
    forgotPassword: "Забыли пароль?",
    forgotPasswordTip: "Удалите файл config-set.json в папке config, чтобы сбросить пароль и пользовательский порт, затем обновите страницу.",
    msgLoginFail: "Неверный пароль",
    msgLoginRequired: "Введите пароль",
    shareBase64: "Base64-кодирование кода (скрыть данные сервера)",
    shareCodePlain: "Код доступа (IP:порт:пароль)",
    shareCodeBase64: "Код доступа (Base64)",
    limitDate: "Ограничение по дате",
    btnStopSelectedTokens: "Отозвать выбранные",
    btnStopAllTokens: "Отозвать все",
    msgTokensStopped: "Отозвано ссылок: {n}",
    msgNoTokensSelected: "Сначала выберите ссылки",
    btnRestore: "Восстановить всё",
    restoreConfirm: "Удалить config/config-set.json (пароль и порт), очистить кэш и временные файлы, перезагрузить страницу?",
    msgRestored: "Восстановлено исходное состояние, перезагрузка…",
    copyrightPrefix: "Проект основан на",
    copyrightAnd: "и",
    msgServerAutoSaved: "Автоматически добавлено/обновлено серверов: {n}",
    subscribeTip: "Укажите HTTP/HTTPS-ссылку, тело ответа которой содержит один целевой URL в виде простого текста (например, http://127.0.0.1:9445/). Обновляется каждые 30 с; имеет приоритет над «Целевым адресом».",
    chartPreset: "Частота обновления",
    chartOpt: "Последние {sec} с · замер каждые {step} с",
    clientLimits: "Ограничения доступа",
    clientLimitsDesc: "Применяется при создании ссылок; каждая ссылка учитывается отдельно, при достижении любого условия авторизация закрывается и тест завершается.",
    limitTraffic: "Лимит трафика",
    limitTime: "Лимит времени",
    limitMinutesUnit: "мин",
    limitHint: "При нескольких включённых условиях достижение любого из них останавливает тест; 1 ГБ = 1073741824 байт; дата по местному времени сервера.",
    cancelEdit: "Отменить редактирование",
    saveToken: "Сохранить ссылку",
    btnAddToken: "Добавить ссылку",
    tokenTableTitle: "Управление ссылками",
    tokenTableDesc: "Каждая ссылка имеет свой код доступа; доступны включение, отключение, копирование, редактирование, повторная авторизация и удаление. Несколько кодов на одном IP:порт поддерживаются.",
    refresh: "Обновить",
    colToken: "Код доступа",
    shareResultTitle: "Результат кода доступа",
    colTokenLimits: "Ограничения",
    colTokenTraffic: "Трафик (использовано / осталось)",
    serverTableTitle: "Сохранённые серверы",
    colServerNote: "Примечание",
    colServerCode: "Код доступа",
    colServerStatus: "Статус",
    colServerUsage: 'Загружено',
    colTokenPort: 'Порт',
    btnResetUsage: 'Сбросить',
    offlineFor: 'Не в сети более {n}',
    unitMinute: 'мин',
    unitHour: 'ч',
    msgUsageReset: 'Использование сервера сброшено',
    msgPortUpdated: 'Порт обновлён',
    btnServerAll: "Выбрать все",
    btnServerInvert: "Инвертировать",
    btnServerDeleteSelected: "Удалить выбранные",
    btnEditNote: "Изменить примечание",
    btnSaveNote: "Сохранить",
    btnCancelNote: "Отмена",
    serverNoNote: "Без примечания",
    serverNotePlaceholder: "Введите примечание (до 60 символов)",
    drawerStartSelected: "Запустить выбранные",
    drawerPauseSelected: "Остановить выбранные",
    tabRename: "Переименовать задачу",
    tabRenamePrompt: "Введите новое имя задачи (пусто — сбросить):",
    colTokenStatus: "Статус",
    colTokenUsed: "Использовано",
    colTokenRemain: "Остаток",
    btnCopyToken: "Копировать",
    btnDisableToken: "Отключить",
    btnEnableToken: "Включить",
    btnDeleteToken: "Удалить",
    btnResetToken: "Повторная авторизация",
    btnEditToken: "Изменить",
    tokenStatus_active: "Активна",
    tokenStatus_disabled: "Отключена",
    tokenStatus_exhausted: "Трафик исчерпан",
    tokenStatus_expired: "Истекла",
    tokenUnlimited: "Без лимита",
    tokenNoTokens: "Ссылок пока нет, нажмите «Добавить ссылку»",
    tokenTimeLeft: "Осталось {n}",
    tokenTrafficLeft: "Осталось {n} ГБ",
    msgTokenAdded: "Ссылка добавлена",
    msgTokenUpdated: "Ссылка обновлена",
    msgTokenDeleted: "Ссылка удалена",
    msgTokenReset: "Авторизация возобновлена",
    msgTokenDuplicate: "Такой токен уже существует",
    msgTokenInvalid: "Некорректные параметры",
    msgTokenNeedValue: "Укажите корректное значение при включении условия",
    msgAuthClosed: "Авторизация закрыта: {reason} (тесты завершены)",
    reasonTraffic: "Достигнут лимит трафика",
    reasonTime: "Время авторизации истекло",
    tokenConfirmDelete: "Удалить эту ссылку?",
    cacheTitle: "Очистка кэша",
    cacheDesc: "Очистить все журналы или весь локальный кэш браузера для возврата к исходному состоянию; выполняемые задачи не затрагиваются.",
    btnClearAllLogs: "Очистить все журналы",
    btnClearCache: "Очистить весь кэш",
    msgLogsCleared: "Журналы очищены для {n} задач",
    msgCacheCleared: "Весь кэш очищен, перезагрузка…",
    cacheConfirm: "Будут очищены локальные настройки, черновики задач, журналы, язык/тема, список узлов, после чего страница перезагрузится (выполняемые задачи не затрагиваются). Продолжить?",
    msgCacheFail: "Очистка не удалась: ",
    btnCancel: "Отмена",
    btnConfirm: "OK",
    confirmTitle: "Подтверждение",
    btnConfirmDelete: "Удалить",
    datePickerTitle: "Выберите дату и время",
    datePickerPlaceholder: "Нажмите для выбора даты и времени",
    datePickerTime: "Время",
    datePickerWeekdays: "Вс,Пн,Вт,Ср,Чт,Пт,Сб",
    datePickerMonth: "{m} {y}",
    btnPurgeOffline: "Удалить офлайн-хосты",
    btnBatchClean: "Массовая очистка",
    menuPurge24h: "Удалить офлайн 24ч+",
    menuPurge72h: "Удалить офлайн 72ч+",
    menuDeleteAll: "Удалить все хосты",
    serverStats: "Всего {total} · Онлайн {online} · Офлайн {offline}",
    confirmPurgeOffline: "Удалить {n} офлайн-сервер(ов)? Продолжить?",
    confirmPurge24h: "Удалить {n} сервер(ов) с офлайном 24ч+? Продолжить?",
    confirmPurge72h: "Удалить {n} сервер(ов) с офлайном 72ч+? Продолжить?",
    confirmDeleteAll: "Удалить все серверы ({n})? Продолжить?",
    msgServersPurged: "Удалено серверов: {n}",
    msgNoServersToPurge: "Нет подходящих серверов",
  },
  'zh-TW': {
    docTitle: 'WebBenchmark · 網頁伺服器效能測試',
    appTitle: '網頁伺服器效能測試',
    appSubtitle: '基於 maintell/webBenchmark 核心引擎 · Docker Web 主控台',
    connecting: '連線中…',
    connected: '即時連線',
    reconnecting: '重新連線中…',
    idle: '閒置',
    running: '執行中',
    stopping: '停止中',
    finished: '已完成',
    configTitle: '壓力測試設定',
    resetDefaults: '還原預設',
    target: '目標網址',
    targetPlaceholder: 'http://127.0.0.1:9445/ 或 https://example.com/',
    optional: '選填，可留空',
    mode: '並行模式',
    modeAuto: '自動爬坡（建議）',
    logStarted: '已開始壓力測試',
    logFinished: '壓力測試已結束',
    logStopRequested: '已要求停止',
    logAdjusted: '已手動調整並行數',
    modeFixed: '固定執行緒數',
    concurrency: '執行緒數',
    concurrencyTip: '0 表示自動爬坡；固定模式為同時併發的請求數',
    protocol: '通訊協定',
    groupRequest: '請求選項',
    referer: 'Referer',
    headers: '自訂請求標頭',
    headersTip: '每行一筆，格式：名稱: 值；支援 Random<N> 產生隨機字元',
    postContent: 'POST 內容',
    postPlaceholder: '留空則使用 GET 請求',
    randomPost: '隨機 POST 資料',
    detectLocation: '跟隨 Location 重新導向',
    randomSize: '隨機資料大小 (位元組)',
    groupAdvanced: '進階選項',
    customIPs: '自訂目標 IP',
    customIPsTip: '可填多個 IP，以英文逗號分隔；連接埠仍取自目標網址',
    subscribe: '訂閱網址',
    countryCode: '國家代碼',
    dnsServer: 'DNS 伺服器',
    xff: '隨機 X-Forwarded-For',
    proxySpoof: '偽造代理標頭',
    noReuse: '每次建立新連線',
    ipv6: '強制 IPv6',
    rawMode: '原始吞吐量模式',
    noProbe: '略過通訊協定探測',
    timeout: '閒置逾時 (秒)',
    recvBuf: '接收緩衝區 (位元組)',
    groupRamp: '自動爬坡參數',
    rampStep: '並行數增長倍率',
    rampWindow: '量測視窗 (秒)',
    rampGain: '爬坡增益門檻',
    rampRefineGain: '收斂增益門檻',
    rampDuel: '穩定前進行峰值對決',
    start: '開始測試',
    stop: '停止測試',
    decrease: '並行 −',
    increase: '並行 +',
    exportJson: '匯出 JSON',
    exportCsv: '匯出 CSV',
    nowRate: '目前速率',
    avgRate: '平均速率',
    peakRate: '峰值速率',
    chartTitle: '即時速率曲線',
    chartHint: '最近 45 秒 · 每 0.5 秒取樣',
    noData: '尚無速率資料，開始測試後即時更新',
    statsTitle: '執行指標',
    volume: '總下載量',
    requests: '完成請求',
    rawRequests: '已發送請求',
    failed: '失敗請求',
    elapsed: '執行時間',
    concurrencyNow: '目前並行數',
    breakdown: '逾時 / 拒絕',
    targetNow: '目標網址',
    targetIPs: '目標 IP',
    procCPU: '行程 CPU',
    sysCPU: '系統 CPU / 軟中斷',
    memory: '行程記憶體 / 系統記憶體',
    loadAvg: '系統負載 (1 分鐘)',
    rampTitle: '自動爬坡明細',
    colConc: '並行',
    colRate: '視窗速率',
    colPerConn: '每連線速率',
    colGain: '相對峰值',
    colFailed: '失敗',
    logsTitle: '執行日誌',
    clearLogs: '清空日誌',
    noLogs: '尚無日誌',
    phase_climb: '自動爬坡',
    phase_refine: '精細收斂',
    phase_duel: '峰值對決',
    phase_settled: '已穩定',
    phase_fixed: '固定並行',
    phase_manual: '手動調整',
    msgStarted: '已開始壓力測試',
    msgStartFailed: '啟動失敗：',
    msgStopped: '已送出停止指令',
    msgStopFailed: '停止失敗：',
    msgAdjustFailed: '並行調整失敗：',
    msgReset: '已還原預設設定',
    msgNeedTarget: '請先填寫目標網址（或訂閱網址）',
    msgNeedAuto: '僅自動爬坡模式支援並行微調',
    msgNoConn: '未連線至伺服器，請檢查網路或重新整理頁面',
    themeToggle: '切換深色 / 淺色主題',
    themeLight: '淺色模式',
    themeDark: '深色模式',
    rampBest: '最佳 {conc} 並行 · 峰值 {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: '條件停止',
    stopEnabledHint: '已啟用 {n} 項',
    stopNone: '未啟用',
    stopDuration: '執行時長達到',
    stopClock: '到達指定時間',
    stopDownload: '總下載量達到',
    stopProcCPU: '行程 CPU 達到',
    stopProcMemMB: '行程記憶體達到',
    stopProcMemPct: '行程記憶體 / 系統記憶體達到',
    stopSysMemPct: '系統記憶體使用率達到',
    stopSysCPU: '整機 CPU 達到',
    stopFailed: '失敗請求達到',
    stopNote: '多個條件同時啟用時，任一達標即停止並結束測試；預設不啟用任何條件。',
    stopLocalTime: '本地時間',
    stopClockTip: '若目前已過該時刻，自動以次日計算',
    stopSec: '秒', stopGB: 'GB', stopMB: 'MB', stopPct: '%', stopTimes: '次',
    stopReasonTitle: '條件觸發停止',
    stopTrigger_duration: '執行時長達到 {detail}',
    stopTrigger_clock: '到達設定時間 {detail}',
    stopTrigger_download: '總下載量達到 {detail}',
    stopTrigger_procCPU: '行程 CPU 達到 {detail}',
    stopTrigger_procMemMB: '行程記憶體達到 {detail}',
    stopTrigger_procMemPct: '行程 / 系統記憶體達到 {detail}',
    stopTrigger_sysMemPct: '系統記憶體使用率達到 {detail}',
    stopTrigger_sysCPU: '整機 CPU 達到 {detail}',
    stopTrigger_failed: '失敗請求達到 {detail}',
    logStopTriggered: '已觸發條件停止',
    msgNeedClock: '已勾選「到達指定時間」，請選擇時刻',
    msgStopClockPast: '預定停止時間已過，請重新選擇',
    msgNeedStopValue: '請為已啟用的停止條件填寫大於 0 的閾值',
    tabBarLabel: '任務標籤', tabNew: '新增任務', tabClose: '關閉任務', tabName: '任務 {n}',
    tabNoTarget: '未設定目標', tabRunning: '執行中', tabFinished: '已結束', tabError: '異常',
    tabsRunning: '{n} 個任務執行中', msgTaskCreated: '已新增任務，設定已複製', msgTaskClosed: '已關閉任務',
    unitS: '秒', unitM: '分', unitH: '時',
    overviewTab: '總儀表板',
    overviewChartTitle: '總即時速率曲線',
    overviewStatsTitle: '總執行指標',
    overviewTableTitle: '任務總覽',
    overviewTaskCount: '任務總數',
    overviewHostCount: '主機數',
    overviewMixedPhase: '多階段',
    colHost: '主機',
    colTask: '任務',
    colStatus: '狀態',
    colNowRate: '當前速率',
    colAvgRate: '平均速率',
    colPeakRate: '峰值速率',
    colFailedDetail: '失敗 (逾時/拒絕)',
    colConcPhase: '並發 / 階段',
    colActions: '操作',
    pageSize: '每頁顯示',
    itemsPerPage: '個任務',
    prevPage: '上一頁',
    nextPage: '下一頁',
    pageInfo: '第 {page} / {total} 頁 · 共 {count} 個任務',
    noTasks: '暫無任務，點擊「新建任務」開始',
    statusRunning: '運行中',
    statusFinished: '已結束',
    statusError: '異常',
    statusIdle: '空閒',
    actionOpen: '查看',
    actionStop: '停止',
    actionClose: '關閉',
    localHost: '本機',
    hostSelect: '用戶端',
    hostAll: '全選',
    hostInvert: '反選',
    hostSummary: '已選 {n}/{total} 台',
    hostOnline: '在線',
    hostOffline: '離線',
    settingsTitle: '設定',
    settingsBack: '返回總儀表板',
    clientSettings: '客戶端設定',
    clientDesc: '設定存取密碼與對外連接埠，產生分享碼供伺服器新增。密碼 0-16 位，0 位表示無需密碼。',
    clientPassword: '存取密碼（0-16 位）',
    randomPassword: '隨機產生 6 位',
    clientPort: '對外連接埠',
    generateShare: '產生分享碼',
    localIP: '本機 IP',
    localIPEditable: '本機 IP / 網域（可編輯）',
    shareIPPlaceholder: '輸入 IP / 網域 / IPv6（可帶連接埠或 https://），以逗號分隔',
    btnResetShareIP: '恢復自動辨識',
    sharePrivateIPHint: '目前辨識到的可能是內網 IP（如 192.168.x.x / 10.x.x.x），其他網路的伺服器可能無法連線。請手動改為公開 IP 或網域；此處修改僅即時重新整理本結果區的分享碼。',
    shareCustomIPHint: '已使用自訂 IP / 網域 / IPv6（可帶連接埠或 https://，自動擷取連接埠不重複）；僅即時重新整理本結果區的分享碼，不影響下方「分享連結管理」中的分享碼。',
    tokenPasswordless: '免密碼',
    homeTooltip: '返回總儀表板',
    cacheLogsDesc: '僅清空所有任務的執行日誌（後端與前端），不影響任務、分享碼、伺服器清單與登入設定。',
    cacheAllDesc: '清空瀏覽器本機快取（語言、主題、任務草稿、日誌、主機選擇）與後端日誌、已新增伺服器清單並重新載入；不影響執行中的任務、密碼與分享碼。',
    cacheRestoreDesc: '徹底還原：刪除 config/config-set.json（清除登入密碼與自訂連接埠）、清空分享連結、伺服器清單、瀏覽器本機快取與後端日誌並重新載入。',
    shareCode: '分享碼（IP:連接埠:密碼）',
    copyShare: '複製分享碼',
    copied: '已複製',
    copyFailed: '複製失敗，請手動複製',
    clientGenOk: '分享碼已產生，可複製給伺服器',
    clientGenFail: '產生失敗：',
    serverSettings: '伺服器設定',
    serverDesc: '將其他客戶端的分享碼（明文或 Base64）貼上，一行一台，輸入時即時解析新增；可在「用戶端」勾選並遠端下發任務。',
    serverCodesLabel: '伺服器分享碼（一行一台）',
    saveServers: '提交伺服器',
    serverSaved: '已儲存 {n} 台伺服器',
    serverInvalid: '{n} 行格式錯誤，已略過',
    serverEmpty: '尚未新增伺服器',
    removeServer: '移除',
    msgDispatchOk: '已向 {n} 台主機下發任務',
    msgDispatchFail: '遠端下發失敗：',
    msgRemoteReceived: '收到遠端任務：{host}',
    msgPasswordTooLong: '密碼不能超過 16 位',
    msgPortInvalid: '請輸入 1-65535 的連接埠',
    hostPicked: '本機 +{n} 台',
    localTask: '本機任務',
    remoteTask: '遠端任務（{host}）',
    tabLocalName: '本機任務 {n}',
    tabRemoteName: '遠端任務 {n}',
    pauseSelected: '暫停選中',
    pauseAll: '暫停所有',
    msgPausedSelected: '已暫停 {n} 個任務',
    msgPausedAll: '已暫停所有執行中的任務（{n} 個）',
    msgNoTasksSelected: '請先勾選要暫停的任務',
    checkAllTasks: '全選目前頁任務',
    selectedTasks: '已選 {n} 個',
    drawerToggle: "展開／收起任務選單",
    drawerCollapse: "收起／展開選單",
    drawerCloseSelected: "關閉選取",
    drawerCloseAll: "關閉全部",
    settingsRelayTab: "用戶端與伺服器設定",
    settingsBasicTab: "基礎設定",
    settingsCacheTab: "清理快取",
    basicSettings: "基礎設定",
    basicDesc: "設定登入密碼、Web 主控台連接埠與壓測出站網路卡；設定儲存於 config/config-set.json。",
    basicPassword: "登入密碼（留空則不啟用登入）",
    basicPort: "Web 主控台連接埠",
    basicHint: "儲存後立即切換至新連接埠（Docker 需同步對應連接埠）並套用所選網路卡。忘記密碼時刪除 config 資料夾中的 config-set.json 即可清除密碼、自訂連接埠與網路卡選擇。",
    basicInterface: "壓測出站網路卡",
    basicInterfaceAuto: "自動選擇（系統預設）",
    basicInterfaceNone: "未偵測到可用網路卡，請點擊重新整理網路卡",
    basicInterfaceHint: "多網卡環境請選擇用於發起壓測要求的網路卡（綁定出站來源 IP）。選擇錯誤可能導致壓測要求無法發出或無法連線目標，建議先點擊「測試網路卡」驗證能否 GET 到 Bing 隨機圖片。「自動選擇」由系統決定出站網路卡。",
    btnRefreshInterfaces: "重新整理網路卡",
    btnTestInterface: "測試網路卡",
    btnTestInterfaceBusy: "測試中…",
    msgInterfaceRefresh: "已重新整理網路卡清單，共 {n} 個可用網路卡",
    msgInterfaceTestOK: "網路卡測試成功 · HTTP {status} · 圖片 {bytes} 位元組 · 耗時 {ms} ms",
    msgInterfaceTestFail: "網路卡測試失敗：{err}",
    msgInterfaceMissing: "所選網路卡已不存在，請重新整理後再選擇",
    saveBasic: "儲存設定",
    showPassword: "顯示",
    hidePassword: "隱藏",
    msgBasicSaved: "基礎設定已儲存",
    msgBasicFail: "儲存失敗：",
    msgPortChanged: "已切換至連接埠 {n}",
    loginTitle: "請輸入存取密碼",
    loginDesc: "本主控台已啟用密碼保護，請輸入密碼後進入。",
    loginPasswordPlaceholder: "存取密碼",
    btnLogin: "登入",
    forgotPassword: "忘記密碼？",
    forgotPasswordTip: "進入 config 資料夾刪除 config-set.json 檔案，即可清除登入密碼與自訂連接埠，然後重新整理頁面。",
    msgLoginFail: "密碼錯誤，請重試",
    msgLoginRequired: "請輸入密碼",
    shareBase64: "Base64 編碼分享碼（隱藏伺服器資訊）",
    shareCodePlain: "分享碼（IP:連線埠:密碼）",
    shareCodeBase64: "分享碼（Base64 編碼）",
    limitDate: "日期限制",
    btnStopSelectedTokens: "批次停止授權",
    btnStopAllTokens: "全部停止授權",
    msgTokensStopped: "已停止 {n} 條連結授權",
    msgNoTokensSelected: "請先勾選分享連結",
    btnRestore: "一鍵還原",
    restoreConfirm: "一鍵還原將刪除 config/config-set.json（清除密碼與自訂連接埠）、清空全部快取與暫存檔並重新整理，確定繼續？",
    msgRestored: "已還原至初始狀態，即將重新整理",
    copyrightPrefix: "本專案源於",
    copyrightAnd: "與",
    msgServerAutoSaved: "已自動新增／更新 {n} 台伺服器",
    subscribeTip: "需填寫一個 HTTP/HTTPS 連結，其回應正文為純文字的單一目標 URL（如 http://127.0.0.1:9445/）；每 30 秒自動更新，填寫後優先於「目標位址」。",
    chartPreset: "更新速率",
    chartOpt: "最近 {sec} 秒 · 每 {step} 秒取樣",
    clientLimits: "授權限制",
    clientLimitsDesc: "產生或新增分享連結時生效；每條連結獨立統計，任一條件達標即關閉該連結授權並結束測試。",
    limitTraffic: "流量限制",
    limitTime: "時間限制",
    limitMinutesUnit: "分鐘",
    limitHint: "同時啟用多個條件時，任一達標即停止並結束測試；1 GB = 1073741824 位元組；日期以伺服器當地時間判定。",
    cancelEdit: "取消編輯",
    saveToken: "儲存連結",
    btnAddToken: "新增連結",
    tokenTableTitle: "分享連結管理",
    tokenTableDesc: "每條連結對應一個獨立分享碼，可分別啟用、停用、複製、編輯、重新授權與刪除；支援同一 IP:連接埠 下分享多個分享碼。",
    refresh: "重新整理",
    colToken: "分享碼",
    shareResultTitle: "分享碼結果",
    colTokenLimits: "授權限制",
    colTokenTraffic: "流量（已用 / 剩餘）",
    serverTableTitle: "已新增伺服器",
    colServerNote: "備註",
    colServerCode: "分享碼",
    colServerStatus: "狀態",
    colServerUsage: '已用下載量',
    colTokenPort: '連接埠',
    btnResetUsage: '重設用量',
    offlineFor: '離線 {n}以上',
    unitMinute: '分鐘',
    unitHour: '小時',
    msgUsageReset: '已重設該伺服器下載量',
    msgPortUpdated: '連接埠已更新',
    btnServerAll: "全選",
    btnServerInvert: "反選",
    btnServerDeleteSelected: "刪除選取",
    btnEditNote: "編輯備註",
    btnSaveNote: "儲存",
    btnCancelNote: "取消",
    serverNoNote: "無備註",
    serverNotePlaceholder: "輸入備註（最多 60 字）",
    drawerStartSelected: "開始選取",
    drawerPauseSelected: "暫停選取",
    tabRename: "重新命名任務",
    tabRenamePrompt: "請輸入新的任務名稱（留空則恢復預設）：",
    colTokenStatus: "狀態",
    colTokenUsed: "已用流量",
    colTokenRemain: "剩餘",
    btnCopyToken: "複製",
    btnDisableToken: "停用",
    btnEnableToken: "啟用",
    btnDeleteToken: "刪除",
    btnResetToken: "重新授權",
    btnEditToken: "編輯",
    tokenStatus_active: "生效中",
    tokenStatus_disabled: "已停用",
    tokenStatus_exhausted: "流量用盡",
    tokenStatus_expired: "已到期",
    tokenUnlimited: "不限",
    tokenNoTokens: "尚無分享連結，點擊「新增連結」建立",
    tokenTimeLeft: "剩餘 {n}",
    tokenTrafficLeft: "剩餘 {n} GB",
    msgTokenAdded: "已新增分享連結",
    msgTokenUpdated: "分享連結已更新",
    msgTokenDeleted: "分享連結已刪除",
    msgTokenReset: "已重新授權",
    msgTokenDuplicate: "此 token 已存在",
    msgTokenInvalid: "參數無效",
    msgTokenNeedValue: "啟用條件時請填寫有效數值",
    msgAuthClosed: "授權已關閉：{reason}（已結束相關測試）",
    reasonTraffic: "流量達到上限",
    reasonTime: "授權時間到達",
    tokenConfirmDelete: "確定刪除此分享連結？",
    cacheTitle: "清理快取",
    cacheDesc: "一鍵清理執行日誌，或清空瀏覽器本機全部快取還原到最初狀態；不會影響執行中的任務。",
    btnClearAllLogs: "一鍵清理日誌",
    btnClearCache: "一鍵清理所有快取",
    msgLogsCleared: "已清理 {n} 個任務的日誌",
    msgCacheCleared: "已清理全部快取，即將重新載入頁面",
    cacheConfirm: "此操作將清空瀏覽器本機設定、任務草稿、日誌、語言/主題、主機清單等快取並重新載入頁面（不影響執行中的任務），確定繼續？",
    msgCacheFail: "清理失敗：",
    btnCancel: "取消",
    btnConfirm: "確定",
    confirmTitle: "確認操作",
    btnConfirmDelete: "確認刪除",
    datePickerTitle: "選擇截止日期時間",
    datePickerPlaceholder: "點擊選擇日期與時間",
    datePickerTime: "時間",
    datePickerWeekdays: "日,一,二,三,四,五,六",
    datePickerMonth: "{y} 年 {m} 月",
    btnPurgeOffline: "一鍵清理離線主機",
    btnBatchClean: "批次清理",
    menuPurge24h: "刪除離線 24 小時以上主機",
    menuPurge72h: "刪除離線 72 小時以上主機",
    menuDeleteAll: "刪除全部主機",
    serverStats: "共 {total} 台 · 線上 {online} · 離線 {offline}",
    confirmPurgeOffline: "將刪除 {n} 台離線伺服器，確定繼續？",
    confirmPurge24h: "將刪除 {n} 台離線 24 小時以上的伺服器，確定繼續？",
    confirmPurge72h: "將刪除 {n} 台離線 72 小時以上的伺服器，確定繼續？",
    confirmDeleteAll: "將刪除全部 {n} 台伺服器，確定繼續？",
    msgServersPurged: "已清理 {n} 台伺服器",
    msgNoServersToPurge: "沒有符合條件的伺服器",
  },
  es: {
    docTitle: 'WebBenchmark · Prueba de rendimiento de servidor web',
    appTitle: 'Prueba de rendimiento web',
    appSubtitle: 'Basado en el núcleo maintell/webBenchmark · Consola Web Docker',
    connecting: 'Conectando…',
    connected: 'En vivo',
    reconnecting: 'Reconectando…',
    idle: 'Inactivo',
    running: 'En ejecución',
    stopping: 'Deteniendo',
    finished: 'Finalizado',
    configTitle: 'Configuración de la prueba',
    resetDefaults: 'Restablecer valores',
    target: 'URL de destino',
    targetPlaceholder: 'http://127.0.0.1:9445/ o https://example.com/',
    optional: 'Opcional, dejar vacío',
    mode: 'Modo de concurrencia',
    modeAuto: 'Rampa automática (recomendado)',
    logStarted: 'Prueba iniciada',
    logFinished: 'Prueba finalizada',
    logStopRequested: 'Detención solicitada',
    logAdjusted: 'Concurrencia ajustada manualmente',
    modeFixed: 'Hilos fijos',
    concurrency: 'Hilos',
    concurrencyTip: '0 = rampa automática; en modo fijo es el número de peticiones simultáneas',
    protocol: 'Protocolo',
    groupRequest: 'Opciones de solicitud',
    referer: 'Referer',
    headers: 'Cabeceras personalizadas',
    headersTip: 'Una por línea: Nombre: Valor; admite Random<N>',
    postContent: 'Cuerpo POST',
    postPlaceholder: 'Vacío para usar GET',
    randomPost: 'Carga POST aleatoria',
    detectLocation: 'Seguir redirección Location',
    randomSize: 'Tamaño de carga aleatoria (bytes)',
    groupAdvanced: 'Opciones avanzadas',
    customIPs: 'IPs de destino personalizadas',
    customIPsTip: 'Varias IPs separadas por comas; el puerto se toma de la URL',
    subscribe: 'URL de suscripción',
    countryCode: 'Código de país',
    dnsServer: 'Servidor DNS',
    xff: 'X-Forwarded-For aleatorio',
    proxySpoof: 'Falsificar cabeceras de proxy',
    noReuse: 'Nueva conexión por petición',
    ipv6: 'Forzar IPv6',
    rawMode: 'Rendimiento de socket bruto',
    noProbe: 'Omitir sondeo de protocolo',
    timeout: 'Tiempo de espera inactivo (s)',
    recvBuf: 'Búfer de recepción (bytes)',
    groupRamp: 'Parámetros de rampa automática',
    rampStep: 'Factor de incremento de concurrencia',
    rampWindow: 'Ventana de medición (s)',
    rampGain: 'Umbral de ganancia en subida',
    rampRefineGain: 'Umbral de ganancia en ajuste fino',
    rampDuel: 'Duelo de pico antes de estabilizar',
    start: 'Iniciar prueba',
    stop: 'Detener prueba',
    decrease: 'Concurrencia −',
    increase: 'Concurrencia +',
    exportJson: 'Exportar JSON',
    exportCsv: 'Exportar CSV',
    nowRate: 'Velocidad actual',
    avgRate: 'Velocidad media',
    peakRate: 'Velocidad máxima',
    chartTitle: 'Gráfico de rendimiento en vivo',
    chartHint: 'Últimos 45 s · muestreo cada 0,5 s',
    noData: 'Sin datos aún — inicie una prueba para ver actualizaciones',
    statsTitle: 'Métricas de ejecución',
    volume: 'Total descargado',
    requests: 'Peticiones completadas',
    rawRequests: 'Peticiones enviadas',
    failed: 'Peticiones fallidas',
    elapsed: 'Tiempo transcurrido',
    concurrencyNow: 'Concurrencia actual',
    breakdown: 'Tiempo agotado / Rechazadas',
    targetNow: 'Destino',
    targetIPs: 'IPs de destino',
    procCPU: 'CPU del proceso',
    sysCPU: 'CPU del sistema / SoftIRQ',
    memory: 'RSS del proceso / Memoria del sistema',
    loadAvg: 'Carga media (1 min)',
    rampTitle: 'Pasos de rampa automática',
    colConc: 'Conc.',
    colRate: 'Velocidad de ventana',
    colPerConn: 'Por conexión',
    colGain: 'vs. pico',
    colFailed: 'Fallidas',
    logsTitle: 'Registro de eventos',
    clearLogs: 'Limpiar registro',
    noLogs: 'Sin entradas de registro',
    phase_climb: 'Ascendiendo',
    phase_refine: 'Ajustando',
    phase_duel: 'Duelo de pico',
    phase_settled: 'Estabilizado',
    phase_fixed: 'Fijo',
    phase_manual: 'Manual',
    msgStarted: 'Prueba iniciada',
    msgStartFailed: 'Error al iniciar: ',
    msgStopped: 'Detención solicitada',
    msgStopFailed: 'Error al detener: ',
    msgAdjustFailed: 'Error al ajustar concurrencia: ',
    msgReset: 'Valores predeterminados restaurados',
    msgNeedTarget: 'Introduzca primero la URL de destino (o de suscripción)',
    msgNeedAuto: 'El ajuste de concurrencia solo está disponible en modo de rampa automática',
    msgNoConn: 'Sin conexión con el servidor — revise la red o recargue la página',
    themeToggle: 'Cambiar tema oscuro / claro',
    themeLight: 'Modo claro',
    themeDark: 'Modo oscuro',
    rampBest: 'Mejor: {conc} conc. · pico {rate}/s',
    rampRange: '{low}..{high}',
    groupStop: 'Condiciones de parada',
    stopEnabledHint: '{n} activas',
    stopNone: 'Ninguna',
    stopDuration: 'Duración alcanza',
    stopClock: 'A la hora indicada',
    stopDownload: 'Descarga total alcanza',
    stopProcCPU: 'CPU del proceso alcanza',
    stopProcMemMB: 'Memoria del proceso alcanza',
    stopProcMemPct: 'Memoria del proceso / sistema alcanza',
    stopSysMemPct: 'Uso de memoria del sistema alcanza',
    stopSysCPU: 'CPU del sistema alcanza',
    stopFailed: 'Solicitudes fallidas alcanzan',
    stopNote: 'Si se activan varias condiciones, cualquiera que se cumpla detiene la prueba. Ninguna está activada por defecto.',
    stopLocalTime: 'hora local',
    stopClockTip: 'Si la hora ya pasó hoy, se aplica automáticamente al día siguiente',
    stopSec: 's', stopGB: 'GB', stopMB: 'MB', stopPct: '%', stopTimes: 'solic.',
    stopReasonTitle: 'Detenido por condición',
    stopTrigger_duration: 'Duración alcanzada: {detail}',
    stopTrigger_clock: 'Hora programada alcanzada: {detail}',
    stopTrigger_download: 'Descarga total alcanzada: {detail}',
    stopTrigger_procCPU: 'CPU del proceso alcanzada: {detail}',
    stopTrigger_procMemMB: 'Memoria del proceso alcanzada: {detail}',
    stopTrigger_procMemPct: 'Memoria proceso / sistema alcanzada: {detail}',
    stopTrigger_sysMemPct: 'Uso de memoria del sistema alcanzado: {detail}',
    stopTrigger_sysCPU: 'CPU del sistema alcanzada: {detail}',
    stopTrigger_failed: 'Solicitudes fallidas alcanzadas: {detail}',
    logStopTriggered: 'Condición de parada activada',
    msgNeedClock: 'La hora programada está activa; elija una hora',
    msgStopClockPast: 'La hora de parada ya pasó; elija otra',
    msgNeedStopValue: 'Introduzca un valor mayor que 0 para cada condición activa',
    tabBarLabel: 'Pestañas', tabNew: 'Nueva tarea', tabClose: 'Cerrar tarea', tabName: 'Tarea {n}',
    tabNoTarget: 'Sin destino', tabRunning: 'En curso', tabFinished: 'Finalizada', tabError: 'Error',
    tabsRunning: '{n} en curso', msgTaskCreated: 'Nueva tarea creada con la configuración copiada', msgTaskClosed: 'Tarea cerrada',
    unitS: 's', unitM: 'min', unitH: 'h',
    overviewTab: 'Panel general',
    overviewChartTitle: 'Gráfico de rendimiento total',
    overviewStatsTitle: 'Métricas agregadas',
    overviewTableTitle: 'Resumen de tareas',
    overviewTaskCount: 'Total de tareas',
    overviewHostCount: 'Equipos',
    overviewMixedPhase: 'Fases mixtas',
    colHost: 'Equipo',
    colTask: 'Tarea',
    colStatus: 'Estado',
    colNowRate: 'Velocidad actual',
    colAvgRate: 'Velocidad media',
    colPeakRate: 'Velocidad máxima',
    colFailedDetail: 'Fallos (tiempo agotado/rechazo)',
    colConcPhase: 'Concurrencia / Fase',
    colActions: 'Acciones',
    pageSize: 'Mostrar por página',
    itemsPerPage: 'tareas',
    prevPage: 'Anterior',
    nextPage: 'Siguiente',
    pageInfo: 'Página {page} / {total} · {count} tareas',
    noTasks: 'Sin tareas: pulse «Nueva tarea»',
    statusRunning: 'En curso',
    statusFinished: 'Finalizada',
    statusError: 'Error',
    statusIdle: 'Inactiva',
    actionOpen: 'Abrir',
    actionStop: 'Detener',
    actionClose: 'Cerrar',
    localHost: 'Local',
    hostSelect: 'Clientes',
    hostAll: 'Seleccionar todos',
    hostInvert: 'Invertir',
    hostSummary: '{n}/{total} seleccionados',
    hostOnline: 'En línea',
    hostOffline: 'Sin conexión',
    settingsTitle: 'Configuración',
    settingsBack: 'Volver al panel general',
    clientSettings: 'Configuración del cliente',
    clientDesc: 'Defina una contraseña y un puerto público, y genere un código para el servidor. Contraseña de 0 a 16 caracteres; vacía sin autenticación.',
    clientPassword: 'Contraseña de acceso (0-16 caracteres)',
    randomPassword: 'Generar 6 dígitos',
    clientPort: 'Puerto público',
    generateShare: 'Generar código',
    localIP: 'IP local',
    localIPEditable: 'IP local / dominio (editable)',
    shareIPPlaceholder: 'IP / dominio / IPv6 (con puerto o https://), separados por comas',
    btnResetShareIP: 'Usar detección automática',
    sharePrivateIPHint: 'La dirección detectada puede ser una IP de LAN privada (p. ej. 192.168.x.x / 10.x.x.x) inaccesible desde el servidor. Cámbiela manualmente por una IP pública o dominio; el cambio solo actualiza el código de esta sección.',
    shareCustomIPHint: 'Se usa una IP / dominio / IPv6 personalizado (con puerto o https://; el puerto se extrae sin duplicar). Solo se actualiza el código de esta sección; la tabla de enlaces siguiente no cambia.',
    tokenPasswordless: 'Sin contraseña',
    homeTooltip: 'Volver al panel general',
    cacheLogsDesc: 'Borrar solo los registros de ejecución de todas las tareas (servidor y navegador); las tareas, códigos, servidores y acceso no se ven afectados.',
    cacheAllDesc: 'Borrar la caché local del navegador (idioma, tema, borradores, registros, hosts), los registros del servidor y la lista de servidores, y recargar; las tareas en curso, la contraseña y los códigos se conservan.',
    cacheRestoreDesc: 'Restauración completa: eliminar config/config-set.json (contraseña y puerto), borrar enlaces, lista de servidores, caché del navegador y registros del servidor, y recargar.',
    shareCode: 'Código (IP:puerto:contraseña)',
    copyShare: 'Copiar código',
    copied: 'Copiado',
    copyFailed: 'Error al copiar, copie manualmente',
    clientGenOk: 'Código generado; cópielo en el servidor',
    clientGenFail: 'Error al generar:',
    serverSettings: 'Configuración del servidor',
    serverDesc: 'Pegue códigos de otros clientes (texto plano o Base64), uno por línea; se añaden al escribir. Seleccione clientes para enviar tareas.',
    serverCodesLabel: 'Códigos de servidores (uno por línea)',
    saveServers: 'Guardar servidores',
    serverSaved: '{n} servidor(es) guardado(s)',
    serverInvalid: 'Se omitieron {n} línea(s) inválidas',
    serverEmpty: 'Sin servidores',
    removeServer: 'Quitar',
    msgDispatchOk: 'Tareas enviadas a {n} equipo(s)',
    msgDispatchFail: 'Error en envío remoto:',
    msgRemoteReceived: 'Tarea remota recibida: {host}',
    msgPasswordTooLong: 'La contraseña debe tener 0-16 caracteres',
    msgPortInvalid: 'Introduzca un puerto entre 1 y 65535',
    hostPicked: 'Local +{n}',
    localTask: 'Tarea local',
    remoteTask: 'Tarea remota ({host})',
    tabLocalName: 'Tarea local {n}',
    tabRemoteName: 'Tarea remota {n}',
    pauseSelected: 'Detener seleccionadas',
    pauseAll: 'Detener todas',
    msgPausedSelected: 'Se detuvieron {n} tarea(s)',
    msgPausedAll: 'Se detuvieron todas las tareas en curso ({n})',
    msgNoTasksSelected: 'Seleccione tareas para detener',
    checkAllTasks: 'Seleccionar todas las tareas de la página',
    selectedTasks: '{n} seleccionadas',
    drawerToggle: "Abrir/cerrar menú de tareas",
    drawerCollapse: "Contraer/expandir menú",
    drawerCloseSelected: "Cerrar seleccionadas",
    drawerCloseAll: "Cerrar todas",
    settingsRelayTab: "Cliente y servidor",
    settingsBasicTab: "Configuración básica",
    settingsCacheTab: "Limpiar caché",
    basicSettings: "Configuración básica",
    basicDesc: "Configure la contraseña de acceso, el puerto de la consola web y la interfaz de red saliente; se guarda en config/config-set.json.",
    basicPassword: "Contraseña de acceso (vacío desactiva el acceso)",
    basicPort: "Puerto de la consola web",
    basicHint: "Guardar cambia el puerto al instante (en Docker mapee el nuevo puerto) y aplica la interfaz elegida. Elimine config/config-set.json para borrar la contraseña, el puerto y la interfaz seleccionada.",
    basicInterface: "Interfaz de red saliente",
    basicInterfaceAuto: "Selección automática (predeterminada)",
    basicInterfaceNone: "No se detectaron interfaces; haga clic en Actualizar interfaces",
    basicInterfaceHint: "En equipos con varias tarjetas de red, elija la interfaz desde la que se envían las peticiones de prueba (vincula la IP de origen). Una elección incorrecta puede impedir las peticiones; use Probar interfaz para verificar la descarga de una imagen aleatoria de Bing.",
    btnRefreshInterfaces: "Actualizar interfaces",
    btnTestInterface: "Probar interfaz",
    btnTestInterfaceBusy: "Probando…",
    msgInterfaceRefresh: "Interfaces actualizadas: {n} disponibles",
    msgInterfaceTestOK: "Prueba correcta · HTTP {status} · {bytes} bytes · {ms} ms",
    msgInterfaceTestFail: "Prueba fallida: {err}",
    msgInterfaceMissing: "La interfaz seleccionada ya no existe; actualice la lista",
    saveBasic: "Guardar configuración",
    showPassword: "Mostrar",
    hidePassword: "Ocultar",
    msgBasicSaved: "Configuración guardada",
    msgBasicFail: "Error al guardar: ",
    msgPortChanged: "Puerto cambiado a {n}",
    loginTitle: "Introduzca la contraseña",
    loginDesc: "Esta consola está protegida por contraseña.",
    loginPasswordPlaceholder: "Contraseña de acceso",
    btnLogin: "Iniciar sesión",
    forgotPassword: "¿Olvidó la contraseña?",
    forgotPasswordTip: "Elimine config-set.json en la carpeta config para borrar la contraseña y el puerto personalizado, y recargue la página.",
    msgLoginFail: "Contraseña incorrecta",
    msgLoginRequired: "Introduzca la contraseña",
    shareBase64: "Codificar código en Base64 (ocultar datos del servidor)",
    shareCodePlain: "Código (IP:puerto:contraseña)",
    shareCodeBase64: "Código (Base64)",
    limitDate: "Límite de fecha",
    btnStopSelectedTokens: "Revocar seleccionados",
    btnStopAllTokens: "Revocar todos",
    msgTokensStopped: "Se revocaron {n} enlace(s)",
    msgNoTokensSelected: "Seleccione enlaces primero",
    btnRestore: "Restaurar todo",
    restoreConfirm: "Restaurar elimina config/config-set.json (contraseña y puerto), toda la caché y archivos temporales, y recarga la página. ¿Continuar?",
    msgRestored: "Restaurado al estado inicial, recargando…",
    copyrightPrefix: "Este proyecto se basa en",
    copyrightAnd: "y",
    msgServerAutoSaved: "Servidores añadidos/actualizados automáticamente: {n}",
    subscribeTip: "Introduzca una URL HTTP/HTTPS cuyo cuerpo de respuesta sea una única URL de destino en texto plano (p. ej. http://127.0.0.1:9445/). Se actualiza cada 30 s y tiene prioridad sobre «Dirección de destino».",
    chartPreset: "Velocidad de actualización",
    chartOpt: "Últimos {sec} s · muestreo cada {step} s",
    clientLimits: "Límites de autorización",
    clientLimitsDesc: "Se aplica al generar o añadir enlaces; cada enlace se contabiliza por separado y al cumplirse cualquier condición se cierra su autorización y finaliza la prueba.",
    limitTraffic: "Límite de tráfico",
    limitTime: "Límite de tiempo",
    limitMinutesUnit: "min",
    limitHint: "Si varias condiciones están activas, cumplir cualquiera detiene y finaliza la prueba; 1 GB = 1073741824 bytes; la fecha usa la hora local del servidor.",
    cancelEdit: "Cancelar edición",
    saveToken: "Guardar enlace",
    btnAddToken: "Añadir enlace",
    tokenTableTitle: "Gestión de enlaces",
    tokenTableDesc: "Cada enlace tiene su propio código de acceso y se puede activar, desactivar, copiar, editar, reautorizar o eliminar; se admiten varios códigos en un mismo IP:puerto.",
    refresh: "Actualizar",
    colToken: "Código de acceso",
    shareResultTitle: "Resultado del código",
    colTokenLimits: "Límites de acceso",
    colTokenTraffic: "Tráfico (usado / restante)",
    serverTableTitle: "Servidores guardados",
    colServerNote: "Nota",
    colServerCode: "Código de acceso",
    colServerStatus: "Estado",
    colServerUsage: 'Descargado',
    colTokenPort: 'Puerto',
    btnResetUsage: 'Restablecer',
    offlineFor: 'Sin conexión más de {n}',
    unitMinute: 'min',
    unitHour: 'h',
    msgUsageReset: 'Uso del servidor restablecido',
    msgPortUpdated: 'Puerto actualizado',
    btnServerAll: "Seleccionar todos",
    btnServerInvert: "Invertir",
    btnServerDeleteSelected: "Eliminar seleccionados",
    btnEditNote: "Editar nota",
    btnSaveNote: "Guardar",
    btnCancelNote: "Cancelar",
    serverNoNote: "Sin nota",
    serverNotePlaceholder: "Introduzca una nota (máx. 60 caracteres)",
    drawerStartSelected: "Iniciar seleccionados",
    drawerPauseSelected: "Pausar seleccionados",
    tabRename: "Renombrar tarea",
    tabRenamePrompt: "Introduzca un nuevo nombre (vacío para restablecer):",
    colTokenStatus: "Estado",
    colTokenUsed: "Tráfico usado",
    colTokenRemain: "Restante",
    btnCopyToken: "Copiar",
    btnDisableToken: "Desactivar",
    btnEnableToken: "Activar",
    btnDeleteToken: "Eliminar",
    btnResetToken: "Reautorizar",
    btnEditToken: "Editar",
    tokenStatus_active: "Activa",
    tokenStatus_disabled: "Desactivada",
    tokenStatus_exhausted: "Tráfico agotado",
    tokenStatus_expired: "Caducada",
    tokenUnlimited: "Ilimitado",
    tokenNoTokens: "Aún no hay enlaces, pulse «Añadir enlace» para crear uno",
    tokenTimeLeft: "Quedan {n}",
    tokenTrafficLeft: "Quedan {n} GB",
    msgTokenAdded: "Enlace añadido",
    msgTokenUpdated: "Enlace actualizado",
    msgTokenDeleted: "Enlace eliminado",
    msgTokenReset: "Reautorizado",
    msgTokenDuplicate: "Este token ya existe",
    msgTokenInvalid: "Parámetros no válidos",
    msgTokenNeedValue: "Introduzca un valor válido al activar una condición",
    msgAuthClosed: "Autorización cerrada: {reason} (pruebas finalizadas)",
    reasonTraffic: "Límite de tráfico alcanzado",
    reasonTime: "Tiempo de autorización agotado",
    tokenConfirmDelete: "¿Eliminar este enlace?",
    cacheTitle: "Limpiar caché",
    cacheDesc: "Borre todos los registros o vacíe toda la caché local del navegador para volver al estado inicial; las tareas en curso no se ven afectadas.",
    btnClearAllLogs: "Borrar todos los registros",
    btnClearCache: "Borrar toda la caché",
    msgLogsCleared: "Se borraron los registros de {n} tarea(s)",
    msgCacheCleared: "Caché borrada, recargando…",
    cacheConfirm: "Esto borrará la configuración local, borradores de tareas, registros, idioma/tema, lista de hosts y recargará la página (las tareas en curso no se ven afectadas). ¿Continuar?",
    msgCacheFail: "Error al borrar: ",
    btnCancel: "Cancelar",
    btnConfirm: "Aceptar",
    confirmTitle: "Confirmar acción",
    btnConfirmDelete: "Eliminar",
    datePickerTitle: "Seleccionar fecha límite",
    datePickerPlaceholder: "Pulsa para elegir fecha y hora",
    datePickerTime: "Hora",
    datePickerWeekdays: "Dom,Lun,Mar,Mié,Jue,Vie,Sáb",
    datePickerMonth: "{m} {y}",
    btnPurgeOffline: "Purgar hosts sin conexión",
    btnBatchClean: "Limpieza masiva",
    menuPurge24h: "Eliminar sin conexión 24h+",
    menuPurge72h: "Eliminar sin conexión 72h+",
    menuDeleteAll: "Eliminar todos los hosts",
    serverStats: "{total} total · {online} en línea · {offline} sin conexión",
    confirmPurgeOffline: "¿Eliminar {n} servidor(es) sin conexión? ¿Continuar?",
    confirmPurge24h: "¿Eliminar {n} servidor(es) sin conexión hace 24h+? ¿Continuar?",
    confirmPurge72h: "¿Eliminar {n} servidor(es) sin conexión hace 72h+? ¿Continuar?",
    confirmDeleteAll: "¿Eliminar los {n} servidores en total? ¿Continuar?",
    msgServersPurged: "Se eliminaron {n} servidor(es)",
    msgNoServersToPurge: "No hay servidores que coincidan",
  },
};

const $ = (id) => document.getElementById(id);
const LS_LANG = 'webbench.lang.v1';
const LS_CFG = 'webbench.config.v1';
const LS_THEME = 'webbench.theme.v1';
const LS_TASKS = 'webbench.tasks.v1';
const LS_ACTIVE = 'webbench.activeTask.v1';
const LS_PAGE = 'webbench.overviewPageSize.v1';
const LS_HOSTS = 'webbench.hosts.v1';
const LS_SELECTED = 'webbench.selectedHosts.v1';
const LS_CHART = 'webbench.chartPreset.v1';
const LS_SESSION = 'webbench.session.v1';
const LS_DRAWER = 'webbench.drawerCollapsed.v1';
const LS_TABNAMES = 'webbench.tabNames.v1';
const LANG_TAGS = { zh: 'zh-CN', en: 'en', ja: 'ja', ru: 'ru', 'zh-TW': 'zh-TW', es: 'es' };

// 实时速率曲线刷新速率：窗口秒数 = 90 × 采样间隔，曲线恒定 90 点。
// 后端基础采样恒为 0.5 秒，前端按 group 聚合成所选间隔，并据此节流重绘。
const CHART_PRESETS = [
  { sec: 45, step: 0.5, group: 1 },
  { sec: 90, step: 1, group: 2 },
  { sec: 180, step: 2, group: 4 },
  { sec: 270, step: 3, group: 6 },
  { sec: 450, step: 5, group: 10 },
  { sec: 900, step: 10, group: 20 },
  { sec: 1350, step: 15, group: 30 },
];
const CHART_MAX_BASE = 2700; // 1350 秒 / 0.5 秒

let lang = I18N[localStorage.getItem(LS_LANG)] ? localStorage.getItem(LS_LANG) : 'zh';
let theme = localStorage.getItem(LS_THEME) === 'light' ? 'light' : 'dark';
let taskOrder = [];
let taskUI = {};
let activeId = null;
let taskDrafts = {};
let savedActiveId = null;
let closingIds = new Set();
let creatingTask = false;
try { taskDrafts = JSON.parse(localStorage.getItem(LS_TASKS) || '{}') || {}; } catch (e) {}
try { savedActiveId = localStorage.getItem(LS_ACTIVE); } catch (e) {}

// 以下变量表示当前激活标签的视图状态，切换标签时整体保存/恢复。
let latest = null;
let wasRunning = false;
let lastRunningUI = null;
let logsInitialized = false;
let connState = 'connecting';
let logEntries = [];
let msgKey = null;
let msgDetail = '';
let eventSource = null;

// 总仪表盘、主机选择与设置页状态
let view = 'overview';
let overviewHistory = [];
let lastOverviewSample = 0;
let overviewPageSize = parseInt(localStorage.getItem(LS_PAGE) || '20', 10) || 20;
let overviewPage = 1;
let selectedTaskIds = new Set();
let overviewRenderPending = false;
let lastOverviewRender = 0;
let relayServers = [];
let selectedServerKeys = new Set();
let relayTokens = [];
let tabNames = {};
try {
  const savedNames = JSON.parse(localStorage.getItem(LS_TABNAMES) || '{}');
  if (savedNames && typeof savedNames === 'object') tabNames = savedNames;
} catch (e) {}
let editingTokenId = null;
let lastRelayInfo = null;
let chartPreset = parseInt(localStorage.getItem(LS_CHART) || '0', 10) || 0;
if (chartPreset < 0 || chartPreset >= CHART_PRESETS.length) chartPreset = 0;
let lastTaskChartDraw = 0;
let lastOverviewChartDraw = 0;
let selectedHosts = new Set(['local']);
let selectedTokenIds = new Set();
let drawerCollapsed = localStorage.getItem(LS_DRAWER) === '1'
  || (localStorage.getItem(LS_DRAWER) === null && window.innerWidth <= 720);
let authenticated = false;
let shareBase64 = true;
let shareIPCustomized = false;
let serverSaveTimer = null;
try {
  const savedSel = JSON.parse(localStorage.getItem(LS_SELECTED) || '[]');
  if (Array.isArray(savedSel) && savedSel.length) selectedHosts = new Set(savedSel);
} catch (e) {}
try {
  const savedHosts = JSON.parse(localStorage.getItem(LS_HOSTS) || '[]');
  if (Array.isArray(savedHosts)) relayServers = savedHosts;
} catch (e) {}

function makeUI(cfg) {
  return {
    config: Object.assign(defaultConfig(), cfg || {}),
    latest: null, summary: null, logs: [],
    wasRunning: false, lastRunningUI: null, logsInitialized: false,
    msgKey: null, msgDetail: '',
    chartBase: [], chartStartedAt: '',
  };
}

// aggregateHistory 把 0.5 秒基础采样按所选间隔分组求平均，最多输出 90 点。
function aggregateHistory(base, group) {
  if (!base || base.length === 0) return [];
  const need = 90 * group;
  const arr = base.length > need ? base.slice(-need) : base;
  if (group === 1) return arr;
  const out = [];
  for (let i = 0; i < arr.length; i += group) {
    const chunk = arr.slice(i, i + group);
    let sum = 0;
    for (const v of chunk) sum += v;
    out.push(sum / chunk.length);
  }
  return out;
}
function chartSeriesFor(ui) {
  return aggregateHistory(ui && ui.chartBase, CHART_PRESETS[chartPreset].group);
}
function overviewSeries() {
  return aggregateHistory(overviewHistory, CHART_PRESETS[chartPreset].group);
}
function chartOptText(p) {
  return t('chartOpt').replace('{sec}', p.sec).replace('{step}', p.step);
}
function chartDrawAllowed(which) {
  const step = CHART_PRESETS[chartPreset].step;
  const now = Date.now();
  const last = which === 'task' ? lastTaskChartDraw : lastOverviewChartDraw;
  if (now - last < step * 1000 - 40) return false;
  if (which === 'task') lastTaskChartDraw = now; else lastOverviewChartDraw = now;
  return true;
}
function applyChartPreset() {
  for (const id of ['ovChartPreset', 'taskChartPreset']) {
    const sel = $(id);
    sel.innerHTML = '';
    CHART_PRESETS.forEach((p, i) => {
      const op = document.createElement('option');
      op.value = String(i);
      op.textContent = chartOptText(p);
      sel.appendChild(op);
    });
    sel.value = String(chartPreset);
  }
  const hint = chartOptText(CHART_PRESETS[chartPreset]);
  $('ovChartHint').textContent = hint;
  $('taskChartHint').textContent = hint;
  lastTaskChartDraw = lastOverviewChartDraw = 0;
  if (latest) drawChart(chartSeriesFor(curUI()));
  if (view === 'overview') drawChart(overviewSeries(), 'overviewChart', 'ovChartEmpty');
}
function curUI() { return taskUI[activeId] || null; }
function persistTasks() {
  try {
    const drafts = {};
    for (const id of taskOrder) if (taskUI[id]) drafts[id] = taskUI[id].config;
    localStorage.setItem(LS_TASKS, JSON.stringify(drafts));
    if (activeId) localStorage.setItem(LS_ACTIVE, activeId);
  } catch (e) {}
}
function captureCurrentUI() {
  const ui = curUI();
  if (!ui) return;
  ui.config = collectConfig();
  ui.latest = latest;
  ui.logs = logEntries;
  ui.wasRunning = wasRunning;
  ui.lastRunningUI = lastRunningUI;
  ui.logsInitialized = logsInitialized;
  ui.msgKey = msgKey;
  ui.msgDetail = msgDetail;
  persistTasks();
}

function t(key) {
  const d = I18N[lang];
  if (d && d[key] !== undefined) return d[key];
  if (I18N.en[key] !== undefined) return I18N.en[key];
  return I18N.zh[key] !== undefined ? I18N.zh[key] : key;
}

function applyTheme(next) {
  theme = next === 'light' ? 'light' : 'dark';
  localStorage.setItem(LS_THEME, theme);
  document.documentElement.dataset.theme = theme;
  const btn = $('btnTheme');
  btn.textContent = theme === 'dark' ? '☀' : '☾';
  btn.title = t('themeToggle');
  btn.setAttribute('aria-label', t('themeToggle'));
  if (latest) drawChart(chartSeriesFor(curUI()));
  drawChart(overviewSeries(), 'overviewChart', 'ovChartEmpty');
}

function applyLang(next) {
  lang = I18N[next] ? next : 'zh';
  localStorage.setItem(LS_LANG, lang);
  document.documentElement.lang = LANG_TAGS[lang] || 'en';
  document.title = t('docTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  $('langSelect').value = lang;
  applyTheme(theme);
  updateConnBadge(connState);
  if (msgKey) setMessage(t(msgKey) + msgDetail, true, msgKey, msgDetail);
  if (logEntries.length) renderLogs(logEntries);
  syncStopControls();
  if (latest) renderSnapshot(latest);
  renderTabBar();
  renderHostBar();
  renderOverview();
  renderServerList();
  renderTokenTable();
  applyChartPreset();
  updateTokenEditMode();
  const ifaceSel = $('setBasicInterface');
  if (ifaceSel && ifaceSel.options.length) {
    const cur = ifaceSel.value;
    const autoOpt = ifaceSel.querySelector('option[value=""]');
    if (autoOpt) autoOpt.textContent = t(autoOpt.dataset.kind === 'none' ? 'basicInterfaceNone' : 'basicInterfaceAuto');
    ifaceSel.value = cur;
  }
  if (!$('clientResult').hidden) renderShareInfo(lastRelayInfo);
  if (!$('datePickerOverlay').hidden) renderCalGrid();
  if (!$('confirmOverlay').hidden) $('btnConfirmOK').textContent = t('btnConfirmDelete');
}

function formatNumber(n) {
  const v = Number(n || 0);
  return Number.isFinite(v) ? Math.round(v).toLocaleString('en-US') : '0';
}

function formatBytes(v) {
  if (!isFinite(v) || v <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  let i = Math.min(Math.floor(Math.log(v) / Math.log(1024)), units.length - 1);
  if (i < 0) i = 0;
  return (v / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 2) + ' ' + units[i];
}
function formatRate(v) {
  if (!isFinite(v) || v <= 0) return '0';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = Math.min(Math.floor(Math.log(v) / Math.log(1024)), units.length - 1);
  if (i < 0) i = 0;
  return (v / Math.pow(1024, i)).toFixed(2) + ' ' + units[i];
}
function formatDuration(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const s = t('unitS'), m = t('unitM'), h = t('unitH');
  if (sec < 60) return sec + s;
  if (sec < 3600) return Math.floor(sec / 60) + m + ' ' + (sec % 60) + s;
  return Math.floor(sec / 3600) + h + ' ' + Math.floor((sec % 3600) / 60) + m;
}

function defaultStop() {
  return {
    MaxDurationSec: 0, StopAtEpochMs: 0, StopAtClock: '',
    MaxDownloadGB: 0, MaxProcCPUPct: 0, MaxProcMemMB: 0, MaxProcMemPct: 0,
    MaxSysMemPct: 0, MaxSysCPUPct: 0, MaxFailed: 0,
  };
}

const STOP_ROWS = [
  ['sDuration', 'sDurationVal', 'MaxDurationSec', 'int'],
  ['sClock', 'sClockVal', 'StopAtEpochMs', 'clock'],
  ['sDownload', 'sDownloadVal', 'MaxDownloadGB', 'float'],
  ['sProcCPU', 'sProcCPUVal', 'MaxProcCPUPct', 'float'],
  ['sProcMemMB', 'sProcMemMBVal', 'MaxProcMemMB', 'float'],
  ['sProcMemPct', 'sProcMemPctVal', 'MaxProcMemPct', 'float'],
  ['sSysMemPct', 'sSysMemPctVal', 'MaxSysMemPct', 'float'],
  ['sSysCPU', 'sSysCPUVal', 'MaxSysCPUPct', 'float'],
  ['sFailed', 'sFailedVal', 'MaxFailed', 'int'],
];

function collectStop() {
  const s = defaultStop();
  for (const [chk, inp, field, kind] of STOP_ROWS) {
    if (!$(chk).checked) continue;
    if (kind === 'clock') {
      const val = $(inp).value;
      if (!val) continue;
      const [hh, mm] = val.split(':').map(Number);
      const d = new Date();
      d.setHours(hh, mm, 0, 0);
      if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
      s.StopAtEpochMs = d.getTime();
      s.StopAtClock = val;
    } else if (kind === 'int') {
      s[field] = Math.max(0, Math.floor(parseFloat($(inp).value) || 0));
    } else {
      s[field] = Math.max(0, parseFloat($(inp).value) || 0);
    }
  }
  return s;
}

function fillStop(s) {
  const c = Object.assign(defaultStop(), s || {});
  for (const [chk, inp, field, kind] of STOP_ROWS) {
    let enabled = false;
    if (kind === 'clock') {
      if (c.StopAtEpochMs > 0) {
        const d = new Date(c.StopAtEpochMs);
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        $(inp).value = c.StopAtClock || (hh + ':' + mm);
        enabled = true;
      }
    } else {
      const val = c[field] || 0;
      if (val > 0) { $(inp).value = val; enabled = true; }
    }
    $(chk).checked = enabled;
  }
  syncStopControls();
}

function syncStopControls() {
  const running = !!(latest && latest.running);
  let count = 0;
  for (const [chk, inp] of STOP_ROWS) {
    const on = $(chk).checked;
    if (on) count++;
    $(inp).disabled = running || !on;
    const row = $(chk).closest('.stop-row');
    if (row) row.classList.toggle('active', on);
  }
  $('stopSummary').textContent = count > 0 ? t('stopEnabledHint').replace('{n}', count) : t('stopNone');
}

function defaultConfig() {
  return {
    Target: '', Referer: '', CustomIPs: '', HeadersText: '', PostContent: '',
    SubscribeURL: '', CountryCode: 'cn', DNSServer: '8.8.8.8',
    Concurrency: 0, Protocol: 'http1', RandomPost: false, RandomPostSize: 1024,
    XForwardFor: true, ProxySpoof: false, NoReuse: false, IPv6: false,
    RawMode: false, NoProbe: false, DetectLocation: false,
    TimeoutSec: 30, RecvBuf: 0,
    RampStep: 1.5, RampGain: 0.10, RampRefineGain: 0.03, RampWindow: 4, RampDuel: true,
    Stop: defaultStop(),
  };
}

function collectConfig() {
  return {
    Target: $('fTarget').value.trim(),
    Referer: $('fReferer').value.trim(),
    CustomIPs: $('fCustomIPs').value.trim(),
    HeadersText: $('fHeaders').value,
    PostContent: $('fPost').value,
    SubscribeURL: $('fSubscribe').value.trim(),
    CountryCode: $('fCountry').value.trim() || 'cn',
    DNSServer: $('fDNSServer').value.trim() || '8.8.8.8',
    Concurrency: $('fMode').value === 'auto' ? 0 : Math.max(1, parseInt($('fConcurrency').value, 10) || 1),
    Protocol: $('fProtocol').value,
    RandomPost: $('fRandomPost').checked,
    RandomPostSize: parseInt($('fRandomSize').value, 10) || 0,
    XForwardFor: $('fXFF').checked,
    ProxySpoof: $('fProxySpoof').checked,
    NoReuse: $('fNoReuse').checked,
    IPv6: $('fIPv6').checked,
    RawMode: $('fRaw').checked,
    NoProbe: $('fNoProbe').checked,
    DetectLocation: $('fDetectLocation').checked,
    TimeoutSec: parseInt($('fTimeout').value, 10) || 0,
    RecvBuf: parseInt($('fRecvBuf').value, 10) || 0,
    RampStep: parseFloat($('fRampStep').value) || 1.5,
    RampGain: parseFloat($('fRampGain').value) || 0.10,
    RampRefineGain: parseFloat($('fRampRefine').value) || 0.03,
    RampWindow: parseInt($('fRampWindow').value, 10) || 4,
    RampDuel: $('fRampDuel').checked,
    Stop: collectStop(),
  };
}

function fillConfig(cfg) {
  const c = Object.assign(defaultConfig(), cfg || {});
  $('fTarget').value = c.Target || '';
  $('fReferer').value = c.Referer || '';
  $('fCustomIPs').value = c.CustomIPs || '';
  $('fHeaders').value = c.HeadersText || '';
  $('fPost').value = c.PostContent || '';
  $('fSubscribe').value = c.SubscribeURL || '';
  $('fCountry').value = c.CountryCode || 'cn';
  $('fDNSServer').value = c.DNSServer || '8.8.8.8';
  $('fMode').value = c.Concurrency > 0 ? 'fixed' : 'auto';
  $('fConcurrency').value = c.Concurrency > 0 ? c.Concurrency : 4;
  $('fProtocol').value = c.Protocol || 'http1';
  $('fRandomPost').checked = !!c.RandomPost;
  $('fRandomSize').value = c.RandomPostSize;
  $('fXFF').checked = !!c.XForwardFor;
  $('fProxySpoof').checked = !!c.ProxySpoof;
  $('fNoReuse').checked = !!c.NoReuse;
  $('fIPv6').checked = !!c.IPv6;
  $('fRaw').checked = !!c.RawMode;
  $('fNoProbe').checked = !!c.NoProbe;
  $('fDetectLocation').checked = !!c.DetectLocation;
  $('fTimeout').value = c.TimeoutSec;
  $('fRecvBuf').value = c.RecvBuf;
  $('fRampStep').value = c.RampStep;
  $('fRampGain').value = c.RampGain;
  $('fRampRefine').value = c.RampRefineGain;
  $('fRampWindow').value = c.RampWindow;
  $('fRampDuel').checked = !!c.RampDuel;
  fillStop(c.Stop);
  syncModeControls();
}

function syncModeControls() {
  const auto = $('fMode').value === 'auto';
  $('fConcurrency').disabled = auto;
}

function saveConfig() {
  const ui = curUI();
  if (ui) ui.config = collectConfig();
  try { localStorage.setItem(LS_CFG, JSON.stringify(collectConfig())); } catch (e) {}
  persistTasks();
}

function taskView(ui) {
  return Object.assign({}, ui && ui.summary, ui && ui.latest);
}

function taskState(ui) {
  const s = taskView(ui);
  if (s.running) return 'running';
  if (s.stopReason || s.lastError) return 'error';
  if ((s.bytes || 0) > 0 || (s.requests || 0) > 0 || (s.elapsed || 0) > 0) return 'finished';
  return 'idle';
}

function tabSubText(ui) {
  const s = taskView(ui);
  if (s.running) return formatRate(s.nowRate) + '/s';
  const target = (ui && ui.config && ui.config.Target) || s.target || '';
  return target || t('tabNoTarget');
}

function updateRunBadge() {
  let n = 0;
  for (const id of taskOrder) {
    const ui = taskUI[id];
    if (ui && ui.latest && ui.latest.running) n++;
  }
  const badge = $('runBadge');
  if (n > 0) {
    badge.textContent = t('tabsRunning').replace('{n}', n);
    badge.className = 'badge badge-running';
  } else {
    badge.textContent = t('idle');
    badge.className = 'badge badge-idle';
  }
  const sub = $('overviewTabSub');
  if (sub) sub.textContent = n + ' / ' + taskOrder.length;
}

function isRemoteTask(ui) {
  return !!(ui && ui.summary && ui.summary.host);
}

function tabTitle(ui, idx, id) {
  const custom = id && tabNames[id];
  if (custom && String(custom).trim()) return String(custom).trim();
  const key = isRemoteTask(ui) ? 'tabRemoteName' : 'tabLocalName';
  return t(key).replace('{n}', idx);
}
function persistTabNames() {
  try { localStorage.setItem(LS_TABNAMES, JSON.stringify(tabNames)); } catch (e) {}
}
function renameTab(id) {
  const ui = taskUI[id];
  if (!ui) return;
  const current = tabTitle(ui, taskOrder.indexOf(id) + 1, id);
  const next = window.prompt(t('tabRenamePrompt'), current);
  if (next === null) return;
  const trimmed = next.trim();
  if (trimmed) tabNames[id] = trimmed;
  else delete tabNames[id];
  persistTabNames();
  renderTabBar();
  renderOverview();
}

function renderTabBar() {
  const list = $('tabList');
  list.innerHTML = '';
  for (const id of taskOrder) {
    const ui = taskUI[id] || (taskUI[id] = makeUI(taskDrafts[id]));
    const idx = taskOrder.indexOf(id) + 1;
    const label = tabTitle(ui, idx, id);
    const row = document.createElement('div');
    row.className = 'drawer-task';
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.className = 'task-check'; chk.checked = selectedTaskIds.has(id);
    chk.title = label;
    chk.addEventListener('change', () => {
      if (chk.checked) selectedTaskIds.add(id); else selectedTaskIds.delete(id);
      updateCloseSelectedButton();
    });
    const item = document.createElement('div');
    item.className = 'drawer-item ' + taskState(ui) + (view === 'task' && id === activeId ? ' active' : '');
    item.dataset.tabId = id;
    item.setAttribute('role', 'tab');
    item.title = label;
    const dot = document.createElement('span');
    dot.className = 'drawer-icon';
    dot.textContent = taskState(ui) === 'running' ? '▶' : '◉';
    const main = document.createElement('span');
    main.className = 'drawer-text';
    const title = document.createElement('span');
    title.className = 'tab-title';
    title.textContent = label;
    const sub = document.createElement('span');
    sub.className = 'tab-sub';
    sub.textContent = tabSubText(ui);
    main.append(title, sub);
    const rename = document.createElement('button');
    rename.type = 'button';
    rename.className = 'tab-rename';
    rename.dataset.renameId = id;
    rename.title = t('tabRename');
    rename.textContent = '✎';
    rename.addEventListener('click', (e) => { e.stopPropagation(); renameTab(id); });
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'tab-close';
    close.dataset.closeId = id;
    close.title = t('tabClose');
    close.textContent = '×';
    item.append(dot, main, rename, close);
    row.append(chk, item);
    list.appendChild(row);
  }
  for (const id of [...selectedTaskIds]) if (!taskUI[id]) selectedTaskIds.delete(id);
  updateCloseSelectedButton();
  $('overviewTab').classList.toggle('active', view === 'overview');
  updateRunBadge();
}

function updateCloseSelectedButton() {
  const n = selectedTaskIds.size;
  const items = [
    ['btnStartSelected', 'drawerStartSelected'],
    ['btnPauseSelected', 'drawerPauseSelected'],
    ['btnCloseSelected', 'drawerCloseSelected'],
  ];
  for (const [id, key] of items) {
    const btn = $(id);
    btn.hidden = n === 0;
    btn.textContent = t(key) + ' (' + n + ')';
  }
}

function applyDrawerState() {
  document.body.classList.toggle('drawer-collapsed', drawerCollapsed);
  $('btnDrawerCollapse').textContent = drawerCollapsed ? '▶' : '◀';
  $('btnDrawerCollapse').title = t('drawerCollapse');
}

async function startSelectedTasks() {
  const ids = [...selectedTaskIds].filter((id) => taskUI[id] && !isRemoteTask(taskUI[id]));
  for (const id of ids) {
    let cfg = taskUI[id].config;
    if (id === activeId && view === 'task') {
      cfg = collectConfig();
      saveConfig();
    }
    if (!cfg || (!cfg.Target && !cfg.SubscribeURL)) continue;
    try {
      await api('/api/tasks/' + encodeURIComponent(id) + '/start', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg),
      });
    } catch (e) {}
  }
  renderTabBar();
}

async function pauseSelectedTasks() {
  const ids = [...selectedTaskIds].filter((id) => taskUI[id] && taskState(taskUI[id]) === 'running');
  await Promise.all(ids.map((id) => api('/api/tasks/' + encodeURIComponent(id) + '/stop', { method: 'POST' }).catch(() => {})));
  renderTabBar();
}

async function closeSelectedTasks() {
  const ids = [...selectedTaskIds];
  selectedTaskIds.clear();
  for (const id of ids) await closeTask(id);
  renderTabBar();
}

function updateTabBadges() {
  for (const id of taskOrder) {
    const el = $('tabList').querySelector('[data-tab-id="' + id + '"]');
    if (!el) continue;
    const ui = taskUI[id];
    el.classList.remove('running', 'finished', 'error', 'idle');
    el.classList.add(taskState(ui));
    const sub = el.querySelector('.tab-sub');
    if (sub) sub.textContent = tabSubText(ui);
    const dot = el.querySelector('.drawer-icon');
    if (dot) dot.textContent = taskState(ui) === 'running' ? '▶' : '◉';
  }
  updateRunBadge();
}

function resetDashboard() {
  $('mNow').textContent = '0';
  $('mAvg').textContent = '0';
  $('mPeak').textContent = '0';
  $('mBytes').textContent = '0 B';
  $('mRequests').textContent = '0';
  $('mFailed').textContent = '0';
  $('mElapsed').textContent = '0s';
  $('mConc').textContent = '0';
  $('mBreakdown').textContent = '0 / 0';
  $('mTarget').textContent = '—';
  $('mIPs').textContent = '—';
  $('mProcCPU').textContent = '0%';
  $('mSysCPU').textContent = '0% / 0%';
  $('mMem').textContent = '0 MB / 0%';
  $('mLoad').textContent = '0.00';
  $('mPhase').textContent = t('idle');
  $('mStopReason').hidden = true;
  $('mError').hidden = true;
  $('mProbe').hidden = true;
  $('chartEmpty').hidden = false;
  $('rampPanel').hidden = true;
  drawChart([]);
}

function activateTask(id) {
  if (!taskUI[id]) return;
  showView('task');
  if (activeId && activeId !== id) captureCurrentUI();
  activeId = id;
  const ui = taskUI[id];
  latest = ui.latest;
  logEntries = ui.logs;
  wasRunning = ui.wasRunning;
  lastRunningUI = ui.lastRunningUI;
  logsInitialized = ui.logsInitialized;
  msgKey = ui.msgKey;
  msgDetail = ui.msgDetail;
  fillConfig(ui.config);
  if (msgKey) setMessage(t(msgKey) + msgDetail, true, msgKey, msgDetail);
  else setMessage('', true);
  if (latest && typeof latest.procCPU === 'number') {
    setRunningUI(!!latest.running);
    renderLogs(logEntries);
    renderSnapshot(latest);
  } else {
    latest = null;
    resetDashboard();
    setRunningUI(false);
    syncStopControls();
    api('/api/tasks/' + encodeURIComponent(id) + '/status').then((snap) => {
      if (activeId !== id || !snap) return;
      taskUI[id].latest = snap;
      if (!taskUI[id].logsInitialized) taskUI[id].logs = snap.logs || [];
      latest = snap;
      renderSnapshot(snap);
      updateTabBadges();
    }).catch(() => {});
  }
  persistTasks();
  renderTabBar();
}

async function newTask() {
  if (creatingTask) return;
  creatingTask = true;
  captureCurrentUI();
  const cfg = collectConfig();
  try {
    const res = await api('/api/tasks', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg),
    });
    const id = res.id;
    if (!taskUI[id]) taskUI[id] = makeUI(cfg);
    else taskUI[id].config = cfg;
    if (!taskOrder.includes(id)) taskOrder.push(id);
    activateTask(id);
    setMessage(t('msgTaskCreated'), true, 'msgTaskCreated');
  } catch (err) {
    setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
  } finally {
    creatingTask = false;
  }
}

async function closeTask(id) {
  if (!id || closingIds.has(id)) return;
  if (!taskOrder.includes(id) && !taskUI[id]) return;
  closingIds.add(id);
  try {
    await api('/api/tasks/' + encodeURIComponent(id), { method: 'DELETE' });
  } catch (err) {
    setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
    return;
  } finally {
    closingIds.delete(id);
  }
  // 按 id 幂等移除，绝不使用删除前的下标 splice：SSE 的 tasks 事件可能已更新 taskOrder。
  delete taskUI[id];
  if (delete tabNames[id]) persistTabNames();
  taskOrder = taskOrder.filter((x) => x !== id);
  if (activeId === id) activeId = null;
  if (view === 'task') {
    const next = taskOrder[0] || null;
    if (next) activateTask(next);
    else showView('overview');
  } else {
    renderTabBar();
    renderOverview();
  }
  setMessage(t('msgTaskClosed'), true, 'msgTaskClosed');
}

function setMessage(text, ok, key, detail) {
  const el = $('formMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
  msgKey = key || null;
  msgDetail = detail || '';
}

function setRunningUI(running) {
  $('btnStart').disabled = running;
  $('btnStop').disabled = !running;
  $('btnDown').disabled = !running;
  $('btnUp').disabled = !running;
  document.querySelectorAll('.config-body input, .config-body select, .config-body textarea')
    .forEach((el) => { el.disabled = running || (el.id === 'fConcurrency' && $('fMode').value === 'auto'); });
}

function updateConnBadge(state) {
  connState = state;
  const el = $('connBadge');
  el.textContent = t(state);
  el.className = 'badge ' + (state === 'connected' ? 'badge-running' : state === 'reconnecting' ? 'badge-error' : 'badge-muted');
}

function localizeLog(text) {
  text = text || '';
  if (text.startsWith('benchmark started: ')) return t('logStarted') + ': ' + text.slice(19);
  if (text === 'benchmark finished') return t('logFinished');
  if (text === 'stop requested') return t('logStopRequested');
  if (text.startsWith('concurrency adjusted (')) return t('logAdjusted') + text.slice(21);
  if (text.startsWith('stop triggered: ')) {
    const rest = text.slice(16);
    const idx = rest.indexOf(' | ');
    const key = idx < 0 ? rest : rest.slice(0, idx);
    const detail = idx < 0 ? '' : rest.slice(idx + 3);
    const tpl = t('stopTrigger_' + key);
    return t('logStopTriggered') + ': ' + (tpl === ('stopTrigger_' + key) ? rest : tpl.replace('{detail}', detail));
  }
  return text;
}

function appendLog(entry, store) {
  if (store !== false) {
    logEntries.push(entry);
    if (logEntries.length > 300) logEntries = logEntries.slice(-300);
  }
  const box = $('logBox');
  const empty = $('logEmpty');
  if (empty) empty.hidden = true;
  const line = document.createElement('div');
  line.className = 'log-line';
  const time = document.createElement('span');
  time.className = 'log-time';
  time.textContent = entry.time || '';
  const lvl = document.createElement('span');
  lvl.className = 'log-level ' + (entry.level || 'info');
  lvl.textContent = entry.level === 'error' ? 'ERR' : entry.level === 'warn' ? 'WARN' : 'INFO';
  const txt = document.createElement('span');
  txt.className = 'log-text';
  txt.textContent = localizeLog(entry.text);
  line.append(time, lvl, txt);
  box.appendChild(line);
  while (box.children.length > 305) {
    if (box.firstElementChild.id !== 'logEmpty') box.removeChild(box.firstElementChild);
    else break;
  }
  box.scrollTop = box.scrollHeight;
}

function renderLogs(logs) {
  logEntries = (logs || []).slice(-300);
  const box = $('logBox');
  box.innerHTML = '';
  const empty = document.createElement('div');
  empty.id = 'logEmpty';
  empty.className = 'log-empty';
  empty.textContent = t('noLogs');
  box.appendChild(empty);
  logEntries.forEach((e) => appendLog(e, false));
  if (!logEntries.length) empty.hidden = false;
}

function renderRamp(snap) {
  const panel = $('rampPanel');
  const steps = snap.steps || [];
  panel.hidden = !snap.isAuto || steps.length === 0;
  if (panel.hidden) return;
  const body = $('rampBody');
  body.innerHTML = '';
  steps.slice().reverse().forEach((s) => {
    const tr = document.createElement('tr');
    const cells = [
      String(s.conc),
      formatRate(s.rate) + '/s',
      formatRate(s.perConn) + '/s',
      s.hasGain ? (s.gain >= 0 ? '+' : '') + (s.gain * 100).toFixed(1) + '%' : '—',
      s.failed > 0 ? String(s.failed) : '0',
    ];
    cells.forEach((v) => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
    body.appendChild(tr);
  });
  const summary = snap.phase === 'settled' && snap.bestConc > 0
    ? t('rampBest').replace('{conc}', snap.bestConc).replace('{rate}', formatRate(snap.best))
    : (snap.high > 0 ? t('rampRange').replace('{low}', snap.low).replace('{high}', snap.high) : '');
  $('mRampSummary').textContent = summary;
}

function drawChart(history, canvasId, emptyId) {
  const canvas = $(canvasId || 'chart');
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(200, rect.width - 24);
  const h = Math.max(120, rect.height - 20);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const css = getComputedStyle(document.documentElement);
  const v = (k) => css.getPropertyValue(k).trim();
  ctx.strokeStyle = v('--chart-grid');
  ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) {
    const y = (h / 5) * i;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  if (!history || history.length === 0) {
    if (emptyId && $(emptyId)) $(emptyId).hidden = false;
    return;
  }
  if (emptyId && $(emptyId)) $(emptyId).hidden = true;

  const max = Math.max.apply(null, history) * 1.1 || 1;
  const pad = 4;
  const dx = w / Math.max(1, history.length - 1);
  const point = (i, v) => [i * dx, h - pad - (v / max) * (h - pad * 2)];

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, v('--chart-fill-top'));
  grad.addColorStop(1, v('--chart-fill-bottom'));
  ctx.beginPath();
  ctx.moveTo(0, h);
  history.forEach((v, i) => { const [x, y] = point(i, v); ctx.lineTo(x, y); });
  ctx.lineTo((history.length - 1) * dx, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  history.forEach((v, i) => { const [x, y] = point(i, v); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.strokeStyle = v('--chart-line');
  ctx.lineWidth = 2;
  ctx.stroke();

  const last = history[history.length - 1];
  const [lx, ly] = point(history.length - 1, last);
  ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = v('--chart-dot'); ctx.fill();

  ctx.fillStyle = v('--chart-label');
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.fillText(formatRate(max) + '/s', 6, 14);
}

function renderStatus(snap) {
  wasRunning = snap.running;
  if (lastRunningUI !== snap.running) {
    lastRunningUI = snap.running;
    setRunningUI(snap.running);
  }
  syncStopControls();
  updateRunBadge();
}

function renderSnapshot(snap) {
  latest = snap;
  if (!logsInitialized) {
    renderLogs(snap.logs);
    logsInitialized = true;
  }
  renderStatus(snap);
  $('mNow').textContent = formatRate(snap.nowRate);
  $('mAvg').textContent = formatRate(snap.avgRate);
  $('mPeak').textContent = formatRate(snap.peakRate);
  $('mBytes').textContent = formatBytes(snap.bytes);
  $('mRequests').textContent = formatNumber(snap.rawMode ? snap.rawSent : snap.requests);
  $('mFailed').textContent = formatNumber(snap.failed);
  $('mElapsed').textContent = formatDuration(snap.elapsed);
  $('mConc').textContent = String(snap.concurrency);
  $('mBreakdown').textContent = formatNumber(snap.timedOut) + ' / ' + formatNumber(snap.rejected);
  $('mTarget').textContent = snap.target || '—';
  $('mTarget').title = snap.target || '';
  $('mIPs').textContent = snap.targetIPs || '—';
  $('mIPs').title = snap.targetIPs || '';
  $('mProcCPU').textContent = snap.procCPU.toFixed(1) + '%';
  $('mSysCPU').textContent = snap.busyCPU.toFixed(1) + '% / ' + snap.softIRQ.toFixed(1) + '%';
  $('mMem').textContent = snap.rssMB.toFixed(0) + ' MB / ' + snap.sysMemPct.toFixed(1) + '%';
  $('mLoad').textContent = snap.load1.toFixed(2);

  const phaseKey = 'phase_' + (snap.phase || 'fixed');
  let phaseText = t(phaseKey);
  if (snap.phase === phaseKey) phaseText = snap.phase || t('idle');
  if (snap.note) phaseText += ' (' + snap.note + ')';
  $('mPhase').textContent = snap.running ? phaseText : t('idle');

  const reason = snap.stopReason;
  const reasonEl = $('mStopReason');
  reasonEl.hidden = !reason;
  if (reason) {
    const tpl = t('stopTrigger_' + reason.key);
    reasonEl.textContent = t('stopReasonTitle') + '：' +
      (tpl === ('stopTrigger_' + reason.key) ? reason.key + ' ' + reason.detail : tpl.replace('{detail}', reason.detail));
  }

  $('mError').hidden = !snap.lastError;
  $('mError').textContent = snap.lastError || '';
  $('mProbe').hidden = !snap.probeReport;
  $('mProbe').textContent = snap.probeReport || '';

  const series = chartSeriesFor(curUI());
  $('chartEmpty').hidden = series.length > 0;
  if (chartDrawAllowed('task')) drawChart(series);
  renderRamp(snap);

  $('btnDown').disabled = !snap.canAdjust;
  $('btnUp').disabled = !snap.canAdjust;
}

async function api(path, options) {
  const opt = Object.assign({}, options || {});
  opt.headers = Object.assign({}, opt.headers || {});
  const sess = localStorage.getItem(LS_SESSION);
  if (sess) opt.headers['X-WebBench-Session'] = sess;
  const res = await fetch(path, opt);
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path.indexOf('/api/auth/') !== 0) {
    showLogin();
    throw new Error(data.error || 'authentication required');
  }
  if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
  return data;
}

// 登录界面与会话管理：密码保存在 config/config-set.json，会话 cookie 供 SSE 自动携带。
function showLogin() {
  authenticated = false;
  if (eventSource) { eventSource.close(); eventSource = null; }
  $('loginView').hidden = false;
  $('appBody').hidden = true;
  $('taskDrawer').hidden = true;
  document.querySelector('.copyright:not(.login-copyright)').hidden = true;
  $('loginPassword').value = '';
  $('loginMessage').textContent = '';
  $('loginMessage').classList.remove('ok');
}
function showApp() {
  authenticated = true;
  $('loginView').hidden = true;
  $('appBody').hidden = false;
  $('taskDrawer').hidden = false;
  document.querySelector('.copyright:not(.login-copyright)').hidden = false;
}
async function checkAuth() {
  try {
    const res = await fetch('/api/auth/status', {
      headers: { 'X-WebBench-Session': localStorage.getItem(LS_SESSION) || '' },
    });
    const data = await res.json();
    if (data.authenticated) {
      if (data.token) localStorage.setItem(LS_SESSION, data.token);
      showApp();
      return true;
    }
  } catch (e) {}
  showLogin();
  return false;
}
async function doLogin() {
  const pw = $('loginPassword').value;
  if (!pw) { $('loginMessage').textContent = t('msgLoginRequired'); return; }
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { $('loginMessage').textContent = t('msgLoginFail'); return; }
    if (data.token) localStorage.setItem(LS_SESSION, data.token);
    showApp();
    startApp();
  } catch (e) {
    $('loginMessage').textContent = t('msgLoginFail');
  }
}

function connectStream() {
  if (eventSource) eventSource.close();
  eventSource = new EventSource('/api/stream');
  eventSource.onopen = () => updateConnBadge('connected');
  eventSource.onerror = () => {
    updateConnBadge('reconnecting');
    if (authenticated) {
      fetch('/api/auth/status').then((r) => r.json()).then((d) => {
        if (!d.authenticated) showLogin();
      }).catch(() => {});
    }
  };
  eventSource.addEventListener('tasks', (e) => {
    const payload = JSON.parse(e.data);
    const incoming = payload.tasks || [];
    const newOrder = incoming.map((x) => x.id);
    for (const s of incoming) {
      if (!taskUI[s.id]) taskUI[s.id] = makeUI(taskDrafts[s.id] || s.config);
      const ui = taskUI[s.id];
      ui.summary = s;
    }
    for (const id of Object.keys(taskUI)) if (!newOrder.includes(id)) delete taskUI[id];
    taskOrder = newOrder;
    if (view === 'task' && (!activeId || !taskUI[activeId])) {
      const preferred = (savedActiveId && taskUI[savedActiveId]) ? savedActiveId : taskOrder[0];
      activeId = null;
      if (preferred) activateTask(preferred);
      else showView('overview');
    } else {
      renderTabBar();
      if (view === 'overview') scheduleOverviewRender();
    }
    persistTasks();
  });
  const dispatch = (e, handler) => {
    const id = e.lastEventId;
    if (!id || !taskUI[id]) {
      if (activeId) handler(activeId, e);
      return;
    }
    handler(id, e);
  };
  const onSnap = (e) => dispatch(e, (id, ev) => {
    const snap = JSON.parse(ev.data);
    const ui = taskUI[id];
    ui.latest = snap;
    // 后端每 0.5 秒推送一次，这里保留最长 1350 秒的基础采样，供刷新速率档位聚合。
    if (snap.startedAt && ui.chartStartedAt !== snap.startedAt) {
      ui.chartStartedAt = snap.startedAt;
      ui.chartBase = [];
    }
    if (snap.running) {
      ui.chartBase.push(snap.nowRate || 0);
      if (ui.chartBase.length > CHART_MAX_BASE) ui.chartBase = ui.chartBase.slice(-CHART_MAX_BASE);
    }
    if (!ui.logsInitialized) {
      ui.logs = snap.logs || [];
      ui.logsInitialized = true;
      if (id === activeId) renderLogs(ui.logs);
    }
    if (view === 'task' && id === activeId) renderSnapshot(snap);
    if (view === 'overview') scheduleOverviewRender();
    updateTabBadges();
  });
  eventSource.addEventListener('snapshot', onSnap);
  eventSource.addEventListener('state', onSnap);
  eventSource.addEventListener('log', (e) => dispatch(e, (id, ev) => {
    const ui = taskUI[id];
    const entry = JSON.parse(ev.data);
    ui.logs.push(entry);
    if (ui.logs.length > 300) ui.logs = ui.logs.slice(-300);
    if (id === activeId) appendLog(entry);
    updateTabBadges();
  }));
  eventSource.addEventListener('logs', (e) => dispatch(e, (id, ev) => {
    const ui = taskUI[id];
    ui.logs = JSON.parse(ev.data) || [];
    if (id === activeId) renderLogs(ui.logs);
  }));
  eventSource.addEventListener('tokens', (e) => {
    try {
      const d = JSON.parse(e.data);
      const prev = {};
      for (const x of relayTokens) prev[x.id] = x.status;
      relayTokens = d.tokens || [];
      renderTokenTable();
      for (const x of relayTokens) {
        if ((x.status === 'exhausted' || x.status === 'expired') && prev[x.id] && prev[x.id] !== x.status) {
          const reason = x.status === 'exhausted' ? t('reasonTraffic') : t('reasonTime');
          setClientMsg(t('msgAuthClosed').replace('{reason}', reason), false);
          break;
        }
      }
    } catch (err) {}
  });
  eventSource.addEventListener('servers', (e) => {
    try {
      const d = JSON.parse(e.data);
      relayServers = (d.servers || []).filter((s) => !s.error);
      if (view === 'settings' && !document.querySelector('.note-input')) renderServerList();
      renderHostBar();
    } catch (err) {}
  });
  eventSource.addEventListener('remote', (e) => {
    try {
      const d = JSON.parse(e.data);
      if (d.id && taskUI[d.id]) {
        activateTask(d.id);
        const host = d.host || '';
        setMessage(t('msgRemoteReceived').replace('{host}', host), true, 'msgRemoteReceived', host);
      }
    } catch (err) {}
  });
}

function showView(next) {
  if (view === 'task' && next !== 'task') captureCurrentUI();
  view = next;
  $('overviewView').hidden = next !== 'overview';
  $('taskLayout').hidden = next !== 'task';
  $('settingsView').hidden = next !== 'settings';
  $('overviewTab').classList.toggle('active', next === 'overview');
  $('btnSettings').classList.toggle('active', next === 'settings');
  renderTabBar();
  if (next === 'overview') renderOverview();
  if (next === 'settings') { loadRelayClient(); loadRelayServers(); loadRelayTokens(); }
}

// 多路 SSE 每 0.5 秒各推送一次，多个任务的 snapshot 会在同一窗口到达；
// 合并为一次总仪表盘渲染，避免 N 个任务时每 0.5 秒重建 N 次表格与曲线。
function scheduleOverviewRender() {
  if (view !== 'overview') return;
  const now = Date.now();
  const wait = 450 - (now - lastOverviewRender);
  if (wait <= 0) {
    lastOverviewRender = now;
    renderOverview();
    return;
  }
  if (overviewRenderPending) return;
  overviewRenderPending = true;
  setTimeout(() => {
    overviewRenderPending = false;
    lastOverviewRender = Date.now();
    if (view === 'overview') renderOverview();
  }, wait);
}

function sampleOverview() {
  const now = Date.now();
  if (now - lastOverviewSample < 450) return;
  lastOverviewSample = now;
  let sum = 0;
  for (const id of taskOrder) {
    const u = taskUI[id];
    if (u && u.latest) sum += (u.latest.nowRate || 0);
  }
  overviewHistory.push(sum);
  if (overviewHistory.length > CHART_MAX_BASE) overviewHistory = overviewHistory.slice(-CHART_MAX_BASE);
  if (view === 'overview') scheduleOverviewRender();
}

function phaseLabel(snap) {
  const phase = snap && snap.phase ? snap.phase : 'fixed';
  const key = 'phase_' + phase;
  const text = t(key);
  return text === key ? phase : text;
}

function renderOverview() {
  for (const id of [...selectedTaskIds]) if (!taskUI[id]) selectedTaskIds.delete(id);
  const uis = taskOrder.map((id) => taskUI[id]).filter(Boolean);
  const snaps = uis.map((u) => taskView(u));
  const sum = (fn) => snaps.reduce((a, s) => a + (fn(s) || 0), 0);
  const nowRate = sum((s) => s.nowRate);
  const avgRate = sum((s) => s.avgRate);
  const peakRate = Math.max(sum((s) => s.peakRate), overviewHistory.length ? Math.max.apply(null, overviewHistory) : 0);
  const running = snaps.filter((s) => s.running);
  let localSnap = null;
  for (const u of uis) {
    if (!u.summary || !u.summary.host) { localSnap = taskView(u); break; }
  }

  $('ovNow').textContent = formatRate(nowRate);
  $('ovAvg').textContent = formatRate(avgRate);
  $('ovPeak').textContent = formatRate(peakRate);
  $('ovBytes').textContent = formatBytes(sum((s) => s.bytes));
  $('ovRequests').textContent = formatNumber(sum((s) => s.rawMode ? s.rawSent : s.requests));
  $('ovFailed').textContent = formatNumber(sum((s) => s.failed));
  $('ovBreakdown').textContent = formatNumber(sum((s) => s.timedOut)) + ' / ' + formatNumber(sum((s) => s.rejected));
  $('ovElapsed').textContent = formatDuration(snaps.reduce((a, s) => Math.max(a, s.elapsed || 0), 0));
  $('ovConc').textContent = String(sum((s) => s.concurrency));
  $('ovProcCPU').textContent = sum((s) => s.procCPU).toFixed(1) + '%';
  $('ovSysCPU').textContent = (localSnap ? localSnap.busyCPU || 0 : 0).toFixed(1) + '% / ' + (localSnap ? localSnap.softIRQ || 0 : 0).toFixed(1) + '%';
  $('ovMem').textContent = sum((s) => s.rssMB).toFixed(0) + ' MB / ' + (localSnap ? localSnap.sysMemPct || 0 : 0).toFixed(1) + '%';
  $('ovLoad').textContent = (localSnap ? localSnap.load1 || 0 : 0).toFixed(2);
  $('ovTaskCount').textContent = String(uis.length);
  const hostSet = new Set();
  for (const u of uis) { const h = u.summary && u.summary.host; if (h) hostSet.add(h); }
  $('ovHostCount').textContent = String(Math.max(1 + hostSet.size, 1 + relayServers.length));

  const phases = new Set(running.map((s) => s.phase || 'fixed'));
  $('ovPhase').textContent = running.length === 0 ? t('idle')
    : (phases.size > 1 ? t('overviewMixedPhase') : phaseLabel(running[0]));
  if (chartDrawAllowed('overview')) drawChart(overviewSeries(), 'overviewChart', 'ovChartEmpty');

  const total = uis.length;
  const pages = Math.max(1, Math.ceil(total / overviewPageSize));
  if (overviewPage > pages) overviewPage = pages;
  if (overviewPage < 1) overviewPage = 1;
  const start = (overviewPage - 1) * overviewPageSize;
  const pageIDs = taskOrder.slice(start, start + overviewPageSize);
  const body = $('ovTableBody');
  body.innerHTML = '';
  for (const id of pageIDs) {
    const ui = taskUI[id];
    if (!ui) continue;
    const s = taskView(ui);
    const status = taskState(ui);
    const tr = document.createElement('tr');
    const chkTd = document.createElement('td');
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.className = 'ov-row-check';
    chk.dataset.checkId = id;
    chk.checked = selectedTaskIds.has(id);
    chk.title = tabTitle(ui, taskOrder.indexOf(id) + 1, id);
    chk.addEventListener('change', () => {
      if (chk.checked) selectedTaskIds.add(id); else selectedTaskIds.delete(id);
      syncOverviewSelection(pageIDs);
    });
    chkTd.appendChild(chk);
    tr.appendChild(chkTd);
    const cells = [
      isRemoteTask(ui) ? t('remoteTask').replace('{host}', displayHostLabel(ui.summary.host)) : t('localTask'),
      tabTitle(ui, taskOrder.indexOf(id) + 1, id),
      t('status' + status.charAt(0).toUpperCase() + status.slice(1)),
      s.target || ui.config.Target || '—',
      formatRate(s.nowRate) + '/s',
      formatRate(s.avgRate) + '/s',
      formatRate(s.peakRate) + '/s',
      formatBytes(s.bytes),
      formatNumber(s.rawMode ? s.rawSent : s.requests),
      formatNumber(s.failed || 0) + ' (' + formatNumber(s.timedOut || 0) + '/' + formatNumber(s.rejected || 0) + ')',
      formatDuration(s.elapsed),
      String(s.concurrency || 0) + ' / ' + (s.running ? phaseLabel(s) : t('idle')),
      (s.procCPU || 0).toFixed(1) + '%',
      (s.busyCPU || 0).toFixed(1) + '% / ' + (s.softIRQ || 0).toFixed(1) + '%',
      (s.rssMB || 0).toFixed(0) + ' MB / ' + (s.sysMemPct || 0).toFixed(1) + '%',
      (s.load1 || 0).toFixed(2),
    ];
    cells.forEach((v, i) => {
      const td = document.createElement('td');
      if (i === 2) {
        const pill = document.createElement('span');
        pill.className = 'status-pill ' + status;
        pill.textContent = v;
        td.appendChild(pill);
      } else {
        td.textContent = v;
        if (i === 3) { td.className = 'col-target'; td.title = v; }
      }
      tr.appendChild(td);
    });
    const act = document.createElement('td');
    const openBtn = document.createElement('button');
    openBtn.type = 'button'; openBtn.className = 'row-btn'; openBtn.textContent = t('actionOpen');
    openBtn.addEventListener('click', () => activateTask(id));
    act.appendChild(openBtn);
    if (s.running) {
      const stopBtn = document.createElement('button');
      stopBtn.type = 'button'; stopBtn.className = 'row-btn'; stopBtn.textContent = t('actionStop');
      stopBtn.style.marginLeft = '5px';
      stopBtn.addEventListener('click', () => api('/api/tasks/' + encodeURIComponent(id) + '/stop', { method: 'POST' }).catch(() => {}));
      act.appendChild(stopBtn);
    }
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button'; closeBtn.className = 'row-btn danger'; closeBtn.textContent = t('actionClose');
    closeBtn.style.marginLeft = '5px';
    closeBtn.addEventListener('click', () => closeTask(id));
    act.appendChild(closeBtn);
    tr.appendChild(act);
    body.appendChild(tr);
  }
  $('ovTableEmpty').hidden = total > 0;
  $('ovPageInfo').textContent = t('pageInfo').replace('{page}', overviewPage).replace('{total}', pages).replace('{count}', total);
  $('ovPrev').disabled = overviewPage <= 1;
  $('ovNext').disabled = overviewPage >= pages;
  syncOverviewSelection(pageIDs);
}

function syncOverviewSelection(pageIDs) {
  const valid = pageIDs.filter((id) => taskUI[id]);
  const checked = valid.filter((id) => selectedTaskIds.has(id)).length;
  const all = $('ovCheckAll');
  all.checked = valid.length > 0 && checked === valid.length;
  all.indeterminate = checked > 0 && checked < valid.length;
  all.title = t('checkAllTasks');
  $('ovSelectedCount').textContent = selectedTaskIds.size
    ? t('selectedTasks').replace('{n}', selectedTaskIds.size) : '';
  $('ovPauseSelected').disabled = selectedTaskIds.size === 0;
  const runningCount = taskOrder.filter((id) => {
    const ui = taskUI[id];
    return ui && taskView(ui).running;
  }).length;
  $('ovPauseAll').disabled = runningCount === 0;
}

function persistHosts() {
  try {
    localStorage.setItem(LS_HOSTS, JSON.stringify(relayServers));
    localStorage.setItem(LS_SELECTED, JSON.stringify([...selectedHosts]));
  } catch (e) {}
}

function setHostPopup(open) {
  $('hostPopup').hidden = !open;
  $('btnHostToggle').setAttribute('aria-expanded', String(open));
}

function hostLabel(s) {
  const note = String(s.note || '').trim();
  const base = note ? note + ' ' + s.host : s.host;
  const sameHost = relayServers.filter((x) => x.host === s.host).length > 1;
  return sameHost ? base + ' · ' + (s.password || '—') : base;
}
function displayHostLabel(host) {
  const s = relayServers.find((x) => x.host === host || hostKey(x) === host);
  return s ? hostLabel(s) : host;
}
function hostKey(s) { return s.key || (s.host + ':' + (s.password || '')); }

const OFFLINE_BUCKETS = [
  [60, 1, 'unitMinute'], [300, 5, 'unitMinute'], [900, 15, 'unitMinute'], [1800, 30, 'unitMinute'],
  [3600, 1, 'unitHour'], [7200, 2, 'unitHour'], [18000, 5, 'unitHour'], [43200, 12, 'unitHour'],
  [86400, 24, 'unitHour'], [172800, 48, 'unitHour'], [259200, 72, 'unitHour'],
];
function offlineLabel(s) {
  if (s.online) return t('hostOnline');
  const last = s.lastSeenMs || 0;
  const sec = last > 0 ? Math.floor((Date.now() - last) / 1000) : (s.offlineSec || 0);
  if (sec < 60) return t('hostOffline');
  let hit = null;
  for (const b of OFFLINE_BUCKETS) if (sec >= b[0]) hit = b;
  if (!hit) return t('hostOffline');
  return t('offlineFor').replace('{n}', hit[1] + ' ' + t(hit[2]));
}

function renderHostBar() {
  const all = [{ key: 'local', label: t('localHost'), online: true }]
    .concat(relayServers.map((s) => ({ key: hostKey(s), label: hostLabel(s), online: !!s.online })));
  const valid = new Set(all.map((h) => h.key));
  for (const k of [...selectedHosts]) if (!valid.has(k)) selectedHosts.delete(k);
  if (selectedHosts.size === 0) selectedHosts.add('local');
  const list = $('hostList');
  list.innerHTML = '';
  for (const h of all) {
    const label = document.createElement('label');
    label.className = 'host-chip' + (selectedHosts.has(h.key) ? ' checked' : '');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedHosts.has(h.key);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedHosts.add(h.key); else selectedHosts.delete(h.key);
      if (selectedHosts.size === 0) { selectedHosts.add('local'); cb.checked = true; }
      persistHosts();
      renderHostBar();
    });
    const txt = document.createElement('span');
    txt.className = 'host-name';
    txt.textContent = h.label;
    const dot = document.createElement('span');
    dot.className = h.online ? 'host-online' : 'host-offline';
    dot.textContent = h.online ? '●' : '○';
    dot.title = offlineLabel(h);
    label.append(cb, txt, dot);
    list.appendChild(label);
  }
  $('hostSummary').textContent = t('hostSummary').replace('{n}', selectedHosts.size).replace('{total}', all.length);
  const remoteSelected = [...selectedHosts].filter((k) => k !== 'local').length;
  $('hostPickerText').textContent = remoteSelected > 0
    ? t('hostPicked').replace('{n}', remoteSelected) : t('localHost');
  persistHosts();
}

function encodeBase64(s) {
  try { return btoa(unescape(encodeURIComponent(s))); } catch (e) { return s; }
}
function parseShareIPs(text) {
  return String(text || '').split(/[,，;；\s]+/).map((s) => s.trim()).filter(Boolean);
}
function isPrivateAddress(host) {
  const h = String(host || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal')) return true;
  if (h.includes(':')) return /^(fc|fd|fe80:)/.test(h);
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (!m) return false;
  const a = Number(m[1]), b = Number(m[2]);
  return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254)
    || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
}
// 将用户填写的地址项（IPv4 / 域名 / IPv6 / 可选协议与端口）规范化为分享码条目，
// 端口以地址项自带的端口优先，否则使用默认对外端口，避免域名带端口时被重复拼接。
function normalizeShareEntry(raw, defaultPort, password) {
  let s = String(raw || '').trim();
  if (!s) return null;
  let scheme = 'http';
  const sm = /^https?:\/\//i.exec(s);
  if (sm) { scheme = sm[0].slice(0, -3).toLowerCase(); s = s.slice(sm[0].length).trim(); }
  s = s.replace(/\/+$/, '');
  let host = s;
  let port = defaultPort;
  if (s.startsWith('[')) {
    const end = s.indexOf(']');
    if (end < 0) return null;
    host = s.slice(1, end);
    const rest = s.slice(end + 1);
    if (rest.startsWith(':')) {
      const p = parseInt(rest.slice(1), 10);
      if (p >= 1 && p <= 65535) port = p;
    }
  } else {
    const idx = s.lastIndexOf(':');
    if (idx >= 0 && /^\d+$/.test(s.slice(idx + 1))) {
      const p = parseInt(s.slice(idx + 1), 10);
      if (p >= 1 && p <= 65535) { host = s.slice(0, idx); port = p; }
    }
  }
  host = host.trim();
  if (!host) return null;
  const hostPart = host.includes(':') ? '[' + host.replace(/^\[|\]$/g, '') + ']' : host;
  const prefix = scheme === 'https' ? 'https://' : '';
  return { scheme, host: hostPart, port, code: prefix + hostPart + ':' + port + ':' + password };
}
// 与后端 parseShareCodePlain 保持一致的分享码解析，返回规范 key。
function parseShareCodeParts(raw) {
  let s = String(raw || '').trim();
  if (!s) return null;
  let scheme = 'http';
  const sm = /^https?:\/\//i.exec(s);
  if (sm) { scheme = sm[0].slice(0, -3).toLowerCase(); s = s.slice(sm[0].length).trim(); }
  s = s.replace(/\/+$/, '');
  let host = '', portStr = '', pass = '';
  if (s.startsWith('[')) {
    const end = s.indexOf(']');
    if (end < 0) return null;
    host = s.slice(1, end);
    const rest = s.slice(end + 1);
    if (!rest.startsWith(':')) return null;
    const parts = rest.slice(1).split(':');
    portStr = parts[0] || '';
    pass = parts.slice(1).join(':');
  } else {
    const parts = s.split(':');
    if (parts.length < 2) return null;
    host = parts[0].trim();
    portStr = parts[1].trim();
    pass = parts.slice(2).join(':');
  }
  host = host.trim();
  pass = pass.trim();
  const port = parseInt(portStr, 10);
  if (!host || !/^\d+$/.test(portStr) || !(port >= 1 && port <= 65535) || pass.length > 16) return null;
  const hostPart = host.includes(':') ? '[' + host.replace(/^\[|\]$/g, '') + ']' : host.toLowerCase();
  if (hostPart.includes('[') && !/^\[[0-9a-fA-F:]+\]$/.test(hostPart)) return null;
  if (!hostPart.includes('[') && !/^[a-zA-Z0-9.-]+$/.test(hostPart)) return null;
  const prefix = scheme === 'https' ? 'https://' : '';
  const key = prefix + hostPart + ':' + port + ':' + pass;
  return { scheme, host: hostPart, port, pass, key };
}
function updateShareIPHint(ips) {
  const el = $('shareIPHint');
  if (!el) return;
  const hosts = (ips || []).map((x) => normalizeShareEntry(x, 9445, '')).filter(Boolean).map((e) => e.host);
  if (shareIPCustomized) {
    el.textContent = t('shareCustomIPHint');
    el.className = 'share-ip-hint custom';
    el.hidden = false;
  } else if (hosts.some(isPrivateAddress)) {
    el.textContent = t('sharePrivateIPHint');
    el.className = 'share-ip-hint';
    el.hidden = false;
  } else {
    el.hidden = true;
  }
}
function displayShareCodes(info) {
  if (!info) return;
  const custom = parseShareIPs($('shareIPs') ? $('shareIPs').value : '');
  const ips = shareIPCustomized && custom.length ? custom : (info.ips || []);
  const port = info.port || info.listenPort || 9445;
  const pass = info.password || '';
  const entries = ips.map((ip) => normalizeShareEntry(ip, port, pass)).filter(Boolean);
  const lines = entries.map((e) => e.code);
  $('shareCodes').textContent = shareBase64 ? lines.map(encodeBase64).join('\n') : lines.join('\n');
  $('shareCodeLabel').textContent = t(shareBase64 ? 'shareCodeBase64' : 'shareCodePlain');
  const ports = [...new Set(entries.map((e) => e.port))];
  $('sharePort').textContent = ports.join(', ') || String(port);
  updateShareIPHint(ips);
}
function renderShareInfo(info) {
  lastRelayInfo = info;
  if (!info) return;
  if (!shareIPCustomized) $('shareIPs').value = (info.ips || []).join(', ');
  $('sharePassword').textContent = info.password || '—';
  displayShareCodes(info);
  $('clientResult').hidden = false;
}

function setClientMsg(text, ok) {
  const el = $('clientMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}

function setServerMsg(text, ok) {
  const el = $('serverMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}

async function loadRelayClient() {
  try {
    const info = await api('/api/relay/client');
    $('setPassword').value = info.password || '';
    $('setPort').value = info.port || info.listenPort || 9445;
    if (!$('clientResult').hidden) renderShareInfo(info);
  } catch (e) {}
}

function decodeShareCodeToKey(line) {
  const s = String(line || '').trim();
  const direct = parseShareCodeParts(s);
  if (direct) return direct.key;
  try {
    const binary = atob(s);
    const dec = decodeURIComponent(Array.from(binary, (c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''));
    const p = parseShareCodeParts(dec);
    return p ? p.key : null;
  } catch (e) {
    return null;
  }
}

async function loadRelayServers() {
  try {
    const data = await api('/api/relay/servers');
    relayServers = (data.servers || []).filter((s) => !s.error);
    // 用户正在编辑分享码输入框时不被后台刷新覆盖。
    if (document.activeElement !== $('setServers')) $('setServers').value = relayServers.map(hostKey).join('\n');
    // 兼容旧版本：之前选中的是 host，若该 host 只有一条链接则映射到它的 key。
    for (const h of [...selectedHosts]) {
      if (h === 'local' || relayServers.some((s) => hostKey(s) === h)) continue;
      const matches = relayServers.filter((s) => s.host === h);
      selectedHosts.delete(h);
      if (matches.length === 1) selectedHosts.add(hostKey(matches[0]));
    }
    persistHosts();
    renderHostBar();
    renderServerList();
    renderOverview();
  } catch (e) {}
}

function updateServerSelectionUI() {
  const total = relayServers.length;
  $('srvCheckAll').checked = total > 0 && selectedServerKeys.size === total;
  $('btnServerDeleteSelected').hidden = selectedServerKeys.size === 0;
  updateServerStats();
}
function offlineSecOf(s) {
  if (s.online) return 0;
  const last = s.lastSeenMs || 0;
  return last > 0 ? Math.max(0, Math.floor((Date.now() - last) / 1000)) : Infinity;
}
function serverKeysToPurge(mode) {
  return relayServers.filter((s) => {
    if (mode === 'all') return true;
    if (mode === 'offline') return !s.online;
    const sec = offlineSecOf(s);
    if (mode === 'offline24h') return Number.isFinite(sec) && sec >= 86400;
    if (mode === 'offline72h') return Number.isFinite(sec) && sec >= 259200;
    return false;
  }).map(hostKey);
}
function updateServerStats() {
  const total = relayServers.length;
  const online = relayServers.filter((s) => s.online).length;
  $('serverStats').textContent = t('serverStats')
    .replace('{total}', total).replace('{online}', online).replace('{offline}', total - online);
  $('cntPurge24h').textContent = serverKeysToPurge('offline24h').length;
  $('cntPurge72h').textContent = serverKeysToPurge('offline72h').length;
  $('cntDeleteAll').textContent = total;
  $('btnPurgeOffline').disabled = serverKeysToPurge('offline').length === 0;
}
function closeBatchMenu() { $('batchCleanMenu').hidden = true; }
function purgeServers(mode) {
  closeBatchMenu();
  const keys = new Set(serverKeysToPurge(mode));
  const n = keys.size;
  if (!n) { setServerMsg(t('msgNoServersToPurge'), false); return; }
  const msgKey = { all: 'confirmDeleteAll', offline: 'confirmPurgeOffline',
    offline24h: 'confirmPurge24h', offline72h: 'confirmPurge72h' }[mode];
  showConfirm(t(msgKey).replace('{n}', n), () => {
    for (const k of keys) { selectedServerKeys.delete(k); selectedHosts.delete(k); }
    const items = relayServers.filter((s) => !keys.has(hostKey(s)))
      .map((s) => ({ code: hostKey(s), note: s.note || '' }));
    saveServerLines(items, false, t('msgServersPurged').replace('{n}', n));
  });
}

function saveServerNote(key, note) {
  const items = relayServers.map((s) => ({ code: hostKey(s), note: hostKey(s) === key ? note : (s.note || '') }));
  saveServerLines(items, false);
}

function deleteSelectedServers() {
  const items = relayServers.filter((s) => !selectedServerKeys.has(hostKey(s)))
    .map((s) => ({ code: hostKey(s), note: s.note || '' }));
  selectedServerKeys.clear();
  saveServerLines(items, false);
}

function renderServerList() {
  const body = $('serverTableBody');
  body.innerHTML = '';
  $('serverList').hidden = relayServers.length > 0;
  for (const key of [...selectedServerKeys]) {
    if (!relayServers.some((s) => hostKey(s) === key)) selectedServerKeys.delete(key);
  }
  updateServerSelectionUI();
  for (const s of relayServers) {
    const key = hostKey(s);
    const tr = document.createElement('tr');
    const chkCell = document.createElement('td');
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.className = 'task-check'; chk.checked = selectedServerKeys.has(key);
    chk.addEventListener('change', () => {
      if (chk.checked) selectedServerKeys.add(key); else selectedServerKeys.delete(key);
      updateServerSelectionUI();
    });
    chkCell.appendChild(chk); tr.appendChild(chkCell);

    const noteCell = document.createElement('td');
    const renderNoteView = () => {
      noteCell.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = s.note || t('serverNoNote');
      if (!s.note) span.style.color = 'var(--muted)';
      const edit = document.createElement('button');
      edit.type = 'button'; edit.className = 'row-btn'; edit.textContent = t('btnEditNote');
      edit.style.marginLeft = '8px';
      edit.addEventListener('click', () => {
        noteCell.innerHTML = '';
        const input = document.createElement('input');
        input.type = 'text'; input.className = 'note-input'; input.maxLength = 60;
        input.value = s.note || ''; input.placeholder = t('serverNotePlaceholder');
        const save = document.createElement('button');
        save.type = 'button'; save.className = 'row-btn'; save.textContent = t('btnSaveNote');
        const cancel = document.createElement('button');
        cancel.type = 'button'; cancel.className = 'row-btn'; cancel.textContent = t('btnCancelNote');
        const commit = () => saveServerNote(key, input.value.trim());
        save.addEventListener('click', commit);
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') renderNoteView();
        });
        cancel.addEventListener('click', renderNoteView);
        noteCell.append(input, save, cancel);
        input.focus();
      });
      noteCell.append(span, edit);
    };
    renderNoteView();
    tr.appendChild(noteCell);

    const codeCell = document.createElement('td');
    codeCell.textContent = key;
    codeCell.title = key;
    tr.appendChild(codeCell);

    const usageCell = document.createElement('td');
    usageCell.textContent = formatBytes(s.bytesUsed || 0);
    tr.appendChild(usageCell);

    const stCell = document.createElement('td');
    const st = document.createElement('span');
    st.className = s.online ? 'host-online' : 'host-offline';
    st.textContent = offlineLabel(s);
    st.title = s.lastSeenMs ? new Date(s.lastSeenMs).toLocaleString() : '';
    stCell.appendChild(st); tr.appendChild(stCell);

    const acts = document.createElement('td');
    acts.className = 'row-actions';
    const reset = document.createElement('button');
    reset.type = 'button'; reset.className = 'row-btn'; reset.textContent = t('btnResetUsage');
    reset.addEventListener('click', async () => {
      try {
        const res = await api('/api/relay/servers/usage', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ host: s.host }),
        });
        relayServers = (res.servers || []).filter((x) => !x.error);
        renderServerList();
        setServerMsg(t('msgUsageReset'), true);
      } catch (err) { setServerMsg(err.message, false); }
    });
    acts.appendChild(reset);
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'row-btn danger'; del.textContent = t('removeServer');
    del.addEventListener('click', () => {
      selectedServerKeys.delete(key);
      saveServerLines(relayServers.filter((x) => hostKey(x) !== key).map((x) => ({ code: hostKey(x), note: x.note || '' })));
    });
    acts.appendChild(del); tr.appendChild(acts);
    body.appendChild(tr);
  }
}

async function saveServerLines(lines, silent, doneMsg) {
  try {
    const noteByKey = new Map(relayServers.map((s) => [hostKey(s), s.note || '']));
    const items = lines.map((line) => {
      if (typeof line === 'string') {
        const key = decodeShareCodeToKey(line);
        return { code: line, note: (key && noteByKey.get(key)) || '' };
      }
      return line;
    });
    const res = await api('/api/relay/servers', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ servers: items }),
    });
    const entries = res.servers || [];
    const bad = entries.filter((e) => e.error).length;
    await loadRelayServers();
    if (doneMsg) { setServerMsg(doneMsg, bad === 0); return; }
    let msg = t('serverSaved').replace('{n}', entries.length - bad);
    if (bad > 0) msg += ' · ' + t('serverInvalid').replace('{n}', bad);
    if (!silent) setServerMsg(msg, bad === 0);
    else if (bad === 0 && entries.length) setServerMsg(t('msgServerAutoSaved').replace('{n}', entries.length), true);
  } catch (err) {
    setServerMsg(err.message, false);
  }
}

// ===== 客户端授权：流量/时间限制与多分享链接表格 =====
function setTokenMsg(text, ok) {
  const el = $('tokenMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}
function setCacheMsg(text, ok) {
  const el = $('cacheMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}
// ===== iOS 风格日期 + 时分选择器 =====
const DP = { viewYear: 0, viewMonth: 0, day: 0, hour: 0, minute: 0 };
function pad2(n) { return String(n).padStart(2, '0'); }
function parseDeadlineInput(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(v || '');
  if (!m) return null;
  return { y: +m[1], mo: +m[2] - 1, d: +m[3], h: +m[4], mi: +m[5] };
}
function buildWheel(col, max, selected, onChange) {
  col.innerHTML = '';
  col._onChange = onChange;
  for (let i = 0; i < max; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ios-wheel-item' + (i === selected ? ' sel' : '');
    b.textContent = pad2(i);
    b.addEventListener('click', () => {
      col.scrollTop = i * 34;
      onChange(i);
      updateWheelSel(col, i);
    });
    col.appendChild(b);
  }
  col.scrollTop = selected * 34;
  if (!col._scrollBound) {
    col._scrollBound = true;
    col.addEventListener('scroll', () => {
      clearTimeout(col._scrollTimer);
      col._scrollTimer = setTimeout(() => {
        const idx = Math.max(0, Math.min(max - 1, Math.round(col.scrollTop / 34)));
        col._onChange(idx);
        updateWheelSel(col, idx);
      }, 90);
    });
  }
}
function updateWheelSel(col, val) {
  col.querySelectorAll('.ios-wheel-item').forEach((el, i) => el.classList.toggle('sel', i === val));
}
function renderCalGrid() {
  const now = new Date();
  const days = $('calDaysGrid');
  days.innerHTML = '';
  const week = $('calWeekRow');
  week.innerHTML = '';
  for (const w of t('datePickerWeekdays').split(',')) {
    const s = document.createElement('span');
    s.textContent = w.trim();
    week.appendChild(s);
  }
  $('calMonthLabel').textContent = t('datePickerMonth').replace('{y}', DP.viewYear).replace('{m}', DP.viewMonth + 1);
  const first = new Date(DP.viewYear, DP.viewMonth, 1);
  const start = new Date(DP.viewYear, DP.viewMonth, 1 - first.getDay());
  const todayKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
  const selKey = DP.viewYear + '-' + (DP.viewMonth + 1) + '-' + DP.day;
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const b = document.createElement('button');
    b.type = 'button';
    const out = d.getMonth() !== DP.viewMonth;
    const dayKey = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    b.className = 'ios-cal-day' + (out ? ' out' : '') + (dayKey === todayKey ? ' today' : '') + (dayKey === selKey ? ' sel' : '');
    b.textContent = String(d.getDate());
    b.dataset.date = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    b.addEventListener('click', () => {
      DP.viewYear = d.getFullYear();
      DP.viewMonth = d.getMonth();
      DP.day = d.getDate();
      renderCalGrid();
    });
    days.appendChild(b);
  }
}
function openDatePicker() {
  if ($('setLimitDateVal').disabled) return;
  const now = new Date();
  const p = parseDeadlineInput($('setLimitDateVal').value) ||
    { y: now.getFullYear(), mo: now.getMonth(), d: now.getDate(), h: now.getHours(), mi: now.getMinutes() };
  DP.viewYear = p.y; DP.viewMonth = p.mo; DP.day = p.d; DP.hour = p.h; DP.minute = p.mi;
  renderCalGrid();
  buildWheel($('calHourWheel'), 24, DP.hour, (v) => { DP.hour = v; });
  buildWheel($('calMinuteWheel'), 60, DP.minute, (v) => { DP.minute = v; });
  $('datePickerOverlay').hidden = false;
}
function closeDatePicker() { $('datePickerOverlay').hidden = true; }
function confirmDatePicker() {
  const val = `${DP.viewYear}-${pad2(DP.viewMonth + 1)}-${pad2(DP.day)}T${pad2(DP.hour)}:${pad2(DP.minute)}`;
  $('setLimitDateVal').value = val;
  closeDatePicker();
}

let confirmCallback = null;
function showConfirm(message, onOK) {
  $('confirmText').textContent = message;
  $('btnConfirmOK').textContent = t('btnConfirmDelete');
  confirmCallback = onOK;
  $('confirmOverlay').hidden = false;
}
function closeConfirm() { $('confirmOverlay').hidden = true; confirmCallback = null; }

function syncLimitInputs() {
  $('setLimitGBVal').disabled = !$('setLimitGB').checked;
  $('setLimitMinutesVal').disabled = !$('setLimitMinutes').checked;
  $('setLimitDateVal').disabled = !$('setLimitDate').checked;
  $('btnOpenDatePicker').disabled = !$('setLimitDate').checked;
}
function collectLimitFields() {
  return {
    limitGB: $('setLimitGB').checked,
    maxGB: parseFloat($('setLimitGBVal').value) || 0,
    limitMinutes: $('setLimitMinutes').checked,
    maxMinutes: parseInt($('setLimitMinutesVal').value, 10) || 0,
    limitDate: $('setLimitDate').checked,
    deadlineLocal: $('setLimitDateVal').value || '',
  };
}
function validateLimitFields() {
  const f = collectLimitFields();
  if ((f.limitGB && !(f.maxGB > 0)) || (f.limitMinutes && !(f.maxMinutes > 0)) || (f.limitDate && !f.deadlineLocal)) {
    setClientMsg(t('msgTokenNeedValue'), false);
    return null;
  }
  return f;
}
function updateTokenEditMode() {
  $('btnGenShare').textContent = t(editingTokenId ? 'saveToken' : 'generateShare');
  $('btnCancelEdit').hidden = !editingTokenId;
}
function startEditToken(tk) {
  editingTokenId = tk.id;
  $('setPassword').value = tk.token;
  $('setPort').value = tk.port || $('setPort').value;
  $('setLimitGB').checked = !!tk.limitGB;
  $('setLimitGBVal').value = tk.maxGB || 1;
  $('setLimitMinutes').checked = !!tk.limitMinutes;
  $('setLimitMinutesVal').value = tk.maxMinutes || 60;
  $('setLimitDate').checked = !!tk.limitDate;
  $('setLimitDateVal').value = tk.deadlineLocal || '';
  syncLimitInputs();
  updateTokenEditMode();
  $('setPassword').focus();
}
function renderTokenTable() {
  const body = $('tokenTableBody');
  body.innerHTML = '';
  $('tokenTableEmpty').hidden = relayTokens.length > 0;
  for (const id of [...selectedTokenIds]) if (!relayTokens.some((x) => x.id === id)) selectedTokenIds.delete(id);
  $('tokCheckAll').checked = relayTokens.length > 0 && selectedTokenIds.size === relayTokens.length;
  for (const tk of relayTokens) {
    const tr = document.createElement('tr');
    const chkCell = document.createElement('td');
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.className = 'task-check'; chk.checked = selectedTokenIds.has(tk.id);
    chk.addEventListener('change', () => {
      if (chk.checked) selectedTokenIds.add(tk.id); else selectedTokenIds.delete(tk.id);
      $('tokCheckAll').checked = relayTokens.length > 0 && selectedTokenIds.size === relayTokens.length;
    });
    chkCell.appendChild(chk); tr.appendChild(chkCell);
    const cell = (text) => { const c = document.createElement('td'); c.textContent = text; tr.appendChild(c); return c; };
    cell(tk.token || t('tokenPasswordless'));
    const portCell = document.createElement('td');
    const renderPortView = () => {
      portCell.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = String(tk.port || '');
      span.style.cursor = 'pointer';
      const edit = document.createElement('button');
      edit.type = 'button'; edit.className = 'row-btn'; edit.textContent = t('btnEditToken');
      edit.style.marginLeft = '6px';
      const openEditor = () => {
        portCell.innerHTML = '';
        const input = document.createElement('input');
        input.type = 'number'; input.className = 'port-input'; input.min = '1'; input.max = '65535';
        input.value = String(tk.port || '');
        const save = document.createElement('button');
        save.type = 'button'; save.className = 'row-btn'; save.textContent = t('btnSaveNote');
        const cancel = document.createElement('button');
        cancel.type = 'button'; cancel.className = 'row-btn'; cancel.textContent = t('btnCancelNote');
        const commit = async () => {
          const port = parseInt(input.value, 10);
          if (!port || port < 1 || port > 65535) { setTokenMsg(t('msgPortInvalid'), false); return; }
          const res = await tokenAction('update', { id: tk.id, port });
          if (res) setTokenMsg(t('msgPortUpdated'), true);
        };
        save.addEventListener('click', commit);
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') renderPortView();
        });
        cancel.addEventListener('click', renderPortView);
        portCell.append(input, save, cancel);
        input.focus();
      };
      span.addEventListener('click', openEditor);
      edit.addEventListener('click', openEditor);
      portCell.append(span, edit);
    };
    renderPortView();
    tr.appendChild(portCell);
    const st = document.createElement('td');
    const pill = document.createElement('span');
    pill.className = 'token-status ' + tk.status;
    pill.textContent = t('tokenStatus_' + tk.status);
    st.appendChild(pill); tr.appendChild(st);
    const limits = [];
    if (tk.limitGB) limits.push(String(tk.maxGB) + ' GB');
    if (tk.limitMinutes) limits.push(tk.maxMinutes + ' ' + t('limitMinutesUnit'));
    if (tk.limitDate) limits.push(tk.deadlineLocal || '—');
    cell(limits.length ? limits.join(' · ') : t('tokenUnlimited'));
    let remain = t('tokenUnlimited');
    if (tk.limitGB) remain = t('tokenTrafficLeft').replace('{n}', (tk.remainingGB || 0).toFixed(3));
    else if (tk.limitDate || tk.limitMinutes) remain = t('tokenTimeLeft').replace('{n}', formatDuration(tk.remainingSec || 0));
    cell(formatBytes(tk.bytesUsed || 0) + ' / ' + remain);
    const acts = document.createElement('td');
    acts.className = 'token-actions';
    const btn = (label, fn, danger) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'row-btn' + (danger ? ' danger' : ''); b.textContent = label;
      b.addEventListener('click', fn);
      acts.appendChild(b);
    };
    btn(t('btnCopyToken'), async () => {
      const codes = (tk.codes || []).filter(Boolean);
      const text = (shareBase64 ? codes.map(encodeBase64) : codes).join('\n') || tk.token;
      const ok = await copyText(text);
      setTokenMsg(ok ? t('copied') : t('copyFailed'), ok);
    });
    btn(t('btnEditToken'), () => startEditToken(tk));
    btn(tk.enabled ? t('btnDisableToken') : t('btnEnableToken'),
      () => tokenAction('update', { id: tk.id, enabled: !tk.enabled }));
    btn(t('btnResetToken'), () => tokenAction('reset', { id: tk.id }));
    btn(t('btnDeleteToken'), () => { if (window.confirm(t('tokenConfirmDelete'))) tokenAction('delete', { id: tk.id }); }, true);
    tr.appendChild(acts);
    body.appendChild(tr);
  }
}
async function loadRelayTokens() {
  try {
    const data = await api('/api/relay/tokens');
    relayTokens = data.tokens || [];
    renderTokenTable();
  } catch (e) {}
  return relayTokens;
}
async function tokenAction(action, extra) {
  try {
    const res = await api('/api/relay/tokens', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({ action }, extra || {})),
    });
    relayTokens = res.tokens || [];
    renderTokenTable();
    return res;
  } catch (err) {
    const msg = /already exists/i.test(err.message) ? t('msgTokenDuplicate')
      : /invalid/i.test(err.message) ? t('msgTokenInvalid') : err.message;
    setTokenMsg(msg, false);
    return null;
  }
}
async function clearCache(scope) {
  try {
    const res = await api('/api/cache/clear', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scope }),
    });
    for (const id of Object.keys(taskUI)) {
      taskUI[id].logs = [];
      taskUI[id].logsInitialized = true;
      if (scope === 'all') { taskUI[id].chartBase = []; taskUI[id].chartStartedAt = ''; }
    }
    logEntries = [];
    if (view === 'task') renderLogs([]);
    if (scope === 'all' || scope === 'restore') {
      Object.keys(localStorage).forEach((k) => localStorage.removeItem(k));
      relayServers = []; selectedHosts = new Set(['local']);
      relayTokens = []; selectedTokenIds.clear();
      overviewHistory = []; chartPreset = 0;
      setCacheMsg(t(scope === 'restore' ? 'msgRestored' : 'msgCacheCleared'), true);
      setTimeout(() => location.reload(), 700);
    } else {
      setCacheMsg(t('msgLogsCleared').replace('{n}', res.logs || 0), true);
    }
  } catch (err) {
    setCacheMsg(t('msgCacheFail') + err.message, false);
  }
}

function setBasicMsg(text, ok) {
  const el = $('basicMessage');
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}
function setIfaceMsg(text, ok) {
  const el = $('ifaceMessage');
  if (!el) return;
  el.textContent = text || '';
  el.classList.toggle('ok', !!ok);
}
async function refreshInterfaces(preferred) {
  const sel = $('setBasicInterface');
  if (!sel) return [];
  try {
    const d = await api('/api/interfaces');
    const list = Array.isArray(d.interfaces) ? d.interfaces : [];
    const usable = list.filter((i) => i.ip);
    const chosen = preferred !== undefined ? preferred : (d.selected || '');
    const keep = chosen && usable.some((i) => i.name === chosen) ? chosen : '';
    sel.innerHTML = '';
    if (!usable.length) {
      const none = document.createElement('option');
      none.value = '';
      none.dataset.kind = 'none';
      none.textContent = t('basicInterfaceNone');
      sel.appendChild(none);
      sel.value = '';
      return usable;
    }
    const auto = document.createElement('option');
    auto.value = '';
    auto.dataset.kind = 'auto';
    auto.textContent = t('basicInterfaceAuto');
    sel.appendChild(auto);
    for (const it of usable) {
      const opt = document.createElement('option');
      opt.value = it.name;
      opt.textContent = it.name + ' — ' + it.ip;
      if (!it.up) opt.textContent += ' (DOWN)';
      sel.appendChild(opt);
    }
    sel.value = keep;
    if (chosen && !keep) setIfaceMsg(t('msgInterfaceMissing'), false);
    return usable;
  } catch (e) {
    setIfaceMsg(t('msgBasicFail') + e.message, false);
    return [];
  }
}
async function testSelectedInterface() {
  const btn = $('btnTestInterface');
  const sel = $('setBasicInterface');
  if (!btn || !sel) return;
  const name = sel.value;
  btn.disabled = true;
  btn.textContent = t('btnTestInterfaceBusy');
  setIfaceMsg('', false);
  try {
    const r = await api('/api/interfaces/test', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (r.ok) {
      setIfaceMsg(t('msgInterfaceTestOK')
        .replace('{status}', r.status || 200)
        .replace('{bytes}', r.bytes || 0)
        .replace('{ms}', r.elapsedMs || 0), true);
    } else {
      setIfaceMsg(t('msgInterfaceTestFail').replace('{err}', r.error || 'HTTP error'), false);
    }
  } catch (err) {
    setIfaceMsg(t('msgInterfaceTestFail').replace('{err}', err.message), false);
  } finally {
    btn.disabled = false;
    btn.textContent = t('btnTestInterface');
  }
}
async function loadBasicSettings() {
  try {
    const d = await api('/api/basic');
    if (document.activeElement !== $('setBasicPassword')) $('setBasicPassword').value = d.password || '';
    if (document.activeElement !== $('setBasicPort')) $('setBasicPort').value = d.port || 9445;
    await refreshInterfaces(d.interface || '');
  } catch (e) {}
}
async function saveBasicSettings() {
  const password = $('setBasicPassword').value;
  const port = parseInt($('setBasicPort').value, 10);
  const iface = $('setBasicInterface') ? $('setBasicInterface').value : '';
  if (!port || port < 1 || port > 65535) {
    setBasicMsg(t('msgPortInvalid'), false);
    return;
  }
  try {
    const d = await api('/api/basic', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, port, interface: iface }),
    });
    setBasicMsg(t('msgBasicSaved'), true);
    const curPort = parseInt(location.port, 10) || (location.protocol === 'https:' ? 443 : 80);
    if (d.port && d.port !== curPort) {
      setBasicMsg(t('msgPortChanged').replace('{n}', d.port), true);
      localStorage.removeItem(LS_SESSION);
      setTimeout(() => {
        location.href = location.protocol + '//' + location.hostname + ':' + d.port + '/';
      }, 1200);
    }
  } catch (err) {
    setBasicMsg(t('msgBasicFail') + err.message, false);
  }
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

function copyText(text) {
  if (!text) return Promise.resolve(false);
  if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function bindUI() {
  $('langSelect').addEventListener('change', (e) => applyLang(e.target.value));
  $('btnTheme').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  $('fMode').addEventListener('change', syncModeControls);
  $('stopGroup').addEventListener('change', syncStopControls);

  document.querySelectorAll('.config-body input, .config-body select, .config-body textarea')
    .forEach((el) => el.addEventListener('change', saveConfig));

  $('btnNewTab').addEventListener('click', newTask);
  $('tabList').addEventListener('click', (e) => {
    const closeBtn = e.target.closest('.tab-close');
    if (closeBtn) {
      e.stopPropagation();
      closeTask(closeBtn.dataset.closeId);
      return;
    }
    const renameBtn = e.target.closest('.tab-rename');
    if (renameBtn) {
      e.stopPropagation();
      renameTab(renameBtn.dataset.renameId);
      return;
    }
    const item = e.target.closest('.drawer-item');
    if (item && (item.dataset.tabId !== activeId || view !== 'task')) activateTask(item.dataset.tabId);
  });

  $('btnReset').addEventListener('click', () => {
    if (latest && latest.running) return;
    fillConfig(defaultConfig());
    saveConfig();
    setMessage(t('msgReset'), true, 'msgReset');
  });

  $('btnStart').addEventListener('click', async () => {
    if (!activeId) return;
    const cfg = collectConfig();
    if (!cfg.Target && !cfg.SubscribeURL) {
      setMessage(t('msgNeedTarget'), false, 'msgNeedTarget');
      return;
    }
    if ($('sClock').checked && !$('sClockVal').value) {
      setMessage(t('msgNeedClock'), false, 'msgNeedClock');
      return;
    }
    for (const [chk, inp] of STOP_ROWS) {
      if (!$(chk).checked || inp.id === 'sClockVal') continue;
      if (!(parseFloat($(inp).value) > 0)) {
        setMessage(t('msgNeedStopValue'), false, 'msgNeedStopValue');
        return;
      }
    }
    saveConfig();
    setMessage('', true);
    const hosts = [...selectedHosts];
    const errors = [];
    let dispatched = 0;
    if (hosts.includes('local')) {
      try {
        await api('/api/tasks/' + encodeURIComponent(activeId) + '/start', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg),
        });
        dispatched++;
      } catch (err) {
        errors.push(t('localHost') + ': ' + err.message);
      }
    }
    const remoteHosts = hosts.filter((h) => h !== 'local');
    if (remoteHosts.length) {
      const codes = remoteHosts.map((h) => {
        const s = relayServers.find((x) => hostKey(x) === h);
        return s ? hostKey(s) : h;
      });
      try {
        const res = await api('/api/relay/dispatch', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ hosts: codes, config: cfg }),
        });
        for (const r of (res.results || [])) {
          if (r.error) errors.push(r.host + ': ' + r.error);
          else dispatched++;
        }
      } catch (err) {
        errors.push(t('msgDispatchFail') + err.message);
      }
    }
    if (errors.length) {
      const detail = errors.join('; ');
      setMessage(t('msgDispatchFail') + detail, false, 'msgDispatchFail', detail);
    } else if (remoteHosts.length) {
      setMessage(t('msgDispatchOk').replace('{n}', dispatched), true, 'msgDispatchOk');
    } else {
      setMessage(t('msgStarted'), true, 'msgStarted');
    }
  });

  $('btnStop').addEventListener('click', async () => {
    if (!activeId) return;
    try {
      await api('/api/tasks/' + encodeURIComponent(activeId) + '/stop', { method: 'POST' });
      setMessage(t('msgStopped'), true, 'msgStopped');
    } catch (err) {
      setMessage(t('msgStopFailed') + err.message, false, 'msgStopFailed', err.message);
    }
  });

  const adjust = async (factor, label) => {
    if (!activeId) return;
    try {
      await api('/api/tasks/' + encodeURIComponent(activeId) + '/adjust', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ factor, label }),
      });
    } catch (err) {
      setMessage(t('msgAdjustFailed') + err.message, false, 'msgAdjustFailed', err.message);
    }
  };
  $('btnDown').addEventListener('click', () => adjust(0.8, 'web -20%'));
  $('btnUp').addEventListener('click', () => adjust(1.25, 'web +25%'));

  $('btnClearLogs').addEventListener('click', () => {
    if (!activeId) return;
    const ui = curUI();
    if (ui) { ui.logs = []; ui.logsInitialized = true; }
    renderLogs([]);
    api('/api/tasks/' + encodeURIComponent(activeId) + '/logs/clear', { method: 'POST' }).catch(() => {});
  });
  $('btnExportJson').addEventListener('click', () => {
    if (activeId) window.location.href = '/api/tasks/' + encodeURIComponent(activeId) + '/export?format=json';
  });
  $('btnExportCsv').addEventListener('click', () => {
    if (activeId) window.location.href = '/api/tasks/' + encodeURIComponent(activeId) + '/export?format=csv';
  });
  $('overviewTab').addEventListener('click', () => showView('overview'));
  $('btnSettings').addEventListener('click', () => showView(view === 'settings' ? 'overview' : 'settings'));
  $('btnSettingsBack').addEventListener('click', () => showView('overview'));

  $('ovPageSize').value = String(overviewPageSize);
  $('ovPageSize').addEventListener('change', (e) => {
    overviewPageSize = parseInt(e.target.value, 10) || 20;
    overviewPage = 1;
    try { localStorage.setItem(LS_PAGE, String(overviewPageSize)); } catch (err) {}
    renderOverview();
  });
  $('ovPrev').addEventListener('click', () => { if (overviewPage > 1) { overviewPage--; renderOverview(); } });
  $('ovNext').addEventListener('click', () => { overviewPage++; renderOverview(); });

  const stopTasks = async (ids) => {
    let done = 0;
    await Promise.all(ids.map((id) => api('/api/tasks/' + encodeURIComponent(id) + '/stop', { method: 'POST' })
      .then(() => { done++; }).catch(() => {})));
    return done;
  };
  $('ovCheckAll').addEventListener('change', (e) => {
    const start = (overviewPage - 1) * overviewPageSize;
    const pageIDs = taskOrder.slice(start, start + overviewPageSize);
    for (const id of pageIDs) {
      if (e.target.checked) selectedTaskIds.add(id); else selectedTaskIds.delete(id);
    }
    renderOverview();
  });
  $('ovPauseSelected').addEventListener('click', async () => {
    if (selectedTaskIds.size === 0) {
      setMessage(t('msgNoTasksSelected'), false, 'msgNoTasksSelected');
      return;
    }
    const ids = [...selectedTaskIds].filter((id) => {
      const ui = taskUI[id];
      return ui && taskView(ui).running;
    });
    const n = await stopTasks(ids);
    selectedTaskIds.clear();
    renderOverview();
    setMessage(t('msgPausedSelected').replace('{n}', n), true);
  });
  $('ovPauseAll').addEventListener('click', async () => {
    const ids = taskOrder.filter((id) => {
      const ui = taskUI[id];
      return ui && taskView(ui).running;
    });
    if (ids.length === 0) return;
    const n = await stopTasks(ids);
    selectedTaskIds.clear();
    renderOverview();
    setMessage(t('msgPausedAll').replace('{n}', n), true);
  });

  $('btnHostToggle').addEventListener('click', (e) => {
    e.stopPropagation();
    setHostPopup($('hostPopup').hidden);
  });
  $('hostPopup').addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => setHostPopup(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setHostPopup(false); });

  $('btnHostAll').addEventListener('click', () => {
    selectedHosts = new Set(['local'].concat(relayServers.map(hostKey)));
    persistHosts();
    renderHostBar();
  });
  $('btnHostInvert').addEventListener('click', () => {
    const all = ['local'].concat(relayServers.map(hostKey));
    const next = new Set();
    for (const h of all) if (!selectedHosts.has(h)) next.add(h);
    if (next.size === 0) next.add('local');
    selectedHosts = next;
    persistHosts();
    renderHostBar();
  });

  $('btnRandomPass').addEventListener('click', () => {
    $('setPassword').value = String(Math.floor(100000 + Math.random() * 900000));
  });
  $('setLimitGB').addEventListener('change', syncLimitInputs);
  $('setLimitMinutes').addEventListener('change', syncLimitInputs);
  syncLimitInputs();

  $('btnGenShare').addEventListener('click', async () => {
    const password = $('setPassword').value.trim();
    const port = parseInt($('setPort').value, 10);
    if (password.length > 16) { setClientMsg(t('msgPasswordTooLong'), false); return; }
    if (!port || port < 1 || port > 65535) { setClientMsg(t('msgPortInvalid'), false); return; }
    const limits = validateLimitFields();
    if (!limits) return;
    try {
      // 编辑已有链接：更新 token、端口与限制。
      if (editingTokenId) {
        const payload = Object.assign({ id: editingTokenId, port }, limits);
        if (password === '') payload.clearToken = true;
        else payload.token = password;
        const res = await tokenAction('update', payload);
        if (!res) return;
        editingTokenId = null;
        updateTokenEditMode();
        setClientMsg(t('msgTokenUpdated'), true);
        return;
      }
      const info = await api('/api/relay/client', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, port }),
      });
      renderShareInfo(info);
      await loadRelayTokens();
      // 后端会按当前密码（含空密码的免密分享码）自动建立或复用对应链接；
      // 这里立即重置授权并套用本次的流量/时长/日期限制，保证表格实时同步。
      const tk = relayTokens.find((x) => x.token === password);
      if (tk) {
        await tokenAction('reset', { id: tk.id });
        await tokenAction('update', Object.assign({ id: tk.id }, limits));
      }
      setClientMsg(t('clientGenOk'), true);
    } catch (err) {
      setClientMsg(t('clientGenFail') + err.message, false);
    }
  });
  $('btnCancelEdit').addEventListener('click', () => {
    editingTokenId = null;
    $('setPassword').value = '';
    updateTokenEditMode();
  });
  $('btnAddToken').addEventListener('click', async () => {
    const limits = validateLimitFields();
    if (!limits) return;
    const port = parseInt($('setPort').value, 10) || (lastRelayInfo && lastRelayInfo.port) || 0;
    const res = await tokenAction('create', Object.assign({ port }, limits));
    if (res) setTokenMsg(t('msgTokenAdded'), true);
  });
  $('btnRefreshTokens').addEventListener('click', async () => {
    await loadRelayTokens();
    setTokenMsg(t('refresh'), true);
  });
  ['ovChartPreset', 'taskChartPreset'].forEach((id) => {
    $(id).addEventListener('change', (e) => {
      chartPreset = parseInt(e.target.value, 10) || 0;
      try { localStorage.setItem(LS_CHART, String(chartPreset)); } catch (err) {}
      applyChartPreset();
    });
  });
  $('btnCopyShare').addEventListener('click', async () => {
    const ok = await copyText($('shareCodes').textContent);
    setClientMsg(ok ? t('copied') : t('copyFailed'), ok);
  });
  ['sharePort', 'sharePassword', 'shareCodes'].forEach((id) => {
    $(id).addEventListener('click', async () => {
      const ok = await copyText($(id).textContent);
      setClientMsg(ok ? t('copied') : t('copyFailed'), ok);
    });
  });
  $('shareIPs').addEventListener('input', () => {
    shareIPCustomized = true;
    if (lastRelayInfo) displayShareCodes(lastRelayInfo);
  });
  $('btnResetShareIP').addEventListener('click', () => {
    shareIPCustomized = false;
    $('shareIPs').value = (lastRelayInfo && lastRelayInfo.ips || []).join(', ');
    if (lastRelayInfo) displayShareCodes(lastRelayInfo);
  });
  $('chkShareBase64').addEventListener('change', (e) => {
    shareBase64 = e.target.checked;
    if (lastRelayInfo) displayShareCodes(lastRelayInfo);
    renderTokenTable();
  });
  $('setLimitDate').addEventListener('change', syncLimitInputs);

  $('tokCheckAll').addEventListener('change', (e) => {
    selectedTokenIds = e.target.checked ? new Set(relayTokens.map((x) => x.id)) : new Set();
    renderTokenTable();
  });
  $('btnStopSelectedTokens').addEventListener('click', async () => {
    if (selectedTokenIds.size === 0) {
      setTokenMsg(t('msgNoTokensSelected'), false);
      return;
    }
    const n = selectedTokenIds.size;
    const res = await tokenAction('stop', { ids: [...selectedTokenIds] });
    if (res) {
      selectedTokenIds.clear();
      renderTokenTable();
      setTokenMsg(t('msgTokensStopped').replace('{n}', n), true);
    }
  });
  $('btnStopAllTokens').addEventListener('click', async () => {
    const n = relayTokens.filter((x) => x.enabled).length;
    const res = await tokenAction('stop', { all: true });
    if (res) {
      selectedTokenIds.clear();
      renderTokenTable();
      setTokenMsg(t('msgTokensStopped').replace('{n}', n), true);
    }
  });
  $('btnClearAllLogs').addEventListener('click', () => clearCache('logs'));
  $('btnClearCache').addEventListener('click', () => {
    if (window.confirm(t('cacheConfirm'))) clearCache('all');
  });
  $('btnBrandHome').addEventListener('click', () => {
    showView('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('btnRestore').addEventListener('click', () => {
    if (window.confirm(t('restoreConfirm'))) clearCache('restore');
  });
  $('btnSaveBasic').addEventListener('click', saveBasicSettings);
  $('btnRefreshInterfaces').addEventListener('click', async () => {
    const usable = await refreshInterfaces();
    setIfaceMsg(t('msgInterfaceRefresh').replace('{n}', usable.length), usable.length > 0);
  });
  $('btnTestInterface').addEventListener('click', testSelectedInterface);
  $('btnToggleBasicPwd').addEventListener('click', () => {
    const inp = $('setBasicPassword');
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    $('btnToggleBasicPwd').textContent = t(show ? 'hidePassword' : 'showPassword');
  });
  $('btnSaveServers').addEventListener('click', () => {
    saveServerLines($('setServers').value.split(/\r?\n/));
  });
  $('srvCheckAll').addEventListener('change', () => {
    selectedServerKeys = $('srvCheckAll').checked ? new Set(relayServers.map(hostKey)) : new Set();
    renderServerList();
  });
  $('btnServerAll').addEventListener('click', () => {
    selectedServerKeys = new Set(relayServers.map(hostKey));
    renderServerList();
  });
  $('btnServerInvert').addEventListener('click', () => {
    selectedServerKeys = new Set(relayServers.map(hostKey).filter((k) => !selectedServerKeys.has(k)));
    renderServerList();
  });
  $('btnServerDeleteSelected').addEventListener('click', deleteSelectedServers);
  $('btnPurgeOffline').addEventListener('click', () => purgeServers('offline'));
  $('btnBatchClean').addEventListener('click', (e) => {
    e.stopPropagation();
    $('batchCleanMenu').hidden = !$('batchCleanMenu').hidden;
  });
  document.querySelectorAll('#batchCleanMenu .dropdown-item').forEach((btn) => {
    btn.addEventListener('click', () => purgeServers(btn.dataset.purge));
  });
  document.addEventListener('click', (e) => {
    if (!$('batchCleanDropdown').contains(e.target)) closeBatchMenu();
  });
  // iOS 风格日期选择器与确认弹层
  $('btnOpenDatePicker').addEventListener('click', openDatePicker);
  $('setLimitDateVal').addEventListener('click', openDatePicker);
  $('btnDateCancel').addEventListener('click', closeDatePicker);
  $('btnDateConfirm').addEventListener('click', confirmDatePicker);
  $('btnCalPrev').addEventListener('click', () => {
    DP.viewMonth--;
    if (DP.viewMonth < 0) { DP.viewMonth = 11; DP.viewYear--; }
    renderCalGrid();
  });
  $('btnCalNext').addEventListener('click', () => {
    DP.viewMonth++;
    if (DP.viewMonth > 11) { DP.viewMonth = 0; DP.viewYear++; }
    renderCalGrid();
  });
  $('datePickerOverlay').addEventListener('click', (e) => {
    if (e.target === $('datePickerOverlay')) closeDatePicker();
  });
  $('btnConfirmCancel').addEventListener('click', closeConfirm);
  $('btnConfirmOK').addEventListener('click', () => {
    const cb = confirmCallback;
    closeConfirm();
    if (cb) cb();
  });
  $('confirmOverlay').addEventListener('click', (e) => {
    if (e.target === $('confirmOverlay')) closeConfirm();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!$('confirmOverlay').hidden) closeConfirm();
    else if (!$('datePickerOverlay').hidden) closeDatePicker();
    closeBatchMenu();
  });
  // 服务端分享码输入即时解析（明文或 Base64），无需等待点击提交。
  $('setServers').addEventListener('input', () => {
    clearTimeout(serverSaveTimer);
    serverSaveTimer = setTimeout(() => {
      saveServerLines($('setServers').value.split(/\r?\n/), true);
    }, 500);
  });

  // 设置页左侧标题 tab
  document.querySelectorAll('.settings-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.settings-nav-btn').forEach((b) => b.classList.toggle('active', b === btn));
      ['relay', 'basic', 'cache'].forEach((name) => {
        $('pane' + name.charAt(0).toUpperCase() + name.slice(1)).hidden = name !== btn.dataset.pane;
      });
      if (btn.dataset.pane === 'basic') loadBasicSettings();
      if (btn.dataset.pane === 'relay') { loadRelayClient(); loadRelayServers(); loadRelayTokens(); }
    });
  });

  // 左侧抽屉菜单：小三角展开/收起、批量操作任务
  $('btnDrawerCollapse').addEventListener('click', () => {
    drawerCollapsed = !drawerCollapsed;
    localStorage.setItem(LS_DRAWER, drawerCollapsed ? '1' : '0');
    applyDrawerState();
  });
  $('btnCloseAll').addEventListener('click', async () => {
    const ids = [...taskOrder];
    selectedTaskIds.clear();
    for (const id of ids) await closeTask(id);
    renderTabBar();
  });
  $('btnStartSelected').addEventListener('click', startSelectedTasks);
  $('btnPauseSelected').addEventListener('click', pauseSelectedTasks);
  $('btnCloseSelected').addEventListener('click', closeSelectedTasks);

  // 登录事件由 bindLoginEvents 在 checkAuth 后统一绑定
  bindLoginEvents();

  window.addEventListener('resize', () => {
    if (latest) drawChart(chartSeriesFor(curUI()));
    if (view === 'overview') drawChart(overviewSeries(), 'overviewChart', 'ovChartEmpty');
  });
}

function startApp() {
  if (window.__wbStarted) {
    if (!eventSource) connectStream();
    return;
  }
  window.__wbStarted = true;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_CFG) || 'null'); } catch (e) {}
  fillConfig(saved || defaultConfig());
  applyLang(lang);
  applyDrawerState();
  bindUI();
  showView('overview');
  renderHostBar();
  renderServerList();
  renderTokenTable();
  updateTokenEditMode();
  applyChartPreset();
  loadRelayClient();
  loadRelayServers();
  loadRelayTokens();
  loadBasicSettings();
  connectStream();
  setInterval(sampleOverview, 500);
  setInterval(() => {
    if (view === 'settings' && !document.querySelector('.note-input')) renderServerList();
  }, 15000);
}

let loginBound = false;
function bindLoginEvents() {
  if (loginBound) return;
  loginBound = true;
  $('btnLogin').addEventListener('click', doLogin);
  $('loginPassword').addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); });
}

checkAuth().then((ok) => {
  bindLoginEvents();
  if (ok) startApp();
});
