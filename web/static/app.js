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
  },
};

const $ = (id) => document.getElementById(id);
const LS_LANG = 'webbench.lang.v1';
const LS_CFG = 'webbench.config.v1';

let lang = localStorage.getItem(LS_LANG) === 'en' ? 'en' : 'zh';
let latest = null;
let wasRunning = false;
let lastRunningUI = null;
let logsInitialized = false;
let connState = 'connecting';
let logEntries = [];
let msgKey = null;
let msgDetail = '';
let eventSource = null;

function t(key) {
  const d = I18N[lang];
  return d[key] !== undefined ? d[key] : (I18N.zh[key] !== undefined ? I18N.zh[key] : key);
}

function applyLang(next) {
  lang = next === 'en' ? 'en' : 'zh';
  localStorage.setItem(LS_LANG, lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('docTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  $('btnZh').classList.toggle('active', lang === 'zh');
  $('btnEn').classList.toggle('active', lang === 'en');
  updateConnBadge(connState);
  if (msgKey) setMessage(t(msgKey) + msgDetail, true, msgKey, msgDetail);
  if (logEntries.length) renderLogs(logEntries);
  if (latest) renderSnapshot(latest);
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
  if (sec < 60) return sec + 's';
  if (sec < 3600) return Math.floor(sec / 60) + 'm ' + (sec % 60) + 's';
  return Math.floor(sec / 3600) + 'h ' + Math.floor((sec % 3600) / 60) + 'm';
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
  syncModeControls();
}

function syncModeControls() {
  const auto = $('fMode').value === 'auto';
  $('fConcurrency').disabled = auto;
}

function saveConfig() {
  try { localStorage.setItem(LS_CFG, JSON.stringify(collectConfig())); } catch (e) {}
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
  lvl.textContent = entry.level === 'error' ? 'ERR' : 'INFO';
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
    ? (lang === 'zh' ? `最优 ${snap.bestConc} 并发 · 峰值 ${formatRate(snap.best)}/s`
                    : `Best ${snap.bestConc} conc · peak ${formatRate(snap.best)}/s`)
    : (snap.high > 0 ? `${snap.low}..${snap.high}` : '');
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

  ctx.strokeStyle = 'rgba(142, 160, 186, 0.16)';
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
  grad.addColorStop(0, 'rgba(34, 211, 238, 0.32)');
  grad.addColorStop(1, 'rgba(34, 211, 238, 0.01)');
  ctx.beginPath();
  ctx.moveTo(0, h);
  history.forEach((v, i) => { const [x, y] = point(i, v); ctx.lineTo(x, y); });
  ctx.lineTo((history.length - 1) * dx, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  history.forEach((v, i) => { const [x, y] = point(i, v); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 2;
  ctx.stroke();

  const last = history[history.length - 1];
  const [lx, ly] = point(history.length - 1, last);
  ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#34d399'; ctx.fill();

  ctx.fillStyle = '#8ea0ba';
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.fillText(formatRate(max) + '/s', 6, 14);
}

function renderStatus(snap) {
  const badge = $('runBadge');
  if (snap.running) {
    badge.textContent = t('running');
    badge.className = 'badge badge-running';
  } else if (wasRunning) {
    badge.textContent = t('finished');
    badge.className = 'badge badge-idle';
  } else {
    badge.textContent = t('idle');
    badge.className = 'badge badge-idle';
  }
  wasRunning = snap.running;
  if (lastRunningUI !== snap.running) {
    lastRunningUI = snap.running;
    setRunningUI(snap.running);
  }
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
  eventSource.addEventListener('snapshot', (e) => renderSnapshot(JSON.parse(e.data)));
  eventSource.addEventListener('state', (e) => renderSnapshot(JSON.parse(e.data)));
  eventSource.addEventListener('log', (e) => appendLog(JSON.parse(e.data)));
  eventSource.addEventListener('logs', (e) => renderLogs(JSON.parse(e.data)));
}

function bindUI() {
  $('btnZh').addEventListener('click', () => applyLang('zh'));
  $('btnEn').addEventListener('click', () => applyLang('en'));
  $('fMode').addEventListener('change', syncModeControls);

  document.querySelectorAll('.config-body input, .config-body select, .config-body textarea')
    .forEach((el) => el.addEventListener('change', saveConfig));

  $('btnReset').addEventListener('click', () => {
    if (latest && latest.running) return;
    fillConfig(defaultConfig());
    saveConfig();
    setMessage(t('msgReset'), true, 'msgReset');
  });

  $('btnStart').addEventListener('click', async () => {
    const cfg = collectConfig();
    if (!cfg.Target && !cfg.SubscribeURL) {
      setMessage(t('msgNeedTarget'), false, 'msgNeedTarget');
      return;
    }
    saveConfig();
    setMessage('', true);
    try {
      await api('/api/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg) });
      setMessage(t('msgStarted'), true, 'msgStarted');
    } catch (err) {
      setMessage(t('msgStartFailed') + err.message, false, 'msgStartFailed', err.message);
    }
  });

  $('btnStop').addEventListener('click', async () => {
    try {
      await api('/api/stop', { method: 'POST' });
      setMessage(t('msgStopped'), true, 'msgStopped');
    } catch (err) {
      setMessage(t('msgStopFailed') + err.message, false, 'msgStopFailed', err.message);
    }
  });

  const adjust = async (factor, label) => {
    try {
      await api('/api/adjust', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ factor, label }) });
    } catch (err) {
      setMessage(t('msgAdjustFailed') + err.message, false, 'msgAdjustFailed', err.message);
    }
  };
  $('btnDown').addEventListener('click', () => adjust(0.8, 'web -20%'));
  $('btnUp').addEventListener('click', () => adjust(1.25, 'web +25%'));

  $('btnClearLogs').addEventListener('click', () => api('/api/logs/clear', { method: 'POST' }).catch(() => {}));
  $('btnExportJson').addEventListener('click', () => { window.location.href = '/api/export?format=json'; });
  $('btnExportCsv').addEventListener('click', () => { window.location.href = '/api/export?format=csv'; });
  window.addEventListener('resize', () => { if (latest) drawChart(latest.history); });
}

function init() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_CFG) || 'null'); } catch (e) {}
  fillConfig(saved);
  applyLang(lang);
  bindUI();
  connectStream();
}

init();
