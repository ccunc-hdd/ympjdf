const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, createCommentVNode, unref, createVNode, withCtx, Fragment, renderList, withDirectives, normalizeClass, createBlock, resolveDynamicComponent, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sxkb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "sxkb-head" };
const _hoisted_3 = { class: "sxkb-head__main" };
const _hoisted_4 = { class: "sxkb-chips" };
const _hoisted_5 = { class: "chip" };
const _hoisted_6 = { class: "chip is-mute" };
const _hoisted_7 = {
  key: 0,
  class: "chip is-active"
};
const _hoisted_8 = {
  key: 1,
  class: "chip is-warn"
};
const _hoisted_9 = { class: "sxkb-head__ops" };
const _hoisted_10 = { class: "sxkb-head__user" };
const _hoisted_11 = { class: "sxkb-body" };
const _hoisted_12 = { class: "sxkb-filter" };
const _hoisted_13 = { class: "fl" };
const _hoisted_14 = { class: "fl" };
const _hoisted_15 = { class: "fl fl--grow" };
const _hoisted_16 = { class: "sxkb-kpis" };
const _hoisted_17 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_18 = {
  key: 1,
  class: "kpi-grid"
};
const _hoisted_19 = ["title", "onClick"];
const _hoisted_20 = { class: "kpi__label" };
const _hoisted_21 = { class: "kpi__value" };
const _hoisted_22 = { class: "kpi__unit" };
const _hoisted_23 = { class: "kpi__note" };
const _hoisted_24 = { class: "kpi__icon" };
const _hoisted_25 = { class: "sxkb-fit__text" };
const _hoisted_26 = { class: "sxkb-fit__bars" };
const _hoisted_27 = ["title"];
const _hoisted_28 = { class: "tab-count" };
const _hoisted_29 = { class: "tab-pane" };
const _hoisted_30 = { class: "sxkb-block sxkb-trend" };
const _hoisted_31 = { class: "blk-head" };
const _hoisted_32 = { class: "blk-hint blk-hint--right" };
const _hoisted_33 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_34 = {
  key: 1,
  class: "chart-wrap"
};
const _hoisted_35 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_36 = { class: "sxkb-split" };
const _hoisted_37 = { class: "sxkb-block sxkb-ring" };
const _hoisted_38 = { class: "blk-head" };
const _hoisted_39 = { class: "blk-hint" };
const _hoisted_40 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_41 = {
  key: 1,
  class: "chart-wrap"
};
const _hoisted_42 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_43 = { class: "sxkb-block sxkb-rank" };
const _hoisted_44 = { class: "blk-head" };
const _hoisted_45 = { class: "blk-hint blk-hint--right" };
const _hoisted_46 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_47 = {
  key: 1,
  class: "blk-empty blk-empty--big"
};
const _hoisted_48 = { class: "blk-empty__title" };
const _hoisted_49 = { class: "rank-no" };
const _hoisted_50 = { class: "rank-foot" };
const _hoisted_51 = { class: "tab-count" };
const _hoisted_52 = { class: "tab-pane" };
const _hoisted_53 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_54 = { class: "short-kpis" };
const _hoisted_55 = { class: "short-kpi" };
const _hoisted_56 = { class: "short-kpi__value" };
const _hoisted_57 = { class: "short-kpi" };
const _hoisted_58 = { class: "short-kpi__value is-warn" };
const _hoisted_59 = { class: "short-kpi" };
const _hoisted_60 = { class: "short-kpi__value" };
const _hoisted_61 = { class: "short-kpi" };
const _hoisted_62 = { class: "short-kpi__value is-small" };
const _hoisted_63 = { class: "short-grid" };
const _hoisted_64 = { class: "sxkb-block" };
const _hoisted_65 = { class: "chart-wrap" };
const _hoisted_66 = { class: "sxkb-block" };
const _hoisted_67 = { class: "rate-ok" };
const _hoisted_68 = { class: "sxkb-block short-reasons" };
const _hoisted_69 = { class: "reason-list" };
const _hoisted_70 = { class: "reason__name" };
const _hoisted_71 = { class: "reason__bar" };
const _hoisted_72 = { class: "reason__val" };
const _hoisted_73 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_74 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_75 = { class: "drawer-sum" };
const _hoisted_76 = { class: "drawer-sum__item" };
const _hoisted_77 = { class: "drawer-sum__item" };
const _hoisted_78 = { class: "drawer-sum__item" };
const _hoisted_79 = { class: "is-warn" };
const _hoisted_80 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_81 = {
  key: 0,
  class: "slow-detail"
};
const _hoisted_82 = { class: "slow-detail__head" };
const _hoisted_83 = { class: "slow-detail__no" };
const _hoisted_84 = { class: "slow-detail__sub" };
const _hoisted_85 = { class: "slow-detail__ops" };
const _hoisted_86 = {
  key: 0,
  class: "route-hint"
};
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, CircleCheck, CircleClose, Warning, Van, Clock, Odometer, Tickets, Timer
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
  metrics: '/api/lc/data-service/ck_sx_kb_metrics',
  trend: '/api/lc/data-service/ck_sx_kb_trend',
  structure: '/api/lc/data-service/ck_sx_kb_structure',
  slow: '/api/lc/data-service/ck_sx_kb_slow_list',
  day: '/api/lc/data-service/ck_sx_kb_day_detail',
  short: '/api/lc/data-service/ck_sx_kb_short_stat'
};

const WIN_OPTIONS = [7, 30, 90];
const OWNER_OPTIONS = ['【测试】货主A', '【测试】货主B', '【测试】货主C'];
const PIE_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8', '#C24B4B', '#5B6B82'];

const filters = reactive({ win: 30, owner: '' });
const ringDim = ref('pickup');
const structDim = ref('');
const structKey = ref('');
const structHint = ref('');
const activeTab = ref('overview');
const metrics = reactive({
  outbound_cnt: 0, delivery_cnt: 0, signed_cnt: 0, ontime_cnt: 0,
  ontime_rate: null, avg_transit_min: null, late_unsigned_cnt: 0, late_cnt: 0
});
const trendRows = ref([]);
const structureRows = ref([]);
const slowRows = ref([]);
const slowTotal = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const shortRows = ref([]);
const shortLoaded = ref(false);
const dayRows = ref([]);
const dayKey = ref('');
const dayOpen = ref(false);
const dayAll = ref([]);
const slowOpen = ref(false);
const curSlow = ref(null);
const dataTime = ref('');
const refreshing = ref(false);
const jumping = ref(false);
const routeHint = ref('');
const trendEl = ref(null);
const ringEl = ref(null);
const shortEl = ref(null);
const loading = reactive({ metrics: false, trend: false, structure: false, slow: false, short: false, day: false });
const errors = reactive({ metrics: '', trend: '', structure: '', slow: '', short: '', day: '' });
const seq = { metrics: 0, trend: 0, structure: 0, slow: 0, short: 0, day: 0 };
let trendChart = null;
let ringChart = null;
let shortChart = null;
let resizeObserver = null;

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
    return { id: info.userId !== undefined ? String(info.userId) : '', name: name }
  } catch (e) {
    return empty
  }
}
const operatorInfo = readOperator();
const operatorName = operatorInfo.name;

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
currentAppId();

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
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
function nowStamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function rateText(v) {
  if (v === null || v === undefined || v === '') return '—'
  return Number(v).toFixed(1)
}
function clampPct(v) {
  const n = Number(v);
  if (isNaN(n)) return 0
  return Math.max(0, Math.min(100, n))
}
function devText(v) {
  if (v === null || v === undefined || v === '') return '—'
  const n = Number(v);
  if (isNaN(n)) return '—'
  if (n === 0) return '准点'
  if (n < 0) {
    const abs = Math.abs(n);
    return abs >= 120 ? '提前 ' + (abs / 60).toFixed(1) + 'h' : '提前 ' + abs + ' 分'
  }
  return '晚到 ' + n + ' 分'
}
function devClass(v) {
  if (v === null || v === undefined || v === '') return 'dev--none'
  const n = Number(v);
  if (n === 0) return 'dev--on'
  return n < 0 ? 'dev--early' : 'dev--late'
}
function rankRowClass() {
  return 'rank-row'
}

const scopeChip = computed(() => '货主：' + (filters.owner || '全部货主') + ' · 近 ' + filters.win + ' 天');
const structChip = computed(() => {
  if (!structDim.value || !structKey.value) return ''
  return '结构：' + (structDim.value === 'pickup' ? '提货方式' : '承运商') + '=' + structKey.value
});
const hasFilter = computed(() => filters.win !== 30 || !!filters.owner || !!structKey.value);

const kpiCards = computed(() => {
  const signed = num(metrics.signed_cnt);
  const ontime = num(metrics.ontime_cnt);
  const avgDays = metrics.avg_transit_min === null || metrics.avg_transit_min === undefined
    ? '—' : (num(metrics.avg_transit_min) / 1440).toFixed(1);
  return [
    {
      key: 'orders', label: '出库单数', value: num(metrics.outbound_cnt), unit: ' 单', tone: 'info', color: '#1B5FA8',
      icon: Tickets, note: '本窗计划出库单（M14）', clickable: false
    },
    {
      key: 'ontime', label: '准时送达率', value: signed ? rateText(metrics.ontime_rate) : '—', unit: signed ? '%' : '', tone: 'ok', color: '#2E9E5B',
      icon: CircleCheck, note: signed ? '分子 ' + ontime + ' / 分母 ' + signed + '（已签收）' : '暂无已签收配送单，率值显示 —', clickable: false
    },
    {
      key: 'transit', label: '平均在途时长', value: avgDays, unit: avgDays === '—' ? '' : ' 天', tone: 'early', color: '#7FB6E8',
      icon: Timer, note: '已签收 ' + signed + ' 单 · 实际到达−实际出库', clickable: false
    },
    {
      key: 'late', label: '超时未签收', value: num(metrics.late_unsigned_cnt), unit: ' 单', tone: 'danger', color: '#C24B4B',
      icon: Warning, note: '实际晚于计划且未签收 · 点卡过滤（0 时禁用）',
      clickable: num(metrics.late_unsigned_cnt) > 0, active: false, onClick: () => ElMessage.info('本窗没有超时未签收配送单')
    }
  ]
});

const consistency = computed(() => {
  const trendOrders = trendRows.value.reduce((a, r) => a + num(r.outbound_cnt), 0);
  const pickupDel = structureRows.value.filter((r) => r.dim === 'pickup').reduce((a, r) => a + num(r.value), 0);
  const ordersOk = trendOrders === num(metrics.outbound_cnt);
  const filtered = !!structKey.value;
  const delOk = slowTotal.value === num(metrics.delivery_cnt) && (filtered || pickupDel === num(metrics.delivery_cnt));
  const ok = ordersOk && delOk;
  const parts = [];
  parts.push('出库单 ' + num(metrics.outbound_cnt) + ' 单' + (ordersOk ? '＝趋势 ' + trendOrders + ' 单' : '≠趋势 ' + trendOrders + ' 单'));
  parts.push(filtered
    ? '配送单 ' + num(metrics.delivery_cnt) + ' 车' + (delOk ? '＝慢单 ' + slowTotal.value + '（结构筛选）' : '≠慢单 ' + slowTotal.value)
    : '配送单 ' + num(metrics.delivery_cnt) + ' 车' + (delOk ? '＝慢单 ' + slowTotal.value + '＝环图 ' + pickupDel : '≠慢单 ' + slowTotal.value + '/环图 ' + pickupDel));
  parts.push('已签收 ' + num(metrics.signed_cnt) + ' 单');
  return { ok: ok, text: (ok ? '已咬合：' : '待核对：') + parts.join(' · ') }
});
const fitSegs = computed(() => {
  const total = num(metrics.outbound_cnt) || 1;
  const del = num(metrics.delivery_cnt);
  const noDel = Math.max(total - del, 0);
  const segs = [];
  if (del) segs.push({ key: 'del', name: '有配送', value: del, pct: Math.round((del * 100) / total), color: '#1B5FA8' });
  if (noDel) segs.push({ key: 'nd', name: '未派车', value: noDel, pct: Math.round((noDel * 100) / total), color: '#B9C4D4' });
  return segs
});

const ringRows = computed(() => structureRows.value.filter((r) => r.dim === ringDim.value));
const shortSummary = computed(() => shortRows.value.find((r) => r.kind === 'summary') || {});
const shortOwners = computed(() => shortRows.value.filter((r) => r.kind === 'owner'));
const shortReasons = computed(() => shortRows.value.filter((r) => r.kind === 'reason'));
const shortMaxReason = computed(() => shortReasons.value.reduce((a, r) => Math.max(a, num(r.rows_cnt)), 0) || 1);
const slowEmptyText = computed(() => (structKey.value ? '该结构下没有配送单' : '本窗没有配送单'));
const dayDelivered = computed(() => dayRows.value.filter((r) => r.delivery_no && r.delivery_no !== '—').length);
const dayLate = computed(() => dayRows.value.filter((r) => num(r.dev_minutes) > 0).length);

function reasonPct(v) {
  return Math.round((num(v) * 100) / shortMaxReason.value)
}
function filterPayload() {
  return {
    windowDays: String(filters.win),
    ownerName: filters.owner || '',
    structureDim: structDim.value || '',
    structureKey: structKey.value || ''
  }
}
function readQuery() {
  if (typeof location === 'undefined') return
  const q = new URLSearchParams(location.search || '');
  const win = num(q.get('win'));
  if (WIN_OPTIONS.indexOf(win) >= 0) filters.win = win;
  const owner = q.get('owner') || '';
  if (OWNER_OPTIONS.indexOf(owner) >= 0) filters.owner = owner;
  const dim = q.get('dim') || '';
  const key = q.get('key') || '';
  if ((dim === 'pickup' || dim === 'carrier') && key) {
    structDim.value = dim;
    structKey.value = key;
    ringDim.value = dim === 'carrier' ? 'carrier' : 'pickup';
  }
}
function syncQuery() {
  if (typeof location === 'undefined' || !window.history || !window.history.replaceState) return
  const q = new URLSearchParams(location.search || '');
  const pairs = { win: String(filters.win), owner: filters.owner, dim: structDim.value, key: structKey.value };
  Object.keys(pairs).forEach((k) => {
    if (pairs[k]) q.set(k, pairs[k]);
    else q.delete(k);
  });
  const next = location.pathname + (q.toString() ? '?' + q.toString() : '');
  window.history.replaceState(null, '', next);
}

async function loadMetrics() {
  const token = ++seq.metrics;
  loading.metrics = true;
  errors.metrics = '';
  try {
    const res = await callService(API.metrics, filterPayload());
    if (token !== seq.metrics) return
    const row = res.rows[0] || {};
    Object.keys(metrics).forEach((k) => {
      metrics[k] = row[k] === undefined || row[k] === null ? null : row[k];
    });
    metrics.outbound_cnt = num(metrics.outbound_cnt);
    metrics.delivery_cnt = num(metrics.delivery_cnt);
    metrics.signed_cnt = num(metrics.signed_cnt);
    metrics.ontime_cnt = num(metrics.ontime_cnt);
    metrics.late_unsigned_cnt = num(metrics.late_unsigned_cnt);
    metrics.late_cnt = num(metrics.late_cnt);
    dataTime.value = nowStamp();
  } catch (e) {
    if (token !== seq.metrics) return
    errors.metrics = e.message || '取数失败';
  } finally {
    if (token === seq.metrics) loading.metrics = false;
  }
}

async function loadTrend() {
  const token = ++seq.trend;
  loading.trend = true;
  errors.trend = '';
  try {
    const res = await callService(API.trend, filterPayload());
    if (token !== seq.trend) return
    trendRows.value = res.rows;
    await nextTick();
    renderTrend();
  } catch (e) {
    if (token !== seq.trend) return
    errors.trend = e.message || '取数失败';
    trendRows.value = [];
  } finally {
    if (token === seq.trend) loading.trend = false;
  }
}

async function loadStructure() {
  const token = ++seq.structure;
  loading.structure = true;
  errors.structure = '';
  try {
    const res = await callService(API.structure, { windowDays: String(filters.win), ownerName: filters.owner || '' });
    if (token !== seq.structure) return
    structureRows.value = res.rows;
    await nextTick();
    renderRing();
  } catch (e) {
    if (token !== seq.structure) return
    errors.structure = e.message || '取数失败';
    structureRows.value = [];
  } finally {
    if (token === seq.structure) loading.structure = false;
  }
}

async function loadSlow() {
  const token = ++seq.slow;
  loading.slow = true;
  errors.slow = '';
  try {
    const payload = Object.assign(filterPayload(), { page: page.value, perPage: perPage.value });
    const res = await callService(API.slow, payload);
    if (token !== seq.slow) return
    slowRows.value = res.rows;
    slowTotal.value = res.total;
  } catch (e) {
    if (token !== seq.slow) return
    errors.slow = e.message || '取数失败';
    slowRows.value = [];
    slowTotal.value = 0;
  } finally {
    if (token === seq.slow) loading.slow = false;
  }
}

async function loadShort() {
  const token = ++seq.short;
  loading.short = true;
  errors.short = '';
  try {
    const res = await callService(API.short, { windowDays: String(filters.win), ownerName: filters.owner || '' });
    if (token !== seq.short) return
    shortRows.value = res.rows;
    shortLoaded.value = true;
    await nextTick();
    renderShort();
  } catch (e) {
    if (token !== seq.short) return
    errors.short = e.message || '取数失败';
    shortRows.value = [];
  } finally {
    if (token === seq.short) loading.short = false;
  }
}

async function loadDay() {
  const token = ++seq.day;
  loading.day = true;
  errors.day = '';
  try {
    const res = await callService(API.day, { windowDays: String(filters.win), ownerName: filters.owner || '' });
    if (token !== seq.day) return
    dayAll.value = res.rows;
    dayRows.value = res.rows.filter((r) => r.day === dayKey.value);
  } catch (e) {
    if (token !== seq.day) return
    errors.day = e.message || '取数失败';
    dayRows.value = [];
  } finally {
    if (token === seq.day) loading.day = false;
  }
}

async function loadAll() {
  refreshing.value = true;
  await Promise.all([loadMetrics(), loadTrend(), loadStructure(), loadSlow()]);
  if (shortLoaded.value) await loadShort();
  refreshing.value = false;
}

function onWinChange() {
  page.value = 1;
  syncQuery();
  loadAll();
}
function onOwnerChange() {
  page.value = 1;
  structHint.value = '';
  syncQuery();
  loadAll();
}
function onRingDimChange() {
  structHint.value = '';
  renderRing();
}
function onTabChange(name) {
  if (name === 'short' && !shortLoaded.value) {
    loadShort();
  } else if (name === 'short') {
    nextTick(() => shortChart && shortChart.resize());
  } else {
    nextTick(() => {
      if (trendChart) trendChart.resize();
      if (ringChart) ringChart.resize();
    });
  }
}
function onPageChange(p) {
  page.value = p;
  slowOpen.value = false;
  loadSlow();
}
function resetAll() {
  filters.win = 30;
  filters.owner = '';
  structDim.value = '';
  structKey.value = '';
  structHint.value = '';
  page.value = 1;
  syncQuery();
  loadAll();
}
function clearStruct() {
  structDim.value = '';
  structKey.value = '';
  structHint.value = '';
  page.value = 1;
  syncQuery();
  loadAll();
}
function applyStruct(name, value) {
  if (ringDim.value === 'carrier' && ringRows.value.length <= 1) {
    structHint.value = '全部配送单均未指派承运商，点选不过滤';
    return
  }
  if (structDim.value === ringDim.value && structKey.value === name) {
    clearStruct();
    return
  }
  structDim.value = ringDim.value;
  structKey.value = name;
  structHint.value = '';
  page.value = 1;
  syncQuery();
  loadMetrics();
  loadTrend();
  loadSlow();
}

function openDay(row) {
  if (!row) return
  dayKey.value = row.day || row;
  dayOpen.value = true;
  loadDay();
}
function openSlow(row) {
  if (!row) return
  curSlow.value = row;
  routeHint.value = '';
  slowOpen.value = true;
}
async function openDeliveryForm() {
  const row = curSlow.value;
  if (!row) return
  const path = '/dynamic/lc_delivery_order_ympjdf/form';
  jumping.value = true;
  routeHint.value = '';
  let registered = false;
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: path } });
    const data = res && res.code === 200 ? res.data : null;
    registered = !!(data && data.pageId);
  } catch (e) {
    registered = false;
  }
  jumping.value = false;
  if (!registered || !router) {
    routeHint.value = '配送单表单页暂不可达（已按路由模板带 id=' + row.id + '），不影响本页只读查看';
    return
  }
  try {
    await router.push({ path: path, query: { id: row.id, mode: 'view' } });
  } catch (e) {
    routeHint.value = '配送单表单页暂不可达（已带 id=' + row.id + '）';
  }
}

function renderTrend() {
  if (!trendEl.value) return
  if (!trendChart) {
    trendChart = echarts.init(trendEl.value);
    trendChart.on('click', (p) => {
      const row = trendRows.value[p.dataIndex];
      if (row) openDay(row);
    });
  }
  const days = trendRows.value.map((r) => r.day);
  trendChart.setOption({
    grid: { left: 12, right: 18, top: 40, bottom: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (items) => {
        const day = items[0] ? items[0].axisValue : '';
        const row = trendRows.value.find((r) => r.day === day) || {};
        return day + '<br/>出库单 ' + num(row.outbound_cnt) + ' 单<br/>配送单 ' + num(row.delivery_cnt) + ' 车<br/>超时率 ' + rateText(row.late_rate) + '%'
      }
    },
    legend: { top: 0, left: 'center', icon: 'roundRect', itemWidth: 10, itemHeight: 8, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: {
      type: 'category',
      data: days,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: [
      {
        type: 'value', name: '单', minInterval: 1,
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#EEF3FA' } },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      },
      {
        type: 'value', name: '超时率%', max: 100, min: 0,
        nameGap: 18,
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      }
    ],
    series: [
      {
        name: '出库单数', type: 'bar', barWidth: 26,
        itemStyle: { color: '#1B5FA8', borderRadius: [6, 6, 0, 0] },
        data: trendRows.value.map((r) => num(r.outbound_cnt))
      },
      {
        name: '超时率', type: 'line', yAxisIndex: 1, smooth: true, symbolSize: 8,
        lineStyle: { width: 2, color: '#C24B4B' },
        itemStyle: { color: '#C24B4B' },
        data: trendRows.value.map((r) => num(r.late_rate))
      }
    ]
  }, true);
}

function renderRing() {
  if (!ringEl.value) return
  if (!ringChart) {
    ringChart = echarts.init(ringEl.value);
    ringChart.on('click', (p) => applyStruct(p.name, p.value));
  }
  const rows = ringRows.value;
  const total = rows.reduce((a, r) => a + num(r.value), 0);
  ringChart.setOption({
    tooltip: {
      trigger: 'item',
      formatter: (p) => p.name + '<br/>' + p.value + ' 车（' + p.percent + '%）'
    },
    legend: {
      bottom: 0, icon: 'circle', itemWidth: 8, itemHeight: 8,
      textStyle: { color: '#5B6B82', fontSize: 12 }
    },
    color: PIE_COLORS,
    graphic: [
      { type: 'text', left: 'center', top: '40%', style: { text: String(total), fill: '#06122A', fontSize: 26, fontWeight: 700, textAlign: 'center' } },
      { type: 'text', left: 'center', top: '52%', style: { text: '配送单（车）', fill: '#5B6B82', fontSize: 12, textAlign: 'center' } }
    ],
    series: [{
      type: 'pie',
      radius: ['52%', '72%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: '#FFFFFF', borderWidth: 2, borderRadius: 6 },
      label: { show: true, formatter: '{b}\n{d}%', color: '#5B6B82', fontSize: 11 },
      emphasis: { scale: true, scaleSize: 6, itemStyle: { shadowBlur: 16, shadowColor: 'rgba(6,18,42,.18)' } },
      data: rows.map((r) => ({ name: r.name, value: num(r.value) }))
    }]
  }, true);
}

function renderShort() {
  if (!shortEl.value) return
  if (!shortChart) shortChart = echarts.init(shortEl.value);
  const owners = shortOwners.value;
  shortChart.setOption({
    grid: { left: 12, right: 12, top: 34, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { top: 0, icon: 'roundRect', itemWidth: 10, itemHeight: 8, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: {
      type: 'category',
      data: owners.map((r) => r.name.replace('【测试】', '')),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value', max: 100, name: '%', minInterval: 5,
      nameTextStyle: { color: '#5B6B82', fontSize: 11 },
      splitLine: { lineStyle: { color: '#EEF3FA' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [
      {
        name: '短拣率', type: 'bar', barWidth: 22,
        itemStyle: { color: '#D98A1F', borderRadius: [6, 6, 0, 0] },
        data: owners.map((r) => num(r.short_rate))
      },
      {
        name: '准时率', type: 'bar', barWidth: 22,
        itemStyle: { color: '#2E9E5B', borderRadius: [6, 6, 0, 0] },
        data: owners.map((r) => num(r.ontime_rate))
      }
    ]
  }, true);
}

function onResize() {
  if (trendChart) trendChart.resize();
  if (ringChart) ringChart.resize();
  if (shortChart) shortChart.resize();
}

onMounted(async () => {
  readQuery();
  await loadAll();
  if (typeof ResizeObserver !== 'undefined' && trendEl.value) {
    resizeObserver = new ResizeObserver(() => onResize())
    ;[trendEl.value, ringEl.value, shortEl.value].forEach((el) => {
      if (el) resizeObserver.observe(el);
    });
  }
  window.addEventListener('resize', onResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
[trendChart, ringChart, shortChart].forEach((c) => {
    if (c) c.dispose();
  });
  trendChart = null;
  ringChart = null;
  shortChart = null;
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[9] || (_cache[9] = createElementVNode("div", { class: "sxkb-head__titleline" }, [
          createElementVNode("h2", { class: "sxkb-head__title" }, "配送时效看板"),
          createElementVNode("span", { class: "sxkb-head__badge" }, "A2 驾驶舱 · 1 栏多区")
        ], -1)),
        _cache[10] || (_cache[10] = createElementVNode("p", { class: "sxkb-head__sub" }, " 出库单 × 配送时效只读汇总 · 准时率 / 在途时长 / 超时未签收 · 环图联排名、趋势点下钻 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(scopeChip.value), 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (structChip.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, [
                createTextVNode(toDisplayString(structChip.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "清除结构筛选",
                  onClick: clearStruct
                }, "×")
              ]))
            : createCommentVNode("", true),
          (structHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(structHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "sxkb-refresh",
          type: "primary",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: _ctx.refreshAll
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "onClick"])
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "fl__label" }, "时间窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.win,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.win) = $event)),
            size: "small",
            onChange: onWinChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(WIN_OPTIONS, (w) => {
                return createVNode(_component_el_radio_button, {
                  key: w,
                  label: w
                }, {
                  default: withCtx(() => [
                    createTextVNode("近 " + toDisplayString(w) + " 天", 1)
                  ]),
                  _: 2
                }, 1032, ["label"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "fl__label" }, "货主", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.owner,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.owner) = $event)),
            size: "small",
            class: "fl__select",
            placeholder: "全部货主",
            onChange: onOwnerChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部货主",
                value: ""
              }),
              (openBlock(), createElementBlock(Fragment, null, renderList(OWNER_OPTIONS, (o) => {
                return createVNode(_component_el_option, {
                  key: o,
                  label: o,
                  value: o
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "fl__label" }, "结构维度", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: ringDim.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((ringDim).value = $event)),
            size: "small",
            onChange: onRingDimChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "pickup" }, {
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("提货方式", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "carrier" }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("承运商", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          class: "sxkb-clear",
          text: "",
          size: "small",
          disabled: !hasFilter.value,
          onClick: resetAll
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode(" 清除筛选 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      createElementVNode("section", _hoisted_16, [
        (errors.metrics)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "指标加载失败：" + toDisplayString(errors.metrics), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadMetrics
              }, {
                default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createElementBlock("div", _hoisted_18, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                return (openBlock(), createElementBlock("article", {
                  key: card.key,
                  class: normalizeClass(["kpi", ['kpi--' + card.tone, { 'is-clickable': card.clickable, 'is-active': card.active, 'is-disabled': !card.clickable }]]),
                  title: card.note,
                  onClick: $event => (card.clickable ? card.onClick() : null)
                }, [
                  createElementVNode("div", _hoisted_20, toDisplayString(card.label), 1),
                  createElementVNode("div", _hoisted_21, [
                    createTextVNode(toDisplayString(card.value), 1),
                    createElementVNode("span", _hoisted_22, toDisplayString(card.unit), 1)
                  ]),
                  createElementVNode("div", _hoisted_23, toDisplayString(card.note), 1),
                  createElementVNode("i", _hoisted_24, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  createElementVNode("span", {
                    class: "kpi__edge",
                    style: normalizeStyle({ background: card.color })
                  }, null, 4)
                ], 10, _hoisted_19))
              }), 128))
            ])), [
              [_directive_loading, loading.metrics]
            ])
      ]),
      createElementVNode("section", {
        class: normalizeClass(["sxkb-fit", consistency.value.ok ? 'is-ok' : 'is-warn'])
      }, [
        createVNode(_component_el_icon, null, {
          default: withCtx(() => [
            (openBlock(), createBlock(resolveDynamicComponent(consistency.value.ok ? unref(CircleCheck) : unref(Warning))))
          ]),
          _: 1
        }),
        createElementVNode("span", _hoisted_25, toDisplayString(consistency.value.text), 1),
        createElementVNode("div", _hoisted_26, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(fitSegs.value, (seg) => {
            return (openBlock(), createElementBlock("span", {
              key: seg.key,
              class: "sxkb-fit__seg",
              style: normalizeStyle({ width: seg.pct + '%', background: seg.color }),
              title: seg.name + ' ' + seg.value
            }, null, 12, _hoisted_27))
          }), 128))
        ])
      ], 2),
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((activeTab).value = $event)),
        class: "sxkb-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, { name: "overview" }, {
            label: withCtx(() => [
              _cache[19] || (_cache[19] = createElementVNode("span", { class: "tab-label" }, "时效总览", -1)),
              createElementVNode("span", _hoisted_28, toDisplayString(num(metrics.delivery_cnt)) + " 车", 1)
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_29, [
                createElementVNode("section", _hoisted_30, [
                  createElementVNode("div", _hoisted_31, [
                    _cache[20] || (_cache[20] = createElementVNode("h3", { class: "blk-title" }, "出库时效趋势", -1)),
                    _cache[21] || (_cache[21] = createElementVNode("span", { class: "blk-hint" }, "按计划出库日 · 出库单数（柱）× 超时率（线）· 点某日下钻当日单据", -1)),
                    createElementVNode("span", _hoisted_32, "共 " + toDisplayString(trendRows.value.length) + " 天 / " + toDisplayString(num(metrics.outbound_cnt)) + " 单", 1)
                  ]),
                  (errors.trend)
                    ? (openBlock(), createElementBlock("div", _hoisted_33, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, "趋势加载失败：" + toDisplayString(errors.trend), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: loadTrend
                        }, {
                          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : withDirectives((openBlock(), createElementBlock("div", _hoisted_34, [
                        createElementVNode("div", {
                          ref_key: "trendEl",
                          ref: trendEl,
                          class: "chart sxkb-trend__chart"
                        }, null, 512),
                        (!loading.trend && !trendRows.value.length)
                          ? (openBlock(), createElementBlock("p", _hoisted_35, [
                              _cache[24] || (_cache[24] = createTextVNode(" 本窗没有出库单 ", -1)),
                              createVNode(_component_el_button, {
                                size: "small",
                                link: "",
                                onClick: resetAll
                              }, {
                                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                                  createTextVNode("清除筛选", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : createCommentVNode("", true)
                      ])), [
                        [_directive_loading, loading.trend]
                      ])
                ]),
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("section", _hoisted_37, [
                    createElementVNode("div", _hoisted_38, [
                      _cache[25] || (_cache[25] = createElementVNode("h3", { class: "blk-title" }, "配送结构", -1)),
                      createElementVNode("span", _hoisted_39, toDisplayString(ringDim.value === 'pickup' ? '按提货方式' : '按承运商') + " · 点扇形过滤 KPI 与排名", 1)
                    ]),
                    (errors.structure)
                      ? (openBlock(), createElementBlock("div", _hoisted_40, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          createElementVNode("span", null, "结构加载失败：" + toDisplayString(errors.structure), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: loadStructure
                          }, {
                            default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : withDirectives((openBlock(), createElementBlock("div", _hoisted_41, [
                          createElementVNode("div", {
                            ref_key: "ringEl",
                            ref: ringEl,
                            class: "chart sxkb-ring__chart"
                          }, null, 512),
                          (!loading.structure && !ringRows.value.length)
                            ? (openBlock(), createElementBlock("p", _hoisted_42, " 本窗没有配送单可分组 "))
                            : createCommentVNode("", true)
                        ])), [
                          [_directive_loading, loading.structure]
                        ])
                  ]),
                  createElementVNode("section", _hoisted_43, [
                    createElementVNode("div", _hoisted_44, [
                      _cache[27] || (_cache[27] = createElementVNode("h3", { class: "blk-title" }, "慢单排名", -1)),
                      _cache[28] || (_cache[28] = createElementVNode("span", { class: "blk-hint" }, "按偏差分钟降序（负=提前）· 点行看单", -1)),
                      createElementVNode("span", _hoisted_45, "共 " + toDisplayString(slowTotal.value) + " 车 · 每页 " + toDisplayString(perPage.value) + " 条", 1)
                    ]),
                    (errors.slow)
                      ? (openBlock(), createElementBlock("div", _hoisted_46, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          createElementVNode("span", null, "排名加载失败：" + toDisplayString(errors.slow), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[3] || (_cache[3] = $event => (loadSlow()))
                          }, {
                            default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!slowRows.value.length && !loading.slow)
                        ? (openBlock(), createElementBlock("div", _hoisted_47, [
                            createVNode(_component_el_icon, { class: "blk-empty__icon" }, {
                              default: withCtx(() => [
                                createVNode(unref(Van))
                              ]),
                              _: 1
                            }),
                            createElementVNode("p", _hoisted_48, toDisplayString(slowEmptyText.value), 1),
                            _cache[31] || (_cache[31] = createElementVNode("p", { class: "blk-empty__sub" }, "可切时间窗、货主或清除结构筛选后再看", -1)),
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: resetAll
                            }, {
                              default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                                createTextVNode("清除筛选", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                        : withDirectives((openBlock(), createBlock(_component_el_table, {
                            key: 2,
                            class: "rank-table",
                            data: slowRows.value,
                            size: "small",
                            height: "272",
                            "row-class-name": rankRowClass,
                            onRowClick: openSlow
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                label: "#",
                                width: "46"
                              }, {
                                default: withCtx((scope) => [
                                  createElementVNode("span", _hoisted_49, toDisplayString((page.value - 1) * perPage.value + scope.$index + 1), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "delivery_no",
                                label: "配送单号",
                                width: "116",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "outbound_no",
                                label: "出库单号",
                                width: "116",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "owner_name",
                                label: "货主",
                                "min-width": "88",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "vehicle_no",
                                label: "车号",
                                width: "78"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "plan_arrive_time",
                                label: "计划到达",
                                width: "108"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "actual_arrive_time",
                                label: "实际到达",
                                width: "108"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "偏差",
                                width: "84",
                                align: "right"
                              }, {
                                default: withCtx((scope) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(["dev", devClass(scope.row.dev_minutes)])
                                  }, toDisplayString(devText(scope.row.dev_minutes)), 3)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"])), [
                            [_directive_loading, loading.slow]
                          ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_pagination, {
                        "current-page": page.value,
                        "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((page).value = $event)),
                        "page-size": perPage.value,
                        total: slowTotal.value,
                        layout: "total, prev, pager, next",
                        background: "",
                        onCurrentChange: onPageChange
                      }, null, 8, ["current-page", "page-size", "total"])
                    ])
                  ])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, { name: "short" }, {
            label: withCtx(() => [
              _cache[32] || (_cache[32] = createElementVNode("span", { class: "tab-label" }, "短拣影响", -1)),
              createElementVNode("span", _hoisted_51, toDisplayString(shortLoaded.value ? num(shortSummary.value.rows_cnt) + ' 行' : '按需加载'), 1)
            ]),
            default: withCtx(() => [
              withDirectives((openBlock(), createElementBlock("div", _hoisted_52, [
                (errors.short)
                  ? (openBlock(), createElementBlock("div", _hoisted_53, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", null, "短拣统计加载失败：" + toDisplayString(errors.short), 1),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: loadShort
                      }, {
                        default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createElementVNode("div", _hoisted_54, [
                        createElementVNode("article", _hoisted_55, [
                          _cache[34] || (_cache[34] = createElementVNode("span", { class: "short-kpi__label" }, "短拣行数", -1)),
                          createElementVNode("b", _hoisted_56, toDisplayString(num(shortSummary.value.short_cnt)), 1),
                          _cache[35] || (_cache[35] = createElementVNode("span", { class: "short-kpi__unit" }, "行", -1))
                        ]),
                        createElementVNode("article", _hoisted_57, [
                          _cache[36] || (_cache[36] = createElementVNode("span", { class: "short-kpi__label" }, "短拣率", -1)),
                          createElementVNode("b", _hoisted_58, toDisplayString(rateText(shortSummary.value.short_rate)), 1),
                          _cache[37] || (_cache[37] = createElementVNode("span", { class: "short-kpi__unit" }, "%", -1))
                        ]),
                        createElementVNode("article", _hoisted_59, [
                          _cache[38] || (_cache[38] = createElementVNode("span", { class: "short-kpi__label" }, "涉及货主", -1)),
                          createElementVNode("b", _hoisted_60, toDisplayString(shortOwners.value.length), 1),
                          _cache[39] || (_cache[39] = createElementVNode("span", { class: "short-kpi__unit" }, "个货主", -1))
                        ]),
                        createElementVNode("article", _hoisted_61, [
                          _cache[40] || (_cache[40] = createElementVNode("span", { class: "short-kpi__label" }, "短拣率分母", -1)),
                          createElementVNode("b", _hoisted_62, toDisplayString(num(shortSummary.value.rows_cnt)), 1),
                          _cache[41] || (_cache[41] = createElementVNode("span", { class: "short-kpi__unit" }, "明细行", -1))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_63, [
                        createElementVNode("section", _hoisted_64, [
                          _cache[42] || (_cache[42] = createElementVNode("div", { class: "blk-head" }, [
                            createElementVNode("h3", { class: "blk-title" }, "货主短拣率 × 准时率"),
                            createElementVNode("span", { class: "blk-hint" }, "短拣行数 ÷ 明细行数；准时率取该货主链上配送单")
                          ], -1)),
                          createElementVNode("div", _hoisted_65, [
                            createElementVNode("div", {
                              ref_key: "shortEl",
                              ref: shortEl,
                              class: "chart sxkb-short__chart"
                            }, null, 512)
                          ])
                        ]),
                        createElementVNode("section", _hoisted_66, [
                          _cache[43] || (_cache[43] = createElementVNode("div", { class: "blk-head" }, [
                            createElementVNode("h3", { class: "blk-title" }, "货主对照"),
                            createElementVNode("span", { class: "blk-hint" }, "短拣率越高条形越长")
                          ], -1)),
                          createVNode(_component_el_table, {
                            data: shortOwners.value,
                            size: "small",
                            class: "short-table"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                prop: "name",
                                label: "货主",
                                "min-width": "100"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "rows_cnt",
                                label: "明细行",
                                width: "72",
                                align: "right"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "short_cnt",
                                label: "短拣行",
                                width: "72",
                                align: "right"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "短拣率",
                                width: "140"
                              }, {
                                default: withCtx((scope) => [
                                  createVNode(_component_el_progress, {
                                    percentage: clampPct(scope.row.short_rate),
                                    "stroke-width": 8,
                                    color: scope.row.short_rate > 0 ? '#D98A1F' : '#2E9E5B',
                                    format: () => rateText(scope.row.short_rate) + '%'
                                  }, null, 8, ["percentage", "color", "format"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "delivery_cnt",
                                label: "配送单",
                                width: "76",
                                align: "right"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "准时率",
                                width: "84",
                                align: "right"
                              }, {
                                default: withCtx((scope) => [
                                  createElementVNode("span", _hoisted_67, toDisplayString(rateText(scope.row.ontime_rate)) + "%", 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"])
                        ])
                      ]),
                      createElementVNode("section", _hoisted_68, [
                        _cache[44] || (_cache[44] = createElementVNode("div", { class: "blk-head" }, [
                          createElementVNode("h3", { class: "blk-title" }, "短拣原因分布"),
                          createElementVNode("span", { class: "blk-hint" }, "字典 lc_outbound_item_ympjdf_short_reason · 无短拣显示 0")
                        ], -1)),
                        createElementVNode("div", _hoisted_69, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(shortReasons.value, (r) => {
                            return (openBlock(), createElementBlock("div", {
                              key: r.name,
                              class: "reason"
                            }, [
                              createElementVNode("span", _hoisted_70, toDisplayString(r.name), 1),
                              createElementVNode("span", _hoisted_71, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: reasonPct(r.rows_cnt) + '%' })
                                }, null, 4)
                              ]),
                              createElementVNode("b", _hoisted_72, toDisplayString(num(r.rows_cnt)), 1)
                            ]))
                          }), 128))
                        ]),
                        (!shortReasons.value.length)
                          ? (openBlock(), createElementBlock("p", _hoisted_73, "本窗没有短拣记录"))
                          : createCommentVNode("", true)
                      ])
                    ], 64))
              ])), [
                [_directive_loading, loading.short]
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: dayOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((dayOpen).value = $event)),
      title: '趋势日下钻 · ' + (dayKey.value || '—'),
      size: "680px",
      class: "sxkb-drawer"
    }, {
      default: withCtx(() => [
        (errors.day)
          ? (openBlock(), createElementBlock("div", _hoisted_74, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "当日明细加载失败：" + toDisplayString(errors.day), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadDay
              }, {
                default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_75, [
                createElementVNode("div", _hoisted_76, [
                  _cache[46] || (_cache[46] = createElementVNode("span", null, "出库单", -1)),
                  createElementVNode("b", null, toDisplayString(dayRows.value.length), 1)
                ]),
                createElementVNode("div", _hoisted_77, [
                  _cache[47] || (_cache[47] = createElementVNode("span", null, "有配送", -1)),
                  createElementVNode("b", null, toDisplayString(dayDelivered.value), 1)
                ]),
                createElementVNode("div", _hoisted_78, [
                  _cache[48] || (_cache[48] = createElementVNode("span", null, "超时", -1)),
                  createElementVNode("b", _hoisted_79, toDisplayString(dayLate.value), 1)
                ])
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: dayRows.value,
                size: "small",
                class: "day-table",
                height: "520"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "outbound_no",
                    label: "出库单号",
                    width: "118",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "owner_name",
                    label: "货主",
                    "min-width": "94",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "pickup_type",
                    label: "提货方式",
                    width: "86"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "plan_out_time",
                    label: "计划出库",
                    width: "112"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "delivery_no",
                    label: "配送单",
                    width: "118",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "偏差",
                    width: "82",
                    align: "right"
                  }, {
                    default: withCtx((scope) => [
                      createElementVNode("span", {
                        class: normalizeClass(["dev", devClass(scope.row.dev_minutes)])
                      }, toDisplayString(devText(scope.row.dev_minutes)), 3)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loading.day]
              ]),
              (!dayRows.value.length)
                ? (openBlock(), createElementBlock("p", _hoisted_80, "该日没有出库单"))
                : createCommentVNode("", true)
            ], 64))
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_drawer, {
      modelValue: slowOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((slowOpen).value = $event)),
      title: "慢单详情",
      size: "520px",
      class: "sxkb-drawer"
    }, {
      default: withCtx(() => [
        (curSlow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_81, [
              createElementVNode("div", _hoisted_82, [
                createElementVNode("div", null, [
                  createElementVNode("p", _hoisted_83, toDisplayString(curSlow.value.delivery_no), 1),
                  createElementVNode("p", _hoisted_84, toDisplayString(curSlow.value.outbound_no) + " · " + toDisplayString(curSlow.value.owner_name), 1)
                ]),
                createElementVNode("span", {
                  class: normalizeClass(["dev-tag", devClass(curSlow.value.dev_minutes)])
                }, toDisplayString(devText(curSlow.value.dev_minutes)), 3)
              ]),
              createVNode(_component_el_descriptions, {
                column: 1,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "提货方式" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.pickup_type || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "车号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.vehicle_no || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "承运商" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.carrier_name || '未指派'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "计划到达" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.plan_arrive_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "实际到达" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.actual_arrive_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "配送状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curSlow.value.status_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "偏差分钟" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(curSlow.value.dev_minutes)) + " 分钟（负=提前）", 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              _cache[51] || (_cache[51] = createElementVNode("p", { class: "slow-detail__tip" }, "本页只读：需要改派车、签收或异常处理时打开配送单表单。", -1)),
              createElementVNode("div", _hoisted_85, [
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  loading: jumping.value,
                  onClick: openDeliveryForm
                }, {
                  default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                    createTextVNode("打开配送单", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading"]),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[7] || (_cache[7] = $event => (slowOpen.value = false))
                }, {
                  default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                    createTextVNode("关闭", -1)
                  ]))]),
                  _: 1
                })
              ]),
              (routeHint.value)
                ? (openBlock(), createElementBlock("p", _hoisted_86, toDisplayString(routeHint.value), 1))
                : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-66827194"]]);

export { Page, Page as default };
