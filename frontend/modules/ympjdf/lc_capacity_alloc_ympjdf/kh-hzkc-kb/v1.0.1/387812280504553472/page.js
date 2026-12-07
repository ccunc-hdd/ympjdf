const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, createStaticVNode, toDisplayString, createTextVNode, Fragment, createCommentVNode, unref, createVNode, withCtx, renderList, createBlock, resolveDynamicComponent, withModifiers, withDirectives, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "hz-head" };
const _hoisted_2 = { class: "hz-head__main" };
const _hoisted_3 = { class: "hz-chips" };
const _hoisted_4 = { class: "chip is-active" };
const _hoisted_5 = { class: "chip is-mute" };
const _hoisted_6 = {
  key: 0,
  class: "chip is-focus"
};
const _hoisted_7 = {
  key: 1,
  class: "chip is-warn"
};
const _hoisted_8 = {
  key: 2,
  class: "chip is-warn"
};
const _hoisted_9 = {
  key: 3,
  class: "chip is-warn"
};
const _hoisted_10 = { class: "hz-head__ops" };
const _hoisted_11 = { class: "hz-head__user" };
const _hoisted_12 = { class: "hz-body" };
const _hoisted_13 = { class: "hz-win" };
const _hoisted_14 = { class: "hz-win__left" };
const _hoisted_15 = { class: "hz-win__right" };
const _hoisted_16 = { class: "hz-win__now" };
const _hoisted_17 = { class: "hz-kpi" };
const _hoisted_18 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_19 = ["title", "onClick"];
const _hoisted_20 = { class: "kpi-card__top" };
const _hoisted_21 = { class: "kpi-card__label" };
const _hoisted_22 = { class: "kpi-card__num" };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = { class: "kpi-card__foot" };
const _hoisted_25 = {
  key: 0,
  class: "kpi-card__skeleton"
};
const _hoisted_26 = { class: "hz-fit" };
const _hoisted_27 = { class: "hz-grid" };
const _hoisted_28 = { class: "hz-blk hz-trend" };
const _hoisted_29 = { class: "blk-body" };
const _hoisted_30 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_31 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_32 = { class: "hz-blk hz-alerts" };
const _hoisted_33 = { class: "blk-head" };
const _hoisted_34 = { class: "blk-head__count" };
const _hoisted_35 = { class: "alert-tabs" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_38 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_39 = {
  key: 2,
  class: "alert-list"
};
const _hoisted_40 = ["onClick"];
const _hoisted_41 = { class: "alert-row__main" };
const _hoisted_42 = { class: "alert-row__title" };
const _hoisted_43 = { class: "alert-row__meta" };
const _hoisted_44 = { class: "alert-row__qty" };
const _hoisted_45 = { class: "alert-row__tag" };
const _hoisted_46 = { class: "hz-blk hz-matrix" };
const _hoisted_47 = { class: "blk-head" };
const _hoisted_48 = { class: "blk-head__ops" };
const _hoisted_49 = { class: "blk-body" };
const _hoisted_50 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_51 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_52 = {
  key: 2,
  class: "matrix"
};
const _hoisted_53 = { class: "matrix__row matrix__row--head" };
const _hoisted_54 = { class: "matrix__corner" };
const _hoisted_55 = ["title", "onClick"];
const _hoisted_56 = ["disabled", "onClick"];
const _hoisted_57 = { class: "matrix__sum" };
const _hoisted_58 = { class: "matrix__legend" };
const _hoisted_59 = { class: "matrix__hint" };
const _hoisted_60 = { class: "hz-blk hz-queue" };
const _hoisted_61 = { class: "blk-head" };
const _hoisted_62 = { class: "blk-head__count" };
const _hoisted_63 = { class: "blk-body" };
const _hoisted_64 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_65 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_66 = { class: "q-num is-warn" };
const _hoisted_67 = { class: "q-num is-danger" };
const _hoisted_68 = { class: "drawer-body" };
const _hoisted_69 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_70 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_71 = { class: "drawer-sum" };
const _hoisted_72 = { class: "drawer-foot" };
const CELL_PER_PAGE = 10;
const REFRESH_MS = 60000;
const TICK_MS = 6000;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, FullScreen, CircleClose, Link, Box, Van, Warning, Tickets, Bell, Clock, Lock
 } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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
  metrics: '/api/lc/data-service/kh_hzkc_kb_metrics',
  trend: '/api/lc/data-service/kh_hzkc_kb_trend',
  alerts: '/api/lc/data-service/kh_hzkc_kb_alerts',
  matrix: '/api/lc/data-service/kh_hzkc_kb_matrix',
  cell: '/api/lc/data-service/kh_hzkc_kb_cell',
  queue: '/api/lc/data-service/kh_hzkc_kb_queue'
};

const WIN_OPTIONS = [
  { key: '7', label: '7 天' },
  { key: '30', label: '30 天' },
  { key: '90', label: '90 天' }
];
const ALERT_TABS = [
  { key: '', label: '全部' },
  { key: 'near', label: '临期' },
  { key: 'overcap', label: '超合同库容' },
  { key: 'late', label: '在途超时' }
];
const MATRIX_STATUS = [
  { id: '387698349102469120', name: '在库' },
  { id: '387698349136023552', name: '锁定' },
  { id: '387698349161189376', name: '冻结' }
];
const pageEl = ref(null);
const trendEl = ref(null);
const preset = ref('30');
const winTo = ref(isoAddDays(30));
const dataTime = ref('');
const todayLabel = ref(formatCn(todayIso()));
const focusOwner = ref('');
const focusBatch = ref('');
const alertType = ref('');
const alerts = ref([]);
const alertTotal = ref(0);
const alertCounts = reactive({ near: 0, overcap: 0, late: 0 });
const selectedAlert = ref('');
const dim = ref('zone');
const matrixCells = ref([]);
const queueRows = ref([]);
const drawerOpen = ref(false);
const drawerRow = ref(null);
const drawerCol = ref(null);
const cellRows = ref([]);
const cellTotal = ref(0);
const cellPage = ref(1);
const cellPerPage = ref(CELL_PER_PAGE);
const cellQty = ref(0);
const cellAvailable = ref(0);
const refreshing = ref(false);
const jumping = ref('');
const focusMode = ref(false);
const routeHint = ref('');
const restoredHint = ref('');
const lastTrendAt = ref('');
const trendRows = ref([]);

const kpi = reactive({
  stock_qty: 0,
  available_qty: 0,
  batch_cnt: 0,
  owner_cnt: 0,
  zone_cnt: 0,
  expired_cnt: 0,
  expired_qty: 0,
  window_expire_cnt: 0,
  near_cnt: 0,
  intransit_cnt: 0,
  intransit_qty: 0
});

const loading = reactive({ metrics: false, trend: false, alerts: false, matrix: false, queue: false, cell: false });
const errors = reactive({ metrics: '', trend: '', alerts: '', matrix: '', queue: '', cell: '' });
const loadState = reactive({ metrics: 'idle', trend: 'idle', alerts: 'idle', matrix: 'idle', queue: 'idle', cell: 'idle' });
const seq = { metrics: 0, trend: 0, alerts: 0, matrix: 0, queue: 0, cell: 0 };

let trendChart = null;
let refreshTimer = null;
let tickTimer = null;
let tickIndex = 0;
let lastRefreshAt = 0;
let zoomSilent = false;
let winTimer = null;

let router = null;
try {
  router = useRouter();
} catch (e) {
  router = null;
}

function readOperator() {
  const empty = { id: '', name: '当前用户' };
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (u && (u.userInfo || u.info)) || {};
    const name = info.nickName || info.userName || info.username || (u && u.nickName) || '当前用户';
    return { name: name }
  } catch (e) {
    return empty
  }
}
const operatorInfo = readOperator();
const operatorName = operatorInfo.name;

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function todayIso() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function isoAddDays(days, base) {
  const d = new Date();
  d.setDate(d.getDate() + Number(days));
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function formatCn(iso) {
  if (!iso) return '—'
  const parts = String(iso).split('-');
  return parts.length === 3 ? parts[1] + '-' + parts[2] : iso
}
function fmtNum(v) {
  const n = Number(v);
  return isNaN(n) ? '0' : n.toLocaleString('zh-CN')
}
function daysBetween(a, b) {
  const t1 = new Date(a + 'T00:00:00').getTime();
  const t2 = new Date(b + 'T00:00:00').getTime();
  return Math.round((t2 - t1) / 86400000)
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  return data && Array.isArray(data.rows) ? data.rows : []
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const d = res.data || {};
  const rows = rowsOf(d);
  return { rows: rows, total: d && d.total !== undefined ? Number(d.total) : rows.length }
}

const winToLabel = computed(function () {
  return winTo.value ? formatCn(winTo.value) : '—'
});
const winDays = computed(function () {
  return Math.max(7, daysBetween(todayIso(), winTo.value))
});
const queueIntransit = computed(function () {
  return queueRows.value.reduce(function (s, r) { return s + Number(r.intransit_cnt || 0) }, 0)
});
const alertEmptyText = computed(function () {
  if (alertType.value === 'overcap') return '本窗口没有超合同库容告警（M01 额度与 M09 货主命名体系不一致，按名归并后无同名额度）'
  if (alertType.value === 'late') return '本窗口没有在途超时未签收（M16 到货计划均在当前之后）'
  return '本窗口没有此类告警'
});

const kpiCards = computed(function () {
  return [
    {
      key: 'stock', label: '在库量', tone: 'ok', icon: Box, value: fmtNum(kpi.stock_qty), unit: ' 件',
      foot: '批次 ' + kpi.batch_cnt + ' · 货主 ' + kpi.owner_cnt + ' · 库区 ' + kpi.zone_cnt,
      tip: '当前快照：M09 在库合计（不随观察窗变化）'
    },
    {
      key: 'available', label: '可用量', tone: 'info', icon: Tickets, value: fmtNum(kpi.available_qty), unit: ' 件',
      foot: '锁定/冻结 ' + fmtNum(Math.max(0, Number(kpi.stock_qty) - Number(kpi.available_qty))) + ' 件',
      tip: '当前快照：可用量合计'
    },
    {
      key: 'intransit', label: '在途', tone: 'info', icon: Van, value: fmtNum(kpi.intransit_cnt), unit: ' 单',
      foot: fmtNum(kpi.intransit_qty) + ' 件 · 已审核/拣货中',
      tip: '窗口口径：M14 在途单（计划出库日 ≤ 窗口末）',
      jump: function () { scrollTo('.hz-queue'); }
    },
    {
      key: 'near', label: '临期批次', tone: 'danger', icon: Warning, value: fmtNum(kpi.near_cnt), unit: ' 批',
      foot: '超期 ' + kpi.expired_cnt + ' · 窗内 ' + kpi.window_expire_cnt,
      tip: '窗口口径：已超期批次始终计入',
      jump: function () { onAlertType('near'); }
    }
  ]
});

const matrixRows = computed(function () {
  const map = {};
  const order = [];
  matrixCells.value.forEach(function (c) {
    if (!map[c.row_key]) {
      map[c.row_key] = { key: c.row_key, label: c.row_label, cnt: 0, qty: 0 };
      order.push(c.row_key);
    }
    map[c.row_key].cnt += Number(c.batch_cnt || 0);
    map[c.row_key].qty += Number(c.stock_qty || 0);
  });
  return order.map(function (k) { return map[k] })
});
const matrixCols = computed(function () {
  const seen = {};
  const out = [];
  matrixCells.value.forEach(function (c) {
    if (c.status_id && !seen[c.status_id]) {
      seen[c.status_id] = 1;
      out.push({ id: c.status_id, name: c.status_name || '未登记' });
    }
  });
  if (!out.length) return MATRIX_STATUS
  return MATRIX_STATUS.filter(function (m) { return seen[m.id] }).concat(
    out.filter(function (o) { return !MATRIX_STATUS.some(function (m) { return m.id === o.id }) })
  )
});
const drawerTitle = computed(function () {
  const r = drawerRow.value;
  const c = drawerCol.value;
  if (!r || !c) return '格内批次清单'
  return r.label + ' · ' + c.name + '（' + cellTotal.value + ' 批）'
});
const tickRows = computed(function () {
  const list = alerts.value;
  if (list.length <= 1) return list
  const start = tickIndex % list.length;
  return list.slice(start).concat(list.slice(0, start))
});

function cellOf(rowKey, statusId) {
  const hit = matrixCells.value.find(function (c) { return c.row_key === rowKey && c.status_id === statusId });
  return { cnt: hit ? Number(hit.batch_cnt || 0) : 0, qty: hit ? Number(hit.stock_qty || 0) : 0 }
}
function cellTone(cell) {
  if (!cell.cnt) return 'is-s0'
  if (cell.qty >= 10000) return 'is-s3'
  if (cell.qty >= 1000) return 'is-s2'
  return 'is-s1'
}
function isCellOn(rowKey, statusId) {
  return !!(drawerRow.value && drawerCol.value && drawerRow.value.key === rowKey &&
    drawerCol.value.id === statusId && drawerOpen.value)
}
function alertTone(row) {
  if (row.alert_type === 'overcap') return 'is-danger'
  if (row.alert_type === 'late') return 'is-danger'
  return Number(row.days_left) < 0 ? 'is-danger' : 'is-warn'
}
function riskTone(level) {
  if (level === '高') return 'danger'
  if (level === '中') return 'warn'
  return 'ok'
}
function queueRowClass(args) {
  const row = args && args.row ? args.row : args;
  return row && focusOwner.value && row.owner_name === focusOwner.value ? 'is-focused' : ''
}

function setState(key, value) {
  loadState[key] = value;
  loading[key] = value === 'loading';
}

async function loadMetrics() {
  const my = ++seq.metrics;
  setState('metrics', 'loading');
  errors.metrics = '';
  try {
    const out = await callService(API.metrics, { winTo: winTo.value, owner: focusOwner.value });
    if (my !== seq.metrics) return
    const row = out.rows[0] || {};
    Object.keys(kpi).forEach(function (k) { kpi[k] = row[k] !== undefined && row[k] !== null ? row[k] : 0; });
    dataTime.value = row.stat_time || '';
    alertCounts.near = Number(kpi.near_cnt || 0);
    setState('metrics', 'done');
  } catch (e) {
    if (my !== seq.metrics) return
    errors.metrics = String(e.message || e);
    setState('metrics', 'error');
  }
}

async function loadTrend() {
  const my = ++seq.trend;
  setState('trend', 'loading');
  errors.trend = '';
  try {
    const out = await callService(API.trend, { owner: focusOwner.value });
    if (my !== seq.trend) return
    trendRows.value = out.rows;
    lastTrendAt.value = out.rows.length ? formatCn(out.rows[out.rows.length - 1].day) : '';
    setState('trend', 'done');
    await nextTick();
    renderTrend();
  } catch (e) {
    if (my !== seq.trend) return
    errors.trend = String(e.message || e);
    setState('trend', 'error');
  }
}

async function loadAlerts(silentTotal) {
  const my = ++seq.alerts;
  setState('alerts', 'loading');
  errors.alerts = '';
  try {
    const out = await callService(API.alerts, {
      alertType: alertType.value,
      owner: focusOwner.value,
      winTo: winTo.value,
      page: 1,
      perPage: 10
    });
    if (my !== seq.alerts) return
    alerts.value = out.rows;
    alertTotal.value = out.total;
    tickIndex = 0;
    setState('alerts', 'done');
    if (!silentTotal) loadAlertCounts();
  } catch (e) {
    if (my !== seq.alerts) return
    errors.alerts = String(e.message || e);
    setState('alerts', 'error');
  }
}

async function loadAlertCounts() {
  try {
    const overcap = await callService(API.alerts, { alertType: 'overcap', winTo: winTo.value, page: 1, perPage: 1 });
    alertCounts.overcap = overcap.total;
    const late = await callService(API.alerts, { alertType: 'late', winTo: winTo.value, page: 1, perPage: 1 });
    alertCounts.late = late.total;
  } catch (e) {
    alertCounts.overcap = 0;
    alertCounts.late = 0;
  }
}

async function loadMatrix() {
  const my = ++seq.matrix;
  setState('matrix', 'loading');
  errors.matrix = '';
  try {
    const out = await callService(API.matrix, { dim: dim.value, owner: focusOwner.value });
    if (my !== seq.matrix) return
    matrixCells.value = out.rows;
    setState('matrix', 'done');
  } catch (e) {
    if (my !== seq.matrix) return
    errors.matrix = String(e.message || e);
    setState('matrix', 'error');
  }
}

async function loadQueue() {
  const my = ++seq.queue;
  setState('queue', 'loading');
  errors.queue = '';
  try {
    const out = await callService(API.queue, { page: 1, perPage: 50 });
    if (my !== seq.queue) return
    queueRows.value = out.rows;
    setState('queue', 'done');
  } catch (e) {
    if (my !== seq.queue) return
    errors.queue = String(e.message || e);
    setState('queue', 'error');
  }
}

async function loadCell() {
  const my = ++seq.cell;
  setState('cell', 'loading');
  errors.cell = '';
  try {
    const out = await callService(API.cell, {
      dim: dim.value,
      rowKey: drawerRow.value ? drawerRow.value.key : '',
      statusId: drawerCol.value ? drawerCol.value.id : '',
      owner: focusOwner.value,
      page: cellPage.value,
      perPage: cellPerPage.value
    });
    if (my !== seq.cell) return
    cellRows.value = out.rows;
    cellTotal.value = out.total;
    cellQty.value = out.rows.reduce(function (s, r) { return s + Number(r.stock_qty || 0) }, 0);
    cellAvailable.value = out.rows.reduce(function (s, r) { return s + Number(r.available_qty || 0) }, 0);
    setState('cell', 'done');
  } catch (e) {
    if (my !== seq.cell) return
    errors.cell = String(e.message || e);
    setState('cell', 'error');
  }
}

function renderTrend() {
  const el = trendEl.value;
  if (!el) return
  if (!trendChart) {
    trendChart = echarts.init(el);
    trendChart.on('datazoom', onZoom);
    trendChart.getZr().on('dblclick', function () { onPreset('30'); });
  }
  const days = trendRows.value.map(function (r) { return r.day });
  const expire = trendRows.value.map(function (r) { return Number(r.expire_qty || 0) });
  const out = trendRows.value.map(function (r) { return Number(r.out_qty || 0) });
  const arrive = trendRows.value.map(function (r) { return Number(r.arrive_cnt || 0) });
  const pos = zoomPosition(days);
  trendChart.setOption({
    animationDuration: 220,
    grid: { left: 44, right: 46, top: 18, bottom: 52 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(11,42,82,.92)',
      borderWidth: 0,
      textStyle: { color: '#fff', fontSize: 12 }
    },
    xAxis: {
      type: 'category',
      data: days.map(formatCn),
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: [
      {
        type: 'value', name: '件', nameTextStyle: { color: '#5B6B82', fontSize: 12 },
        splitLine: { lineStyle: { color: '#EEF3FA' } }, axisLabel: { color: '#5B6B82', fontSize: 12 }
      },
      {
        type: 'value', name: '单', nameTextStyle: { color: '#5B6B82', fontSize: 12 },
        splitLine: { show: false }, axisLabel: { color: '#5B6B82', fontSize: 12 }
      }
    ],
    dataZoom: [
      { type: 'slider', start: pos.start, end: pos.end, height: 18, bottom: 8, borderColor: '#E3ECF7', fillerColor: 'rgba(27,95,168,.12)', handleStyle: { color: '#1B5FA8' } },
      { type: 'inside', start: pos.start, end: pos.end }
    ],
    series: [
      {
        name: '到期量(件)', type: 'bar', yAxisIndex: 0, data: expire, barMaxWidth: 18,
        itemStyle: { color: 'rgba(194,75,75,.72)', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: '计划出库(件)', type: 'line', yAxisIndex: 0, data: out, smooth: true, symbolSize: 7,
        lineStyle: { width: 2.4, color: '#1B5FA8' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(27,95,168,.18)' },
            { offset: 1, color: 'rgba(27,95,168,0)' }
          ])
        }
      },
      {
        name: '计划到货(单)', type: 'line', yAxisIndex: 1, data: arrive, smooth: true, symbolSize: 7,
        lineStyle: { width: 2, color: '#2E9E5B', type: 'dashed' }
      }
    ]
  }, true);
  if (zoomSilent) return
}

function zoomPosition(days) {
  if (!days.length) return { start: 0, end: 100 }
  const target = winTo.value;
  let idx = days.length - 1;
  for (let i = 0; i < days.length; i++) {
    if (days[i] <= target) idx = i;
  }
  const start = 0;
  const end = days.length > 1 ? Math.round((idx / (days.length - 1)) * 100) : 100;
  return { start: start, end: end }
}

function onZoom() {
  if (zoomSilent || !trendChart) return
  const days = trendRows.value.map(function (r) { return r.day });
  if (!days.length) return
  const opt = trendChart.getOption();
  const dz = (opt.dataZoom && opt.dataZoom[0]) || {};
  const endPct = typeof dz.end === 'number' ? dz.end : 100;
  const idx = Math.max(0, Math.min(days.length - 1, Math.round((endPct / 100) * (days.length - 1))));
  const today = todayIso();
  let target = days[idx] > today ? days[idx] : isoAddDays(7);
  if (daysBetween(today, target) < 7) target = isoAddDays(7);
  if (target === winTo.value) return
  winTo.value = target;
  preset.value = String(winDays.value);
  if (winTimer) clearTimeout(winTimer);
  winTimer = setTimeout(function () {
    loadMetrics();
    loadAlerts();
    loadAlertCounts();
    syncQuery();
  }, 220);
}

async function onPreset(key) {
  const days = Number(key) || 30;
  preset.value = String(days);
  winTo.value = isoAddDays(days);
  zoomSilent = true;
  if (trendChart) {
    const daysArr = trendRows.value.map(function (r) { return r.day });
    const pos = zoomPosition(daysArr);
    trendChart.dispatchAction({ type: 'dataZoom', dataZoomIndex: 0, start: pos.start, end: pos.end });
  }
  setTimeout(function () { zoomSilent = false; }, 320);
  syncQuery();
  await Promise.all([loadMetrics(), loadAlerts(), loadAlertCounts()]);
}

function onAlertType(key) {
  alertType.value = key;
  tickIndex = 0;
  loadAlerts();
  scrollTo('.hz-alerts');
}

function onAlertClick(row) {
  if (selectedAlert.value === row.alert_id) {
    clearFocus();
    return
  }
  selectedAlert.value = row.alert_id;
  focusOwner.value = row.owner_name || '';
  focusBatch.value = row.batch_no || '';
  syncQuery();
  loadMetrics();
  loadTrend();
  loadAlerts();
  loadMatrix();
}

function clearFocus() {
  focusOwner.value = '';
  focusBatch.value = '';
  selectedAlert.value = '';
  syncQuery();
  loadMetrics();
  loadTrend();
  loadAlerts();
  loadMatrix();
}

function onRowHead(row) {
  if (focusOwner.value === row.label) {
    clearFocus();
    return
  }
  focusOwner.value = row.label;
  focusBatch.value = '';
  selectedAlert.value = '';
  syncQuery();
  loadMetrics();
  loadTrend();
  loadAlerts();
  loadMatrix();
}

function onQueueRow(row) {
  if (dim.value === 'owner') {
    dim.value = 'owner';
  }
  if (focusOwner.value === row.owner_name) {
    clearFocus();
    return
  }
  focusOwner.value = row.owner_name;
  focusBatch.value = '';
  selectedAlert.value = '';
  syncQuery();
  loadMetrics();
  loadTrend();
  loadAlerts();
  loadMatrix();
}

async function openCell(row, col) {
  drawerRow.value = row;
  drawerCol.value = col;
  cellPage.value = 1;
  cellRows.value = [];
  drawerOpen.value = true;
  await loadCell();
}

function onDrawerClosed() {
  drawerRow.value = null;
  drawerCol.value = null;
  cellRows.value = [];
}

function pauseTicker() {
  if (tickTimer) clearInterval(tickTimer);
  tickTimer = null;
}

function resumeTicker() {
  pauseTicker();
  if (alerts.value.length <= 1) return
  tickTimer = setInterval(function () {
    if (!alerts.value.length) return
    tickIndex = (tickIndex + 1) % alerts.value.length;
  }, TICK_MS);
}

function scrollTo(sel) {
  const el = pageEl.value && pageEl.value.querySelector(sel);
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

async function goHandle(row) {
  const target = row.target_page || 'kh-wdkc';
  const table = target === 'kh-kuorong-cz' ? 'lc_capacity_alloc_ympjdf' : 'lc_stock_query_log_ympjdf';
  const path = '/dynamic/' + table + '/' + target;
  routeHint.value = '';
  jumping.value = row.owner_name;
  let registered = false;
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: path } });
    const data = res && res.code === 200 ? res.data : null;
    registered = !!(data && data.pageId);
  } catch (e) {
    registered = false;
  }
  jumping.value = '';
  if (!registered || !router) {
    routeHint.value = target === 'kh-kuorong-cz'
      ? '库容编排页尚未发布，已按条件保留在本页（owner=' + row.owner_name + '）'
      : '目标页暂不可达（owner=' + row.owner_name + '），不影响本页只读';
    return
  }
  try {
    await router.push({ path: path, query: { owner: row.owner_name } });
  } catch (e) {
    routeHint.value = '目标页路由失败（owner=' + row.owner_name + '）';
  }
}

function goStock() {
  const target = '/dynamic/lc_stock_query_log_ympjdf/kh-wdkc';
  routeHint.value = '';
  request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: target } })
    .then(function (res) {
      const data = res && res.code === 200 ? res.data : null;
      if (data && data.pageId && router) {
        router.push({ path: target, query: { owner: focusOwner.value } });
      } else {
        routeHint.value = '「我的库存」尚未发布，已保留本页只读清单';
      }
    })
    .catch(function () {
      routeHint.value = '「我的库存」暂不可达，已保留本页只读清单';
    });
}

function toggleFocus() {
  focusMode.value = !focusMode.value;
  if (focusMode.value && pageEl.value && pageEl.value.requestFullscreen) {
    pageEl.value.requestFullscreen().catch(function () {});
  } else if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(function () {});
  }
  setTimeout(function () {
    if (trendChart) trendChart.resize();
  }, 260);
}

function syncQuery() {
  if (typeof window === 'undefined' || !window.history || !window.history.replaceState) return
  const params = new URLSearchParams(window.location.search);
  if (focusOwner.value) params.set('owner', focusOwner.value);
  else params.delete('owner');
  if (selectedAlert.value) params.set('alert', selectedAlert.value);
  else params.delete('alert');
  params.set('win', String(winDays.value));
  const url = window.location.pathname + '?' + params.toString();
  window.history.replaceState({}, '', url);
}

function restoreQuery() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search);
  const owner = params.get('owner') || '';
  const alert = params.get('alert') || '';
  const win = Number(params.get('win') || 0);
  if (owner) focusOwner.value = owner;
  if (win >= 7) {
    winTo.value = isoAddDays(Math.min(win, 90));
    preset.value = String(winDays.value);
  }
  if (alert) selectedAlert.value = alert;
  if (owner || alert || win) restoredHint.value = '已按链接复原窗口/聚焦';
}

async function refreshAll() {
  refreshing.value = true;
  lastRefreshAt = Date.now();
  await Promise.all([loadMetrics(), loadTrend(), loadAlerts(), loadMatrix(), loadQueue()]);
  refreshing.value = false;
}

function startTimer() {
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = setInterval(function () {
    if (typeof document !== 'undefined' && document.hidden) return
    refreshAll();
  }, REFRESH_MS);
}

function onVisible() {
  if (typeof document === 'undefined') return
  if (!document.hidden && Date.now() - lastRefreshAt > REFRESH_MS) refreshAll();
}

function onResize() {
  if (trendChart) trendChart.resize();
}

onMounted(async function () {
  restoreQuery();
  await Promise.all([loadMetrics(), loadTrend(), loadQueue(), loadMatrix()]);
  if (selectedAlert.value) {
    await loadAlerts();
  } else {
    await loadAlerts();
  }
  resumeTicker();
  startTimer();
  lastRefreshAt = Date.now();
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisible);
  }
});

onBeforeUnmount(function () {
  if (refreshTimer) clearInterval(refreshTimer);
  if (tickTimer) clearInterval(tickTimer);
  if (winTimer) clearTimeout(winTimer);
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisible);
  }
  if (trendChart) {
    trendChart.dispose();
    trendChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    ref_key: "pageEl",
    ref: pageEl,
    class: normalizeClass(["hzkc", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A1"
  }, [
    createElementVNode("header", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[12] || (_cache[12] = createStaticVNode("<div class=\"hz-head__titleline\" data-v-be00742c><h2 class=\"hz-head__title\" data-v-be00742c>货主库存与在途看板</h2><span class=\"hz-head__badge\" data-v-be00742c>A1 监控大屏 · 1 栏多区</span><span class=\"hz-head__live\" data-v-be00742c><i class=\"dot\" data-v-be00742c></i>每 60 s 自动刷新</span></div><p class=\"hz-head__sub\" data-v-be00742c> 库存水位 × 在途 × 临期告警 × 库区分布 × 处置队列 · 拖时间窗看走势，点告警即全屏聚焦 </p>", 2)),
        createElementVNode("div", _hoisted_3, [
          createElementVNode("span", _hoisted_4, "窗口：近 7 天 → " + toDisplayString(winToLabel.value), 1),
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (focusOwner.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createTextVNode(" 聚焦：" + toDisplayString(focusOwner.value), 1),
                (focusBatch.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(" / " + toDisplayString(focusBatch.value), 1)
                    ], 64))
                  : createCommentVNode("", true),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "清除聚焦",
                  onClick: clearFocus
                }, "×")
              ]))
            : createCommentVNode("", true),
          (focusOwner.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, "其余区块已按该货主收窄"))
            : createCommentVNode("", true),
          (routeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, [
                createTextVNode(toDisplayString(routeHint.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "关闭提示",
                  onClick: _cache[0] || (_cache[0] = $event => (routeHint.value = ''))
                }, "×")
              ]))
            : createCommentVNode("", true),
          (restoredHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_9, [
                createTextVNode(toDisplayString(restoredHint.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "知道了",
                  onClick: _cache[1] || (_cache[1] = $event => (restoredHint.value = ''))
                }, "×")
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("span", _hoisted_11, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "hz-btn",
          size: "small",
          icon: unref(FullScreen),
          onClick: toggleFocus
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(focusMode.value ? '退出专注' : '专注'), 1)
          ]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          class: "hz-btn hz-btn--primary",
          type: "primary",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("section", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "hz-win__label" }, "观察窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: preset.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((preset).value = $event)),
            size: "small",
            onChange: onPreset
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(WIN_OPTIONS, (w) => {
                return createVNode(_component_el_radio_button, {
                  key: w.key,
                  label: w.key
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(w.label), 1)
                  ]),
                  _: 2
                }, 1032, ["label"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "hz-win__hint" }, "拖下方曲线底部手柄可自定义窗口，松手即重取四区", -1))
        ]),
        createElementVNode("div", _hoisted_15, [
          createElementVNode("span", {
            class: normalizeClass(["hz-win__tag", 'is-' + loadState.metrics])
          }, toDisplayString(loadState.metrics === 'error' ? '指标异常' : loadState.metrics === 'loading' ? '加载中' : '已同步'), 3),
          createElementVNode("span", _hoisted_16, toDisplayString(todayLabel.value), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_17, [
        (errors.metrics)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              _cache[17] || (_cache[17] = createElementVNode("p", null, "指标加载失败", -1)),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadMetrics
              }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(kpiCards.value, (card) => {
              return (openBlock(), createElementBlock("article", {
                key: card.key,
                class: normalizeClass(["kpi-card", ['is-' + card.tone, { 'is-clickable': !!card.jump }]]),
                title: card.tip,
                onClick: $event => (card.jump && card.jump())
              }, [
                _cache[18] || (_cache[18] = createElementVNode("span", { class: "kpi-card__bar" }, null, -1)),
                createElementVNode("div", _hoisted_20, [
                  createElementVNode("span", _hoisted_21, toDisplayString(card.label), 1),
                  createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
                    ]),
                    _: 2
                  }, 1024)
                ]),
                createElementVNode("div", _hoisted_22, [
                  createTextVNode(toDisplayString(card.value), 1),
                  (card.unit)
                    ? (openBlock(), createElementBlock("em", _hoisted_23, toDisplayString(card.unit), 1))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_24, toDisplayString(card.foot), 1),
                (loadState.metrics === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_25))
                  : createCommentVNode("", true)
              ], 10, _hoisted_19))
            }), 128)),
        createElementVNode("p", _hoisted_26, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Link))
            ]),
            _: 1
          }),
          createElementVNode("span", null, [
            _cache[19] || (_cache[19] = createTextVNode(" 咬合：临期 ", -1)),
            createElementVNode("b", null, toDisplayString(kpi.near_cnt), 1),
            _cache[20] || (_cache[20] = createTextVNode(" = 超期 ", -1)),
            createElementVNode("b", null, toDisplayString(kpi.expired_cnt), 1),
            _cache[21] || (_cache[21] = createTextVNode(" + 窗内到期 ", -1)),
            createElementVNode("b", null, toDisplayString(kpi.window_expire_cnt), 1),
            _cache[22] || (_cache[22] = createTextVNode(" = 告警「临期」", -1)),
            createElementVNode("b", null, toDisplayString(alertCounts.near), 1),
            _cache[23] || (_cache[23] = createTextVNode(" 条 ✓ ；在途 ", -1)),
            createElementVNode("b", null, toDisplayString(kpi.intransit_cnt), 1),
            _cache[24] || (_cache[24] = createTextVNode(" 单 / ", -1)),
            createElementVNode("b", null, toDisplayString(fmtNum(kpi.intransit_qty)), 1),
            _cache[25] || (_cache[25] = createTextVNode(" 件 = 队列在途合计 ", -1)),
            createElementVNode("b", null, toDisplayString(queueIntransit.value), 1),
            _cache[26] || (_cache[26] = createTextVNode(" 单 ", -1))
          ]),
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "hz-fit__note" }, "在库/可用为当前快照，在途/临期为窗口口径", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_27, [
        createElementVNode("section", _hoisted_28, [
          _cache[31] || (_cache[31] = createStaticVNode("<header class=\"blk-head\" data-v-be00742c><div class=\"blk-head__left\" data-v-be00742c><h3 data-v-be00742c>到期 · 出库 · 到货 日走势</h3><span class=\"blk-head__sub\" data-v-be00742c>最近 7 天 → 未来 90 天（拖手柄收窄）</span></div><div class=\"blk-head__ops\" data-v-be00742c><span class=\"legend\" data-v-be00742c><i class=\"dot is-expire\" data-v-be00742c></i>到期量(件)</span><span class=\"legend\" data-v-be00742c><i class=\"dot is-out\" data-v-be00742c></i>计划出库(件)</span><span class=\"legend\" data-v-be00742c><i class=\"dot is-arrive\" data-v-be00742c></i>计划到货(单)</span></div></header>", 1)),
          createElementVNode("div", _hoisted_29, [
            (errors.trend)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", null, "趋势加载失败" + toDisplayString(lastTrendAt.value ? '（保留 ' + lastTrendAt.value + ' 的曲线）' : ''), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadTrend
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!trendRows.value.length && loadState.trend !== 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    _cache[30] || (_cache[30] = createElementVNode("p", null, "观察窗内没有到期 / 出库 / 到货事件", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[3] || (_cache[3] = $event => (onPreset('90')))
                    }, {
                      default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                        createTextVNode("切 90 天", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true),
            createElementVNode("div", {
              ref_key: "trendEl",
              ref: trendEl,
              class: normalizeClass(["hz-chart", { 'is-loading': loadState.trend === 'loading' }])
            }, null, 2)
          ])
        ]),
        createElementVNode("section", _hoisted_32, [
          createElementVNode("header", _hoisted_33, [
            _cache[32] || (_cache[32] = createElementVNode("div", { class: "blk-head__left" }, [
              createElementVNode("h3", null, "实时告警"),
              createElementVNode("span", { class: "blk-head__sub" }, "6 s 轮播 · 悬停暂停 · 点一条聚焦")
            ], -1)),
            createElementVNode("span", _hoisted_34, toDisplayString(alertTotal.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_35, [
            (openBlock(), createElementBlock(Fragment, null, renderList(ALERT_TABS, (t) => {
              return createElementVNode("button", {
                key: t.key,
                type: "button",
                class: normalizeClass(["alert-tab", { 'is-on': alertType.value === t.key }]),
                onClick: $event => (onAlertType(t.key))
              }, [
                createTextVNode(toDisplayString(t.label), 1),
                createElementVNode("b", null, toDisplayString(alertCounts[t.key]), 1)
              ], 10, _hoisted_36)
            }), 64))
          ]),
          createElementVNode("div", {
            class: "blk-body alert-body",
            onMouseenter: pauseTicker,
            onMouseleave: resumeTicker
          }, [
            (errors.alerts)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[34] || (_cache[34] = createElementVNode("p", null, "告警加载失败", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (loadAlerts()))
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!alerts.value.length && loadState.alerts !== 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    createElementVNode("p", null, toDisplayString(alertEmptyText.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[5] || (_cache[5] = $event => (onAlertType('')))
                    }, {
                      default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                        createTextVNode("看全部告警", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_39, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(tickRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.alert_id,
                        class: normalizeClass(["alert-row", [alertTone(row), { 'is-on': selectedAlert.value === row.alert_id }]]),
                        onClick: $event => (onAlertClick(row))
                      }, [
                        _cache[36] || (_cache[36] = createElementVNode("span", { class: "alert-row__bar" }, null, -1)),
                        createElementVNode("span", _hoisted_41, [
                          createElementVNode("span", _hoisted_42, toDisplayString(row.alert_title), 1),
                          createElementVNode("span", _hoisted_43, toDisplayString(row.owner_name) + " · " + toDisplayString(row.batch_no || row.sku_code) + " · " + toDisplayString(row.alert_detail), 1)
                        ]),
                        createElementVNode("span", _hoisted_44, toDisplayString(fmtNum(row.alert_qty)), 1),
                        createElementVNode("span", _hoisted_45, toDisplayString(row.days_left < 0 ? '已超期' : alertType.value === 'late' ? '超时' : '临期'), 1)
                      ], 10, _hoisted_40))
                    }), 128))
                  ]))
          ], 32)
        ]),
        createElementVNode("section", _hoisted_46, [
          createElementVNode("header", _hoisted_47, [
            _cache[39] || (_cache[39] = createElementVNode("div", { class: "blk-head__left" }, [
              createElementVNode("h3", null, "库区 × 库存状态"),
              createElementVNode("span", { class: "blk-head__sub" }, "格内＝批次数 · 色深＝在库量 · 点格看清单")
            ], -1)),
            createElementVNode("div", _hoisted_48, [
              createVNode(_component_el_radio_group, {
                modelValue: dim.value,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((dim).value = $event)),
                size: "small",
                onChange: loadMatrix
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_button, { label: "zone" }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("库区", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_radio_button, { label: "owner" }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("货主", -1)
                    ]))]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ])
          ]),
          createElementVNode("div", _hoisted_49, [
            (errors.matrix)
              ? (openBlock(), createElementBlock("div", _hoisted_50, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[41] || (_cache[41] = createElementVNode("p", null, "矩阵加载失败", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadMatrix
                  }, {
                    default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!matrixRows.value.length && loadState.matrix !== 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_51, [
                    _cache[43] || (_cache[43] = createElementVNode("p", null, "当前聚焦货主在库批次为 0", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: clearFocus
                    }, {
                      default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                        createTextVNode("清除聚焦", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_52, [
                    createElementVNode("div", _hoisted_53, [
                      createElementVNode("span", _hoisted_54, toDisplayString(dim.value === 'zone' ? '库区' : '货主'), 1),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixCols.value, (c) => {
                        return (openBlock(), createElementBlock("span", {
                          key: c.id,
                          class: "matrix__col"
                        }, toDisplayString(c.name), 1))
                      }), 128)),
                      _cache[44] || (_cache[44] = createElementVNode("span", { class: "matrix__sum" }, "合计", -1))
                    ]),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(matrixRows.value, (r) => {
                      return (openBlock(), createElementBlock("div", {
                        key: r.key,
                        class: "matrix__row"
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: "matrix__rowhead",
                          title: '聚焦 ' + r.label,
                          onClick: $event => (onRowHead(r))
                        }, toDisplayString(r.label), 9, _hoisted_55),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(matrixCols.value, (c) => {
                          return (openBlock(), createElementBlock("button", {
                            key: r.key + '-' + c.id,
                            type: "button",
                            class: normalizeClass(["matrix__cell", [cellTone(cellOf(r.key, c.id)), { 'is-empty': cellOf(r.key, c.id).cnt === 0, 'is-on': isCellOn(r.key, c.id) }]]),
                            disabled: cellOf(r.key, c.id).cnt === 0,
                            onClick: $event => (openCell(r, c))
                          }, [
                            createElementVNode("b", null, toDisplayString(cellOf(r.key, c.id).cnt), 1),
                            createElementVNode("em", null, toDisplayString(fmtNum(cellOf(r.key, c.id).qty)), 1)
                          ], 10, _hoisted_56))
                        }), 128)),
                        createElementVNode("span", _hoisted_57, toDisplayString(r.cnt) + " 批 / " + toDisplayString(fmtNum(r.qty)), 1)
                      ]))
                    }), 128)),
                    createElementVNode("p", _hoisted_58, [
                      _cache[45] || (_cache[45] = createElementVNode("span", null, [
                        createElementVNode("i", { class: "sw is-s1" }),
                        createTextVNode("低")
                      ], -1)),
                      _cache[46] || (_cache[46] = createElementVNode("span", null, [
                        createElementVNode("i", { class: "sw is-s2" }),
                        createTextVNode("中")
                      ], -1)),
                      _cache[47] || (_cache[47] = createElementVNode("span", null, [
                        createElementVNode("i", { class: "sw is-s3" }),
                        createTextVNode("高")
                      ], -1)),
                      createElementVNode("span", _hoisted_59, "当前口径：" + toDisplayString(dim.value === 'zone' ? '按库区编码归并（M03 未登记库位单列）' : '按货主名归一（去【测试】前缀）'), 1)
                    ])
                  ]))
          ])
        ]),
        createElementVNode("section", _hoisted_60, [
          createElementVNode("header", _hoisted_61, [
            _cache[48] || (_cache[48] = createElementVNode("div", { class: "blk-head__left" }, [
              createElementVNode("h3", null, "处置队列"),
              createElementVNode("span", { class: "blk-head__sub" }, "超期优先 · 点行聚焦 · 「去处理」带条件进入")
            ], -1)),
            createElementVNode("span", _hoisted_62, toDisplayString(queueRows.value.length) + " 个货主", 1)
          ]),
          createElementVNode("div", _hoisted_63, [
            (errors.queue)
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[50] || (_cache[50] = createElementVNode("p", null, "队列加载失败", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadQueue
                  }, {
                    default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!queueRows.value.length && loadState.queue !== 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_65, [
                    _cache[52] || (_cache[52] = createElementVNode("p", null, "没有需要处置的货主", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: refreshAll
                    }, {
                      default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 2,
                    data: queueRows.value,
                    size: "small",
                    class: "hz-table",
                    "row-class-name": queueRowClass,
                    onRowClick: onQueueRow
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "owner_name",
                        label: "货主",
                        "min-width": "92",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "stock_qty",
                        label: "在库",
                        width: "86",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.stock_qty)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "batch_cnt",
                        label: "批次",
                        width: "62",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "临期/超期",
                        width: "94",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_66, toDisplayString(row.near_cnt), 1),
                          _cache[53] || (_cache[53] = createTextVNode("/", -1)),
                          createElementVNode("span", _hoisted_67, toDisplayString(row.expired_cnt), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "intransit_cnt",
                        label: "在途",
                        width: "62",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "风险",
                        width: "70",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["tag", 'is-' + riskTone(row.risk_level)])
                          }, toDisplayString(row.risk_level), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "suggest_text",
                        label: "建议动作",
                        "min-width": "120",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "",
                        width: "86",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            loading: jumping.value === row.owner_name,
                            onClick: withModifiers($event => (goHandle(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                              createTextVNode(" 去处理 ", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading", "onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
          ])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((drawerOpen).value = $event)),
      title: drawerTitle.value,
      size: "62%",
      class: "hz-drawer",
      onClosed: onDrawerClosed
    }, {
      default: withCtx(() => [
        withDirectives((openBlock(), createElementBlock("div", _hoisted_68, [
          (errors.cell)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[56] || (_cache[56] = createElementVNode("p", null, "清单加载失败", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[7] || (_cache[7] = $event => (loadCell()))
                }, {
                  default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!cellRows.value.length && loadState.cell !== 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_70, [
                  _cache[58] || (_cache[58] = createElementVNode("p", null, "该格没有批次", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[8] || (_cache[8] = $event => (drawerOpen.value = false))
                  }, {
                    default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                      createTextVNode("关闭", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  createElementVNode("p", _hoisted_71, [
                    _cache[59] || (_cache[59] = createTextVNode(" 共 ", -1)),
                    createElementVNode("b", null, toDisplayString(cellTotal.value), 1),
                    _cache[60] || (_cache[60] = createTextVNode(" 批 · 在库 ", -1)),
                    createElementVNode("b", null, toDisplayString(fmtNum(cellQty.value)), 1),
                    _cache[61] || (_cache[61] = createTextVNode(" 件 · 可用 ", -1)),
                    createElementVNode("b", null, toDisplayString(fmtNum(cellAvailable.value)), 1),
                    _cache[62] || (_cache[62] = createTextVNode(" 件 ", -1))
                  ]),
                  createVNode(_component_el_table, {
                    data: cellRows.value,
                    size: "small",
                    class: "hz-table",
                    "max-height": "calc(100vh - 260px)"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "ledger_no",
                        label: "台账号",
                        "min-width": "126",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "owner_name",
                        label: "货主",
                        "min-width": "86"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "sku_code",
                        label: "SKU",
                        "min-width": "104",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "batch_no",
                        label: "批次",
                        "min-width": "98",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "location_code",
                        label: "库位",
                        "min-width": "100",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "status_name",
                        label: "状态",
                        width: "76"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "stock_qty",
                        label: "在库",
                        width: "82",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.stock_qty)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "available_qty",
                        label: "可用",
                        width: "82",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.available_qty)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "expire_date",
                        label: "到期日",
                        width: "102"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "剩余",
                        width: "82",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["tag", row.days_left < 0 ? 'is-danger' : row.days_left <= 7 ? 'is-warn' : 'is-ok'])
                          }, toDisplayString(row.days_left) + " 天 ", 3)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_72, [
                    createVNode(_component_el_pagination, {
                      "current-page": cellPage.value,
                      "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((cellPage).value = $event)),
                      "page-size": cellPerPage.value,
                      total: cellTotal.value,
                      layout: "total, prev, pager, next",
                      small: "",
                      onCurrentChange: _cache[10] || (_cache[10] = $event => (loadCell()))
                    }, null, 8, ["current-page", "page-size", "total"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      icon: unref(Tickets),
                      onClick: goStock
                    }, {
                      default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                        createTextVNode("进入我的库存", -1)
                      ]))]),
                      _: 1
                    }, 8, ["icon"])
                  ])
                ], 64))
        ])), [
          [_directive_loading, loadState.cell === 'loading']
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-be00742c"]]);

export { Page, Page as default };
