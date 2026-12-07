const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, withKeys, createBlock, normalizeStyle, resolveDynamicComponent, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jdk",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "jdk-head" };
const _hoisted_3 = { class: "jdk-head__main" };
const _hoisted_4 = { class: "jdk-head__line" };
const _hoisted_5 = {
  key: 0,
  class: "jdk-head__node"
};
const _hoisted_6 = { class: "jdk-head__chips" };
const _hoisted_7 = { class: "jdk-chip" };
const _hoisted_8 = { class: "jdk-chip is-mute" };
const _hoisted_9 = { class: "jdk-chip is-mute" };
const _hoisted_10 = {
  key: 0,
  class: "jdk-chip is-warn"
};
const _hoisted_11 = { class: "jdk-head__ops" };
const _hoisted_12 = { class: "jdk-bar" };
const _hoisted_13 = {
  class: "jdk-bar__wins",
  role: "tablist",
  "aria-label": "按申请时间窗切换"
};
const _hoisted_14 = ["aria-selected", "title", "onClick"];
const _hoisted_15 = { class: "jdk-win__label" };
const _hoisted_16 = { class: "jdk-win__count" };
const _hoisted_17 = { class: "jdk-bar__find" };
const _hoisted_18 = { class: "jdk-bar__next" };
const _hoisted_19 = { class: "jdk-bar__next-val" };
const _hoisted_20 = { class: "jdk-kpi" };
const _hoisted_21 = { class: "jdk-kpi__icon" };
const _hoisted_22 = { class: "jdk-kpi__label" };
const _hoisted_23 = { class: "jdk-kpi__val" };
const _hoisted_24 = { class: "jdk-kpi__unit" };
const _hoisted_25 = { class: "jdk-strip" };
const _hoisted_26 = { class: "jdk-strip__head" };
const _hoisted_27 = { class: "jdk-strip__meta" };
const _hoisted_28 = {
  key: 0,
  class: "jdk-strip__skel"
};
const _hoisted_29 = {
  key: 1,
  class: "jdk-state is-error"
};
const _hoisted_30 = { class: "jdk-state__icon" };
const _hoisted_31 = { class: "jdk-state__sub" };
const _hoisted_32 = {
  key: 2,
  class: "jdk-state is-empty"
};
const _hoisted_33 = { class: "jdk-state__icon" };
const _hoisted_34 = { class: "jdk-state__title" };
const _hoisted_35 = { class: "jdk-state__sub" };
const _hoisted_36 = { class: "jdk-state__ops" };
const _hoisted_37 = {
  key: 3,
  class: "jdk-strip__track"
};
const _hoisted_38 = ["title", "onClick"];
const _hoisted_39 = { class: "jdk-sel__top" };
const _hoisted_40 = { class: "jdk-sel__no" };
const _hoisted_41 = { class: "jdk-sel__tag" };
const _hoisted_42 = { class: "jdk-sel__mid" };
const _hoisted_43 = { class: "jdk-sel__plan" };
const _hoisted_44 = { class: "jdk-sel__node" };
const _hoisted_45 = { class: "jdk-sel__foot" };
const _hoisted_46 = {
  key: 0,
  class: "jdk-sel__flag is-red"
};
const _hoisted_47 = {
  key: 1,
  class: "jdk-sel__flag is-ok"
};
const _hoisted_48 = {
  key: 2,
  class: "jdk-sel__in"
};
const _hoisted_49 = {
  key: 3,
  class: "jdk-sel__in is-mute"
};
const _hoisted_50 = { class: "jdk-strip__foot" };
const _hoisted_51 = { class: "jdk-strip__sum" };
const _hoisted_52 = { class: "jdk-axis" };
const _hoisted_53 = { class: "jdk-axis__head" };
const _hoisted_54 = { class: "jdk-axis__meta" };
const _hoisted_55 = {
  key: 0,
  class: "jdk-axis__skel"
};
const _hoisted_56 = {
  key: 1,
  class: "jdk-state is-error"
};
const _hoisted_57 = { class: "jdk-state__icon" };
const _hoisted_58 = { class: "jdk-state__sub" };
const _hoisted_59 = {
  key: 2,
  class: "jdk-state is-empty"
};
const _hoisted_60 = { class: "jdk-state__icon" };
const _hoisted_61 = {
  key: 3,
  class: "jdk-axis__list"
};
const _hoisted_62 = ["onClick"];
const _hoisted_63 = { class: "jdk-stage__caret" };
const _hoisted_64 = { class: "jdk-stage__label" };
const _hoisted_65 = { class: "jdk-stage__count" };
const _hoisted_66 = {
  key: 0,
  class: "jdk-stage__cur"
};
const _hoisted_67 = {
  key: 0,
  class: "jdk-stage__body"
};
const _hoisted_68 = ["aria-current", "onClick", "onKeydown"];
const _hoisted_69 = { class: "jdk-node__no" };
const _hoisted_70 = { class: "jdk-node__name" };
const _hoisted_71 = {
  key: 0,
  class: "jdk-node__approx"
};
const _hoisted_72 = { class: "jdk-node__time" };
const _hoisted_73 = { class: "jdk-node__post" };
const _hoisted_74 = {
  key: 0,
  class: "jdk-node__flag is-red"
};
const _hoisted_75 = {
  key: 1,
  class: "jdk-node__flag is-in"
};
const _hoisted_76 = { class: "jdk-node__note" };
const _hoisted_77 = {
  key: 0,
  class: "jdk-card"
};
const _hoisted_78 = { class: "jdk-card__head" };
const _hoisted_79 = { class: "jdk-card__title" };
const _hoisted_80 = {
  key: 0,
  class: "jdk-card__approx"
};
const _hoisted_81 = { class: "jdk-card__foot" };
const _hoisted_82 = { class: "jdk-dlg__bar" };
const _hoisted_83 = { class: "jdk-dlg__no" };
const _hoisted_84 = { class: "jdk-dlg__hint" };
const _hoisted_85 = { class: "jdk-dlg__body" };
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, Search, Clock, Warning, Loading, CircleCheck, CircleClose, Lock,
  Select, Document, FolderOpened
 } = window.ElementPlusIconsVue || {};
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
  orders: '/api/lc/data-service/kh_wdrkjd_orders',
  timeline: '/api/lc/data-service/kh_wdrkjd_timeline',
  metrics: '/api/lc/data-service/kh_wdrkjd_metrics',
  windowStat: '/api/lc/data-service/kh_wdrkjd_window_stat'
};

const WINDOWS = [
  { key: '7', label: '近 7 天' },
  { key: '30', label: '近 30 天' },
  { key: '90', label: '近 90 天' }
];
const NODE_STATE = {
  done: { name: '已过', color: '#1B5FA8' },
  current: { name: '当前', color: '#D98A1F' },
  pending: { name: '未到', color: '#B9C4D4' },
  skipped: { name: '已跳过', color: '#B9C4D4' },
  aborted: { name: '已终止', color: '#C24B4B' }
};
const STAGES = [
  { key: 's1', label: '预约链路', from: 1, to: 2 },
  { key: 's2', label: '受理转单', from: 3, to: 4 },
  { key: 's3', label: '办结归档', from: 5, to: 5 }
];

const filters = reactive({ win: '30', keyword: '' });
const metrics = reactive({
  window_cnt: '', waiting_cnt: '', overdue_cnt: '', closed_cnt: '', kpi_sum: '',
  overdue_min_sum: '', avg_node_no: '', next_arrive: '', stat_time: ''
});
const windowRows = ref([]);
const orders = ref([]);
const total = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const selectedId = ref('');
const nodes = ref([]);
const activeNo = ref(0);
const collapsed = reactive({ s1: false, s2: false, s3: false });
const refreshing = ref(false);
const inboundOpen = ref(false);
const inboundLoading = ref(false);
const inboundId = ref('');
const dlgOrderNo = ref('');
const urlHint = ref('');
const pendingApplyNo = ref('');
const loading = reactive({ orders: false, nodes: false, metrics: false });
const errors = reactive({ orders: '', nodes: '', metrics: '' });
const scroller = ref(null);
const seq = { orders: 0, nodes: 0, metrics: 0 };

function readOperator() {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (u && (u.userInfo || u.info)) || {};
    const raw = info.userId !== undefined ? info.userId
      : info.id !== undefined ? info.id
        : (u && u.id !== undefined ? u.id : (u && u.userId));
    const name = info.nickName || info.userName || info.username || (u && u.nickName) || '当前用户';
    return { id: raw === undefined || raw === null ? '' : String(raw), name: name }
  } catch (e) {
    return { id: '', name: '当前用户' }
  }
}
const operator = readOperator();
const operatorId = operator.id;
const operatorName = operator.name;

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
const appId = currentAppId();
const inboundPath = computed(() => '/app/' + (appId || 'ympjdf') + '/dynamic/lc_inbound_order_ympjdf/form');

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
  return { rows: rowsOf(d), total: d && d.total !== undefined ? Number(d.total) : rowsOf(d).length }
}

const windowLabel = computed(() => {
  const hit = WINDOWS.find((w) => w.key === String(filters.win));
  return hit ? hit.label : '近 30 天'
});
function windowCount(key) {
  const hit = windowRows.value.find((r) => String(r.key) === String(key));
  return hit ? num(hit.value) : 0
}
const selectedRow = computed(() => orders.value.find((r) => r.id === selectedId.value) || null);
const curNodeName = computed(() => {
  if (nodes.value.length) {
    const cur = nodes.value.find((n) => n.node_state === 'current');
    if (cur) return cur.node_name
    const ab = nodes.value.find((n) => n.node_state === 'aborted');
    if (ab) return ab.node_name + '（终止）'
    return '全部已完成'
  }
  return selectedRow.value ? selectedRow.value.node_name : ''
});
const kpiCards = computed(() => ([
  { key: 'all', label: '窗口委托', value: metrics.window_cnt, unit: '单', color: '#1B5FA8', icon: Document },
  { key: 'wait', label: '待受理', value: metrics.waiting_cnt, unit: '单', color: '#D98A1F', icon: Warning },
  { key: 'late', label: '逾期未转单', value: metrics.overdue_cnt, unit: '单', color: '#C24B4B', icon: CircleClose },
  { key: 'done', label: '已办结', value: metrics.closed_cnt, unit: '单', color: '#2E9E5B', icon: CircleCheck }
]));
const fitOk = computed(() => num(metrics.kpi_sum) === num(total.value) && num(total.value) > 0);
const fitText = computed(() => {
  const sum = num(metrics.kpi_sum);
  const all = num(total.value);
  const diff = sum - all;
  const base = '四数 ' + sum + ' 单' + (diff === 0 ? '＝' : '≠') + '选择带 ' + all + ' 单';
  const late = num(metrics.overdue_min_sum) > 0 ? '逾期合计 ' + metrics.overdue_min_sum + ' 分钟' : '逾期合计 0 分钟';
  const avg = metrics.avg_node_no !== '' ? '平均停在第 ' + metrics.avg_node_no + ' 节点' : '';
  return (diff === 0 && all > 0 ? '已咬合：' : '未咬合：') + base + ' · ' + late + (avg ? ' · ' + avg : '') + (diff ? ' · 差额 ' + diff : '')
});
const stageGroups = computed(() => STAGES.map((s) => {
  const list = nodes.value.filter((n) => num(n.node_no) >= s.from && num(n.node_no) <= s.to);
  return {
    key: s.key,
    label: s.label,
    nodes: list,
    cur: list.find((n) => n.node_state === 'current') || null
  }
}));
const axisMeta = computed(() => {
  if (!nodes.value.length) return '尚未取到节点'
  const done = nodes.value.filter((n) => n.node_state === 'done').length;
  return '节点 ' + nodes.value.length + ' 个 · 已过 ' + done + ' 个 · 5 段全覆盖'
});
const activeNode = computed(() => nodes.value.find((n) => num(n.node_no) === num(activeNo.value)) || null);
const emptyTitle = computed(() => {
  if (filters.keyword) return '没有匹配的委托单'
  return '本窗口没有委托'
});
const emptySub = computed(() => {
  if (filters.keyword) return '换一个委托单号或转单号，或清除筛选'
  return '可切到近 90 天，或到「我的入库委托」新建一单'
});

function statusColor(row) {
  const map = {
    待提交: '#5B6B82', 待受理: '#D98A1F', 已受理: '#1B5FA8', 已转入库单: '#2E9E5B', 已撤销: '#B9C4D4'
  };
  return map[row.status_name] || '#5B6B82'
}
function nodeStateName(state) {
  return (NODE_STATE[state] || NODE_STATE.pending).name
}
function nodeStateColor(state) {
  return (NODE_STATE[state] || NODE_STATE.pending).color
}

function readUrl() {
  try {
    const q = new URLSearchParams(window.location.search);
    const win = q.get('win');
    if (win && WINDOWS.some((w) => w.key === String(win))) filters.win = String(win);
    const kw = q.get('kw');
    if (kw) filters.keyword = kw;
    const node = q.get('node');
    if (node) activeNo.value = num(node);
    return { applyNo: q.get('applyNo') || '' }
  } catch (e) {
    return { applyNo: '' }
  }
}
function syncUrl() {
  try {
    const q = new URLSearchParams(window.location.search);
    const row = selectedRow.value;
    if (row) q.set('applyNo', row.apply_no);
    q.set('win', String(filters.win));
    if (filters.keyword) q.set('kw', filters.keyword);
    else q.delete('kw');
    if (activeNo.value) q.set('node', String(activeNo.value));
    else q.delete('node');
    const next = window.location.pathname + '?' + q.toString();
    window.history.replaceState(null, '', next);
  } catch (e) {
    /* 仅 URL 复原，失败不影响主流程 */
  }
}

async function loadWindowStat() {
  try {
    const res = await callService(API.windowStat, { userId: operatorId });
    windowRows.value = res.rows;
  } catch (e) {
    windowRows.value = [];
  }
}

async function loadMetrics() {
  const token = ++seq.metrics;
  loading.metrics = true;
  errors.metrics = '';
  try {
    const res = await callService(API.metrics, {
      userId: operatorId, windowDays: String(filters.win), keyword: filters.keyword
    });
    if (token !== seq.metrics) return
    const row = res.rows[0] || {};
    Object.keys(metrics).forEach((k) => { metrics[k] = row[k] !== undefined ? row[k] : ''; });
  } catch (e) {
    if (token === seq.metrics) errors.metrics = (e && e.message) || '指标加载失败';
  } finally {
    if (token === seq.metrics) loading.metrics = false;
  }
}

async function loadOrders() {
  const token = ++seq.orders;
  loading.orders = true;
  errors.orders = '';
  try {
    const res = await callService(API.orders, {
      userId: operatorId,
      windowDays: String(filters.win),
      keyword: filters.keyword,
      page: page.value,
      perPage: perPage.value
    });
    if (token !== seq.orders) return
    orders.value = res.rows;
    total.value = res.total;
    const wanted = pendingApplyNo.value;
    let hit = null;
    if (wanted) hit = res.rows.find((r) => r.apply_no === wanted);
    if (wanted && hit) urlHint.value = '已按单号 ' + wanted + ' 定位，清除筛选看全部';
    else if (wanted) urlHint.value = '单号 ' + wanted + ' 不在本窗口，已落到第一条';
    else urlHint.value = '';
    pendingApplyNo.value = '';
    if (!hit && res.rows.length) hit = res.rows[0];
    if (hit) {
      await selectOrder(hit, true);
    } else {
      selectedId.value = '';
      nodes.value = [];
      activeNo.value = 0;
    }
  } catch (e) {
    if (token === seq.orders) errors.orders = (e && e.message) || '委托列表加载失败';
  } finally {
    if (token === seq.orders) loading.orders = false;
  }
}

async function loadTimeline(applyId) {
  const token = ++seq.nodes;
  loading.nodes = true;
  errors.nodes = '';
  try {
    const res = await callService(API.timeline, { applyId: applyId, userId: operatorId, page: 1, perPage: 10 });
    if (token !== seq.nodes) return
    nodes.value = res.rows;
    if (activeNo.value && !nodes.value.some((n) => num(n.node_no) === num(activeNo.value))) {
      activeNo.value = 0;
    }
    nextTick(() => {
      if (!activeNo.value) return
      const el = document.querySelector('.jdk-node.is-focus');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    });
  } catch (e) {
    if (token === seq.nodes) errors.nodes = (e && e.message) || '时间轴加载失败';
  } finally {
    if (token === seq.nodes) loading.nodes = false;
  }
}

async function selectOrder(row, silent) {
  selectedId.value = row.id;
  activeNo.value = 0;
  nodes.value = [];
  await loadTimeline(row.id);
  syncUrl();
  if (!silent) {
    nextTick(() => {
      const axis = document.querySelector('.jdk-axis');
      if (axis && scroller.value) scroller.value.scrollTop = Math.max(axis.offsetTop - 12, 0);
    });
  }
}

function onKeyword() {
  page.value = 1;
  urlHint.value = '';
  loadOrders();
  loadMetrics();
}
function clearKeyword() {
  filters.keyword = '';
  onKeyword();
}
function pickWindow(key) {
  if (String(filters.win) === String(key)) return
  filters.win = String(key);
  page.value = 1;
  selectedId.value = '';
  nodes.value = [];
  activeNo.value = 0;
  urlHint.value = '';
  loadOrders();
  loadMetrics();
}
function onPage(p) {
  page.value = p;
  loadOrders();
}
function reloadTimeline() {
  if (selectedId.value) loadTimeline(selectedId.value);
  else loadOrders();
}
function toggleStage(key) {
  collapsed[key] = !collapsed[key];
}
function onNode(n) {
  activeNo.value = num(n.node_no);
  syncUrl();
  nextTick(() => {
    const card = document.querySelector('.jdk-card');
    const el = card || document.querySelector('.jdk-node.is-focus');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  });
}
function closeCard() {
  activeNo.value = 0;
  syncUrl();
}
function moveNode(step) {
  if (!nodes.value.length) return
  const idx = nodes.value.findIndex((n) => num(n.node_no) === num(activeNo.value));
  const nextIdx = Math.min(Math.max(idx + step, 0), nodes.value.length - 1);
  const target = nodes.value[nextIdx < 0 ? 0 : nextIdx];
  if (target) onNode(target);
}

function openInbound() {
  const n = activeNode.value;
  if (!n || !n.inbound_id) return
  inboundId.value = String(n.inbound_id);
  dlgOrderNo.value = (selectedRow.value && selectedRow.value.apply_no) || '';
  inboundLoading.value = true;
  inboundOpen.value = true;
  nextTick(() => { inboundLoading.value = false; });
}
function onInboundClosed() {
  inboundId.value = '';
  dlgOrderNo.value = '';
}
function onInboundSuccess() {
  reloadTimeline();
}
async function refreshAll() {
  refreshing.value = true;
  await Promise.all([loadWindowStat(), loadMetrics(), loadOrders()]);
  refreshing.value = false;
}

onMounted(() => {
  const q = readUrl();
  if (q.applyNo) {
    pendingApplyNo.value = q.applyNo;
    filters.keyword = q.applyNo;
    urlHint.value = '已按单号 ' + q.applyNo + ' 定位';
  }
  loadWindowStat();
  loadMetrics();
  loadOrders();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[6] || (_cache[6] = createElementVNode("h2", { class: "jdk-head__title" }, "我的入库进度", -1)),
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "jdk-head__scope" }, "我的委托", -1)),
          (curNodeName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_5, "当前节点 · " + toDisplayString(curNodeName.value), 1))
            : createCommentVNode("", true)
        ]),
        _cache[8] || (_cache[8] = createElementVNode("p", { class: "jdk-head__sub" }, "M19 入库委托 · 五节点时间轴与逾期定位 · 只读，不写任何业务表", -1)),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "登录人 " + toDisplayString(unref(operatorName)), 1),
          createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(metrics.stat_time || '—'), 1),
          createElementVNode("span", _hoisted_9, "窗口 " + toDisplayString(windowLabel.value), 1),
          (urlHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(urlHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_11, [
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", {
      ref_key: "scroller",
      ref: scroller,
      class: "jdk-body"
    }, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          (openBlock(), createElementBlock(Fragment, null, renderList(WINDOWS, (w) => {
            return createElementVNode("button", {
              key: w.key,
              type: "button",
              role: "tab",
              class: normalizeClass(["jdk-win", { 'is-active': String(filters.win) === w.key }]),
              "aria-selected": String(filters.win) === w.key ? 'true' : 'false',
              title: w.label + '：' + windowCount(w.key) + ' 单',
              onClick: $event => (pickWindow(w.key))
            }, [
              createElementVNode("span", _hoisted_15, toDisplayString(w.label), 1),
              createElementVNode("b", _hoisted_16, toDisplayString(windowCount(w.key)), 1)
            ], 10, _hoisted_14)
          }), 64))
        ]),
        createElementVNode("div", _hoisted_17, [
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "委托单号 / 转单号，回车检索",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(onKeyword, ["enter"]),
            onClear: onKeyword
          }, null, 8, ["modelValue", "prefix-icon"]),
          (filters.keyword)
            ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                size: "small",
                text: "",
                onClick: clearKeyword
              }, {
                default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                  createTextVNode("清除筛选", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_18, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "jdk-bar__next-label" }, "最近预约到货", -1)),
          createElementVNode("b", _hoisted_19, toDisplayString(metrics.next_arrive || '—'), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_20, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("article", {
            key: k.key,
            class: "jdk-kpi__card",
            style: normalizeStyle({ '--k-color': k.color })
          }, [
            createElementVNode("span", _hoisted_21, [
              (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
            ]),
            createElementVNode("span", _hoisted_22, toDisplayString(k.label), 1),
            createElementVNode("b", _hoisted_23, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_24, toDisplayString(k.unit), 1)
          ], 4))
        }), 128)),
        createElementVNode("p", {
          class: normalizeClass(["jdk-kpi__fit", { 'is-warn': !fitOk.value }])
        }, [
          _cache[12] || (_cache[12] = createElementVNode("i", { class: "jdk-kpi__dot" }, null, -1)),
          createTextVNode(" " + toDisplayString(fitText.value), 1)
        ], 2)
      ]),
      createElementVNode("section", _hoisted_25, [
        createElementVNode("div", _hoisted_26, [
          _cache[13] || (_cache[13] = createElementVNode("h3", { class: "jdk-strip__title" }, "选一张委托看进度", -1)),
          createElementVNode("span", _hoisted_27, "本页 " + toDisplayString(orders.value.length) + " 条 · 共 " + toDisplayString(total.value) + " 条 · 默认选中第 1 条", 1)
        ]),
        (loading.orders)
          ? (openBlock(), createElementBlock("div", _hoisted_28, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("span", {
                  key: i,
                  class: "jdk-skel"
                })
              }), 64))
            ]))
          : (errors.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_29, [
                createElementVNode("i", _hoisted_30, [
                  createVNode(unref(CircleClose))
                ]),
                _cache[15] || (_cache[15] = createElementVNode("p", { class: "jdk-state__title" }, "委托列表加载失败", -1)),
                createElementVNode("p", _hoisted_31, toDisplayString(errors.orders), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadOrders
                }, {
                  default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!orders.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createElementVNode("i", _hoisted_33, [
                    createVNode(unref(FolderOpened))
                  ]),
                  createElementVNode("p", _hoisted_34, toDisplayString(emptyTitle.value), 1),
                  createElementVNode("p", _hoisted_35, toDisplayString(emptySub.value), 1),
                  createElementVNode("div", _hoisted_36, [
                    (filters.keyword)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          size: "small",
                          onClick: clearKeyword
                        }, {
                          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (String(filters.win) !== '90')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          type: "primary",
                          onClick: _cache[1] || (_cache[1] = $event => (pickWindow('90')))
                        }, {
                          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                            createTextVNode("切到近 90 天", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    createVNode(_component_el_button, {
                      size: "small",
                      text: "",
                      onClick: loadOrders
                    }, {
                      default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["jdk-sel", { 'is-active': row.id === selectedId.value }]),
                      style: normalizeStyle({ '--s-color': statusColor(row) }),
                      title: row.apply_no + ' · ' + row.status_name + ' · 计划到货 ' + row.plan_arrive_time,
                      onClick: $event => (selectOrder(row))
                    }, [
                      createElementVNode("span", _hoisted_39, [
                        createElementVNode("b", _hoisted_40, toDisplayString(row.apply_no), 1),
                        createElementVNode("em", _hoisted_41, toDisplayString(row.status_name), 1)
                      ]),
                      createElementVNode("span", _hoisted_42, [
                        createElementVNode("span", _hoisted_43, "到货 " + toDisplayString(row.plan_arrive_time), 1),
                        createElementVNode("span", _hoisted_44, "节点 " + toDisplayString(row.node_no) + " · " + toDisplayString(row.node_name), 1)
                      ]),
                      createElementVNode("span", _hoisted_45, [
                        (num(row.overdue_min) > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_46, "逾期 " + toDisplayString(row.overdue_min) + " 分钟", 1))
                          : (openBlock(), createElementBlock("span", _hoisted_47, "准点")),
                        (row.has_inbound)
                          ? (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(row.inbound_no), 1))
                          : (openBlock(), createElementBlock("span", _hoisted_49, "尚未转单"))
                      ])
                    ], 14, _hoisted_38))
                  }), 128))
                ])),
        createElementVNode("div", _hoisted_50, [
          createElementVNode("span", _hoisted_51, "共 " + toDisplayString(total.value) + " 单 · 每页 " + toDisplayString(perPage.value) + " 条", 1),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            total: total.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: onPage
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_52, [
        createElementVNode("div", _hoisted_53, [
          _cache[19] || (_cache[19] = createElementVNode("h3", { class: "jdk-axis__title" }, "五节点进度", -1)),
          createElementVNode("span", _hoisted_54, toDisplayString(axisMeta.value), 1),
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "jdk-axis__hint" }, "点阶段头折叠 · 点节点看节点卡 · ↑↓ 切换", -1))
        ]),
        (loading.nodes)
          ? (openBlock(), createElementBlock("div", _hoisted_55, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                return createElementVNode("span", {
                  key: i,
                  class: "jdk-skel is-node"
                })
              }), 64))
            ]))
          : (errors.nodes)
            ? (openBlock(), createElementBlock("div", _hoisted_56, [
                createElementVNode("i", _hoisted_57, [
                  createVNode(unref(CircleClose))
                ]),
                _cache[22] || (_cache[22] = createElementVNode("p", { class: "jdk-state__title" }, "时间轴加载失败", -1)),
                createElementVNode("p", _hoisted_58, toDisplayString(errors.nodes), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: reloadTimeline
                }, {
                  default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!nodes.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                  createElementVNode("i", _hoisted_60, [
                    createVNode(unref(Clock))
                  ]),
                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "jdk-state__title" }, "这单还没有节点数据", -1)),
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "jdk-state__sub" }, "换一张委托或刷新后再看", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadTimeline
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_61, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(stageGroups.value, (g) => {
                    return (openBlock(), createElementBlock("div", {
                      key: g.key,
                      class: normalizeClass(["jdk-stage", { 'is-collapsed': collapsed[g.key] }])
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: "jdk-stage__head",
                        onClick: $event => (toggleStage(g.key))
                      }, [
                        createElementVNode("i", _hoisted_63, toDisplayString(collapsed[g.key] ? '▸' : '▾'), 1),
                        createElementVNode("b", _hoisted_64, toDisplayString(g.label), 1),
                        createElementVNode("span", _hoisted_65, toDisplayString(g.nodes.length) + " 节点", 1),
                        (g.cur)
                          ? (openBlock(), createElementBlock("span", _hoisted_66, "当前 · " + toDisplayString(g.cur.node_name), 1))
                          : createCommentVNode("", true)
                      ], 8, _hoisted_62),
                      (!collapsed[g.key])
                        ? (openBlock(), createElementBlock("div", _hoisted_67, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(g.nodes, (n) => {
                              return (openBlock(), createElementBlock("div", {
                                key: n.node_no,
                                class: normalizeClass(["jdk-node", ['is-' + n.node_state, { 'is-late': num(n.overdue_min) > 0, 'is-focus': n.node_no === activeNo.value }]]),
                                tabindex: 0,
                                "aria-current": n.node_state === 'current' ? 'step' : 'false',
                                onClick: $event => (onNode(n)),
                                onKeydown: [
                                  withKeys(withModifiers($event => (onNode(n)), ["prevent"]), ["enter"]),
                                  _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveNode(-1)), ["prevent"]), ["up"])),
                                  _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveNode(1)), ["prevent"]), ["down"]))
                                ]
                              }, [
                                _cache[26] || (_cache[26] = createElementVNode("span", { class: "jdk-node__dot" }, [
                                  createElementVNode("i")
                                ], -1)),
                                createElementVNode("span", _hoisted_69, toDisplayString(n.node_no), 1),
                                createElementVNode("span", _hoisted_70, [
                                  createTextVNode(toDisplayString(n.node_name), 1),
                                  (n.time_kind === 'approx' && n.node_time)
                                    ? (openBlock(), createElementBlock("em", _hoisted_71, "≈"))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("span", _hoisted_72, toDisplayString(n.node_time || '—'), 1),
                                createElementVNode("span", _hoisted_73, toDisplayString(n.owner_post), 1),
                                (num(n.overdue_min) > 0)
                                  ? (openBlock(), createElementBlock("span", _hoisted_74, "逾期 " + toDisplayString(n.overdue_min) + " 分钟", 1))
                                  : (n.inbound_no)
                                    ? (openBlock(), createElementBlock("span", _hoisted_75, toDisplayString(n.inbound_no), 1))
                                    : createCommentVNode("", true),
                                createElementVNode("span", _hoisted_76, toDisplayString(n.note), 1)
                              ], 42, _hoisted_68))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ], 2))
                  }), 128))
                ]))
      ]),
      (activeNode.value)
        ? (openBlock(), createElementBlock("section", _hoisted_77, [
            createElementVNode("div", _hoisted_78, [
              createElementVNode("h3", _hoisted_79, "节点 " + toDisplayString(activeNode.value.node_no) + " · " + toDisplayString(activeNode.value.node_name), 1),
              createElementVNode("span", {
                class: "jdk-card__state",
                style: normalizeStyle({ '--c-color': nodeStateColor(activeNode.value.node_state) })
              }, toDisplayString(nodeStateName(activeNode.value.node_state)), 5),
              createVNode(_component_el_button, {
                size: "small",
                text: "",
                onClick: closeCard
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("收起", -1)
                ]))]),
                _: 1
              })
            ]),
            createVNode(_component_el_descriptions, {
              column: 4,
              border: "",
              size: "small",
              class: "jdk-card__desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "计划到货" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.plan_arrive_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "逾期分钟" }, {
                  default: withCtx(() => [
                    createElementVNode("b", {
                      class: normalizeClass(num(activeNode.value.overdue_min) > 0 ? 'is-red' : 'is-ok')
                    }, toDisplayString(num(activeNode.value.overdue_min) > 0 ? activeNode.value.overdue_min + ' 分钟' : '准点'), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "责任岗位" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.owner_post || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "转单号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.inbound_no || '尚未转单'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "节点时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.node_time || '—'), 1),
                    (activeNode.value.time_kind === 'approx' && activeNode.value.node_time)
                      ? (openBlock(), createElementBlock("span", _hoisted_80, "（≈ 近似）"))
                      : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "实际到货" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.actual_arrive_time || '未到货'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "入库单状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.order_status || '未建入库单'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "说明" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeNode.value.note || '—'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createElementVNode("p", _hoisted_81, [
              _cache[29] || (_cache[29] = createElementVNode("span", { class: "jdk-card__note" }, "受理时间取 M19 状态更新时间，非节点发生时刻；仓库侧办结在 M06 跟踪。", -1)),
              createVNode(_component_el_tooltip, {
                disabled: !!activeNode.value.inbound_id,
                content: "该委托尚未转单，没有可查看的入库单",
                placement: "top"
              }, {
                default: withCtx(() => [
                  createElementVNode("span", null, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      icon: unref(Document),
                      disabled: !activeNode.value.inbound_id,
                      loading: inboundLoading.value,
                      onClick: openInbound
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("查看入库单", -1)
                      ]))]),
                      _: 1
                    }, 8, ["icon", "disabled", "loading"])
                  ])
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]))
        : createCommentVNode("", true)
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: inboundOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((inboundOpen).value = $event)),
      title: "入库单（生成页只读）",
      width: "80%",
      top: "5vh",
      class: "jdk-dlg",
      onClosed: onInboundClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("span", _hoisted_83, toDisplayString(dlgOrderNo.value || '—'), 1),
          createElementVNode("span", _hoisted_84, "只读查看 · 记录 id " + toDisplayString(inboundId.value || '—') + " · 关闭后保留选中单与展开节点", 1)
        ]),
        createElementVNode("div", _hoisted_85, [
          (inboundOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: inboundPath.value,
                mode: 'view',
                id: inboundId.value,
                onSuccess: onInboundSuccess
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a91c4989"]]);

export { Page, Page as default };
