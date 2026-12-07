const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeStyle, normalizeClass, withDirectives, createBlock, resolveDynamicComponent, withModifiers, vShow, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wddh",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "wddh-head" };
const _hoisted_3 = { class: "wddh-head__main" };
const _hoisted_4 = { class: "wddh-chips" };
const _hoisted_5 = { class: "wddh-chip" };
const _hoisted_6 = { class: "wddh-chip is-mute" };
const _hoisted_7 = {
  key: 0,
  class: "wddh-chip is-warn"
};
const _hoisted_8 = { class: "wddh-head__ops" };
const _hoisted_9 = { class: "wddh-head__op" };
const _hoisted_10 = { class: "wddh-body" };
const _hoisted_11 = { class: "wddh-filter" };
const _hoisted_12 = { class: "fl" };
const _hoisted_13 = { class: "fl" };
const _hoisted_14 = { class: "fl fl--grow" };
const _hoisted_15 = { class: "fl__tags" };
const _hoisted_16 = ["title", "onClick"];
const _hoisted_17 = ["title"];
const _hoisted_18 = { class: "wddh-kpis" };
const _hoisted_19 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_20 = {
  key: 1,
  class: "kpi-grid"
};
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "kpi__label" };
const _hoisted_23 = { class: "kpi__value" };
const _hoisted_24 = { class: "kpi__unit" };
const _hoisted_25 = ["title"];
const _hoisted_26 = { class: "wddh-fit__text" };
const _hoisted_27 = {
  key: 0,
  class: "wddh-fit__segs"
};
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "wddh-block wddh-slot" };
const _hoisted_30 = { class: "blk-head" };
const _hoisted_31 = { class: "blk-hint blk-hint--right" };
const _hoisted_32 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_33 = {
  key: 1,
  class: "slot-wrap"
};
const _hoisted_34 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_35 = { class: "wddh-block wddh-tl" };
const _hoisted_36 = { class: "blk-head" };
const _hoisted_37 = { class: "blk-hint blk-hint--right" };
const _hoisted_38 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_39 = {
  key: 1,
  class: "tl-skeleton"
};
const _hoisted_40 = {
  key: 2,
  class: "blk-empty blk-empty--big"
};
const _hoisted_41 = { class: "blk-empty__title" };
const _hoisted_42 = {
  key: 3,
  class: "tl-list"
};
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "tl-group__name" };
const _hoisted_45 = { class: "tl-group__cnt" };
const _hoisted_46 = { class: "tl-group__page" };
const _hoisted_47 = { class: "tl-group__fold" };
const _hoisted_48 = { class: "tl-group__body" };
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "tl-card" };
const _hoisted_51 = { class: "tl-card__head" };
const _hoisted_52 = { class: "tl-no" };
const _hoisted_53 = { class: "tl-veh" };
const _hoisted_54 = { class: "tl-card__body" };
const _hoisted_55 = { class: "tl-kv" };
const _hoisted_56 = { class: "tl-kv" };
const _hoisted_57 = { class: "tl-kv" };
const _hoisted_58 = { class: "tl-card__foot" };
const _hoisted_59 = { class: "tl-foot" };
const _hoisted_60 = { class: "wddh-block wddh-node" };
const _hoisted_61 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_62 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_63 = {
  key: 2,
  class: "node-wrap"
};
const _hoisted_64 = { class: "node-head" };
const _hoisted_65 = { class: "node-no" };
const _hoisted_66 = { class: "node-veh" };
const _hoisted_67 = { class: "node-ops" };
const _hoisted_68 = { class: "node-grid" };
const _hoisted_69 = { class: "node-cell" };
const _hoisted_70 = { class: "node-cell" };
const _hoisted_71 = { class: "node-cell" };
const _hoisted_72 = { class: "node-cell" };
const _hoisted_73 = { class: "node-cell" };
const _hoisted_74 = { class: "node-cell" };
const _hoisted_75 = { class: "node-cell" };
const _hoisted_76 = { class: "node-cell" };
const _hoisted_77 = { class: "node-cell" };
const _hoisted_78 = { class: "node-cell" };
const _hoisted_79 = { class: "node-desc" };
const _hoisted_80 = {
  key: 0,
  class: "wddh-hint"
};
const _hoisted_81 = {
  key: 0,
  class: "drawer-empty"
};
const _hoisted_82 = {
  key: 1,
  class: "drawer-body"
};
const _hoisted_83 = { class: "drawer-row" };
const _hoisted_84 = { class: "drawer-row" };
const _hoisted_85 = { class: "drawer-row" };
const _hoisted_86 = { class: "drawer-row" };
const _hoisted_87 = { class: "drawer-row" };
const _hoisted_88 = { class: "is-strong" };
const _hoisted_89 = { class: "drawer-row" };
const _hoisted_90 = { class: "drawer-desc" };
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Clock, CircleCheck, CircleClose, Warning, ArrowDown, Van, Loading, Box, Odometer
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
  metrics: '/api/lc/data-service/kh_wddh_metrics',
  timeline: '/api/lc/data-service/kh_wddh_timeline',
  stage: '/api/lc/data-service/kh_wddh_stage_stat',
  slot: '/api/lc/data-service/kh_wddh_slot_stat',
  node: '/api/lc/data-service/kh_wddh_node'
};

const WIN_OPTIONS = [7, 30, 90];
const SLOTS = ['00-06', '06-12', '12-18', '18-24'];

const STATUS_META = [
  { id: '387726125985566720', name: '待派车', color: '#5B6B82', icon: 'Clock' },
  { id: '387726126019121152', name: '已派车', color: '#1B5FA8', icon: 'Van' },
  { id: '387726126044286976', name: '在途', color: '#2E7BC4', icon: 'Loading' },
  { id: '387726126077841408', name: '已交接', color: '#7FB6E8', icon: 'Box' },
  { id: '387726126107201536', name: '已签收', color: '#2E9E5B', icon: 'CircleCheck' },
  { id: '387726126144950272', name: '异常', color: '#C24B4B', icon: 'CircleClose' }
];
const STAGE_META = [
  { key: 'ontheway', name: '在途未到', color: '#2E7BC4' },
  { key: 'signed', name: '已签收', color: '#2E9E5B' },
  { key: 'abnormal', name: '异常', color: '#C24B4B' }
];

const filters = reactive({ win: 30, scope: 'mine', status: '', abnormal: false, late: false });
const counts = reactive({ status: {}, stage: {} });
const metrics = reactive({
  timeline_total: '', onway_cnt: '', today_due: '', late_cnt: '', signed_cnt: '', next_plan_time: ''
});
const nodes = ref([]);
const total = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const selected = ref(null);
const nodeDetail = ref({});
const drawerOpen = ref(false);
const collapsed = reactive({ ontheway: false, signed: false, abnormal: false });
const slotRows = ref([]);
const dataTime = ref('');
const scopeHint = ref('');
const routeHint = ref('');
const refreshing = ref(false);
const slotEl = ref(null);
const loading = reactive({ metrics: false, stage: false, slot: false, timeline: false, node: false });
const errors = reactive({ metrics: '', stage: '', slot: '', timeline: '', node: '' });
const seq = { metrics: 0, stage: 0, slot: 0, timeline: 0, node: 0 };
let slotChart = null;
let resizeObserver = null;
let fallbackDone = false;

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
    const rawId = info.userId !== undefined ? info.userId
      : info.id !== undefined ? info.id
      : (u && u.id !== undefined ? u.id : (u && u.userId));
    const id = rawId === undefined || rawId === null ? '' : String(rawId);
    const name = info.nickName || info.userName || info.username || (u && u.nickName) || '当前用户';
    return { id: id, name: name }
  } catch (e) {
    return empty
  }
}
const operatorInfo = readOperator();
const operatorId = operatorInfo.id;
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
function statusMeta(name) {
  return STATUS_META.find((s) => s.name === name) || { id: '', name: name || '未知', color: '#5B6B82' }
}
function statusColor(name) {
  return statusMeta(name).color
}
function tagStyle(s) {
  return { color: s.color, borderColor: s.color + '55' }
}
function tagStyle2(name) {
  const color = statusColor(name);
  return { color: color, borderColor: color + '55', background: color + '14' }
}
function statusCount(id) {
  return num(counts.status[id])
}
const hasFilter = computed(() => {
  return filters.win !== 30 || filters.scope !== 'mine' || !!filters.status || filters.abnormal || filters.late
});
const scopeChip = computed(() => {
  if (filters.scope === 'all') return '门店范围：全部门店'
  if (!operatorId) return '门店范围：全部门店（登录人归属未取到）'
  return '门店范围：本店（user_id=' + operatorId + '）'
});
function isStatusActive(s) {
  if (s.name === '异常') return filters.abnormal
  return filters.status === s.id
}

const kpiCards = computed(() => ([
  {
    key: 'onway', label: '在途车数', value: num(metrics.onway_cnt), unit: ' 车', tone: 'info', color: '#2E7BC4',
    icon: Van, note: '与时间轴「在途」段同口径', clickable: false
  },
  {
    key: 'today', label: '今日应到', value: num(metrics.today_due), unit: ' 车', tone: 'warn', color: '#D98A1F',
    icon: Clock, note: '计划到达今日 · 最近一班 ' + (metrics.next_plan_time || '—'), clickable: false
  },
  {
    key: 'late', label: '超时未到', value: num(metrics.late_cnt), unit: ' 车', tone: 'danger', color: '#C24B4B',
    icon: Warning, note: '实际晚于计划 · 点卡只看超时', clickable: true,
    active: filters.late, onClick: () => toggleLate()
  },
  {
    key: 'signed', label: '近 30 天已签收', value: num(metrics.signed_cnt), unit: ' 车', tone: 'success', color: '#2E9E5B',
    icon: CircleCheck, note: '状态已签收且实际到达在 30 天内', clickable: false
  }
]));

const statusFilterOn = computed(() => !!filters.status || filters.abnormal || filters.late);
const consistency = computed(() => {
  const sum = STATUS_META.reduce((acc, s) => acc + statusCount(s.id), 0);
  const all = num(metrics.timeline_total);
  const parts = STATUS_META.filter((s) => statusCount(s.id) > 0).map((s) => s.name + ' ' + statusCount(s.id));
  const base = parts.length ? parts.join(' ＋ ') : '0';
  if (statusFilterOn.value) {
    return {
      ok: true,
      text: '已筛 ' + all + ' 车 · 本窗共 ' + sum + ' 车（' + base + '），KPI 与时间轴同口径'
    }
  }
  const ok = sum === all;
  return {
    ok: ok,
    text: (ok ? '已咬合' : '待核对') + '：时间轴 ' + all + ' 车 ＝ ' + base +
      (ok ? '' : '（合计 ' + sum + '，差 ' + (sum - all) + '）')
  }
});
const fitSegs = computed(() => {
  const sum = STATUS_META.reduce((acc, s) => acc + statusCount(s.id), 0) || 1;
  return STATUS_META.filter((s) => statusCount(s.id) > 0).map((s) => ({
    id: s.id, name: s.name, cnt: statusCount(s.id), color: s.color,
    pct: Math.round((statusCount(s.id) * 100) / sum)
  }))
});

const groups = computed(() => {
  return STAGE_META.map((st) => ({
    key: st.key,
    name: st.name,
    color: st.color,
    count: num(counts.stage[st.key]),
    rows: nodes.value.filter((n) => n.stage_key === st.key)
  })).filter((g) => g.rows.length > 0)
});

const emptyText = computed(() => {
  if (filters.late) return '本时段无异常到货'
  if (filters.abnormal) return '本时段无异常到货'
  if (filters.status) return '本时段该状态没有到货'
  return '本时间窗没有到货'
});

function diffText(v) {
  const n = num(v);
  if (!n) return '准点'
  if (n < 0) return '早到 ' + Math.abs(n) + ' 分钟'
  return '晚到 ' + n + ' 分钟'
}
function diffClass(v) {
  const n = num(v);
  if (!n) return 'diff--on'
  return n < 0 ? 'diff--early' : 'diff--late'
}

function filterPayload() {
  return {
    windowDays: String(filters.win),
    userId: filters.scope === 'mine' ? operatorId : '',
    status: filters.status || '',
    abnormalOnly: filters.abnormal ? '1' : '',
    lateOnly: filters.late ? '1' : ''
  }
}

function readQuery() {
  if (typeof location === 'undefined') return
  const q = new URLSearchParams(location.search || '');
  const win = num(q.get('win'));
  if (WIN_OPTIONS.indexOf(win) >= 0) filters.win = win;
  const scope = q.get('scope');
  if (scope === 'all' || scope === 'mine') filters.scope = scope;
  const st = q.get('st') || '';
  if (STATUS_META.some((s) => s.id === st)) filters.status = st;
  filters.abnormal = q.get('abn') === '1';
  filters.late = q.get('late') === '1';
  if (filters.status) {
    filters.abnormal = false;
    filters.late = false;
  }
  if (filters.abnormal) filters.late = false;
}
function syncQuery(nodeId) {
  if (typeof location === 'undefined' || !window.history || !window.history.replaceState) return
  const q = new URLSearchParams(location.search || '');
  const pairs = {
    win: String(filters.win),
    scope: filters.scope,
    st: filters.status,
    abn: filters.abnormal ? '1' : '',
    late: filters.late ? '1' : '',
    node: nodeId || (selected.value ? selected.value.id : '')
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
  loading.metrics = true;
  errors.metrics = '';
  try {
    const res = await callService(API.metrics, filterPayload());
    if (token !== seq.metrics) return
    const row = res.rows[0] || {};
    metrics.timeline_total = row.timeline_total === undefined || row.timeline_total === null ? 0 : row.timeline_total;
    metrics.onway_cnt = row.onway_cnt === undefined || row.onway_cnt === null ? 0 : row.onway_cnt;
    metrics.today_due = row.today_due === undefined || row.today_due === null ? 0 : row.today_due;
    metrics.late_cnt = row.late_cnt === undefined || row.late_cnt === null ? 0 : row.late_cnt;
    metrics.signed_cnt = row.signed_cnt === undefined || row.signed_cnt === null ? 0 : row.signed_cnt;
    metrics.next_plan_time = row.next_plan_time || '';
    dataTime.value = nowStamp();
  } catch (e) {
    if (token !== seq.metrics) return
    errors.metrics = e.message || '取数失败';
    metrics.timeline_total = 0;
    metrics.onway_cnt = 0;
    metrics.today_due = 0;
    metrics.late_cnt = 0;
    metrics.signed_cnt = 0;
    metrics.next_plan_time = '';
  } finally {
    if (token === seq.metrics) loading.metrics = false;
  }
}

async function loadStage() {
  const token = ++seq.stage;
  loading.stage = true;
  errors.stage = '';
  try {
    const res = await callService(API.stage, { windowDays: String(filters.win), userId: filters.scope === 'mine' ? operatorId : '' });
    if (token !== seq.stage) return
    const nextStatus = {};
    const nextStage = {};
    res.rows.forEach((row) => {
      if (row.kind === 'status') nextStatus[row.key] = num(row.value);
      else if (row.kind === 'stage') nextStage[row.key] = num(row.value);
    });
    counts.status = nextStatus;
    counts.stage = nextStage;
  } catch (e) {
    if (token !== seq.stage) return
    errors.stage = e.message || '取数失败';
    counts.status = {};
    counts.stage = {};
  } finally {
    if (token === seq.stage) loading.stage = false;
  }
}

async function loadSlot() {
  const token = ++seq.slot;
  loading.slot = true;
  errors.slot = '';
  try {
    const res = await callService(API.slot, { windowDays: String(filters.win), userId: filters.scope === 'mine' ? operatorId : '' });
    if (token !== seq.slot) return
    slotRows.value = res.rows;
    await nextTick();
    renderSlot();
  } catch (e) {
    if (token !== seq.slot) return
    errors.slot = e.message || '取数失败';
    slotRows.value = [];
  } finally {
    if (token === seq.slot) loading.slot = false;
  }
}

function selectNode(row) {
  selected.value = row;
  syncQuery(row.id);
  loadNode(row.id);
}
function selectFirst() {
  if (!nodes.value.length) return
  selectNode(nodes.value[0]);
}
async function loadNode(deliveryId) {
  const id = deliveryId || (selected.value ? selected.value.id : '');
  if (!id) {
    nodeDetail.value = {};
    return
  }
  const token = ++seq.node;
  loading.node = true;
  errors.node = '';
  try {
    const res = await callService(API.node, { deliveryId: String(id) });
    if (token !== seq.node) return
    nodeDetail.value = res.rows[0] || {};
    if (!nodeDetail.value.delivery_no && selected.value) nodeDetail.value = Object.assign({}, selected.value);
  } catch (e) {
    if (token !== seq.node) return
    errors.node = e.message || '取数失败';
  } finally {
    if (token === seq.node) loading.node = false;
  }
}
async function loadTimeline(opts) {
  const keep = opts && opts.keepSelected;
  const token = ++seq.timeline;
  loading.timeline = true;
  errors.timeline = '';
  try {
    const payload = Object.assign(filterPayload(), { page: page.value, perPage: perPage.value });
    const res = await callService(API.timeline, payload);
    if (token !== seq.timeline) return
    nodes.value = res.rows;
    total.value = res.total;
    if (!res.total) {
      selected.value = null;
      nodeDetail.value = {};
      return
    }
    const still = keep && selected.value ? res.rows.find((r) => r.id === selected.value.id) : null;
    if (still) {
      selected.value = still;
      loadNode(still.id);
    } else {
      selectFirst();
    }
  } catch (e) {
    if (token !== seq.timeline) return
    errors.timeline = e.message || '取数失败';
    nodes.value = [];
    total.value = 0;
  } finally {
    if (token === seq.timeline) loading.timeline = false;
  }
}

async function maybeFallbackScope() {
  if (fallbackDone) return
  if (filters.scope !== 'mine') return
  if (!operatorId) return
  if (num(metrics.timeline_total) > 0) return
  const token = ++seq.metrics;
  try {
    const res = await callService(API.metrics, Object.assign(filterPayload(), { userId: '' }));
    if (token !== seq.metrics) return
    const row = res.rows[0] || {};
    if (num(row.timeline_total) > 0) {
      fallbackDone = true;
      filters.scope = 'all';
      scopeHint.value = '登录人名下 0 车 · 已切全部门店';
      await loadStage();
      await loadSlot();
      await loadMetrics();
    }
  } catch (e) {
    /* 回退探测失败不打扰：保持本店空态 */
  }
}

async function loadAll() {
  refreshing.value = true;
  errors.stage = '';
  await loadStage();
  await loadSlot();
  await loadMetrics();
  await maybeFallbackScope();
  await loadTimeline({ keepSelected: true });
  refreshing.value = false;
}

function onWinChange() {
  fallbackDone = false;
  page.value = 1;
  nodes.value = [];
  selected.value = null;
  nodeDetail.value = {};
  syncQuery();
  loadAll();
}
function onScopeChange() {
  fallbackDone = true;
  page.value = 1;
  nodes.value = [];
  selected.value = null;
  nodeDetail.value = {};
  scopeHint.value = '';
  syncQuery();
  loadAll();
}
function toggleStatus(s) {
  if (s.name === '异常') {
    filters.abnormal = !filters.abnormal;
    filters.status = '';
  } else {
    filters.status = filters.status === s.id ? '' : s.id;
    filters.abnormal = false;
  }
  filters.late = false;
  page.value = 1;
  syncQuery();
  loadMetrics();
  loadTimeline();
}
function toggleLate() {
  filters.late = !filters.late;
  filters.status = '';
  filters.abnormal = false;
  page.value = 1;
  syncQuery();
  loadMetrics();
  loadTimeline();
}
function resetAll() {
  filters.win = 30;
  filters.scope = 'mine';
  filters.status = '';
  filters.abnormal = false;
  filters.late = false;
  fallbackDone = false;
  page.value = 1;
  scopeHint.value = '';
  routeHint.value = '';
  syncQuery('');
  loadAll();
}
function onPageChange(p) {
  page.value = p;
  selected.value = null;
  loadTimeline();
}
function toggleGroup(key) {
  collapsed[key] = !collapsed[key];
}

function openSign(row) {
  if (row && selected.value && row.id !== selected.value.id) {
    selected.value = row;
    loadNode(row.id);
  }
  drawerOpen.value = true;
}
async function goSignRecords(row) {
  const target = row || selected.value;
  const no = (target && target.delivery_no) || (nodeDetail.value && nodeDetail.value.delivery_no) || '';
  const path = '/dynamic/lc_sign_record_ympjdf/kh-wdqsjl';
  const query = { deliveryNo: no };
  let registered = false;
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: path } });
    const data = res && res.code === 200 ? res.data : null;
    registered = !!(data && data.pageId);
  } catch (e) {
    registered = false;
  }
  if (!registered || !router) {
    routeHint.value = '签收明细页尚未上线，已按路由模板带配送单号 ' + (no || '—') + '；上线后本按钮直达该页';
    return
  }
  try {
    await router.push({ path: path, query: query });
  } catch (e) {
    routeHint.value = '签收明细页暂时不可达（已带配送单号 ' + (no || '—') + '）';
  }
}

function renderSlot() {
  if (!slotEl.value) return
  if (!slotChart) {
    slotChart = echarts.init(slotEl.value);
    slotChart.on('click', (p) => {
      const name = p && p.seriesName;
      const hit = STATUS_META.find((s) => s.name === name);
      if (hit) toggleStatus(hit);
    });
  }
  const series = STATUS_META.map((s) => ({
    name: s.name,
    type: 'bar',
    stack: 'slot',
    barWidth: 28,
    itemStyle: { color: s.color, borderRadius: [0, 0, 0, 0] },
    emphasis: { focus: 'series' },
    data: SLOTS.map((slot) => {
      const hit = slotRows.value.find((r) => r.slot === slot && r.status_name === s.name);
      return hit ? num(hit.value) : 0
    })
  }));
  slotChart.setOption({
    grid: { left: 12, right: 12, top: 28, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { top: 0, icon: 'circle', itemWidth: 8, itemHeight: 8, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: {
      type: 'category',
      data: SLOTS.map((s) => s + ' 时'),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      splitLine: { lineStyle: { color: '#EEF3FA' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: series
  }, true);
}

function onResize() {
  if (slotChart) slotChart.resize();
}

onMounted(async () => {
  readQuery();
  await loadAll();
  if (typeof ResizeObserver !== 'undefined' && slotEl.value) {
    resizeObserver = new ResizeObserver(() => onResize());
    resizeObserver.observe(slotEl.value);
  }
  window.addEventListener('resize', onResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (slotChart) {
    slotChart.dispose();
    slotChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[11] || (_cache[11] = createElementVNode("h2", { class: "wddh-head__title" }, "我的到货", -1)),
        _cache[12] || (_cache[12] = createElementVNode("p", { class: "wddh-head__sub" }, " 配送单 × 签收快照只读回看 · 时间窗内按实际到达倒序 · 本页不写库 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(scopeChip.value), 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (scopeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(scopeHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "wddh-refresh",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (loadAll()))
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "fl__label" }, "时间窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.win,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.win) = $event)),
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
        createElementVNode("div", _hoisted_13, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "fl__label" }, "门店范围", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.scope,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.scope) = $event)),
            size: "small",
            onChange: onScopeChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "mine" }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("本店", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "all" }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("全部门店", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "fl__label" }, "配送状态", -1)),
          createElementVNode("div", _hoisted_15, [
            (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_META, (s) => {
              return createElementVNode("button", {
                key: s.id,
                type: "button",
                class: normalizeClass(["st-tag", { 'is-active': isStatusActive(s), 'is-zero': !statusCount(s.id) }]),
                style: normalizeStyle(tagStyle(s)),
                title: s.name + '：' + statusCount(s.id) + ' 车',
                onClick: $event => (toggleStatus(s))
              }, [
                createElementVNode("i", {
                  class: "st-tag__dot",
                  style: normalizeStyle({ background: s.color })
                }, null, 4),
                createElementVNode("span", null, toDisplayString(s.name), 1),
                createElementVNode("b", null, toDisplayString(statusCount(s.id)), 1)
              ], 14, _hoisted_16)
            }), 64)),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["st-tag st-tag--late", { 'is-active': filters.late }]),
              title: '实际晚于计划：' + num(metrics.late_cnt) + ' 车',
              onClick: toggleLate
            }, [
              _cache[18] || (_cache[18] = createElementVNode("i", {
                class: "st-tag__dot",
                style: { background: '#D98A1F' }
              }, null, -1)),
              _cache[19] || (_cache[19] = createElementVNode("span", null, "超时未到", -1)),
              createElementVNode("b", null, toDisplayString(num(metrics.late_cnt)), 1)
            ], 10, _hoisted_17)
          ])
        ]),
        createVNode(_component_el_button, {
          class: "wddh-clear",
          size: "small",
          text: "",
          disabled: !hasFilter.value,
          onClick: resetAll
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode(" 清除筛选 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      createElementVNode("section", _hoisted_18, [
        (errors.metrics)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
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
                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createElementBlock("div", _hoisted_20, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                return (openBlock(), createElementBlock("article", {
                  key: card.key,
                  class: normalizeClass(["kpi", ['kpi--' + card.tone, { 'is-clickable': card.clickable, 'is-active': card.active }]]),
                  onClick: $event => (card.clickable ? card.onClick() : null)
                }, [
                  createElementVNode("div", _hoisted_22, toDisplayString(card.label), 1),
                  createElementVNode("div", _hoisted_23, [
                    createTextVNode(toDisplayString(card.value), 1),
                    createElementVNode("span", _hoisted_24, toDisplayString(card.unit), 1)
                  ]),
                  createElementVNode("div", {
                    class: "kpi__note",
                    title: card.note
                  }, toDisplayString(card.note), 9, _hoisted_25),
                  createElementVNode("i", {
                    class: "kpi__icon",
                    style: normalizeStyle({ color: card.color })
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
                      ]),
                      _: 2
                    }, 1024)
                  ], 4),
                  createElementVNode("span", {
                    class: "kpi__edge",
                    style: normalizeStyle({ background: card.color })
                  }, null, 4)
                ], 10, _hoisted_21))
              }), 128))
            ])), [
              [_directive_loading, loading.metrics]
            ])
      ]),
      createElementVNode("section", {
        class: normalizeClass(["wddh-fit", consistency.value.ok ? 'is-ok' : 'is-warn'])
      }, [
        createVNode(_component_el_icon, null, {
          default: withCtx(() => [
            (openBlock(), createBlock(resolveDynamicComponent(consistency.value.ok ? unref(CircleCheck) : unref(Warning))))
          ]),
          _: 1
        }),
        createElementVNode("span", _hoisted_26, toDisplayString(consistency.value.text), 1),
        (fitSegs.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_27, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(fitSegs.value, (seg) => {
                return (openBlock(), createElementBlock("span", {
                  key: seg.id,
                  class: "wddh-fit__seg",
                  style: normalizeStyle({ width: seg.pct + '%', background: seg.color }),
                  title: seg.name + ' ' + seg.cnt + ' 车'
                }, null, 12, _hoisted_28))
              }), 128))
            ]))
          : createCommentVNode("", true)
      ], 2),
      createElementVNode("section", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          _cache[23] || (_cache[23] = createElementVNode("h3", { class: "blk-title" }, "计划到达时段分布", -1)),
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "blk-hint" }, "按计划到达小时分 4 段 · 堆叠看各状态构成 · 点柱段可按该状态过滤", -1)),
          createElementVNode("span", _hoisted_31, "本窗 " + toDisplayString(num(metrics.timeline_total)) + " 车", 1)
        ]),
        (errors.slot)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "时段分布加载失败：" + toDisplayString(errors.slot), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadSlot
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createElementBlock("div", _hoisted_33, [
              createElementVNode("div", {
                ref_key: "slotEl",
                ref: slotEl,
                class: "slot-chart"
              }, null, 512),
              (!loading.slot && !slotRows.value.length)
                ? (openBlock(), createElementBlock("p", _hoisted_34, [
                    _cache[27] || (_cache[27] = createTextVNode(" 本时段无到货 ", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      link: "",
                      onClick: resetAll
                    }, {
                      default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true)
            ])), [
              [_directive_loading, loading.slot]
            ])
      ]),
      createElementVNode("section", _hoisted_35, [
        createElementVNode("div", _hoisted_36, [
          _cache[28] || (_cache[28] = createElementVNode("h3", { class: "blk-title" }, "到货时间轴", -1)),
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "blk-hint" }, "按实际到达倒序（无实际到达回落计划到达）· 点阶段头折叠 · 点节点卡选中", -1)),
          createElementVNode("span", _hoisted_37, "共 " + toDisplayString(total.value) + " 车 · 每页 " + toDisplayString(perPage.value) + " 条", 1)
        ]),
        (errors.timeline)
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "时间轴加载失败：" + toDisplayString(errors.timeline), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[3] || (_cache[3] = $event => (loadTimeline()))
              }, {
                default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (loading.timeline && !nodes.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_39, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "tl-skeleton__row"
                  })
                }), 64))
              ]))
            : (!total.value)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createVNode(_component_el_icon, { class: "blk-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Clock))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", _hoisted_41, toDisplayString(emptyText.value), 1),
                  _cache[32] || (_cache[32] = createElementVNode("p", { class: "blk-empty__sub" }, "可切时间窗、门店范围或清除状态过滤后再看", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: resetAll
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : withDirectives((openBlock(), createElementBlock("div", _hoisted_42, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
                    return (openBlock(), createElementBlock("div", {
                      key: group.key,
                      class: "tl-group"
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: "tl-group__head",
                        onClick: $event => (toggleGroup(group.key))
                      }, [
                        createVNode(_component_el_icon, {
                          class: normalizeClass(["tl-group__arrow", { 'is-fold': collapsed[group.key] }])
                        }, {
                          default: withCtx(() => [
                            createVNode(unref(ArrowDown))
                          ]),
                          _: 1
                        }, 8, ["class"]),
                        createElementVNode("i", {
                          class: "tl-group__dot",
                          style: normalizeStyle({ background: group.color })
                        }, null, 4),
                        createElementVNode("span", _hoisted_44, toDisplayString(group.name), 1),
                        createElementVNode("b", _hoisted_45, toDisplayString(group.count), 1),
                        createElementVNode("span", _hoisted_46, "本页 " + toDisplayString(group.rows.length), 1),
                        createElementVNode("span", _hoisted_47, toDisplayString(collapsed[group.key] ? '展开' : '折叠'), 1)
                      ], 8, _hoisted_43),
                      withDirectives(createElementVNode("div", _hoisted_48, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(group.rows, (row) => {
                          return (openBlock(), createElementBlock("article", {
                            key: row.id,
                            class: normalizeClass(["tl-item", { 'is-active': selected.value && selected.value.id === row.id }]),
                            style: normalizeStyle({ '--tl-color': statusColor(row.status_name) }),
                            onClick: $event => (selectNode(row))
                          }, [
                            createElementVNode("span", {
                              class: "tl-item__dot",
                              style: normalizeStyle({ background: statusColor(row.status_name) })
                            }, null, 4),
                            createElementVNode("div", _hoisted_50, [
                              createElementVNode("div", _hoisted_51, [
                                createVNode(_component_el_tag, {
                                  class: "tl-tag",
                                  size: "small",
                                  style: normalizeStyle(tagStyle2(row.status_name))
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(row.status_name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["style"]),
                                createElementVNode("span", _hoisted_52, toDisplayString(row.delivery_no), 1),
                                createElementVNode("span", _hoisted_53, toDisplayString(row.vehicle_no || '无车号'), 1),
                                createElementVNode("span", {
                                  class: normalizeClass(["tl-sign", num(row.has_sign) ? 'is-on' : ''])
                                }, toDisplayString(num(row.has_sign) ? '已签收' : '未签收'), 3)
                              ]),
                              createElementVNode("div", _hoisted_54, [
                                createElementVNode("span", _hoisted_55, [
                                  _cache[33] || (_cache[33] = createTextVNode("司机 ", -1)),
                                  createElementVNode("b", null, toDisplayString(row.driver_name || '—'), 1)
                                ]),
                                createElementVNode("span", _hoisted_56, [
                                  _cache[34] || (_cache[34] = createTextVNode("计划 ", -1)),
                                  createElementVNode("b", null, toDisplayString(row.plan_arrive_time || '—'), 1)
                                ]),
                                createElementVNode("span", _hoisted_57, [
                                  _cache[35] || (_cache[35] = createTextVNode("实际 ", -1)),
                                  createElementVNode("b", null, toDisplayString(row.actual_arrive_time || '—'), 1)
                                ]),
                                createElementVNode("span", {
                                  class: normalizeClass(["tl-kv tl-diff", diffClass(row.late_minutes)])
                                }, toDisplayString(diffText(row.late_minutes)), 3)
                              ]),
                              createElementVNode("div", _hoisted_58, [
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: withModifiers($event => (openSign(row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                                    createTextVNode("看签收", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  text: "",
                                  onClick: withModifiers($event => (goSignRecords(row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                                    createTextVNode("看签收明细", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ])
                          ], 14, _hoisted_49))
                        }), 128))
                      ], 512), [
                        [vShow, !collapsed[group.key]]
                      ])
                    ]))
                  }), 128))
                ])), [
                  [_directive_loading, loading.timeline]
                ]),
        createElementVNode("div", _hoisted_59, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            "page-size": perPage.value,
            total: total.value,
            "current-page": page.value,
            onCurrentChange: onPageChange
          }, null, 8, ["page-size", "total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_60, [
        _cache[53] || (_cache[53] = createElementVNode("div", { class: "blk-head" }, [
          createElementVNode("h3", { class: "blk-title" }, "节点详情"),
          createElementVNode("span", { class: "blk-hint" }, "选中节点的完整到货与签收快照（只读）")
        ], -1)),
        (errors.node)
          ? (openBlock(), createElementBlock("div", _hoisted_61, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "详情加载失败：" + toDisplayString(errors.node), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[4] || (_cache[4] = $event => (loadNode()))
              }, {
                default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                _cache[40] || (_cache[40] = createElementVNode("p", { class: "blk-empty__title" }, "请选择一条配送单", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: selectFirst
                }, {
                  default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                    createTextVNode("回到首条", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : withDirectives((openBlock(), createElementBlock("div", _hoisted_63, [
                createElementVNode("div", _hoisted_64, [
                  createElementVNode("span", _hoisted_65, toDisplayString(nodeDetail.value.delivery_no || selected.value.delivery_no), 1),
                  createVNode(_component_el_tag, {
                    class: "tl-tag",
                    size: "small",
                    style: normalizeStyle(tagStyle2(nodeDetail.value.status_name || selected.value.status_name))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(nodeDetail.value.status_name || selected.value.status_name), 1)
                    ]),
                    _: 1
                  }, 8, ["style"]),
                  createElementVNode("span", _hoisted_66, toDisplayString(nodeDetail.value.vehicle_no || selected.value.vehicle_no || '无车号'), 1),
                  createElementVNode("span", _hoisted_67, [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[5] || (_cache[5] = $event => (openSign()))
                    }, {
                      default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                        createTextVNode("看签收", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      text: "",
                      onClick: _cache[6] || (_cache[6] = $event => (goSignRecords()))
                    }, {
                      default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                        createTextVNode("看签收明细", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]),
                createElementVNode("div", _hoisted_68, [
                  createElementVNode("div", _hoisted_69, [
                    _cache[43] || (_cache[43] = createElementVNode("span", null, "司机", -1)),
                    createElementVNode("b", null, toDisplayString(nodeDetail.value.driver_name || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_70, [
                    _cache[44] || (_cache[44] = createElementVNode("span", null, "司机电话", -1)),
                    createElementVNode("b", null, toDisplayString(nodeDetail.value.driver_phone || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_71, [
                    _cache[45] || (_cache[45] = createElementVNode("span", null, "承运商", -1)),
                    createElementVNode("b", null, toDisplayString(nodeDetail.value.carrier_name || '未指派'), 1)
                  ]),
                  createElementVNode("div", _hoisted_72, [
                    _cache[46] || (_cache[46] = createElementVNode("span", null, "计划到达", -1)),
                    createElementVNode("b", null, toDisplayString(nodeDetail.value.plan_arrive_time || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_73, [
                    _cache[47] || (_cache[47] = createElementVNode("span", null, "实际到达", -1)),
                    createElementVNode("b", null, toDisplayString(nodeDetail.value.actual_arrive_time || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_74, [
                    _cache[48] || (_cache[48] = createElementVNode("span", null, "相差", -1)),
                    createElementVNode("b", {
                      class: normalizeClass(diffClass(nodeDetail.value.late_minutes))
                    }, toDisplayString(diffText(nodeDetail.value.late_minutes)), 3)
                  ]),
                  createElementVNode("div", _hoisted_75, [
                    _cache[49] || (_cache[49] = createElementVNode("span", null, "签收单号", -1)),
                    createElementVNode("b", null, toDisplayString(num(nodeDetail.value.has_sign) ? nodeDetail.value.sign_no || '—' : '未签收'), 1)
                  ]),
                  createElementVNode("div", _hoisted_76, [
                    _cache[50] || (_cache[50] = createElementVNode("span", null, "签收时间", -1)),
                    createElementVNode("b", null, toDisplayString(num(nodeDetail.value.has_sign) ? nodeDetail.value.sign_time || '—' : '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    _cache[51] || (_cache[51] = createElementVNode("span", null, "实收数量", -1)),
                    createElementVNode("b", null, toDisplayString(num(nodeDetail.value.has_sign) ? num(nodeDetail.value.receive_qty) : '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_78, [
                    _cache[52] || (_cache[52] = createElementVNode("span", null, "破损数量", -1)),
                    createElementVNode("b", {
                      class: normalizeClass(num(nodeDetail.value.broken_qty) > 0 ? 'is-bad' : '')
                    }, toDisplayString(num(nodeDetail.value.has_sign) ? num(nodeDetail.value.broken_qty) : '—'), 3)
                  ])
                ]),
                createElementVNode("p", _hoisted_79, " 差异说明：" + toDisplayString(num(nodeDetail.value.has_sign) ? (nodeDetail.value.diff_desc || '无差异说明') : '该配送单尚未登记签收记录'), 1)
              ])), [
                [_directive_loading, loading.node]
              ])
      ]),
      (routeHint.value)
        ? (openBlock(), createElementBlock("p", _hoisted_80, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(routeHint.value), 1),
            createVNode(_component_el_button, {
              size: "small",
              link: "",
              onClick: _cache[7] || (_cache[7] = $event => (routeHint.value = ''))
            }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("知道了", -1)
              ]))]),
              _: 1
            })
          ]))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((drawerOpen).value = $event)),
      class: "wddh-drawer",
      title: "签收快照（只读）",
      size: "480px",
      direction: "rtl"
    }, {
      default: withCtx(() => [
        (!nodeDetail.value || !num(nodeDetail.value.has_sign))
          ? (openBlock(), createElementBlock("div", _hoisted_81, [
              createVNode(_component_el_icon, { class: "drawer-empty__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              _cache[56] || (_cache[56] = createElementVNode("p", { class: "blk-empty__title" }, "未签收", -1)),
              _cache[57] || (_cache[57] = createElementVNode("p", { class: "blk-empty__sub" }, "该配送单尚未登记签收记录，签收结论以 M17 签收记录为准", -1)),
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[8] || (_cache[8] = $event => (goSignRecords()))
              }, {
                default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                  createTextVNode("看签收明细", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_82, [
              createElementVNode("div", _hoisted_83, [
                _cache[58] || (_cache[58] = createElementVNode("span", null, "配送单号", -1)),
                createElementVNode("b", null, toDisplayString(nodeDetail.value.delivery_no), 1)
              ]),
              createElementVNode("div", _hoisted_84, [
                _cache[59] || (_cache[59] = createElementVNode("span", null, "签收单号", -1)),
                createElementVNode("b", null, toDisplayString(nodeDetail.value.sign_no || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_85, [
                _cache[60] || (_cache[60] = createElementVNode("span", null, "签收人", -1)),
                createElementVNode("b", null, toDisplayString(nodeDetail.value.sign_user || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_86, [
                _cache[61] || (_cache[61] = createElementVNode("span", null, "签收时间", -1)),
                createElementVNode("b", null, toDisplayString(nodeDetail.value.sign_time || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_87, [
                _cache[62] || (_cache[62] = createElementVNode("span", null, "实收数量", -1)),
                createElementVNode("b", _hoisted_88, toDisplayString(num(nodeDetail.value.receive_qty)), 1)
              ]),
              createElementVNode("div", _hoisted_89, [
                _cache[63] || (_cache[63] = createElementVNode("span", null, "破损数量", -1)),
                createElementVNode("b", {
                  class: normalizeClass(num(nodeDetail.value.broken_qty) > 0 ? 'is-bad' : '')
                }, toDisplayString(num(nodeDetail.value.broken_qty)), 3)
              ]),
              createElementVNode("div", _hoisted_90, toDisplayString(nodeDetail.value.diff_desc || '无差异说明'), 1),
              createVNode(_component_el_button, {
                size: "small",
                type: "primary",
                onClick: _cache[9] || (_cache[9] = $event => (goSignRecords()))
              }, {
                default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                  createTextVNode("看签收明细", -1)
                ]))]),
                _: 1
              })
            ]))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-55fb1111"]]);

export { Page, Page as default };
