const { ref, reactive, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, Fragment, renderList, createBlock, createTextVNode, createCommentVNode, withDirectives, normalizeClass, resolveDynamicComponent, normalizeStyle, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kckb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "kckb-head" };
const _hoisted_3 = { class: "kckb-head__meta" };
const _hoisted_4 = { class: "kckb-time" };
const _hoisted_5 = { class: "kckb-kpi" };
const _hoisted_6 = { class: "kckb-filter" };
const _hoisted_7 = { class: "fl" };
const _hoisted_8 = { class: "fl" };
const _hoisted_9 = { class: "fl" };
const _hoisted_10 = { class: "fl fl--switch" };
const _hoisted_11 = { class: "kckb-chips" };
const _hoisted_12 = {
  key: 0,
  class: "kckb-blockerr"
};
const _hoisted_13 = {
  key: 1,
  class: "kckb-kpi__cards"
};
const _hoisted_14 = { class: "kpi__label" };
const _hoisted_15 = { class: "kpi__value" };
const _hoisted_16 = { class: "kpi__unit" };
const _hoisted_17 = { class: "kpi__note" };
const _hoisted_18 = { class: "kpi__icon" };
const _hoisted_19 = { class: "kckb-status" };
const _hoisted_20 = { class: "stbar" };
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "stbar__legend" };
const _hoisted_23 = { class: "kckb-block kckb-age" };
const _hoisted_24 = { class: "blk-head" };
const _hoisted_25 = { class: "blk-hint blk-hint--right" };
const _hoisted_26 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_27 = {
  key: 1,
  class: "age-wrap"
};
const _hoisted_28 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_29 = { class: "kckb-block kckb-expiring" };
const _hoisted_30 = { class: "blk-head" };
const _hoisted_31 = { class: "blk-hint blk-hint--right" };
const _hoisted_32 = { class: "exp-slider" };
const _hoisted_33 = { class: "exp-slider__chip" };
const _hoisted_34 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_35 = { class: "blk-foot" };
const _hoisted_36 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_37 = { class: "kckb-block kckb-rank" };
const _hoisted_38 = { class: "blk-head" };
const _hoisted_39 = { class: "blk-hint blk-hint--right" };
const _hoisted_40 = { class: "rank-wrap" };
const _hoisted_41 = { class: "rank-left" };
const _hoisted_42 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_43 = {
  key: 1,
  class: "rank-chart-wrap"
};
const _hoisted_44 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_45 = { class: "rank-right" };
const _hoisted_46 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_47 = {
  key: 1,
  class: "owner-chart-wrap"
};
const _hoisted_48 = { class: "owner-total" };
const _hoisted_49 = { class: "owner-total__value" };
const _hoisted_50 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_51 = { class: "drw" };
const _hoisted_52 = { class: "drw-head" };
const _hoisted_53 = { class: "drw-title" };
const _hoisted_54 = { class: "drw-sub" };
const _hoisted_55 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_56 = { class: "drw-sec" };
const _hoisted_57 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_58 = { class: "drw-sec" };
const _hoisted_59 = { class: "drw-sec__head" };
const _hoisted_60 = { class: "drw-types" };
const _hoisted_61 = { class: "ftype" };
const _hoisted_62 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_63 = { class: "kckb-dlg__bar" };
const _hoisted_64 = { class: "kckb-dlg__name" };
const _hoisted_65 = { class: "kckb-dlg__hint" };
const _hoisted_66 = { class: "kckb-dlg__body" };
const TABLE = 'lc_stock_ledger_ympjdf';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Close, CircleCheck, CircleClose, Warning, Lock, Odometer, TrendCharts, PieChart  } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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
  metrics: '/api/lc/data-service/kn_kcjk_kb_metrics',
  age: '/api/lc/data-service/kn_kcjk_kb_age_band',
  expiring: '/api/lc/data-service/kn_kcjk_kb_expiring',
  rank: '/api/lc/data-service/kn_kcjk_kb_sku_rank',
  owner: '/api/lc/data-service/kn_kcjk_kb_owner_share',
  ledger: '/api/lc/data-service/kn_kcjk_kb_ledger_rows',
  flow: '/api/lc/data-service/kn_kcjk_kb_flow_trend'
};
const DAY_STEPS = [7, 30, 60, 90];
const BANDS = ['0-30', '31-60', '61-90', '90+'];
const BAND_LABELS = { '0-30': '0~30 天', '31-60': '31~60 天', '61-90': '61~90 天', '90+': '90 天以上' };
const STATUS_FALLBACK = { '387698349102469120': '在库', '387698349136023552': '锁定', '387698349161189376': '冻结' };
const TYPE_FALLBACK = {
  '387698354169188352': '上架入库',
  '387698354206937088': '移库',
  '387698354236297216': '拣货出库',
  '387698354265657344': '盘点调整'
};
const TYPE_COLOR = {
  '387698354169188352': '#1B5FA8',
  '387698354206937088': '#2AA6A6',
  '387698354236297216': '#D98A1F',
  '387698354265657344': '#7A5AF8'
};
const OWNER_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F'];

const metadataStore = useMetadataStore();
const dictStatus = ref([]);
const dictType = ref([]);

const filters = reactive({ ownerName: '', ledgerStatus: '', zone: '' });
const myZone = ref(false);
const ageBand = ref('');
const daysIndex = ref(1);
const days = computed(() => DAY_STEPS[daysIndex.value]);
const ageBandLabel = computed(() => BAND_LABELS[ageBand.value] || '');

const metrics = reactive({
  ledger_rows: '', in_rows: '', in_qty: '', expiring_cnt: '',
  lock_rows: '', freeze_rows: '', old90_rows: '', in_avail_qty: '',
  expiring7_cnt: '', expired_cnt: '', owner_list: '', zone_list: ''
});
const metricsLoading = ref(false);
const metricsError = ref('');
const dataTime = ref('');
const refreshing = ref(false);

const ageRows = ref([]);
const ageLoading = ref(false);
const ageError = ref('');

const expRows = ref([]);
const expTotal = ref(0);
const expPage = ref(1);
const expLoading = ref(false);
const expError = ref('');

const rankRows = ref([]);
const rankTotal = ref(0);
const rankPage = ref(1);
const rankLoading = ref(false);
const rankError = ref('');

const ownerRows = ref([]);
const ownerTotalQty = ref(0);
const ownerLoading = ref(false);
const ownerError = ref('');

const drawerOpen = ref(false);
const drawerSku = ref('');
const drawerLedgerNo = ref('');
const ledgerRows = ref([]);
const ledgerLoading = ref(false);
const ledgerError = ref('');
const drawerFlows = ref([]);
const flowLoading = ref(false);
const flowError = ref('');

const formOpen = ref(false);
const formTitle = ref('');
const formId = ref('');
const formMode = ref('view');
const formPath = ref('');

const ageEl = ref(null);
const rankEl = ref(null);
const ownerEl = ref(null);
let ageChart = null;
let rankChart = null;
let ownerChart = null;
let timer = null;
let seq = { metrics: 0, age: 0, expiring: 0, rank: 0, owner: 0, ledger: 0, flow: 0 };

const dayMarks = { 0: '7', 1: '30', 2: '60', 3: '90' };

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  try {
    const v = sessionStorage.getItem('App-Id');
    if (v) return v
  } catch (e) {
    /* 路由解析兜底 */
  }
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
const appId = currentAppId();

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmtTime(v) {
  if (!v) return '—'
  const s = String(v).replace('T', ' ');
  return s.length > 16 ? s.slice(0, 16) : s
}
function fmtNum(v) {
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  return data && Array.isArray(data.rows) ? data.rows : []
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const d = res.data || {};
  return { rows: rowsOf(d), total: Number(d && d.total !== undefined ? d.total : rowsOf(d).length) }
}

function flattenOptions(nodes, out) {
(nodes || []).forEach((node) => {
    const label = node.label || node.name || '';
    const children = Array.isArray(node.children) ? node.children : [];
    const raw = node.value;
    if (raw === null || raw === undefined || raw === '' || /分类$/.test(label)) {
      if (children.length) flattenOptions(children, out);
      return
    }
    const idValue = node.id === undefined || node.id === null ? raw : node.id;
    if (label) out.push({ value: String(idValue), label: label });
    if (children.length) flattenOptions(children, out);
  });
  return out
}
function loadDicts() {
  try {
    const p = metadataStore.getCategoryTree(TABLE + '_ledger_status', appId);
    if (p && typeof p.then === 'function') {
      p.then((d) => { dictStatus.value = flattenOptions(d, []); }).catch(() => { dictStatus.value = []; });
    } else {
      dictStatus.value = flattenOptions(p, []);
    }
  } catch (e) {
    dictStatus.value = [];
  }
  try {
    const q = metadataStore.getCategoryTree('lc_stock_flow_ympjdf_change_type', appId);
    if (q && typeof q.then === 'function') {
      q.then((d) => { dictType.value = flattenOptions(d, []); }).catch(() => { dictType.value = []; });
    } else {
      dictType.value = flattenOptions(q, []);
    }
  } catch (e) {
    dictType.value = [];
  }
}
function statusLabel(v) {
  const hit = (dictStatus.value || []).find((o) => String(o.value) === String(v));
  return hit ? hit.label : (STATUS_FALLBACK[String(v)] || '未设')
}
function typeLabel(v) {
  const hit = (dictType.value || []).find((o) => String(o.value) === String(v));
  return hit ? hit.label : (TYPE_FALLBACK[String(v)] || '其他')
}
const statusOptionList = computed(() => (dictStatus.value.length ? dictStatus.value : Object.keys(STATUS_FALLBACK).map((k) => ({ value: k, label: STATUS_FALLBACK[k] }))));
const ownerOptions = computed(() => (metrics.owner_list ? String(metrics.owner_list).split(',').filter(Boolean) : []));
const zoneOptions = computed(() => (metrics.zone_list ? String(metrics.zone_list).split(',').filter(Boolean) : []));

const ageTotal = computed(() => ageRows.value.reduce((s, r) => s + num(r.cnt), 0));
const hasFilter = computed(() => !!(filters.ownerName || filters.ledgerStatus || filters.zone || ageBand.value));

const kpiCards = computed(() => {
  const old90 = num(metrics.old90_rows);
  const ratio = num(metrics.ledger_rows) ? ((old90 * 100) / num(metrics.ledger_rows)).toFixed(1) : '0.0';
  return [
    {
      key: 'inRows', label: '在库台账行数', unit: '行', tone: 'blue', icon: CircleCheck,
      value: metrics.in_rows === '' ? '—' : fmtNum(metrics.in_rows),
      note: metrics.in_rows !== '' && num(metrics.in_rows) === 0
        ? '当前筛选下无在库台账'
        : '锁定 ' + fmtNum(metrics.lock_rows) + ' · 冻结 ' + fmtNum(metrics.freeze_rows)
    },
    {
      key: 'inQty', label: '在库总量', unit: '', tone: 'teal', icon: Odometer,
      value: metrics.in_qty === '' ? '—' : fmtNum(metrics.in_qty),
      note: '可用 ' + fmtNum(metrics.in_avail_qty) + ' · 按台账在库状态合计'
    },
    {
      key: 'expiring', label: '临期批次数', unit: '行', tone: 'amber', icon: Warning,
      value: metrics.expiring_cnt === '' ? '—' : fmtNum(metrics.expiring_cnt),
      note: '90 天内且台账在库 · 7 天内 ' + fmtNum(metrics.expiring7_cnt) + ' · 已过期 ' + fmtNum(metrics.expired_cnt)
    },
    {
      key: 'old90', label: '超 90 天库龄占比', unit: '%', tone: 'red', icon: TrendCharts,
      value: ratio,
      note: fmtNum(old90) + ' / ' + fmtNum(metrics.ledger_rows) + ' 行'
    }
  ]
});

const statusSegs = computed(() => {
  const total = num(metrics.ledger_rows) || 1;
  const list = [
    { key: 'in', label: '在库', cnt: num(metrics.in_rows), color: '#1B5FA8' },
    { key: 'lock', label: '锁定', cnt: num(metrics.lock_rows), color: '#5B6B82' },
    { key: 'freeze', label: '冻结', cnt: num(metrics.freeze_rows), color: '#B9C4D4' }
  ];
  return list.map((s) => ({ ...s, pct: (s.cnt * 100) / total }))
});

const consistency = computed(() => {
  const statusSum = num(metrics.in_rows) + num(metrics.lock_rows) + num(metrics.freeze_rows);
  const rows = num(metrics.ledger_rows);
  const ok = statusSum > 0 && statusSum === rows && ageTotal.value === rows;
  return {
    ok: ok,
    text: ok ? '口径咬合 ' + fmtNum(rows) + ' 行' : '口径待校：状态 ' + fmtNum(statusSum) + ' / 库龄 ' + fmtNum(ageTotal.value) + ' / 台账 ' + fmtNum(rows)
  }
});

const flowTypeSegs = computed(() => {
  const map = {};
  drawerFlows.value.forEach((f) => {
    const k = String(f.change_type || 'other');
    map[k] = (map[k] || 0) + 1;
  });
  return Object.keys(map).map((k) => ({ key: k, label: typeLabel(k), cnt: map[k], color: typeColor(k) }))
});

function typeColor(v) {
  return TYPE_COLOR[String(v)] || '#7FB6E8'
}
function statusTagClass(v) {
  const k = String(v);
  if (k === '387698349102469120') return 'status-tag--in'
  if (k === '387698349136023552') return 'status-tag--lock'
  return 'status-tag--freeze'
}
function remainText(v) {
  const d = Number(v);
  if (isNaN(d)) return '—'
  if (d < 0) return '已过期 ' + Math.abs(d) + ' 天'
  if (d === 0) return '今天到期'
  return '剩 ' + d + ' 天'
}
function remainClass(v) {
  const d = Number(v);
  if (isNaN(d)) return ''
  if (d < 0) return 'remain--danger'
  if (d <= 7) return 'remain--warning'
  return 'remain--normal'
}

function readQuery() {
  if (typeof location === 'undefined') return
  const q = new URLSearchParams(location.search || '');
  filters.ownerName = q.get('ownerName') || '';
  filters.ledgerStatus = q.get('ledgerStatus') || '';
  filters.zone = q.get('zone') || '';
  const band = q.get('band') || '';
  ageBand.value = BANDS.indexOf(band) >= 0 ? band : '';
  const d = Number(q.get('days'));
  const idx = DAY_STEPS.indexOf(d);
  if (idx >= 0) daysIndex.value = idx;
  myZone.value = !!q.get('myZone');
}
function syncQuery() {
  if (typeof location === 'undefined' || !window.history || !window.history.replaceState) return
  const q = new URLSearchParams(location.search || '');
  const pairs = {
    ownerName: filters.ownerName,
    ledgerStatus: filters.ledgerStatus,
    zone: filters.zone,
    band: ageBand.value,
    days: String(days.value),
    myZone: myZone.value ? '1' : ''
  };
  Object.keys(pairs).forEach((k) => {
    if (pairs[k]) q.set(k, pairs[k]);
    else q.delete(k);
  });
  const next = location.pathname + (q.toString() ? '?' + q.toString() : '');
  window.history.replaceState(null, '', next);
}

async function loadMetrics() {
  const token = ++seq.metrics;
  metricsLoading.value = true;
  metricsError.value = '';
  try {
    const res = await callService(API.metrics, filterPayload());
    if (token !== seq.metrics) return
    const row = res.rows[0] || {};
    Object.keys(metrics).forEach((k) => { metrics[k] = row[k] === undefined || row[k] === null ? '' : row[k]; });
    dataTime.value = new Date().toLocaleString('zh-CN', { hour12: false });
  } catch (e) {
    if (token !== seq.metrics) return
    metricsError.value = e.message || '取数失败';
    Object.keys(metrics).forEach((k) => { metrics[k] = ''; });
  } finally {
    if (token === seq.metrics) metricsLoading.value = false;
  }
}

async function loadAge() {
  const token = ++seq.age;
  ageLoading.value = true;
  ageError.value = '';
  try {
    const res = await callService(API.age, filterPayload());
    if (token !== seq.age) return
    ageRows.value = BANDS.map((b) => {
      const hit = res.rows.find((r) => String(r.band) === b);
      return { band: b, cnt: hit ? num(hit.cnt) : 0, qty: hit ? num(hit.qty) : 0 }
    });
    await nextTick();
    renderAge();
  } catch (e) {
    if (token !== seq.age) return
    ageError.value = e.message || '取数失败';
    ageRows.value = [];
  } finally {
    if (token === seq.age) ageLoading.value = false;
  }
}

async function loadExpiring() {
  const token = ++seq.expiring;
  expLoading.value = true;
  expError.value = '';
  try {
    const res = await callService(API.expiring, Object.assign(filterPayload(), {
      days: days.value,
      ageBand: ageBand.value,
      page: expPage.value,
      perPage: 10
    }));
    if (token !== seq.expiring) return
    expRows.value = res.rows;
    expTotal.value = res.total;
    if (!res.rows.length && expPage.value > 1) {
      expPage.value = 1;
      await loadExpiring();
    }
  } catch (e) {
    if (token !== seq.expiring) return
    expError.value = e.message || '取数失败';
    expRows.value = [];
  } finally {
    if (token === seq.expiring) expLoading.value = false;
  }
}

async function loadRank() {
  const token = ++seq.rank;
  rankLoading.value = true;
  rankError.value = '';
  try {
    const res = await callService(API.rank, Object.assign(filterPayload(), {
      days: days.value,
      page: rankPage.value,
      perPage: 10
    }));
    if (token !== seq.rank) return
    rankRows.value = res.rows;
    rankTotal.value = res.total;
    await nextTick();
    renderRank();
  } catch (e) {
    if (token !== seq.rank) return
    rankError.value = e.message || '取数失败';
    rankRows.value = [];
  } finally {
    if (token === seq.rank) rankLoading.value = false;
  }
}

async function loadOwner() {
  const token = ++seq.owner;
  ownerLoading.value = true;
  ownerError.value = '';
  try {
    const res = await callService(API.owner, filterPayload());
    if (token !== seq.owner) return
    ownerRows.value = res.rows;
    ownerTotalQty.value = res.rows.reduce((s, r) => s + num(r.qty), 0);
    await nextTick();
    renderOwner();
  } catch (e) {
    if (token !== seq.owner) return
    ownerError.value = e.message || '取数失败';
    ownerRows.value = [];
  } finally {
    if (token === seq.owner) ownerLoading.value = false;
  }
}

function filterPayload() {
  return {
    ownerName: filters.ownerName || '',
    ledgerStatus: filters.ledgerStatus || '',
    zone: filters.zone || ''
  }
}

function renderAge() {
  if (!ageEl.value) return
  if (!ageChart) {
    ageChart = echarts.init(ageEl.value);
    ageChart.on('click', (p) => {
      const band = BANDS[p.dataIndex];
      if (band) toggleBand(band);
    });
  }
  const selected = ageBand.value;
  ageChart.setOption({
    grid: { left: 12, right: 12, top: 30, bottom: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      formatter: (params) => {
        const p = params[0] || {};
        const row = ageRows.value[p.dataIndex] || {};
        return BAND_LABELS[row.band] + '<br/>台账 ' + fmtNum(row.cnt) + ' 行 · 数量 ' + fmtNum(row.qty)
      }
    },
    xAxis: {
      type: 'category',
      data: ageRows.value.map((r) => BAND_LABELS[r.band]),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#EEF3FA' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [{
      type: 'bar',
      barWidth: 44,
      data: ageRows.value.map((r) => ({
        value: r.cnt,
        itemStyle: {
          color: r.band === selected ? '#1B5FA8' : 'rgba(27,95,168,.32)',
          borderRadius: [6, 6, 0, 0],
          borderWidth: r.band === selected ? 3 : 0,
          borderColor: '#7FB6E8'
        }
      })),
      label: { show: true, position: 'top', color: '#06122A', fontSize: 12, formatter: (p) => p.value + ' 行' }
    }]
  }, true);
}

function renderRank() {
  if (!rankEl.value) return
  if (!rankChart) {
    rankChart = echarts.init(rankEl.value);
    rankChart.on('click', (p) => {
      const row = rankRows.value[p.dataIndex];
      if (row) openDrawer(row);
    });
  }
  const rows = rankRows.value.slice(0, 10);
  const cats = rows.map((r) => r.sku_code).reverse();
  const vals = rows.map((r) => num(r.stock_qty)).reverse();
  rankChart.setOption({
    grid: { left: 12, right: 46, top: 8, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#EEF3FA' } }, axisLabel: { color: '#5B6B82', fontSize: 12 } },
    yAxis: {
      type: 'category',
      data: cats,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [{
      type: 'bar',
      barWidth: 12,
      data: vals,
      itemStyle: { borderRadius: [0, 6, 6, 0], color: '#1B5FA8' },
      label: { show: true, position: 'right', color: '#06122A', fontSize: 12 }
    }]
  }, true);
}

function renderOwner() {
  if (!ownerEl.value) return
  if (!ownerChart) {
    ownerChart = echarts.init(ownerEl.value);
    ownerChart.on('click', (p) => {
      const row = ownerRows.value[p.dataIndex];
      if (row) applyOwner(row.owner_name);
    });
  }
  const total = ownerRows.value.reduce((s, r) => s + num(r.qty), 0) || 1;
  ownerChart.setOption({
    tooltip: {
      trigger: 'item',
      formatter: (p) => p.name + '<br/>' + fmtNum(p.value) + '（' + ((p.value * 100) / total).toFixed(1) + '%）'
    },
    legend: { bottom: 0, icon: 'circle', textStyle: { color: '#5B6B82', fontSize: 12 } },
    series: [{
      type: 'pie',
      radius: ['48%', '70%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      label: { formatter: '{b}\n{d}%', color: '#5B6B82', fontSize: 12 },
      labelLine: { length: 8, length2: 8 },
      data: ownerRows.value.map((r, i) => ({
        name: r.owner_name,
        value: num(r.qty),
        itemStyle: { color: OWNER_COLORS[i % OWNER_COLORS.length] }
      }))
    }]
  }, true);
}

function onResize() {
[ageChart, rankChart, ownerChart].forEach((c) => { if (c) c.resize(); });
}

function toggleBand(band) {
  ageBand.value = ageBand.value === band ? '' : band;
  expPage.value = 1;
  syncQuery();
  renderAge();
  loadExpiring();
}
function clearBand() {
  if (!ageBand.value) return
  ageBand.value = '';
  expPage.value = 1;
  syncQuery();
  renderAge();
  loadExpiring();
}
function onDaysChange() {
  expPage.value = 1;
  syncQuery();
  loadExpiring();
}
function widenDays() {
  daysIndex.value = 3;
  expPage.value = 1;
  syncQuery();
  loadExpiring();
}
function onFilterChange() {
  expPage.value = 1;
  rankPage.value = 1;
  syncQuery();
  loadMetrics();
  loadAge();
  loadExpiring();
  loadRank();
  loadOwner();
}
function onMyZone(val) {
  if (val) {
    filters.zone = zoneOptions.value[0] || 'LOC-A';
  } else {
    filters.zone = '';
  }
  onFilterChange();
}
function clearFilters() {
  filters.ownerName = '';
  filters.ledgerStatus = '';
  filters.zone = '';
  myZone.value = false;
  ageBand.value = '';
  expPage.value = 1;
  rankPage.value = 1;
  syncQuery();
  loadMetrics();
  loadAge();
  loadExpiring();
  loadRank();
  loadOwner();
}
function applyOwner(name) {
  filters.ownerName = filters.ownerName === name ? '' : name;
  onFilterChange();
}

function onExpRowClick(row) {
  openDrawer(row);
}
function onRankRowClick(row) {
  openDrawer(row);
}
function openDrawer(row) {
  drawerSku.value = row.sku_code || '';
  drawerLedgerNo.value = row.ledger_no || '';
  ledgerRows.value = [];
  drawerFlows.value = [];
  ledgerError.value = '';
  flowError.value = '';
  drawerOpen.value = true;
  loadDrawer();
}
async function loadDrawer() {
  const sku = drawerSku.value;
  const t1 = ++seq.ledger;
  const t2 = ++seq.flow;
  ledgerLoading.value = true;
  flowLoading.value = true;
  ledgerError.value = '';
  flowError.value = '';
  try {
    const res = await callService(API.ledger, { skuCode: sku });
    if (t1 === seq.ledger) ledgerRows.value = res.rows;
  } catch (e) {
    if (t1 === seq.ledger) ledgerError.value = e.message || '取数失败';
  } finally {
    if (t1 === seq.ledger) ledgerLoading.value = false;
  }
  try {
    const res = await callService(API.flow, { skuCode: sku });
    if (t2 === seq.flow) drawerFlows.value = res.rows;
  } catch (e) {
    if (t2 === seq.flow) flowError.value = e.message || '取数失败';
  } finally {
    if (t2 === seq.flow) flowLoading.value = false;
  }
}
function reloadDrawer() {
  loadDrawer();
}
function onDrawerClosed() {
  drawerSku.value = '';
  ledgerRows.value = [];
  drawerFlows.value = [];
}

function openLedgerForm(row) {
  formTitle.value = '台账单据 · ' + (row.ledger_no || '');
  formId.value = row.id ? String(row.id) : '';
  formMode.value = 'view';
  formPath.value = '/app/' + appId + '/dynamic/' + TABLE + '/form';
  formOpen.value = true;
}
function onFormSuccess() {
  formOpen.value = false;
}
function onFormSwitch(mode) {
  formMode.value = mode;
}
function onFormClosed() {
  formId.value = '';
}

async function refreshAll(manual) {
  if (manual) refreshing.value = true;
  try {
    await Promise.all([loadMetrics(), loadAge(), loadExpiring(), loadRank(), loadOwner()]);
  } finally {
    if (manual) {
      refreshing.value = false;
      ElMessage({ message: '已刷新至 ' + (dataTime.value || '最新'), type: 'success', duration: 1500 });
    }
  }
}
function tick() {
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
  refreshAll(false);
}

onMounted(async () => {
  readQuery();
  loadDicts();
  if (myZone.value && !filters.zone) filters.zone = 'LOC-A';
  await nextTick();
  await refreshAll(false);
  window.addEventListener('resize', onResize);
  timer = setInterval(tick, 60000);
});
onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
  window.removeEventListener('resize', onResize)
  ;[ageChart, rankChart, ownerChart].forEach((c) => { if (c) c.dispose(); });
  ageChart = null;
  rankChart = null;
  ownerChart = null;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[12] || (_cache[12] = createElementVNode("div", { class: "kckb-head__main" }, [
        createElementVNode("h2", { class: "kckb-head__title" }, "库存健康度看板"),
        createElementVNode("p", { class: "kckb-head__sub" }, "M09 库存台账 × M10 库存流水只读汇总 · 库龄按最早一笔流水推算 · 本页不写库")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "kckb-refresh",
          size: "small",
          loading: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (refreshAll(true)))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[11] || (_cache[11] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "fl__label" }, "货主", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.ownerName,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.ownerName) = $event)),
            size: "small",
            clearable: "",
            placeholder: "全部货主",
            style: {"width":"172px"},
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(ownerOptions.value, (o) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: o,
                  label: o,
                  value: o
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "fl__label" }, "台账状态", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.ledgerStatus,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.ledgerStatus) = $event)),
            size: "small",
            clearable: "",
            placeholder: "全部状态",
            style: {"width":"132px"},
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptionList.value, (o) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: o.value,
                  label: o.label,
                  value: o.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_9, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "fl__label" }, "库区", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.zone,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.zone) = $event)),
            size: "small",
            clearable: "",
            disabled: myZone.value,
            placeholder: "全部库区",
            style: {"width":"128px"},
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(zoneOptions.value, (z) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: z,
                  label: z,
                  value: z
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "fl__label" }, "我的库区", -1)),
          createVNode(_component_el_switch, {
            modelValue: myZone.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((myZone).value = $event)),
            size: "small",
            onChange: onMyZone
          }, null, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          class: "kckb-clear",
          size: "small",
          text: "",
          disabled: !hasFilter.value,
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createElementVNode("div", _hoisted_11, [
          (ageBand.value)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 0,
                type: "primary",
                effect: "light",
                size: "small",
                closable: "",
                onClose: clearBand
              }, {
                default: withCtx(() => [
                  createTextVNode(" 库龄：" + toDisplayString(ageBandLabel.value), 1)
                ]),
                _: 1
              }))
            : createCommentVNode("", true),
          createVNode(_component_el_tag, {
            type: "warning",
            effect: "plain",
            size: "small"
          }, {
            default: withCtx(() => [
              createTextVNode("临期 ≤" + toDisplayString(days.value) + " 天", 1)
            ]),
            _: 1
          })
        ])
      ]),
      (metricsError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(CircleClose))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "指标取数失败：" + toDisplayString(metricsError.value), 1),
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
        : withDirectives((openBlock(), createElementBlock("div", _hoisted_13, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
              return (openBlock(), createElementBlock("article", {
                key: card.key,
                class: normalizeClass(["kpi", 'kpi--' + card.tone])
              }, [
                createElementVNode("div", _hoisted_14, toDisplayString(card.label), 1),
                createElementVNode("div", _hoisted_15, [
                  createTextVNode(toDisplayString(card.value), 1),
                  createElementVNode("span", _hoisted_16, toDisplayString(card.unit), 1)
                ]),
                createElementVNode("div", _hoisted_17, toDisplayString(card.note), 1),
                createElementVNode("i", _hoisted_18, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
                    ]),
                    _: 2
                  }, 1024)
                ])
              ], 2))
            }), 128))
          ])), [
            [_directive_loading, metricsLoading.value]
          ]),
      createElementVNode("div", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(statusSegs.value, (seg) => {
            return (openBlock(), createElementBlock("span", {
              key: seg.key,
              class: "stbar__seg",
              style: normalizeStyle({ width: seg.pct + '%', background: seg.color }),
              title: seg.label + ' ' + seg.cnt + ' 行'
            }, null, 12, _hoisted_21))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_22, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(statusSegs.value, (seg) => {
            return (openBlock(), createElementBlock("span", {
              key: seg.key,
              class: "stbar__item"
            }, [
              createElementVNode("i", {
                style: normalizeStyle({ background: seg.color })
              }, null, 4),
              createTextVNode(toDisplayString(seg.label) + " " + toDisplayString(seg.cnt), 1)
            ]))
          }), 128))
        ]),
        createElementVNode("div", {
          class: normalizeClass(["kckb-fit", consistency.value.ok ? 'kckb-fit--ok' : 'kckb-fit--warn'])
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(consistency.value.ok ? unref(CircleCheck) : unref(Warning))))
            ]),
            _: 1
          }),
          createElementVNode("span", null, toDisplayString(consistency.value.text), 1)
        ], 2)
      ])
    ]),
    createElementVNode("section", _hoisted_23, [
      createElementVNode("div", _hoisted_24, [
        _cache[19] || (_cache[19] = createElementVNode("h3", { class: "blk-title" }, "库龄分布", -1)),
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "blk-hint" }, "库龄＝距该台账最早一笔流水天数 · 点柱选中档位，再点取消 · 边界含左不含右", -1)),
        createElementVNode("span", _hoisted_25, "四档合计 " + toDisplayString(ageTotal.value) + " 行", 1)
      ]),
      (ageError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_26, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(CircleClose))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "库龄分布取数失败：" + toDisplayString(ageError.value), 1),
            createVNode(_component_el_button, {
              size: "small",
              onClick: loadAge
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]))
        : withDirectives((openBlock(), createElementBlock("div", _hoisted_27, [
            createElementVNode("div", {
              ref_key: "ageEl",
              ref: ageEl,
              class: "age-chart"
            }, null, 512),
            (!ageLoading.value && !ageRows.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_28, [
                  _cache[23] || (_cache[23] = createTextVNode(" 当前筛选下没有台账 ", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    link: "",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true)
          ])), [
            [_directive_loading, ageLoading.value]
          ])
    ]),
    createElementVNode("section", _hoisted_29, [
      createElementVNode("div", _hoisted_30, [
        _cache[24] || (_cache[24] = createElementVNode("h3", { class: "blk-title" }, "临期清单", -1)),
        _cache[25] || (_cache[25] = createElementVNode("span", { class: "blk-hint" }, "滑杆定阈值，松手取数；剩余为负标红", -1)),
        createElementVNode("span", _hoisted_31, "命中 " + toDisplayString(expTotal.value) + " 行", 1)
      ]),
      createElementVNode("div", _hoisted_32, [
        _cache[26] || (_cache[26] = createElementVNode("span", { class: "exp-slider__label" }, "临期天数", -1)),
        createVNode(_component_el_slider, {
          modelValue: daysIndex.value,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((daysIndex).value = $event)),
          class: "exp-slider__bar",
          min: 0,
          max: 3,
          step: 1,
          "show-stops": "",
          marks: dayMarks,
          onChange: onDaysChange
        }, null, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_33, "≤" + toDisplayString(days.value) + " 天 · 命中 " + toDisplayString(expTotal.value) + " 行", 1)
      ]),
      (expError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_34, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(CircleClose))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "清单取数失败：" + toDisplayString(expError.value), 1),
            createVNode(_component_el_button, {
              size: "small",
              onClick: loadExpiring
            }, {
              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]))
        : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: expRows.value,
              class: "kckb-table",
              size: "small",
              height: "196",
              onRowClick: onExpRowClick
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "ledger_no",
                  label: "台账编号",
                  "min-width": "118",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "owner_name",
                  label: "货主",
                  "min-width": "126",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "sku_code",
                  label: "SKU",
                  "min-width": "112",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "batch_no",
                  label: "批次",
                  "min-width": "92",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "location_code",
                  label: "库位",
                  "min-width": "98",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "expire_date",
                  label: "到期日",
                  "min-width": "104"
                }),
                createVNode(_component_el_table_column, {
                  label: "剩余天数",
                  "min-width": "108"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["remain", remainClass(row.remain_days)])
                    }, toDisplayString(remainText(row.remain_days)), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "台账状态",
                  "min-width": "96"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["status-tag", statusTagClass(row.ledger_status)])
                    }, toDisplayString(row.status_name || statusLabel(row.ledger_status)), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "",
                  width: "76",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      size: "small",
                      onClick: withModifiers($event => (openDrawer(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("查看", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, expLoading.value]
            ]),
            createElementVNode("div", _hoisted_35, [
              (!expLoading.value && !expRows.value.length)
                ? (openBlock(), createElementBlock("p", _hoisted_36, [
                    _cache[31] || (_cache[31] = createTextVNode(" 当前档位与阈值下没有批次 ", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      link: "",
                      onClick: widenDays
                    }, {
                      default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                        createTextVNode("放宽到 90 天", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      link: "",
                      onClick: clearBand
                    }, {
                      default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                        createTextVNode("清除档位", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true),
              createVNode(_component_el_pagination, {
                "current-page": expPage.value,
                "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((expPage).value = $event)),
                class: "kckb-pager",
                size: "small",
                layout: "total, prev, pager, next",
                "page-size": 10,
                total: expTotal.value,
                onCurrentChange: loadExpiring
              }, null, 8, ["current-page", "total"])
            ])
          ], 64))
    ]),
    createElementVNode("section", _hoisted_37, [
      createElementVNode("div", _hoisted_38, [
        _cache[32] || (_cache[32] = createElementVNode("h3", { class: "blk-title" }, "SKU 库存排名", -1)),
        _cache[33] || (_cache[33] = createElementVNode("span", { class: "blk-hint" }, "按在库数量降序 · 并列按 SKU 编码升序 · 点行开批次抽屉", -1)),
        createElementVNode("span", _hoisted_39, "共 " + toDisplayString(rankTotal.value) + " 个 SKU", 1)
      ]),
      createElementVNode("div", _hoisted_40, [
        createElementVNode("div", _hoisted_41, [
          (rankError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, "排名取数失败：" + toDisplayString(rankError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadRank
                }, {
                  default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : withDirectives((openBlock(), createElementBlock("div", _hoisted_43, [
                createElementVNode("div", {
                  ref_key: "rankEl",
                  ref: rankEl,
                  class: "rank-chart"
                }, null, 512),
                createVNode(_component_el_table, {
                  data: rankRows.value,
                  class: "kckb-table kckb-table--rank",
                  size: "small",
                  height: "132",
                  onRowClick: onRankRowClick
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "#",
                      width: "46"
                    }, {
                      default: withCtx(({ $index }) => [
                        createTextVNode(toDisplayString((rankPage.value - 1) * 10 + $index + 1), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "sku_code",
                      label: "SKU",
                      "min-width": "118",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "owner_name",
                      label: "货主",
                      "min-width": "124",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "stock_qty",
                      label: "在库数量",
                      "min-width": "96",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "近 90 天",
                      "min-width": "86",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.flow_cnt_90d || 0) + " 笔", 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                (!rankLoading.value && !rankRows.value.length)
                  ? (openBlock(), createElementBlock("p", _hoisted_44, [
                      _cache[36] || (_cache[36] = createTextVNode(" 当前筛选下没有 SKU ", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        link: "",
                        onClick: clearFilters
                      }, {
                        default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : createCommentVNode("", true),
                createVNode(_component_el_pagination, {
                  "current-page": rankPage.value,
                  "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((rankPage).value = $event)),
                  class: "kckb-pager",
                  size: "small",
                  layout: "total, prev, pager, next",
                  "page-size": 10,
                  total: rankTotal.value,
                  onCurrentChange: loadRank
                }, null, 8, ["current-page", "total"])
              ])), [
                [_directive_loading, rankLoading.value]
              ])
        ]),
        createElementVNode("div", _hoisted_45, [
          _cache[40] || (_cache[40] = createElementVNode("div", { class: "owner-head" }, [
            createElementVNode("span", { class: "owner-title" }, "货主库存占比"),
            createElementVNode("span", { class: "owner-hint" }, "点扇区按货主筛选")
          ], -1)),
          (ownerError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[38] || (_cache[38] = createElementVNode("span", null, "占比取数失败", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadOwner
                }, {
                  default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : withDirectives((openBlock(), createElementBlock("div", _hoisted_47, [
                createElementVNode("div", {
                  ref_key: "ownerEl",
                  ref: ownerEl,
                  class: "owner-chart"
                }, null, 512),
                createElementVNode("div", _hoisted_48, [
                  _cache[39] || (_cache[39] = createElementVNode("span", { class: "owner-total__label" }, "总库存", -1)),
                  createElementVNode("span", _hoisted_49, toDisplayString(fmtNum(ownerTotalQty.value)), 1)
                ]),
                (!ownerLoading.value && !ownerRows.value.length)
                  ? (openBlock(), createElementBlock("p", _hoisted_50, "暂无货主库存"))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, ownerLoading.value]
              ])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((drawerOpen).value = $event)),
      class: "kckb-drawer",
      size: "46%",
      "with-header": false,
      onClosed: onDrawerClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_51, [
          createElementVNode("div", _hoisted_52, [
            createElementVNode("div", null, [
              createElementVNode("h3", _hoisted_53, "批次明细 · " + toDisplayString(drawerSku.value || '—'), 1),
              createElementVNode("p", _hoisted_54, "台账 " + toDisplayString(ledgerRows.value.length) + " 行 · 近 90 天流水 " + toDisplayString(drawerFlows.value.length) + " 笔", 1)
            ]),
            createVNode(_component_el_button, {
              link: "",
              onClick: _cache[8] || (_cache[8] = $event => (drawerOpen.value = false))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Close))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          (ledgerError.value || flowError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_55, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(ledgerError.value ? '台账取数失败：' + ledgerError.value : '流水取数失败：' + flowError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: reloadDrawer
                }, {
                  default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                withDirectives((openBlock(), createElementBlock("div", _hoisted_56, [
                  _cache[43] || (_cache[43] = createElementVNode("h4", { class: "drw-sec__title" }, "台账行", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(ledgerRows.value, (row) => {
                    return (openBlock(), createBlock(_component_el_descriptions, {
                      key: row.id,
                      column: 3,
                      border: "",
                      size: "small",
                      class: "drw-desc"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_descriptions_item, { label: "台账编号" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.ledger_no), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "货主" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.owner_name), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "SKU" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.sku_code), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "批次" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.batch_no), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "库位" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.location_code), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "台账状态" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.status_name || statusLabel(row.ledger_status)), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "在库 / 可用 / 锁定" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(fmtNum(row.stock_qty)) + " / " + toDisplayString(fmtNum(row.available_qty)) + " / " + toDisplayString(fmtNum(row.locked_qty)), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "到期日" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.expire_date), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "剩余天数" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(remainText(row.remain_days)), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "库龄" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.age_days) + " 天", 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "近 90 天流水" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.flow_cnt_90d || 0) + " 笔", 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_el_descriptions_item, { label: "操作" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              link: "",
                              size: "small",
                              onClick: $event => (openLedgerForm(row))
                            }, {
                              default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                createTextVNode("查看台账单据", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024))
                  }), 128)),
                  (!ledgerLoading.value && !ledgerRows.value.length)
                    ? (openBlock(), createElementBlock("p", _hoisted_57, "该 SKU 没有台账行"))
                    : createCommentVNode("", true)
                ])), [
                  [_directive_loading, ledgerLoading.value]
                ]),
                withDirectives((openBlock(), createElementBlock("div", _hoisted_58, [
                  createElementVNode("div", _hoisted_59, [
                    _cache[44] || (_cache[44] = createElementVNode("h4", { class: "drw-sec__title" }, "近 90 天变动流水", -1)),
                    createElementVNode("div", _hoisted_60, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(flowTypeSegs.value, (t) => {
                        return (openBlock(), createElementBlock("span", {
                          key: t.key,
                          class: "drw-type"
                        }, [
                          createElementVNode("i", {
                            style: normalizeStyle({ background: t.color })
                          }, null, 4),
                          createTextVNode(toDisplayString(t.label) + " " + toDisplayString(t.cnt), 1)
                        ]))
                      }), 128))
                    ])
                  ]),
                  createVNode(_component_el_table, {
                    data: drawerFlows.value,
                    class: "kckb-table",
                    size: "small",
                    height: "224"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "flow_no",
                        label: "流水号",
                        "min-width": "118",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "变动类型",
                        "min-width": "96"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_61, [
                            createElementVNode("i", {
                              style: normalizeStyle({ background: typeColor(row.change_type) })
                            }, null, 4),
                            createTextVNode(toDisplayString(row.change_type_name || typeLabel(row.change_type)), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "before_qty",
                        label: "变动前",
                        "min-width": "78",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "change_qty",
                        label: "变动",
                        "min-width": "72",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "after_qty",
                        label: "变动后",
                        "min-width": "78",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "operator_name",
                        label: "操作人",
                        "min-width": "88",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "变动时间",
                        "min-width": "140"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtTime(row.change_time)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  (!flowLoading.value && !drawerFlows.value.length)
                    ? (openBlock(), createElementBlock("p", _hoisted_62, "近 90 天无变动"))
                    : createCommentVNode("", true)
                ])), [
                  [_directive_loading, flowLoading.value]
                ])
              ], 64))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      top: "5vh",
      class: "kckb-dialog",
      onClosed: onFormClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_63, [
          createElementVNode("span", _hoisted_64, toDisplayString(formTitle.value), 1),
          createElementVNode("span", _hoisted_65, "生成页只读查看 · " + toDisplayString(formId.value ? '台账行 ' + formId.value : '—'), 1)
        ]),
        createElementVNode("div", _hoisted_66, [
          (formOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: formMode.value,
                id: formId.value,
                onSuccess: onFormSuccess,
                onSwitchMode: onFormSwitch
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b63957c1"]]);

export { Page, Page as default };
