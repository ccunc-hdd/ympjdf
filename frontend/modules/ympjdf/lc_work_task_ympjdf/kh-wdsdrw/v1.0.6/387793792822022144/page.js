const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createCommentVNode, Fragment, renderList, normalizeStyle, createBlock, resolveDynamicComponent, createVNode, withCtx, createTextVNode, normalizeClass, withDirectives, vShow, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sd",
  "data-page-archetype": "A8"
};
const _hoisted_2 = { class: "sd-head" };
const _hoisted_3 = { class: "sd-head__main" };
const _hoisted_4 = { class: "sd-head__row" };
const _hoisted_5 = { class: "sd-head__chip" };
const _hoisted_6 = { class: "sd-head__chip is-accent" };
const _hoisted_7 = { class: "sd-head__meta" };
const _hoisted_8 = {
  key: 0,
  class: "sd-head__chip is-warn"
};
const _hoisted_9 = { class: "sd-head__kpi" };
const _hoisted_10 = { class: "sd-kpi__icon" };
const _hoisted_11 = { class: "sd-kpi__text" };
const _hoisted_12 = { class: "sd-kpi__label" };
const _hoisted_13 = { class: "sd-kpi__num" };
const _hoisted_14 = { class: "sd-kpi__val" };
const _hoisted_15 = { class: "sd-kpi__unit" };
const _hoisted_16 = { class: "sd-head__ops" };
const _hoisted_17 = { class: "sd-filter" };
const _hoisted_18 = {
  key: 0,
  class: "sd-overtime"
};
const _hoisted_19 = { class: "sd-overtime__lead" };
const _hoisted_20 = { class: "sd-overtime__rail" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "sd-gantt" };
const _hoisted_23 = { class: "sd-sec-head" };
const _hoisted_24 = { class: "sd-sec-head__title" };
const _hoisted_25 = { class: "sd-legend" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "sd-gantt__wrap" };
const _hoisted_28 = {
  key: 0,
  class: "sd-gantt__mask"
};
const _hoisted_29 = {
  key: 1,
  class: "sd-state"
};
const _hoisted_30 = { class: "sd-state__sub" };
const _hoisted_31 = {
  key: 2,
  class: "sd-state"
};
const _hoisted_32 = { class: "sd-conflict" };
const _hoisted_33 = { class: "sd-sec-head" };
const _hoisted_34 = { class: "sd-sec-head__title" };
const _hoisted_35 = { class: "sd-conflict__body" };
const _hoisted_36 = {
  key: 0,
  class: "sd-state is-inline"
};
const _hoisted_37 = {
  key: 1,
  class: "sd-state is-inline"
};
const _hoisted_38 = { class: "sd-state__main" };
const _hoisted_39 = {
  key: 2,
  class: "sd-state is-inline"
};
const _hoisted_40 = {
  key: 3,
  class: "sd-conflict__table"
};
const _hoisted_41 = ["onClick"];
const _hoisted_42 = { class: "sd-conflict__slot" };
const _hoisted_43 = { class: "is-num" };
const _hoisted_44 = { class: "sd-list" };
const _hoisted_45 = { class: "sd-sec-head" };
const _hoisted_46 = { class: "sd-sec-head__title" };
const _hoisted_47 = ["onClick"];
const _hoisted_48 = { key: 0 };
const _hoisted_49 = {
  key: 1,
  class: "sd-muted"
};
const _hoisted_50 = {
  key: 0,
  class: "sd-late"
};
const _hoisted_51 = { class: "sd-empty" };
const _hoisted_52 = { class: "sd-list__foot" };
const _hoisted_53 = {
  key: 0,
  class: "sd-list__error"
};
const PER_PAGE = 10;
const SNAP_MS = 15 * 60 * 1000;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, WarningFilled, CircleCloseFilled, Calendar, Clock, Warning
 } = window.ElementPlusIconsVue || {};
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const API = {
  stat: '/api/lc/data-service/kh_wdsdrw_stat',
  gantt: '/api/lc/data-service/kh_wdsdrw_gantt',
  tasks: '/api/lc/data-service/kh_wdsdrw_tasks',
  conflicts: '/api/lc/data-service/kh_wdsdrw_conflicts',
  claim: '/api/lc/data-service/kh_wdsdrw_claim',
  reschedule: '/api/lc/data-service/kh_wdsdrw_reschedule'
};
const WINDOWS = [
  { key: 'today', label: '今日' },
  { key: 'week', label: '本周' },
  { key: '7d', label: '近 7 天' },
  { key: 'all', label: '全部' }
];
const PRIORITIES = ['高', '中', '低'];
const STATUSES = ['待领取', '作业中', '已完成', '已退回'];
const STATUS_COLOR = {
  待领取: '#5B6B82',
  作业中: '#1B5FA8',
  已完成: '#2E9E5B',
  已退回: '#B9C4D4'
};
const PRIO_COLOR = { 高: '#0B2A52', 中: '#1B5FA8', 低: '#7FB6E8' };
function readOperator() {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (u && (u.userInfo || u.info)) || {};
    const raw = info.userId !== undefined ? info.userId : info.id !== undefined ? info.id : (u && u.id);
    const name = info.nickName || info.userName || info.username || (u && u.nickName) || '当前用户';
    return { id: raw === undefined || raw === null ? '' : String(raw), name: name }
  } catch (e) {
    return { id: '', name: '当前用户' }
  }
}
const operator = readOperator();
const operatorId = operator.id;
const operatorName = operator.name;

function rowsOf(data) {
  if (Array.isArray(data)) return data
  return data && Array.isArray(data.rows) ? data.rows : []
}
function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function toMs(v) {
  if (!v) return NaN
  const s = String(v).replace(' ', 'T');
  const d = new Date(s.length <= 16 ? s + ':00' : s);
  return d.getTime()
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function fmtClock(ms) {
  const d = new Date(ms);
  return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}
function fmtFull(ms) {
  const d = new Date(ms);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}
function shortNo(no) {
  const s = String(no || '');
  const tail = s.split('-').pop();
  return '#' + tail
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const d = res.data;
  const rows = rowsOf(d);
  return { data: d, rows: rows, total: d && d.total !== undefined ? Number(d.total) : rows.length }
}
function affectedOf(data) {
  if (data === null || data === undefined) return 0
  if (typeof data === 'number') return data
  if (typeof data === 'string' && data !== '') return Number(data) || 0
  if (typeof data === 'object') {
    const v = data.affected !== undefined ? data.affected : data.count;
    return Number(v) || 0
  }
  return 0
}

const filters = reactive({ win: '7d', prio: '', status: '' });
const statRows = ref([]);
const stat = reactive({
  task_cnt: '', pending_cnt: '', doing_cnt: '', overdue_cnt: '', conflict_cnt: '', stat_time: ''
});
const ganttRows = ref([]);
const ganttLoading = ref(false);
const ganttError = ref('');
const taskRows = ref([]);
const taskTotal = ref(0);
const taskLoading = ref(false);
const taskError = ref('');
const page = ref(1);
const perPage = PER_PAGE;
const conflictRows = ref([]);
const conflictLoading = ref(false);
const conflictError = ref('');
const conflictOpen = ref(true);
const refreshing = ref(false);
const urlHint = ref('');
const focusTaskId = ref('');
const focusPairKey = ref('');
const focusPairIds = ref([]);
const drawer = reactive({ open: false, row: null });
const legendPri = reactive({ 高: true, 中: true, 低: true });
const legendOverdue = ref(false);
const legendConflict = ref(false);
const chartEl = ref(null);
const scroller = ref(null);
const chartHeight = ref(360);
const view = reactive({ touched: false, min: 0, max: 0 });

let chart = null;
let updateRaf = 0;
let barRects = [];
let renderRows = [];
let dragState = null;
let dragPreviewMs = 0;
let suppressClick = false;

const windowLabel = computed(() => {
  const hit = WINDOWS.find((w) => w.key === filters.win);
  return hit ? hit.label : '全部'
});
const hasFilter = computed(() => filters.win !== '7d' || !!filters.prio || !!filters.status);
const windowRows = computed(() => statRows.value.filter((r) => r.kind === 'window'));
const priorityRows = computed(() => statRows.value.filter((r) => r.kind === 'priority'));
const overdueRows = computed(() => statRows.value.filter((r) => r.kind === 'overdue'));
const conflictPairs = computed(() => conflictRows.value.filter((r) => r.kind === 'pair'));
const conflictSummaryRow = computed(() => conflictRows.value.find((r) => r.kind === 'summary') || null);
const conflictSummary = computed(() => {
  const s = conflictSummaryRow.value;
  if (!s) return '口径：同一小时 ≥3 单'
  return '撞车段 ' + num(s.slot_cnt) + ' 个 · 冲突对 ' + num(s.pair_cnt) + ' 对'
});
const kpiCards = computed(() => [
  { key: 'task', label: '本窗口任务', value: stat.task_cnt === '' ? '—' : stat.task_cnt, unit: '单', color: '#1B5FA8', icon: Clock },
  { key: 'pending', label: '待领取', value: stat.pending_cnt === '' ? '—' : stat.pending_cnt, unit: '单', color: '#5B6B82', icon: Warning },
  { key: 'overdue', label: '超时', value: stat.overdue_cnt === '' ? '—' : stat.overdue_cnt, unit: '单', color: '#C24B4B', icon: WarningFilled },
  { key: 'conflict', label: '冲突对', value: stat.conflict_cnt === '' ? '—' : stat.conflict_cnt, unit: '对', color: '#D98A1F', icon: CircleCloseFilled }
]);
const axisLabel = computed(() => {
  if (!view.touched) return '按计划完成时间落轴'
  return fmtClock(view.min) + ' ~ ' + fmtClock(view.max)
});
const chartRows = computed(() => {
  let rows = ganttRows.value.slice();
  rows = rows.filter((r) => legendPri[r.task_priority] !== false);
  if (legendOverdue.value || legendConflict.value) {
    rows = rows.filter((r) => (legendOverdue.value && isOverdue(r)) || (legendConflict.value && isConflict(r)));
  }
  return rows
});

function windowCount(key) {
  const hit = windowRows.value.find((r) => r.prio_key === key);
  return hit ? num(hit.cnt) : 0
}
function priorityCount(p) {
  const hit = priorityRows.value.find((r) => r.prio_key === p);
  return hit ? num(hit.cnt) : 0
}
function isOverdue(row) {
  return num(row && row.overdue_flag) === 1
}
function isConflict(row) {
  return num(row && row.conflict_flag) === 1
}
function tagStyle(name) {
  const color = STATUS_COLOR[name] || '#5B6B82';
  return { color: color, borderColor: color, background: color + '14' }
}
function canClaim(row) {
  if (!row) return false
  if (row.status_name !== '待领取') return false
  if (row.receive_user && row.receive_user !== operatorName) return false
  return true
}
function claimReason(row) {
  if (!row) return ''
  if (row.status_name === '已完成') return '已完成，不可领取'
  if (row.status_name === '已退回') return '已退回，需重新派工'
  if (row.status_name === '作业中') return '已由 ' + (row.receive_user || '他人') + ' 领取'
  return '当前状态不可领取'
}
function rowClass({ row }) {
  const cls = [];
  if (!canClaim(row)) cls.push('is-locked');
  if (isOverdue(row)) cls.push('is-overdue');
  if (focusTaskId.value && String(row.id) === focusTaskId.value) cls.push('is-focus');
  return cls.join(' ')
}

async function fetchStat() {
  try {
    const res = await callService(API.stat, {
      window: filters.win, priority: filters.prio, userId: operatorId
    });
    statRows.value = res.rows;
    const head = res.rows.find((r) => r.kind === 'stat');
    if (head) {
      stat.task_cnt = head.task_cnt === null || head.task_cnt === undefined ? 0 : num(head.task_cnt);
      stat.pending_cnt = num(head.pending_cnt);
      stat.doing_cnt = num(head.doing_cnt);
      stat.overdue_cnt = num(head.overdue_cnt);
      stat.conflict_cnt = num(head.conflict_cnt);
      stat.stat_time = head.stat_time || '';
    }
  } catch (e) {
    stat.stat_time = '';
    ElMessage.warning('统计加载失败：' + e.message);
  }
}

async function fetchGantt() {
  ganttLoading.value = true;
  ganttError.value = '';
  try {
    const res = await callService(API.gantt, { window: filters.win, priority: filters.prio });
    ganttRows.value = res.rows;
    view.touched = false;
    await nextTick();
    renderGantt();
  } catch (e) {
    ganttRows.value = [];
    ganttError.value = e.message;
    if (chart) chart.clear();
  } finally {
    ganttLoading.value = false;
  }
}

async function fetchConflicts() {
  conflictLoading.value = true;
  conflictError.value = '';
  try {
    const res = await callService(API.conflicts, { window: filters.win, priority: filters.prio });
    conflictRows.value = res.rows;
  } catch (e) {
    conflictRows.value = [];
    conflictError.value = e.message;
  } finally {
    conflictLoading.value = false;
  }
}

async function fetchTasks(keepPage) {
  taskLoading.value = true;
  taskError.value = '';
  if (!keepPage) page.value = 1;
  try {
    const res = await callService(API.tasks, {
      window: filters.win, priority: filters.prio, status: filters.status,
      page: page.value, perPage: perPage
    });
    taskRows.value = res.rows;
    taskTotal.value = res.total;
  } catch (e) {
    taskRows.value = [];
    taskTotal.value = 0;
    taskError.value = e.message;
  } finally {
    taskLoading.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  await Promise.all([fetchStat(), fetchGantt(), fetchConflicts()]);
  await fetchTasks(true);
  refreshing.value = false;
}

function applyFilters() {
  view.touched = false;
  focusTaskId.value = '';
  focusPairKey.value = '';
  page.value = 1;
  writeUrl();
  refreshAll();
}
function pickWindow(key) {
  filters.win = key;
  applyFilters();
}
function pickPriority() {
  applyFilters();
}
function pickStatus() {
  page.value = 1;
  writeUrl();
  fetchTasks();
}
function clearFilter() {
  filters.win = '7d';
  filters.prio = '';
  filters.status = '';
  applyFilters();
}

function writeUrl() {
  try {
    const q = new URLSearchParams();
    q.set('win', filters.win);
    if (filters.prio) q.set('prio', filters.prio);
    if (filters.status) q.set('status', filters.status);
    if (page.value > 1) q.set('page', String(page.value));
    if (focusTaskId.value) q.set('task', focusTaskId.value);
    history.replaceState(null, '', location.pathname + '?' + q.toString());
  } catch (e) {
    /* 地址栏不可写时忽略 */
  }
}
function restoreFromUrl() {
  try {
    const q = new URLSearchParams(location.search || '');
    if (q.get('win') && WINDOWS.some((w) => w.key === q.get('win'))) filters.win = q.get('win');
    if (q.get('prio') && PRIORITIES.indexOf(q.get('prio')) >= 0) filters.prio = q.get('prio');
    if (q.get('status') && STATUSES.indexOf(q.get('status')) >= 0) filters.status = q.get('status');
    const p = Number(q.get('page'));
    if (p > 1) page.value = p;
    if (q.get('task')) focusTaskId.value = q.get('task');
    urlHint.value = q.toString() ? '已按地址栏参数复原' : '';
  } catch (e) {
    urlHint.value = '';
  }
}

function turnPage(p) {
  page.value = p;
  writeUrl();
  fetchTasks(true);
}
function onRowClick(row) {
  selectRow(row);
}
function selectRow(row) {
  if (!row) return
  focusTaskId.value = String(row.id);
  selectBar(String(row.id));
}
function selectBar(id) {
  if (!chart) return
  const idx = chartRows.value.findIndex((r) => String(r.id) === String(id));
  if (idx < 0) return
  chart.dispatchAction({ type: 'downplay' });
  chart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: idx });
  renderGantt();
}
function openDetail(row) {
  drawer.row = Object.assign({}, row);
  drawer.open = true;
}
async function locateTask(taskId) {
  focusTaskId.value = String(taskId);
  writeUrl();
  if (taskRows.value.some((r) => String(r.id) === String(taskId))) {
    scrollToList();
    selectBar(String(taskId));
    return
  }
  try {
    filters.status = '';
    const res = await callService(API.tasks, {
      window: filters.win, priority: filters.prio, status: '', page: 1, perPage: 200
    });
    const idx = res.rows.findIndex((r) => String(r.id) === String(taskId));
    if (idx < 0) {
      ElMessage.info('该任务不在当前窗口，已切到「全部」窗口再看');
      filters.win = 'all';
      await refreshAll();
      scrollToList();
      return
    }
    page.value = Math.floor(idx / PER_PAGE) + 1;
    writeUrl();
    await fetchTasks(true);
    scrollToList();
  } catch (e) {
    ElMessage.warning('定位失败：' + e.message);
  }
}
function focusPair(pair) {
  const key = pair.task_id_a + '-' + pair.task_id_b;
  focusPairKey.value = focusPairKey.value === key ? '' : key;
  if (focusPairKey.value) {
    focusTaskId.value = String(pair.task_id_a);
    focusPairIds.value = [String(pair.task_id_a), String(pair.task_id_b)];
    scrollToList();
  } else {
    focusTaskId.value = '';
    focusPairIds.value = [];
  }
  renderGantt();
}
function scrollToList() {
  if (scroller.value) {
    scroller.value.scrollTo({ top: scroller.value.scrollHeight, behavior: 'smooth' });
  }
}

async function askClaim(row) {
  if (!canClaim(row)) {
    ElMessage.warning(claimReason(row));
    return
  }
  try {
    await ElMessageBox.confirm(
      '任务号 ' + row.task_no + '，计划完成 ' + row.plan_finish_time + '，领取人将记为 ' + operatorName + '。确认领取？',
      '领取收货任务',
      { confirmButtonText: '确认领取', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  try {
    const res = await callService(API.claim, {
      taskId: String(row.id), userId: operatorId, userName: operatorName
    });
    if (affectedOf(res.data) === 0) {
      ElMessage.warning('已被他人领取或状态已变，已刷新列表');
    } else {
      ElMessage.success('已领取，任务进入作业中');
    }
    await refreshAll();
  } catch (e) {
    ElMessage.error('领取失败：' + e.message);
  }
}

async function askReschedule(row, targetMs) {
  const oldText = row.plan_finish_time;
  const newText = fmtClock(targetMs);
  if (Math.abs(targetMs - toMs(oldText)) < SNAP_MS) return
  if (targetMs <= Date.now()) {
    ElMessage.warning('不能改到早于当前时刻');
    return
  }
  const sameHour = ganttRows.value.filter(
    (r) => String(r.id) !== String(row.id) && String(r.plan_finish_time).slice(0, 13) === newText.slice(0, 13)
  ).length;
  const warn = sameHour >= 3 ? '（该时段已有 ' + sameHour + ' 单，服务端会拦截）' : '';
  try {
    await ElMessageBox.confirm(
      row.task_no + ' 计划完成：' + oldText + ' → ' + newText + warn + '。确认改期？',
      '甘特改期',
      { confirmButtonText: '确认改期', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    renderGantt();
    return
  }
  try {
    const res = await callService(API.reschedule, {
      taskId: String(row.id),
      planFinish: fmtFull(targetMs) + ':00',
      userId: operatorId
    });
    if (affectedOf(res.data) === 0) {
      ElMessage.warning('改期被拦截：目标时段已满 3 单或参数非法，条带已回弹');
    } else {
      ElMessage.success('已改期到 ' + newText);
    }
    await refreshAll();
  } catch (e) {
    ElMessage.error('改期失败：' + e.message);
    renderGantt();
  }
}

function toggleLegendPri(p) {
  legendPri[p] = !legendPri[p];
  renderGantt();
}
function toggleLegendFlag(kind) {
  if (kind === 'overdue') legendOverdue.value = !legendOverdue.value;
  else legendConflict.value = !legendConflict.value;
  renderGantt();
}

/* ---------------- 甘特渲染与拖拽 ---------------- */
function chartRange(rows) {
  const times = [];
  rows.forEach((r) => {
    const s = toMs(r.plan_start);
    const e = toMs(r.plan_end);
    if (!isNaN(s)) times.push(s);
    if (!isNaN(e)) times.push(e);
  });
  const now = Date.now();
  const min = Math.min.apply(null, times);
  const max = Math.max.apply(null, times);
  let lo = min - 60 * 60 * 1000;
  let hi = max + 60 * 60 * 1000;
  if (now > lo && now < hi) {
    lo = Math.min(lo, now - 30 * 60 * 1000);
    hi = Math.max(hi, now + 30 * 60 * 1000);
  }
  if (hi - lo < 2 * 60 * 60 * 1000) {
    hi = lo + 2 * 60 * 60 * 1000;
  }
  return { lo: lo, hi: hi, now: now }
}

function barRenderer(params, api) {
  const ci = api.value(0);
  const cs = params.coordSys;
  if (ci < 0) {
    const x = api.coord([api.value(1), 0])[0];
    return {
      type: 'line',
      shape: { x1: x, y1: cs.y, x2: x, y2: cs.y + cs.height },
      style: { stroke: '#C24B4B', lineWidth: 1, lineDash: [4, 4] },
      silent: true,
      z: 9
    }
  }
  const row = renderRows[ci] || {};
  const start = api.coord([api.value(1), ci]);
  const end = api.coord([api.value(2), ci]);
  const band = api.size([0, 1])[1];
  const h = Math.max(10, Math.min(18, band * 0.46));
  const w = Math.max(6, end[0] - start[0]);
  const fill = PRIO_COLOR[row.task_priority] || '#1B5FA8';
  const done = row.status_name === '已完成' || row.status_name === '已退回';
  const pairFocus = focusPairIds.value.indexOf(String(row.id)) >= 0;
  const stroke = pairFocus ? '#1B5FA8' : isOverdue(row) ? '#C24B4B' : isConflict(row) ? '#D98A1F' : fill;
  const rect = {
    x: start[0],
    y: start[1] - h / 2,
    width: w,
    height: h
  };
  barRects.push(Object.assign({ ci: ci, id: String(row.id) }, rect));
  const bar = {
    type: 'rect',
    shape: Object.assign({ r: 4 }, rect),
    style: {
      fill: fill,
      opacity: done ? 0.42 : 0.94,
      stroke: stroke,
      lineWidth: pairFocus ? 2 : isOverdue(row) || isConflict(row) ? 2 : 0,
      lineDash: pairFocus ? null : isConflict(row) ? [4, 2] : null
    },
    z: 4
  };
  if (!pairFocus) return bar
  return {
    type: 'group',
    children: [
      {
        type: 'rect',
        shape: { x: rect.x - 4, y: rect.y - 4, width: rect.width + 8, height: rect.height + 8, r: 7 },
        style: { fill: 'rgba(27,95,168,.16)', stroke: '#1B5FA8', lineWidth: 2 },
        z: 3
      },
      bar
    ],
    z: 4
  }
}

function renderGantt() {
  if (!chart) return
  const rows = chartRows.value;
  renderRows = rows;
  barRects = [];
  if (!rows.length) {
    chart.clear();
    return
  }
  const range = chartRange(rows);
  let lo = range.lo;
  let hi = range.hi;
  if (view.touched && view.max > view.min) {
    lo = view.min;
    hi = view.max;
  } else {
    view.min = lo;
    view.max = hi;
  }
  const targetH = Math.max(300, Math.min(430, rows.length * 30 + 56));
  if (chartEl.value) {
    chartEl.value.style.height = targetH + 'px';
    chartHeight.value = targetH;
    chart.resize();
  }
  const cats = rows.map((r) => shortNo(r.task_no));
  const data = rows.map((r, i) => {
    let endMs = toMs(r.plan_end);
    const dragging = !!(dragState && dragState.row && dragState.mode === 'bar');
    if (dragging && String(dragState.row.id) === String(r.id) && dragPreviewMs) endMs = dragPreviewMs;
    const startMs = dragging && dragPreviewMs && String(dragState.row.id) === String(r.id)
      ? endMs - (toMs(r.plan_end) - toMs(r.plan_start))
      : toMs(r.plan_start);
    return [i, startMs, endMs]
  });
  const inRange = range.now >= lo && range.now <= hi;
  if (inRange) data.push([-1, range.now, range.now]);
  chart.setOption(
    {
      animation: false,
      grid: { left: 74, right: 24, top: 14, bottom: 30 },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(6,18,42,.86)',
        borderWidth: 0,
        textStyle: { color: '#fff', fontSize: 12 },
        formatter: (p) => {
          if (!p || p.dataIndex === undefined) return ''
          const row = rows[p.dataIndex];
          if (!row) return ''
          return [
            '<b>' + row.task_no + '</b> · ' + row.task_priority + '优先级',
            '计划完成：' + row.plan_finish_time,
            '状态：' + (row.status_name || '—') + '　领取人：' + (row.receive_user || '—'),
            '入库单：' + (row.inbound_no || '未关联'),
            isOverdue(row) ? '已逾期，请优先处理' : '',
            isConflict(row) ? '该时段撞车（同一小时 ≥3 单）' : ''
          ].filter(Boolean).join('<br/>')
        }
      },
      xAxis: {
        type: 'time',
        min: lo,
        max: hi,
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        splitLine: { show: true, lineStyle: { color: '#F0F5FC' } },
        axisLabel: {
          color: '#5B6B82',
          fontSize: 11,
          hideOverlap: true,
          formatter: (v) => fmtClock(v)
        }
      },
      yAxis: {
        type: 'category',
        data: cats,
        inverse: true,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#06122A', fontSize: 12, margin: 10 }
      },
      series: [
        {
          type: 'custom',
          renderItem: barRenderer,
          encode: { x: [1, 2], y: 0 },
          data: data,
          emphasis: { disabled: true }
        }
      ]
    },
    true
  );
}

function bindZr() {
  const zr = chart.getZr();
  zr.on('mousedown', onZrDown);
  zr.on('mousemove', onZrMove);
  zr.on('mouseup', onZrUp);
  zr.on('dblclick', onZrDblClick);
  zr.on('globalout', () => {
    if (dragState) onZrUp();
  });
  chart.on('click', (p) => {
    if (suppressClick) return
    const row = chartRows.value[p.dataIndex];
    if (row) selectRow(row);
  });
}

function hitBar(x, y) {
  for (let i = 0; i < barRects.length; i++) {
    const r = barRects[i];
    if (x >= r.x - 4 && x <= r.x + r.width + 4 && y >= r.y - 6 && y <= r.y + r.height + 6) return r
  }
  return null
}

function onZrDown(e) {
  if (!chart) return
  const hit = hitBar(e.offsetX, e.offsetY);
  suppressClick = false;
  if (hit) {
    const row = chartRows.value[hit.ci];
    if (!row) return
    dragState = { mode: 'bar', row: row, startX: e.offsetX, moved: false, originEnd: toMs(row.plan_end) };
    dragPreviewMs = 0;
    chart.getZr().setCursorStyle('grabbing');
  } else {
    dragState = { mode: 'pan', startX: e.offsetX, moved: false, baseMin: view.min, baseMax: view.max };
  }
}

function pixelsPerMs() {
  if (!chart) return 0
  const w = chart.getWidth() - 98;
  const span = view.max - view.min;
  return span > 0 ? w / span : 0
}

function onZrMove(e) {
  if (!chart) return
  if (!dragState) {
    chart.getZr().setCursorStyle(hitBar(e.offsetX, e.offsetY) ? 'grab' : 'default');
    return
  }
  const dx = e.offsetX - dragState.startX;
  if (Math.abs(dx) <= 3) return
  dragState.moved = true;
  if (dragState.mode === 'bar') {
    const ppm = pixelsPerMs();
    if (!ppm) return
    const raw = dragState.originEnd + dx / ppm;
    dragPreviewMs = Math.round(raw / SNAP_MS) * SNAP_MS;
    if (dragPreviewMs < Date.now()) dragPreviewMs = Math.ceil(Date.now() / SNAP_MS) * SNAP_MS;
    if (updateRaf) return
    updateRaf = requestAnimationFrame(() => {
      updateRaf = 0;
      renderGantt();
    });
  } else {
    const span = dragState.baseMax - dragState.baseMin;
    const w = chart.getWidth() - 98;
    const shift = (-dx / (w || 1)) * span;
    view.touched = true;
    view.min = dragState.baseMin + shift;
    view.max = dragState.baseMax + shift;
    if (updateRaf) return
    updateRaf = requestAnimationFrame(() => {
      updateRaf = 0;
      renderGantt();
    });
  }
}

function onZrUp() {
  if (!dragState) return
  const state = dragState;
  dragState = null;
  if (updateRaf) {
    cancelAnimationFrame(updateRaf);
    updateRaf = 0;
  }
  chart.getZr().setCursorStyle('default');
  if (!state.moved) return
  suppressClick = true;
  if (state.mode === 'bar' && dragPreviewMs) {
    const target = dragPreviewMs;
    dragPreviewMs = 0;
    renderGantt();
    askReschedule(state.row, target);
  } else {
    renderGantt();
  }
}

function onZrDblClick(e) {
  const hit = hitBar(e.offsetX, e.offsetY);
  if (!hit) return
  const row = chartRows.value[hit.ci];
  if (row) openDetail(row);
}

function onResize() {
  if (chart) {
    chart.resize();
    renderGantt();
  }
}

onMounted(async () => {
  restoreFromUrl();
  if (focusTaskId.value) page.value = page.value || 1;
  chart = echarts.init(chartEl.value);
  bindZr();
  window.addEventListener('resize', onResize);
  await refreshAll();
  if (focusTaskId.value) {
    selectBar(focusTaskId.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (chart) {
    chart.dispose();
    chart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[9] || (_cache[9] = createElementVNode("h2", { class: "sd-head__title" }, "我的收货任务", -1)),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "sd-head__scope" }, "收货验收 · 甘特排程", -1)),
          createElementVNode("span", _hoisted_5, "窗口 " + toDisplayString(windowLabel.value), 1),
          createElementVNode("span", _hoisted_6, "优先级 " + toDisplayString(filters.prio || '全部'), 1)
        ]),
        _cache[13] || (_cache[13] = createElementVNode("p", { class: "sd-head__sub" }, "M22 收货任务 · 甘特按计划完成时间落轴 · 领取与改期写回任务单", -1)),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", null, "登录人 " + toDisplayString(unref(operatorName)), 1),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "sd-head__dot" }, null, -1)),
          createElementVNode("span", null, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1),
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "sd-head__dot" }, null, -1)),
          createElementVNode("span", null, "本窗口 " + toDisplayString(stat.task_cnt === '' || stat.task_cnt === undefined ? '—' : stat.task_cnt) + " 单", 1),
          (urlHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(urlHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("article", {
            key: k.key,
            class: "sd-kpi",
            style: normalizeStyle({ '--k-color': k.color })
          }, [
            createElementVNode("span", _hoisted_10, [
              (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
            ]),
            createElementVNode("div", _hoisted_11, [
              createElementVNode("span", _hoisted_12, toDisplayString(k.label), 1),
              createElementVNode("div", _hoisted_13, [
                createElementVNode("b", _hoisted_14, toDisplayString(k.value), 1),
                createElementVNode("em", _hoisted_15, toDisplayString(k.unit), 1)
              ])
            ])
          ], 4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_16, [
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", {
      ref_key: "scroller",
      ref: scroller,
      class: "sd-body"
    }, [
      createElementVNode("section", _hoisted_17, [
        createVNode(_component_el_radio_group, {
          modelValue: filters.win,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.win) = $event)),
          size: "small",
          onChange: _cache[1] || (_cache[1] = $event => (pickWindow(filters.win)))
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(WINDOWS, (w) => {
              return createVNode(_component_el_radio_button, {
                key: w.key,
                label: w.key
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(w.label) + " · " + toDisplayString(windowCount(w.key)), 1)
                ]),
                _: 2
              }, 1032, ["label"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: filters.prio,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.prio) = $event)),
          size: "small",
          placeholder: "优先级 · 全部",
          style: {"width":"150px"},
          onChange: pickPriority
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "优先级 · 全部",
              value: ""
            }),
            (openBlock(), createElementBlock(Fragment, null, renderList(PRIORITIES, (p) => {
              return createVNode(_component_el_option, {
                key: p,
                label: `优先级 · ${p}（${priorityCount(p)}）`,
                value: p
              }, null, 8, ["label", "value"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: filters.status,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.status) = $event)),
          size: "small",
          placeholder: "状态 · 全部",
          style: {"width":"132px"},
          onChange: pickStatus
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "状态 · 全部",
              value: ""
            }),
            (openBlock(), createElementBlock(Fragment, null, renderList(STATUSES, (s) => {
              return createVNode(_component_el_option, {
                key: s,
                label: s,
                value: s
              }, null, 8, ["label", "value"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        (hasFilter.value)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "small",
              text: "",
              onClick: clearFilter
            }, {
              default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                createTextVNode("清除筛选", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "sd-filter__hint" }, "切窗或换优先级清空选中并回第 1 页；超时与撞车由服务端按 NOW() 计算", -1))
      ]),
      (overdueRows.value.length)
        ? (openBlock(), createElementBlock("section", _hoisted_18, [
            createElementVNode("span", _hoisted_19, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(WarningFilled))
                ]),
                _: 1
              }),
              createTextVNode(" 逾期 " + toDisplayString(overdueRows.value.length) + " 单 ", 1)
            ]),
            createElementVNode("div", _hoisted_20, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(overdueRows.value, (r) => {
                return (openBlock(), createElementBlock("button", {
                  key: r.task_id,
                  type: "button",
                  class: normalizeClass(["sd-overtime__chip", { 'is-on': focusTaskId.value === String(r.task_id) }]),
                  onClick: $event => (locateTask(r.task_id))
                }, toDisplayString(r.task_no) + " · 逾期 " + toDisplayString(r.late_minutes) + " 分钟 ", 11, _hoisted_21))
              }), 128))
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_22, [
        createElementVNode("div", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            _cache[17] || (_cache[17] = createTextVNode(" 排程甘特 ", -1)),
            createElementVNode("em", null, "共 " + toDisplayString(ganttRows.value.length) + " 条 · " + toDisplayString(axisLabel.value), 1)
          ]),
          createElementVNode("div", _hoisted_25, [
            (openBlock(), createElementBlock(Fragment, null, renderList(PRIORITIES, (p) => {
              return createElementVNode("button", {
                key: p,
                type: "button",
                class: normalizeClass(["sd-legend__item", { 'is-off': !legendPri[p] }]),
                onClick: $event => (toggleLegendPri(p))
              }, [
                createElementVNode("i", {
                  style: normalizeStyle({ background: PRIO_COLOR[p] })
                }, null, 4),
                createTextVNode(toDisplayString(p), 1)
              ], 10, _hoisted_26)
            }), 64)),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["sd-legend__item sd-legend__item--flag", { 'is-off': !legendOverdue.value }]),
              onClick: _cache[4] || (_cache[4] = $event => (toggleLegendFlag('overdue')))
            }, [...(_cache[18] || (_cache[18] = [
              createElementVNode("i", { class: "is-overdue" }, null, -1),
              createTextVNode("只看超时 ", -1)
            ]))], 2),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["sd-legend__item sd-legend__item--flag", { 'is-off': !legendConflict.value }]),
              onClick: _cache[5] || (_cache[5] = $event => (toggleLegendFlag('conflict')))
            }, [...(_cache[19] || (_cache[19] = [
              createElementVNode("i", { class: "is-conflict" }, null, -1),
              createTextVNode("只看撞车 ", -1)
            ]))], 2),
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "sd-legend__today" }, [
              createElementVNode("i"),
              createTextVNode("今日线")
            ], -1))
          ])
        ]),
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", {
            ref_key: "chartEl",
            ref: chartEl,
            class: "sd-gantt__chart"
          }, null, 512),
          (ganttLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_28, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                  return createElementVNode("span", {
                    key: i,
                    class: "sd-skeleton",
                    style: normalizeStyle({ width: 40 + i * 9 + '%' })
                  }, null, 4)
                }), 64))
              ]))
            : (ganttError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_29, [
                  createVNode(_component_el_icon, { class: "sd-state__icon is-error" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCloseFilled))
                    ]),
                    _: 1
                  }),
                  _cache[22] || (_cache[22] = createElementVNode("p", { class: "sd-state__main" }, "甘特加载失败", -1)),
                  createElementVNode("p", _hoisted_30, toDisplayString(ganttError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: fetchGantt
                  }, {
                    default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!ganttRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    createVNode(_component_el_icon, { class: "sd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Calendar))
                      ]),
                      _: 1
                    }),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "sd-state__main" }, "本窗口无收货任务", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", { class: "sd-state__sub" }, "今日/本周都没有计划完成的收货单", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      plain: "",
                      onClick: _cache[6] || (_cache[6] = $event => (pickWindow('all')))
                    }, {
                      default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                        createTextVNode("切全部窗口", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true)
        ]),
        _cache[26] || (_cache[26] = createElementVNode("p", { class: "sd-gantt__tip" }, " 按住条带左右拖动可改计划完成时间（15 分钟吸附）；单击选中、双击看详情；空白处拖动平移视窗。 ", -1))
      ]),
      createElementVNode("section", _hoisted_32, [
        createElementVNode("div", _hoisted_33, [
          createElementVNode("div", _hoisted_34, [
            _cache[27] || (_cache[27] = createTextVNode(" 卸货撞车清单 ", -1)),
            createElementVNode("em", null, toDisplayString(conflictSummary.value), 1)
          ]),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            onClick: _cache[7] || (_cache[7] = $event => (conflictOpen.value = !conflictOpen.value))
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(conflictOpen.value ? '收起' : '展开') + "（" + toDisplayString(conflictPairs.value.length) + " 对） ", 1)
            ]),
            _: 1
          })
        ]),
        withDirectives(createElementVNode("div", _hoisted_35, [
          (conflictLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[28] || (_cache[28] = [
                createElementVNode("span", {
                  class: "sd-skeleton",
                  style: {"width":"70%"}
                }, null, -1),
                createElementVNode("span", {
                  class: "sd-skeleton",
                  style: {"width":"55%"}
                }, null, -1)
              ]))]))
            : (conflictError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  createElementVNode("span", _hoisted_38, "冲突计算失败：" + toDisplayString(conflictError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: fetchConflicts
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!conflictPairs.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_39, [...(_cache[30] || (_cache[30] = [
                    createElementVNode("span", { class: "sd-state__main" }, "本窗口无卸货撞车", -1),
                    createElementVNode("span", { class: "sd-state__sub" }, "口径：同一小时 ≥3 单才算撞车，段内两两成对，清单行数=冲突对数", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_40, [
                    _cache[31] || (_cache[31] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "时段"),
                        createElementVNode("th", null, "任务 A"),
                        createElementVNode("th", null, "任务 B"),
                        createElementVNode("th", { class: "is-num" }, "该段单数")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(conflictPairs.value, (p) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: p.task_id_a + '-' + p.task_id_b,
                          class: normalizeClass({ 'is-on': focusPairKey.value === p.task_id_a + '-' + p.task_id_b }),
                          onClick: $event => (focusPair(p))
                        }, [
                          createElementVNode("td", _hoisted_42, toDisplayString(p.slot_key), 1),
                          createElementVNode("td", null, toDisplayString(p.task_no_a), 1),
                          createElementVNode("td", null, toDisplayString(p.task_no_b), 1),
                          createElementVNode("td", _hoisted_43, toDisplayString(p.task_cnt), 1)
                        ], 10, _hoisted_41))
                      }), 128))
                    ])
                  ]))
        ], 512), [
          [vShow, conflictOpen.value]
        ])
      ]),
      createElementVNode("section", _hoisted_44, [
        createElementVNode("div", _hoisted_45, [
          createElementVNode("div", _hoisted_46, [
            _cache[32] || (_cache[32] = createTextVNode(" 收货任务表 ", -1)),
            createElementVNode("em", null, "共 " + toDisplayString(taskTotal.value) + " 单 · 计划完成升序", 1)
          ]),
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "sd-list__hint" }, "他人已领、已完成、已退回的行置灰不可领取", -1))
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: taskRows.value,
          size: "small",
          "row-class-name": rowClass,
          "empty-text": "本窗口无收货任务",
          onRowClick: onRowClick
        }, {
          empty: withCtx(() => [
            createElementVNode("div", _hoisted_51, [
              _cache[35] || (_cache[35] = createElementVNode("p", null, "本窗口无收货任务", -1)),
              createVNode(_component_el_button, {
                size: "small",
                onClick: clearFilter
              }, {
                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                  createTextVNode("清除筛选", -1)
                ]))]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "task_no",
              label: "任务号",
              "min-width": "128",
              "show-overflow-tooltip": ""
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: "sd-link",
                  onClick: withModifiers($event => (selectRow(row)), ["stop"])
                }, toDisplayString(row.task_no), 9, _hoisted_47)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "优先级",
              width: "84",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: "sd-prio",
                  style: normalizeStyle({ color: PRIO_COLOR[row.task_priority] })
                }, [
                  createElementVNode("i", {
                    class: "sd-prio__dot",
                    style: normalizeStyle({ background: PRIO_COLOR[row.task_priority] })
                  }, null, 4),
                  createTextVNode(" " + toDisplayString(row.task_priority), 1)
                ], 4)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "关联入库单",
              "min-width": "130",
              "show-overflow-tooltip": ""
            }, {
              default: withCtx(({ row }) => [
                (row.inbound_no)
                  ? (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(row.inbound_no), 1))
                  : (openBlock(), createElementBlock("span", _hoisted_49, "未关联"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "plan_finish_time",
              label: "计划完成",
              width: "146",
              sortable: ""
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass({ 'sd-danger-text': isOverdue(row) })
                }, toDisplayString(row.plan_finish_time), 3),
                (isOverdue(row))
                  ? (openBlock(), createElementBlock("em", _hoisted_50, "逾期 " + toDisplayString(row.late_minutes) + "′", 1))
                  : createCommentVNode("", true)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "状态",
              width: "94",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  effect: "plain",
                  style: normalizeStyle(tagStyle(row.status_name))
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status_name || '—'), 1)
                  ]),
                  _: 2
                }, 1032, ["style"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "receive_user",
              label: "领取人",
              width: "96"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass({ 'sd-muted': !row.receive_user })
                }, toDisplayString(row.receive_user || '—'), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "152",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  disabled: !canClaim(row),
                  onClick: withModifiers($event => (askClaim(row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                    createTextVNode(" 领取 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                (!canClaim(row))
                  ? (openBlock(), createBlock(_component_el_tooltip, {
                      key: 0,
                      content: claimReason(row),
                      placement: "top"
                    }, {
                      default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                        createElementVNode("span", { class: "sd-tip" }, "?", -1)
                      ]))]),
                      _: 1
                    }, 8, ["content"]))
                  : createCommentVNode("", true),
                createVNode(_component_el_button, {
                  size: "small",
                  text: "",
                  onClick: withModifiers($event => (openDetail(row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                    createTextVNode("详情", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, taskLoading.value]
        ]),
        createElementVNode("div", _hoisted_52, [
          createVNode(_component_el_pagination, {
            background: "",
            layout: "total, prev, pager, next",
            total: taskTotal.value,
            "page-size": unref(perPage),
            "current-page": page.value,
            onCurrentChange: turnPage
          }, null, 8, ["total", "page-size", "current-page"])
        ]),
        (taskError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_53, [
              createElementVNode("span", null, "任务表加载失败：" + toDisplayString(taskError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: fetchTasks
              }, {
                default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ])
    ], 512),
    createVNode(_component_el_drawer, {
      modelValue: drawer.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((drawer.open) = $event)),
      title: "收货任务详情",
      size: "420px",
      "destroy-on-close": true
    }, {
      default: withCtx(() => [
        (drawer.row)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 1,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "任务号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.task_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "优先级" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.task_priority), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "关联入库单" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.inbound_no || '未关联'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "计划完成" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.plan_finish_time), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "实际完成" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.actual_finish_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "任务状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.status_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "领取人" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(drawer.row.receive_user || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "逾期分钟" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(isOverdue(drawer.row) ? drawer.row.late_minutes : 0), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[40] || (_cache[40] = createElementVNode("p", { class: "sd-drawer__hint" }, "只读详情；领取与改期在任务表与甘特上操作，本页不写其它字段。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0c3dc765"]]);

export { Page, Page as default };
