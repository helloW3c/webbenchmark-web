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
    targetPlaceholder: 'http://127.0.0.1:8080/ 或 https://example.com/',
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
    targetPlaceholder: 'http://127.0.0.1:8080/ or https://example.com/',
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
    targetPlaceholder: 'http://127.0.0.1:8080/ または https://example.com/',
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
    targetPlaceholder: 'http://127.0.0.1:8080/ или https://example.com/',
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
    targetPlaceholder: 'http://127.0.0.1:8080/ 或 https://example.com/',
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
    targetPlaceholder: 'http://127.0.0.1:8080/ o https://example.com/',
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
  },
};

const $ = (id) => document.getElementById(id);
const LS_LANG = 'webbench.lang.v1';
const LS_CFG = 'webbench.config.v1';
const LS_THEME = 'webbench.theme.v1';
const LS_TASKS = 'webbench.tasks.v1';
const LS_ACTIVE = 'webbench.activeTask.v1';
const LANG_TAGS = { zh: 'zh-CN', en: 'en', ja: 'ja', ru: 'ru', 'zh-TW': 'zh-TW', es: 'es' };

let lang = I18N[localStorage.getItem(LS_LANG)] ? localStorage.getItem(LS_LANG) : 'zh';
let theme = localStorage.getItem(LS_THEME) === 'light' ? 'light' : 'dark';
let taskOrder = [];
let taskUI = {};
let activeId = null;
let taskDrafts = {};
let savedActiveId = null;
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

function makeUI(cfg) {
  return {
    config: Object.assign(defaultConfig(), cfg || {}),
    latest: null, summary: null, logs: [],
    wasRunning: false, lastRunningUI: null, logsInitialized: false,
    msgKey: null, msgDetail: '',
  };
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
  if (latest) drawChart(latest.history);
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
}

function renderTabBar() {
  const list = $('tabList');
  list.innerHTML = '';
  for (const id of taskOrder) {
    const ui = taskUI[id] || (taskUI[id] = makeUI(taskDrafts[id]));
    const idx = taskOrder.indexOf(id) + 1;
    const item = document.createElement('div');
    item.className = 'tab-item ' + taskState(ui) + (id === activeId ? ' active' : '');
    item.dataset.tabId = id;
    item.setAttribute('role', 'tab');
    item.title = t('tabName').replace('{n}', idx);
    const dot = document.createElement('span');
    dot.className = 'tab-dot';
    const main = document.createElement('div');
    main.className = 'tab-main';
    const title = document.createElement('span');
    title.className = 'tab-title';
    title.textContent = t('tabName').replace('{n}', idx);
    const sub = document.createElement('span');
    sub.className = 'tab-sub';
    sub.textContent = tabSubText(ui);
    main.append(title, sub);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'tab-close';
    close.dataset.closeId = id;
    close.title = t('tabClose');
    close.textContent = '×';
    item.append(dot, main, close);
    list.appendChild(item);
  }
  const add = $('btnNewTab');
  add.title = t('tabNew');
  updateRunBadge();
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
  captureCurrentUI();
  const cfg = collectConfig();
  try {
    const res = await api('/api/tasks', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg),
    });
    const id = res.id;
    taskUI[id] = makeUI(cfg);
    if (!taskOrder.includes(id)) taskOrder.push(id);
    activateTask(id);
    setMessage(t('msgTaskCreated'), true, 'msgTaskCreated');
  } catch (err) {
    setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
  }
}

async function closeTask(id) {
  const idx = taskOrder.indexOf(id);
  if (idx < 0) return;
  try {
    await api('/api/tasks/' + encodeURIComponent(id), { method: 'DELETE' });
  } catch (err) {
    setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
    return;
  }
  delete taskUI[id];
  taskOrder.splice(idx, 1);
  let next = activeId === id ? (taskOrder[Math.min(idx, taskOrder.length - 1)] || null) : activeId;
  if (!next) {
    try {
      const res = await api('/api/tasks', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
      });
      taskUI[res.id] = makeUI(defaultConfig());
      taskOrder.push(res.id);
      next = res.id;
    } catch (e) { return; }
  }
  if (activeId === id) activeId = null;
  if (next) activateTask(next);
  else renderTabBar();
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

function drawChart(history) {
  const canvas = $('chart');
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
  if (!history || history.length === 0) return;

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
  $('mRequests').textContent = snap.rawMode ? String(snap.rawSent) : String(snap.requests);
  $('mFailed').textContent = String(snap.failed);
  $('mElapsed').textContent = formatDuration(snap.elapsed);
  $('mConc').textContent = String(snap.concurrency);
  $('mBreakdown').textContent = snap.timedOut + ' / ' + snap.rejected;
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

  $('chartEmpty').hidden = (snap.history && snap.history.length > 0);
  drawChart(snap.history);
  renderRamp(snap);

  $('btnDown').disabled = !snap.canAdjust;
  $('btnUp').disabled = !snap.canAdjust;
}

async function api(path, options) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
  return data;
}

function connectStream() {
  if (eventSource) eventSource.close();
  eventSource = new EventSource('/api/stream');
  eventSource.onopen = () => updateConnBadge('connected');
  eventSource.onerror = () => updateConnBadge('reconnecting');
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
    if (!activeId || !taskUI[activeId]) {
      const preferred = (savedActiveId && taskUI[savedActiveId]) ? savedActiveId : taskOrder[0];
      activeId = null;
      activateTask(preferred);
    } else {
      renderTabBar();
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
    if (!ui.logsInitialized) {
      ui.logs = snap.logs || [];
      ui.logsInitialized = true;
      if (id === activeId) renderLogs(ui.logs);
    }
    if (id === activeId) renderSnapshot(snap);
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
    const item = e.target.closest('.tab-item');
    if (item && item.dataset.tabId !== activeId) activateTask(item.dataset.tabId);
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
    try {
      await api('/api/tasks/' + encodeURIComponent(activeId) + '/start', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg),
      });
      setMessage(t('msgStarted'), true, 'msgStarted');
    } catch (err) {
      setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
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
  window.addEventListener('resize', () => { if (latest) drawChart(latest.history); });
}

function init() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_CFG) || 'null'); } catch (e) {}
  fillConfig(saved || defaultConfig());
  applyLang(lang);
  bindUI();
  connectStream();
}

init();
