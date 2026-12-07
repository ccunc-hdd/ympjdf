const { reactive, ref, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeStyle, normalizeClass, createBlock, resolveDynamicComponent, withDirectives, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wqsj",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "wqsj-head" };
const _hoisted_3 = { class: "wqsj-head__main" };
const _hoisted_4 = { class: "wqsj-head__chips" };
const _hoisted_5 = { class: "wqsj-chip" };
const _hoisted_6 = { class: "wqsj-chip is-mute" };
const _hoisted_7 = {
  key: 0,
  class: "wqsj-chip is-warn"
};
const _hoisted_8 = { class: "wqsj-head__ops" };
const _hoisted_9 = { class: "wqsj-head__user" };
const _hoisted_10 = { class: "wqsj-body" };
const _hoisted_11 = { class: "wqsj-card wqsj-filter" };
const _hoisted_12 = { class: "wqsj-filter__item" };
const _hoisted_13 = { class: "wqsj-filter__item" };
const _hoisted_14 = { class: "wqsj-filter__tail" };
const _hoisted_15 = { class: "wqsj-filter__count" };
const _hoisted_16 = { class: "wqsj-kpis" };
const _hoisted_17 = {
  key: 0,
  class: "wqsj-kpis__skeleton"
};
const _hoisted_18 = {
  key: 1,
  class: "wqsj-error"
};
const _hoisted_19 = { class: "wqsj-kpi__head" };
const _hoisted_20 = { class: "wqsj-kpi__label" };
const _hoisted_21 = { class: "wqsj-kpi__value" };
const _hoisted_22 = { class: "wqsj-kpi__unit" };
const _hoisted_23 = { class: "wqsj-kpi__note" };
const _hoisted_24 = { class: "wqsj-card wqsj-threshold" };
const _hoisted_25 = { class: "wqsj-threshold__left" };
const _hoisted_26 = { class: "wqsj-threshold__head" };
const _hoisted_27 = { class: "wqsj-threshold__hit" };
const _hoisted_28 = { class: "wqsj-threshold__right" };
const _hoisted_29 = {
  key: 0,
  class: "wqsj-chart-error"
};
const _hoisted_30 = { class: "wqsj-card wqsj-table-card" };
const _hoisted_31 = { class: "wqsj-table-card__head" };
const _hoisted_32 = { class: "wqsj-table-card__title" };
const _hoisted_33 = { class: "wqsj-table-card__count" };
const _hoisted_34 = { class: "wqsj-table-card__meta" };
const _hoisted_35 = { class: "wqsj-threshold-tag" };
const _hoisted_36 = { class: "wqsj-exp" };
const _hoisted_37 = {
  key: 0,
  class: "wqsj-exp__loading"
};
const _hoisted_38 = {
  key: 1,
  class: "wqsj-exp__error"
};
const _hoisted_39 = { class: "wqsj-exp__desc-text" };
const _hoisted_40 = {
  key: 0,
  class: "wqsj-exp__items"
};
const _hoisted_41 = { class: "wqsj-exp__items-head" };
const _hoisted_42 = {
  key: 1,
  class: "wqsj-exp__empty"
};
const _hoisted_43 = { class: "wqsj-exp__foot" };
const _hoisted_44 = { class: "wqsj-sign" };
const _hoisted_45 = { class: "wqsj-sign__no" };
const _hoisted_46 = { class: "wqsj-sign__time" };
const _hoisted_47 = {
  key: 0,
  class: "wqsj-unbound"
};
const _hoisted_48 = {
  key: 1,
  class: "wqsj-expected"
};
const _hoisted_49 = {
  key: 0,
  class: "wqsj-null"
};
const _hoisted_50 = {
  key: 0,
  class: "wqsj-bar"
};
const _hoisted_51 = { class: "wqsj-bar__track" };
const _hoisted_52 = { class: "wqsj-bar__legend" };
const _hoisted_53 = {
  key: 1,
  class: "wqsj-null"
};
const _hoisted_54 = {
  key: 1,
  class: "wqsj-null"
};
const _hoisted_55 = { class: "wqsj-empty" };
const _hoisted_56 = { class: "wqsj-table-card__foot" };
const _hoisted_57 = { class: "wqsj-drawer__inner" };
const _hoisted_58 = { class: "wqsj-drawer__meta" };
const _hoisted_59 = { class: "wqsj-drawer__meta-item" };
const _hoisted_60 = { class: "wqsj-drawer__meta-item" };
const _hoisted_61 = { class: "wqsj-drawer__meta-item is-broken" };
const _hoisted_62 = { class: "wqsj-drawer__meta-item is-diff" };
const _hoisted_63 = {
  key: 0,
  class: "wqsj-drawer__loading"
};
const _hoisted_64 = {
  key: 1,
  class: "wqsj-error wqsj-error--drawer"
};
const _hoisted_65 = { class: "wqsj-file__head" };
const _hoisted_66 = ["title"];
const _hoisted_67 = { class: "wqsj-file__ext" };
const _hoisted_68 = { class: "wqsj-file__size" };
const _hoisted_69 = { class: "wqsj-file__body" };
const _hoisted_70 = {
  key: 0,
  class: "wqsj-doc"
};
const _hoisted_71 = { class: "wqsj-doc__main" };
const _hoisted_72 = { class: "wqsj-doc__meta" };
const _hoisted_73 = { class: "wqsj-drawer__foot" };
const PER_PAGE = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, Warning, CircleCheck, Box, Picture, Document  } = window.ElementPlusIconsVue || {};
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
  summary: '/api/lc/data-service/kh_wdqsjl_summary',
  compare: '/api/lc/data-service/kh_wdqsjl_compare',
  diff: '/api/lc/data-service/kh_wdqsjl_diff_detail',
  images: '/api/lc/data-service/kh_wdqsjl_images'
};

const WIN_OPTIONS = [7, 30, 90];
const MIN_DIFFS = [0, 1, 2, 5];
const THRESHOLD_MARKS = { 0: '0', 1: '≥1', 2: '≥2', 3: '≥5' };
const filters = reactive({ win: 30, scope: 'mine' });
const thresholdIdx = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);

const summary = reactive({
  sign_cnt: 0,
  receive_total: 0,
  broken_total: 0,
  expected_total: 0,
  diff_total: 0,
  diff_cnt: 0,
  ge1_cnt: 0,
  ge2_cnt: 0,
  ge5_cnt: 0,
  zero_cnt: 0,
  bucket_1_4: 0,
  bucket_5_20: 0,
  bucket_over20: 0,
  unbound_cnt: 0,
  image_cnt: 0,
  latest_sign_time: ''
});

const rows = ref([]);
const total = ref(0);
const currentSignNo = ref('');
const tableRef = ref(null);
const distEl = ref(null);
const refreshing = ref(false);
const scopeHint = ref('');

const loading = reactive({ summary: false, table: false, chart: false });
const errors = reactive({ summary: '', table: '', chart: '' });
const seq = { summary: 0, compare: 0, image: 0 };
const detailMap = reactive({});
const detailSeq = {};
let distChart = null;
let resizeObserver = null;
let fallbackDone = false;

const drawer = reactive({
  open: false,
  signNo: '',
  signId: '',
  row: {},
  loading: false,
  error: '',
  files: []
});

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
    return { id, name }
  } catch (e) {
    return empty
  }
}

const operator = readOperator();
const operatorId = operator.id;
const operatorName = operator.name;

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}

function hasExpected(row) {
  return row && row.expected_qty !== null && row.expected_qty !== undefined && row.expected_qty !== ''
}

function diffOf(row) {
  return num(row.expected_qty) - num(row.receive_qty) - num(row.broken_qty)
}

function diffText(row) {
  const d = diffOf(row);
  return d > 0 ? '+' + d : String(d)
}

function diffClass(row) {
  const d = diffOf(row);
  if (d > 0) return 'is-pos'
  if (d < 0) return 'is-neg'
  return 'is-zero'
}

function pct(row, kind) {
  const base = num(row.expected_qty) || 1;
  const value = kind === 'recv' ? num(row.receive_qty) : num(row.broken_qty);
  return Math.min(100, Math.round((value * 100) / base)) + '%'
}

function fileSize(v) {
  const n = num(v);
  if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + ' MB'
  if (n >= 1024) return Math.round(n / 1024) + ' KB'
  return n + ' B'
}

function isPdf(file) {
  return String(file && file.file_ext ? file.file_ext : '').toLowerCase() === 'pdf'
}

const minDiff = computed(() => MIN_DIFFS[thresholdIdx.value]);
const hasFilter = computed(() => filters.win !== 30 || filters.scope !== 'mine' || thresholdIdx.value !== 0);
const scopeChip = computed(() => {
  if (filters.scope === 'all') return '门店范围：全部门店'
  if (!operatorId) return '门店范围：全部门店（登录人归属未取到）'
  return '门店范围：本店（user_id=' + operatorId + '）'
});

const kpiCards = computed(() => [
  {
    key: 'sign',
    label: '签收单数',
    value: num(summary.sign_cnt),
    unit: ' 单',
    color: '#1B5FA8',
    icon: CircleCheck,
    note: num(summary.diff_cnt) + ' 单有差异 · ' + num(summary.unbound_cnt) + ' 单未关联明细'
  },
  {
    key: 'recv',
    label: '实收合计',
    value: num(summary.receive_total),
    unit: ' 件',
    color: '#2E9E5B',
    icon: Box,
    note: '应发合计 ' + num(summary.expected_total) + ' 件'
  },
  {
    key: 'broken',
    label: '破损合计',
    value: num(summary.broken_total),
    unit: ' 件',
    color: '#D98A1F',
    icon: Warning,
    note: '差异合计 ' + num(summary.diff_total) + ' 件（应发−实收−破损）'
  }
]);

const emptyText = computed(() => {
  if (!num(summary.sign_cnt)) return '本时间窗没有签收单'
  if (minDiff.value > 0 && total.value === 0) return '该阈值下没有差异单'
  return '本时间窗没有签收单'
});

function applySummary(row) {
  const data = row || {};
  Object.keys(summary).forEach((key) => {
    const value = data[key];
    if (key === 'latest_sign_time') summary[key] = value || '';
    else summary[key] = value === null || value === undefined ? 0 : num(value);
  });
}

async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const data = res.data;
  const list = Array.isArray(data) ? data : data && Array.isArray(data.rows) ? data.rows : [];
  const count = data && !Array.isArray(data) && data.total !== undefined ? Number(data.total) : list.length;
  return { rows: list, total: count }
}

function scopePayload() {
  return {
    windowDays: String(filters.win),
    userId: filters.scope === 'mine' ? operatorId : ''
  }
}

async function loadSummary() {
  const my = ++seq.summary;
  loading.summary = true;
  errors.summary = '';
  try {
    const res = await callService(API.summary, scopePayload());
    if (my !== seq.summary) return
    applySummary(res.rows[0] || {});
    renderChart();
    if (fallbackDone === false && filters.scope === 'mine' && operatorId && num(summary.sign_cnt) === 0) {
      fallbackDone = true;
      filters.scope = 'all';
      scopeHint.value = '登录人名下 0 单 · 已切全部门店';
      loadCompare();
      loadSummary();
    }
  } catch (e) {
    if (my === seq.summary) {
      errors.summary = '汇总加载失败';
      errors.chart = '差异分布加载失败';
    }
  } finally {
    if (my === seq.summary) loading.summary = false;
  }
}

async function loadCompare() {
  const my = ++seq.compare;
  loading.table = true;
  errors.table = '';
  try {
    const res = await callService(
      API.compare,
      Object.assign(scopePayload(), {
        minDiff: String(minDiff.value),
        page: page.value,
        perPage: perPage.value
      })
    );
    if (my !== seq.compare) return
    rows.value = res.rows;
    total.value = res.total;
    currentSignNo.value = '';
    clearDetails();
    if (rows.value.length === 0 && page.value > 1) {
      page.value = 1;
      return loadCompare()
    }
  } catch (e) {
    if (my === seq.compare) errors.table = '对照表加载失败';
  } finally {
    if (my === seq.compare) loading.table = false;
  }
}

function clearDetails() {
  Object.keys(detailMap).forEach((key) => {
    delete detailMap[key];
    delete detailSeq[key];
  });
}

function detailState(signNo) {
  if (!detailMap[signNo]) {
    detailMap[signNo] = { loading: false, error: '', head: {}, items: [] };
  }
  return detailMap[signNo]
}

async function loadDetail(row, force) {
  const key = row.sign_no;
  const state = detailState(key);
  if (state.loading) return
  if (!force && state.items.length) return
  if (!force && state.head && state.head.sign_no) return
  const token = (detailSeq[key] || 0) + 1;
  detailSeq[key] = token;
  state.loading = true;
  state.error = '';
  try {
    const res = await callService(API.diff, { signId: row.sign_id });
    if (detailSeq[key] !== token) return
    const list = res.rows || [];
    state.head = list[0] || {};
    state.items = list.filter((item) => item && item.item_id);
  } catch (e) {
    if (detailSeq[key] === token) state.error = '明细加载失败';
  } finally {
    if (detailSeq[key] === token) state.loading = false;
  }
}

function onExpand(row, expandedRows) {
  const open = (expandedRows || []).some((item) => item.sign_no === row.sign_no);
  if (open) loadDetail(row);
}

function toggleDetail(row) {
  if (tableRef.value) tableRef.value.toggleRowExpansion(row);
}

function onRowClick(row) {
  currentSignNo.value = row.sign_no;
}

function rowClass(info) {
  const row = info.row;
  const classes = [];
  if (currentSignNo.value === row.sign_no) classes.push('is-active');
  if (hasExpected(row) && diffOf(row) > 0) classes.push('is-diff');
  if (!hasExpected(row)) classes.push('is-unbound');
  return classes.join(' ')
}

async function openImages(row) {
  drawer.open = true;
  drawer.signNo = row.sign_no;
  drawer.signId = row.sign_id;
  drawer.row = {
    sign_time: row.sign_time,
    receive_qty: row.receive_qty,
    broken_qty: row.broken_qty,
    diff_text: hasExpected(row) ? diffText(row) : '未关联明细'
  };
  drawer.files = [];
  drawer.error = '';
  await loadImages();
}

async function loadImages() {
  const my = ++seq.image;
  drawer.loading = true;
  drawer.error = '';
  try {
    const res = await callService(API.images, { signId: drawer.signId });
    if (my !== seq.image) return
    drawer.files = res.rows || [];
  } catch (e) {
    if (my === seq.image) drawer.error = '影像加载失败';
  } finally {
    if (my === seq.image) drawer.loading = false;
  }
}

function renderChart() {
  if (!distEl.value) return
  const buckets = [
    { name: '0 件', value: num(summary.zero_cnt), color: '#2E9E5B', from: 0 },
    { name: '1-4 件', value: num(summary.bucket_1_4), color: '#7FB6E8', from: 1 },
    { name: '5-20 件', value: num(summary.bucket_5_20), color: '#D98A1F', from: 5 },
    { name: '>20 件', value: num(summary.bucket_over20), color: '#C24B4B', from: 21 }
  ];
  try {
    if (!distChart) {
      distChart = echarts.init(distEl.value);
      distChart.on('click', (params) => {
        const map = [0, 1, 3, 3];
        thresholdIdx.value = map[params.dataIndex] || 0;
        onThresholdChange();
      });
    }
    const max = Math.max(1, ...buckets.map((b) => b.value));
    distChart.setOption({
      grid: { left: 64, right: 30, top: 6, bottom: 6 },
      xAxis: { type: 'value', show: false, max: max },
      yAxis: {
        type: 'category',
        inverse: true,
        data: buckets.map((b) => b.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      series: [
        {
          type: 'bar',
          barWidth: 12,
          data: buckets.map((b) => ({
            value: b.value,
            itemStyle: {
              color: b.color,
              opacity: minDiff.value >= b.from && minDiff.value > 0 ? 1 : 0.55,
              borderColor: minDiff.value === 0 || minDiff.value < b.from ? 'transparent' : '#0B2A52',
              borderWidth: minDiff.value > 0 && minDiff.value >= b.from ? 1 : 0,
              borderRadius: [0, 6, 6, 0]
            }
          })),
          label: { show: true, position: 'right', color: '#06122A', fontSize: 11 }
        }
      ]
    });
    distChart.resize();
  } catch (e) {
    errors.chart = '差异分布加载失败';
  }
}

function onThresholdChange() {
  page.value = 1;
  rows.value = [];
  total.value = 0;
  currentSignNo.value = '';
  clearDetails();
  writeQuery();
  loadCompare();
  if (distChart) renderChart();
}

function onWindowChange() {
  fallbackDone = false;
  scopeHint.value = '';
  page.value = 1;
  rows.value = [];
  total.value = 0;
  clearDetails();
  writeQuery();
  loadSummary();
  loadCompare();
}

function onScopeChange() {
  page.value = 1;
  rows.value = [];
  total.value = 0;
  clearDetails();
  writeQuery();
  loadSummary();
  loadCompare();
}

function clearFilters() {
  filters.win = 30;
  filters.scope = 'mine';
  thresholdIdx.value = 0;
  page.value = 1;
  fallbackDone = false;
  scopeHint.value = '';
  rows.value = [];
  total.value = 0;
  clearDetails();
  writeQuery();
  loadSummary();
  loadCompare();
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadSummary(), loadCompare()]);
    if (drawer.open && drawer.signId) await loadImages();
  } finally {
    refreshing.value = false;
  }
}

function readQuery() {
  try {
    const query = new URLSearchParams(location.search || '');
    const win = num(query.get('win'));
    if (WIN_OPTIONS.indexOf(win) >= 0) filters.win = win;
    const scope = query.get('scope');
    if (scope === 'all' || scope === 'mine') filters.scope = scope;
    const th = num(query.get('th'));
    const index = MIN_DIFFS.indexOf(th);
    if (index >= 0) thresholdIdx.value = index;
    const p = num(query.get('page'));
    if (p > 0) page.value = p;
  } catch (e) {
    // 无 URL 环境时按默认值
  }
}

function writeQuery() {
  try {
    const query = new URLSearchParams();
    query.set('win', String(filters.win));
    query.set('scope', filters.scope);
    query.set('th', String(minDiff.value));
    query.set('page', String(page.value));
    history.replaceState(null, '', location.pathname + '?' + query.toString());
  } catch (e) {
    // 平台路由不允许改写时忽略
  }
}

onMounted(() => {
  readQuery();
  loadSummary();
  loadCompare();
  nextTick(() => {
    renderChart();
    if (typeof ResizeObserver !== 'undefined' && distEl.value) {
      resizeObserver = new ResizeObserver(() => {
        if (distChart) distChart.resize();
      });
      resizeObserver.observe(distEl.value);
    }
  });
});

onBeforeUnmount(() => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (distChart) {
    distChart.dispose();
    distChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_image = resolveComponent("el-image");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[6] || (_cache[6] = createElementVNode("div", { class: "wqsj-head__badge" }, "出库配送 · 签收回看", -1)),
        _cache[7] || (_cache[7] = createElementVNode("h2", { class: "wqsj-head__title" }, "我的签收记录", -1)),
        _cache[8] || (_cache[8] = createElementVNode("p", { class: "wqsj-head__sub" }, "签收单 × 出库明细只读对照 · 按签收时间倒序 · 本页不写库", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(scopeChip.value), 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(summary.latest_sign_time || '—'), 1),
          (scopeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(scopeHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "wqsj-btn",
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
    createElementVNode("div", _hoisted_10, [
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "wqsj-filter__label" }, "签收时间", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.win,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.win) = $event)),
            size: "small",
            onChange: onWindowChange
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
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wqsj-filter__label" }, "门店范围", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.scope,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.scope) = $event)),
            size: "small",
            onChange: onScopeChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "mine" }, {
                default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                  createTextVNode("本店", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "all" }, {
                default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                  createTextVNode("全部门店", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          createElementVNode("span", _hoisted_15, "本窗 " + toDisplayString(num(summary.sign_cnt)) + " 单 · " + toDisplayString(num(summary.image_cnt)) + " 单有影像", 1),
          createVNode(_component_el_button, {
            link: "",
            type: "primary",
            disabled: !hasFilter.value,
            onClick: clearFilters
          }, {
            default: withCtx(() => [...(_cache[14] || (_cache[14] = [
              createTextVNode("清除筛选", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_16, [
        (loading.summary)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "skeleton skeleton--kpi"
                })
              }), 64))
            ]))
          : (errors.summary)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[16] || (_cache[16] = createElementVNode("span", null, "汇总加载失败", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: loadSummary
                }, {
                  default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(kpiCards.value, (k) => {
                return (openBlock(), createElementBlock("article", {
                  key: k.key,
                  class: normalizeClass(["wqsj-kpi", 'wqsj-kpi--' + k.tone]),
                  style: normalizeStyle({ '--kpi-color': k.color })
                }, [
                  createElementVNode("div", _hoisted_19, [
                    createElementVNode("span", _hoisted_20, toDisplayString(k.label), 1),
                    createVNode(_component_el_icon, { class: "wqsj-kpi__icon" }, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  createElementVNode("div", _hoisted_21, [
                    createTextVNode(toDisplayString(k.value), 1),
                    createElementVNode("span", _hoisted_22, toDisplayString(k.unit), 1)
                  ]),
                  createElementVNode("p", _hoisted_23, toDisplayString(k.note), 1)
                ], 6))
              }), 128))
      ]),
      createElementVNode("section", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "wqsj-threshold__title" }, "差异阈值", -1)),
            createElementVNode("span", _hoisted_27, [
              createTextVNode("差异 ≥ " + toDisplayString(minDiff.value) + " 件 · 命中 ", 1),
              createElementVNode("b", null, toDisplayString(total.value), 1),
              _cache[17] || (_cache[17] = createTextVNode(" 单", -1))
            ])
          ]),
          createVNode(_component_el_slider, {
            modelValue: thresholdIdx.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((thresholdIdx).value = $event)),
            min: 0,
            max: 3,
            step: 1,
            "show-stops": "",
            marks: THRESHOLD_MARKS,
            disabled: loading.summary || !num(summary.sign_cnt),
            onChange: onThresholdChange
          }, null, 8, ["modelValue", "disabled"]),
          _cache[19] || (_cache[19] = createElementVNode("p", { class: "wqsj-threshold__hint" }, "只筛对照表；三数与差异分布始终按整个时间窗统计，未关联明细的签收单不计入阈值。", -1))
        ]),
        createElementVNode("div", _hoisted_28, [
          _cache[22] || (_cache[22] = createElementVNode("div", { class: "wqsj-threshold__chart-title" }, "差异分布（单）", -1)),
          createElementVNode("div", {
            ref_key: "distEl",
            ref: distEl,
            class: normalizeClass(["wqsj-threshold__chart", { 'is-loading': loading.chart }])
          }, null, 2),
          (errors.chart)
            ? (openBlock(), createElementBlock("div", _hoisted_29, [
                _cache[21] || (_cache[21] = createTextVNode(" 差异分布加载失败 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: renderChart
                }, {
                  default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          createElementVNode("div", _hoisted_32, [
            _cache[23] || (_cache[23] = createTextVNode(" 应发实收对照 ", -1)),
            createElementVNode("span", _hoisted_33, "共 " + toDisplayString(total.value) + " 单", 1)
          ]),
          createElementVNode("div", _hoisted_34, [
            createElementVNode("span", _hoisted_35, "差异 ≥ " + toDisplayString(minDiff.value) + " 件", 1),
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "wqsj-table-card__hint" }, "应发取 M15 计划数量合计 · 差异=应发−实收−破损", -1))
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          ref_key: "tableRef",
          ref: tableRef,
          data: rows.value,
          "row-key": "sign_no",
          size: "small",
          class: "wqsj-table",
          "row-class-name": rowClass,
          onExpandChange: onExpand,
          onRowClick: onRowClick
        }, {
          empty: withCtx(() => [
            createElementVNode("div", _hoisted_55, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Document))
                ]),
                _: 1
              }),
              createElementVNode("p", null, toDisplayString(emptyText.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: clearFilters
              }, {
                default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                  createTextVNode("清除筛选", -1)
                ]))]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              type: "expand",
              width: "38"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("div", _hoisted_36, [
                  (detailState(row.sign_no).loading)
                    ? (openBlock(), createElementBlock("div", _hoisted_37, [...(_cache[25] || (_cache[25] = [
                        createElementVNode("span", { class: "skeleton skeleton--line" }, null, -1),
                        createElementVNode("span", { class: "skeleton skeleton--line" }, null, -1)
                      ]))]))
                    : (detailState(row.sign_no).error)
                      ? (openBlock(), createElementBlock("div", _hoisted_38, [
                          _cache[27] || (_cache[27] = createElementVNode("span", null, "明细加载失败", -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            onClick: $event => (loadDetail(row, true))
                          }, {
                            default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                          createVNode(_component_el_descriptions, {
                            column: 4,
                            size: "small",
                            border: "",
                            class: "wqsj-exp__desc"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_descriptions_item, { label: "签收人" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detailState(row.sign_no).head.sign_user || '—'), 1)
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(_component_el_descriptions_item, { label: "签收时间" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detailState(row.sign_no).head.sign_time || '—'), 1)
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(_component_el_descriptions_item, { label: "实收数量" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detailState(row.sign_no).head.receive_qty ?? '—'), 1)
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(_component_el_descriptions_item, { label: "破损数量" }, {
                                default: withCtx(() => [
                                  createElementVNode("span", {
                                    class: normalizeClass({ 'is-broken': num(detailState(row.sign_no).head.broken_qty) > 0 })
                                  }, toDisplayString(detailState(row.sign_no).head.broken_qty ?? '—'), 3)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024),
                          createElementVNode("div", _hoisted_39, [
                            _cache[28] || (_cache[28] = createElementVNode("span", { class: "wqsj-exp__desc-label" }, "差异说明", -1)),
                            createElementVNode("p", null, toDisplayString(detailState(row.sign_no).head.diff_desc || '未填写差异说明'), 1)
                          ]),
                          (detailState(row.sign_no).items.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                                createElementVNode("div", _hoisted_41, " 关联出库明细（" + toDisplayString(detailState(row.sign_no).items.length) + " 行） ", 1),
                                createVNode(_component_el_table, {
                                  data: detailState(row.sign_no).items,
                                  size: "small",
                                  class: "wqsj-exp__table"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_table_column, {
                                      prop: "sku_code",
                                      label: "SKU",
                                      "min-width": "120"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "batch_no",
                                      label: "批次",
                                      width: "110"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "pick_location",
                                      label: "库位",
                                      width: "110"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "plan_qty",
                                      label: "应发",
                                      width: "80",
                                      align: "right"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "outbound_no",
                                      label: "出库单",
                                      "min-width": "120"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["data"])
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_42, "该签收单未关联出库明细")),
                          createElementVNode("div", _hoisted_43, [
                            createVNode(_component_el_button, {
                              link: "",
                              type: "primary",
                              size: "small",
                              onClick: $event => (openImages(row))
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Picture))
                                  ]),
                                  _: 1
                                }),
                                _cache[29] || (_cache[29] = createTextVNode("看影像 ", -1))
                              ]),
                              _: 1
                            }, 8, ["onClick"]),
                            _cache[30] || (_cache[30] = createElementVNode("span", { class: "wqsj-exp__tip" }, "本页只读，差异与影像由签收记录表单维护", -1))
                          ])
                        ], 64))
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "签收单",
              "min-width": "168"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("div", _hoisted_44, [
                  createElementVNode("span", _hoisted_45, toDisplayString(row.sign_no), 1),
                  createElementVNode("span", _hoisted_46, toDisplayString(row.sign_time), 1)
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "出库单",
              "min-width": "118"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.outbound_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "应发",
              width: "104",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                (!hasExpected(row))
                  ? (openBlock(), createElementBlock("span", _hoisted_47, [
                      createVNode(_component_el_tag, {
                        size: "small",
                        type: "info",
                        effect: "plain"
                      }, {
                        default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                          createTextVNode("未关联", -1)
                        ]))]),
                        _: 1
                      }),
                      _cache[32] || (_cache[32] = createElementVNode("span", { class: "wqsj-null" }, "—", -1))
                    ]))
                  : (openBlock(), createElementBlock("b", _hoisted_48, toDisplayString(row.expected_qty), 1))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "实收",
              width: "82",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.receive_qty), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "破损",
              width: "78",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass({ 'wqsj-broken': num(row.broken_qty) > 0 })
                }, toDisplayString(row.broken_qty), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "差异",
              width: "92",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                (!hasExpected(row))
                  ? (openBlock(), createElementBlock("span", _hoisted_49, "—"))
                  : (openBlock(), createElementBlock("span", {
                      key: 1,
                      class: normalizeClass(["wqsj-diff", diffClass(row)])
                    }, toDisplayString(diffText(row)), 3))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "应发 / 实收 / 破损对照",
              "min-width": "196"
            }, {
              default: withCtx(({ row }) => [
                (hasExpected(row))
                  ? (openBlock(), createElementBlock("div", _hoisted_50, [
                      createElementVNode("div", _hoisted_51, [
                        createElementVNode("span", {
                          class: "wqsj-bar__recv",
                          style: normalizeStyle({ width: pct(row, 'recv') })
                        }, null, 4),
                        createElementVNode("span", {
                          class: "wqsj-bar__broken",
                          style: normalizeStyle({ width: pct(row, 'broken'), left: pct(row, 'recv') })
                        }, null, 4)
                      ]),
                      createElementVNode("div", _hoisted_52, " 应发 " + toDisplayString(row.expected_qty) + " · 实收 " + toDisplayString(row.receive_qty) + " · 破损 " + toDisplayString(row.broken_qty), 1)
                    ]))
                  : (openBlock(), createElementBlock("span", _hoisted_53, "—"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "影像",
              width: "84",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                (num(row.has_image))
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      link: "",
                      type: "primary",
                      size: "small",
                      onClick: withModifiers($event => (openImages(row)), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Picture))
                          ]),
                          _: 1
                        }),
                        _cache[33] || (_cache[33] = createTextVNode("查看 ", -1))
                      ]),
                      _: 1
                    }, 8, ["onClick"]))
                  : (openBlock(), createElementBlock("span", _hoisted_54, "无"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "详情",
              width: "76",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  onClick: withModifiers($event => (toggleDetail(row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                    createTextVNode(" 展开 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.table]
        ]),
        createElementVNode("div", _hoisted_56, [
          _cache[36] || (_cache[36] = createElementVNode("span", { class: "wqsj-table-card__foot-tip" }, "每页 10 条 · 按签收时间倒序", -1)),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            background: "",
            layout: "total, prev, pager, next",
            "page-size": perPage.value,
            total: total.value,
            onCurrentChange: loadCompare
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawer.open,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((drawer.open) = $event)),
      title: '签收影像 · ' + (drawer.signNo || ''),
      direction: "rtl",
      size: "480px",
      class: "wqsj-drawer"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_57, [
          createElementVNode("div", _hoisted_58, [
            createElementVNode("span", _hoisted_59, "签收时间 " + toDisplayString(drawer.row.sign_time || '—'), 1),
            createElementVNode("span", _hoisted_60, "实收 " + toDisplayString(drawer.row.receive_qty ?? '—'), 1),
            createElementVNode("span", _hoisted_61, "破损 " + toDisplayString(drawer.row.broken_qty ?? '—'), 1),
            createElementVNode("span", _hoisted_62, "差异 " + toDisplayString(drawer.row.diff_text || '—'), 1)
          ]),
          (drawer.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_63, [...(_cache[37] || (_cache[37] = [
                createElementVNode("span", { class: "skeleton skeleton--file" }, null, -1),
                createElementVNode("span", { class: "skeleton skeleton--file" }, null, -1)
              ]))]))
            : (drawer.error)
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[39] || (_cache[39] = createElementVNode("span", null, "影像加载失败", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: loadImages
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (drawer.files.length)
                ? (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(drawer.files, (f) => {
                    return (openBlock(), createElementBlock("article", {
                      key: f.file_id,
                      class: "wqsj-file"
                    }, [
                      createElementVNode("div", _hoisted_65, [
                        createVNode(_component_el_icon, { class: "wqsj-file__icon" }, {
                          default: withCtx(() => [
                            createVNode(unref(Document))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", {
                          class: "wqsj-file__name",
                          title: f.file_name
                        }, toDisplayString(f.file_name), 9, _hoisted_66),
                        createElementVNode("span", _hoisted_67, toDisplayString((f.file_ext || '').toUpperCase()), 1),
                        createElementVNode("span", _hoisted_68, toDisplayString(fileSize(f.file_size)), 1)
                      ]),
                      createElementVNode("div", _hoisted_69, [
                        (isPdf(f))
                          ? (openBlock(), createElementBlock("div", _hoisted_70, [
                              _cache[41] || (_cache[41] = createElementVNode("div", { class: "wqsj-doc__badge" }, "PDF", -1)),
                              createElementVNode("div", _hoisted_71, [
                                createElementVNode("div", _hoisted_72, "PDF 影像 · " + toDisplayString(fileSize(f.file_size)) + " · 已归档", 1),
                                _cache[40] || (_cache[40] = createElementVNode("div", { class: "wqsj-doc__hint" }, "影像文件保存在平台文件库，可在签收记录表单中下载与替换", -1))
                              ]),
                              createVNode(_component_el_icon, { class: "wqsj-doc__icon" }, {
                                default: withCtx(() => [
                                  createVNode(unref(Document))
                                ]),
                                _: 1
                              })
                            ]))
                          : (openBlock(), createBlock(_component_el_image, {
                              key: 1,
                              src: f.file_path,
                              fit: "contain",
                              class: "wqsj-file__img"
                            }, {
                              error: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                createElementVNode("div", { class: "wqsj-file__missing" }, "影像文件缺失", -1)
                              ]))]),
                              _: 1
                            }, 8, ["src"]))
                      ])
                    ]))
                  }), 128))
                : (openBlock(), createBlock(_component_el_empty, {
                    key: 3,
                    description: "该签收单未上传影像"
                  }, {
                    default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                      createElementVNode("p", { class: "wqsj-drawer__hint" }, "影像由签收记录表单维护，本页只读。", -1)
                    ]))]),
                    _: 1
                  })),
          createElementVNode("div", _hoisted_73, [
            createElementVNode("span", null, "签收单 " + toDisplayString(drawer.signNo || '—'), 1),
            createVNode(_component_el_button, {
              size: "small",
              onClick: _cache[4] || (_cache[4] = $event => (drawer.open = false))
            }, {
              default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                createTextVNode("关闭", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-db48892d"]]);

export { Page, Page as default };
