const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, withModifiers, Fragment, renderList, createBlock, withKeys, withDirectives, normalizeClass, createCommentVNode, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdsj-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "wdsj-head" };
const _hoisted_3 = { class: "wdsj-head__ops" };
const _hoisted_4 = { class: "wdsj-head__time" };
const _hoisted_5 = { class: "wdsj-body" };
const _hoisted_6 = { class: "wdsj-card wdsj-filters" };
const _hoisted_7 = { class: "wdsj-kpis" };
const _hoisted_8 = { class: "wdsj-kpi__value" };
const _hoisted_9 = { class: "wdsj-kpi wdsj-kpi--b" };
const _hoisted_10 = { class: "wdsj-kpi__value" };
const _hoisted_11 = { class: "wdsj-kpi__value" };
const _hoisted_12 = { class: "wdsj-kpi__foot" };
const _hoisted_13 = { class: "wdsj-kpi__value" };
const _hoisted_14 = { class: "wdsj-kpi__foot" };
const _hoisted_15 = { class: "wdsj-confirm-pill__num" };
const _hoisted_16 = { class: "wdsj-confirm-pill__num" };
const _hoisted_17 = { class: "wdsj-confirm-pill__num" };
const _hoisted_18 = { class: "wdsj-card wdsj-compare" };
const _hoisted_19 = { class: "wdsj-compare__side" };
const _hoisted_20 = { class: "wdsj-sec-head" };
const _hoisted_21 = {
  key: 0,
  class: "wdsj-sec-tag"
};
const _hoisted_22 = { class: "wdsj-dl" };
const _hoisted_23 = ["title"];
const _hoisted_24 = { class: "wdsj-sum" };
const _hoisted_25 = { class: "wdsj-side-ops" };
const _hoisted_26 = { class: "wdsj-compare__chart" };
const _hoisted_27 = {
  key: 0,
  class: "wdsj-error"
};
const _hoisted_28 = { class: "wdsj-attrib" };
const _hoisted_29 = { class: "wdsj-card wdsj-attrib__box" };
const _hoisted_30 = {
  key: 0,
  class: "wdsj-error"
};
const _hoisted_31 = { class: "wdsj-card wdsj-attrib__box" };
const _hoisted_32 = {
  key: 0,
  class: "wdsj-error"
};
const _hoisted_33 = { class: "wdsj-sec-head wdsj-table-head" };
const _hoisted_34 = { class: "wdsj-sec-note" };
const _hoisted_35 = {
  key: 0,
  class: "wdsj-drill"
};
const _hoisted_36 = { class: "wdsj-slider" };
const _hoisted_37 = { class: "wdsj-slider__head" };
const _hoisted_38 = { class: "wdsj-slider__val" };
const _hoisted_39 = {
  key: 0,
  class: "wdsj-error wdsj-error--table"
};
const _hoisted_40 = { class: "wdsj-cell-main" };
const _hoisted_41 = { class: "wdsj-cell-sub" };
const _hoisted_42 = { class: "wdsj-cell-main" };
const _hoisted_43 = { class: "wdsj-cell-sub" };
const _hoisted_44 = { class: "wdsj-pager" };
const _hoisted_45 = {
  key: 0,
  class: "wdsj-evidence"
};
const _hoisted_46 = { class: "wdsj-ev-result" };
const _hoisted_47 = { class: "wdsj-ev-result__text" };
const _hoisted_48 = {
  key: 0,
  class: "wdsj-ev-file"
};
const _hoisted_49 = { class: "wdsj-ev-file__head" };
const _hoisted_50 = { class: "wdsj-ev-file__name" };
const _hoisted_51 = { class: "wdsj-ev-file__ext" };
const _hoisted_52 = ["src"];
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, Box, Warning, CircleCheck, Clock, CircleClose, Document, Tickets, TrendCharts  } = window.ElementPlusIconsVue || {};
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


const SVC_URL = {
  metrics: '/api/lc/data-service/kh_wdshjl_metrics',
  rows: '/api/lc/data-service/kh_wdshjl_rows',
  sku: '/api/lc/data-service/kh_wdshjl_sku',
  reason: '/api/lc/data-service/kh_wdshjl_reason_stat',
  duty: '/api/lc/data-service/kh_wdshjl_duty_stat',
  options: '/api/lc/data-service/kh_wdshjl_options'
};

const COLOR = {
  primary: '#1B5FA8',
  light: '#7FB6E8',
  success: '#2E9E5B',
  warning: '#D98A1F',
  danger: '#C24B4B',
  muted: '#5B6B82'
};
const PIE_COLORS = [COLOR.danger, COLOR.warning, COLOR.primary, COLOR.success, '#8A6FBF', COLOR.muted];

const loading = reactive({ metrics: false, rows: false, sku: false, reason: false, duty: false });
const errors = reactive({ metrics: '', rows: '', sku: '', reason: '', duty: '' });

const filters = reactive({
  beginDate: '',
  endDate: '',
  packResult: '',
  expireResult: '',
  inspector: '',
  keyword: ''
});
const dateRange = ref([]);
const options = reactive({ pack: [], expire: [], inspector: [] });

const metrics = ref({
  check_count: 0, item_count: 0, diff_count: 0, diff_ratio: 0,
  qty_diff_count: 0, qty_diff_total: 0,
  pending_count: 0, confirmed_count: 0, closed_count: 0
});

const rows = ref([]);
const total = ref(0);
const page = ref(1);
const selectedId = ref('');
const selectedRow = computed(() => rows.value.find((r) => String(r.id) === String(selectedId.value)) || null);

const skuRows = ref([]);
const reasonRows = ref([]);
const dutyRows = ref([]);

const threshold = ref(0);
const pendingOnly = ref(false);
const drill = reactive({ reasonId: '', reasonName: '', dutyId: '', dutyName: '' });
const updatedAt = ref('');

const drawerVisible = ref(false);
const currentRow = ref(null);
const tableRef = ref(null);
const skuChartEl = ref(null);
const reasonChartEl = ref(null);
const dutyChartEl = ref(null);

let skuChart = null;
let reasonChart = null;
let dutyChart = null;
let rowsSeq = 0;
let skuSeq = 0;
let resizeObserver = null;

const thresholdMarks = { 0: '0', 10: '10', 20: '20', 30: '30' };

const skuSum = computed(() => {
  const plan = skuRows.value.reduce((s, r) => s + Number(r.plan_qty || 0), 0);
  const actual = skuRows.value.reduce((s, r) => s + Number(r.actual_qty || 0), 0);
  return { plan, actual, diff: actual - plan };
});

async function callService(code, body) {
  const res = await request({
    url: SVC_URL[code],
    method: 'post',
    data: body || {}
  });
  if (!res || res.code !== 200) {
    throw new Error((res && res.msg) || '数据服务调用失败');
  }
  return res.data;
}

function baseParams() {
  const params = {};
  if (filters.beginDate) params.beginDate = filters.beginDate;
  if (filters.endDate) params.endDate = filters.endDate;
  if (filters.packResult) params.packResult = filters.packResult;
  if (filters.expireResult) params.expireResult = filters.expireResult;
  if (filters.inspector) params.inspector = filters.inspector;
  if (filters.keyword) params.keyword = filters.keyword.trim();
  return params;
}

function fmtTime(value) {
  if (!value) return '—';
  return String(value).replace('T', ' ').slice(0, 16);
}
function fmtDiff(value) {
  const n = Number(value || 0);
  if (!n) return '0';
  return n > 0 ? `+${n}` : `${n}`;
}
function diffClass(value) {
  const n = Number(value || 0);
  if (n < 0) return 'is-minus';
  if (n > 0) return 'is-plus';
  return 'is-zero';
}
function confirmClass(state) {
  if (state === '已确认') return 'is-confirmed';
  if (state === '已关闭') return 'is-closed';
  return 'is-pending';
}
function rowClassName({ row }) {
  const classes = [];
  if (String(row.id) === String(selectedId.value)) classes.push('is-selected-row');
  if (row.confirm_state === '已关闭') classes.push('is-closed-row');
  return classes.join(' ');
}

async function loadOptions() {
  try {
    const data = await callService('options', {});
    const list = Array.isArray(data) ? data : (data.rows || []);
    options.pack = list.filter((x) => x.kind === 'pack');
    options.expire = list.filter((x) => x.kind === 'expire');
    options.inspector = list.filter((x) => x.kind === 'inspector');
  } catch (e) {
    options.pack = [];
    options.expire = [];
    options.inspector = [];
  }
}

async function loadMetrics() {
  loading.metrics = true;
  errors.metrics = '';
  try {
    const data = await callService('metrics', baseParams());
    const row = (Array.isArray(data) ? data[0] : (data.rows || [])[0]) || {};
    metrics.value = {
      check_count: Number(row.check_count || 0),
      item_count: Number(row.item_count || 0),
      diff_count: Number(row.diff_count || 0),
      diff_ratio: Number(row.diff_ratio || 0),
      qty_diff_count: Number(row.qty_diff_count || 0),
      qty_diff_total: Number(row.qty_diff_total || 0),
      pending_count: Number(row.pending_count || 0),
      confirmed_count: Number(row.confirmed_count || 0),
      closed_count: Number(row.closed_count || 0)
    };
  } catch (e) {
    errors.metrics = e.message || '指标加载失败';
  } finally {
    loading.metrics = false;
  }
}

async function loadRows() {
  const seq = ++rowsSeq;
  loading.rows = true;
  errors.rows = '';
  try {
    const params = Object.assign(baseParams(), { page: page.value, perPage });
    if (threshold.value > 0) params.threshold = String(threshold.value);
    if (pendingOnly.value) params.pendingOnly = '1';
    if (drill.reasonId) params.diffReason = drill.reasonId;
    if (drill.dutyId) params.dutyParty = drill.dutyId;
    const data = await callService('rows', params);
    if (seq !== rowsSeq) return;
    const list = (data && data.rows) || [];
    rows.value = list;
    total.value = Number((data && data.total) || 0);
    if (!list.some((r) => String(r.id) === String(selectedId.value))) {
      selectedId.value = list.length ? String(list[0].id) : '';
    }
    if (selectedId.value) {
      loadSku(selectedId.value);
    } else {
      skuRows.value = [];
    }
  } catch (e) {
    if (seq !== rowsSeq) return;
    errors.rows = e.message || '列表加载失败';
  } finally {
    if (seq === rowsSeq) loading.rows = false;
  }
}

async function loadSku(checkId) {
  if (!checkId) {
    skuRows.value = [];
    return;
  }
  const seq = ++skuSeq;
  loading.sku = true;
  errors.sku = '';
  try {
    const data = await callService('sku', { checkId: String(checkId) });
    if (seq !== skuSeq) return;
    skuRows.value = Array.isArray(data) ? data : (data.rows || []);
    await nextTick();
    renderSkuChart();
  } catch (e) {
    if (seq !== skuSeq) return;
    errors.sku = e.message || '明细加载失败';
    skuRows.value = [];
  } finally {
    if (seq === skuSeq) loading.sku = false;
  }
}

async function loadReason() {
  loading.reason = true;
  errors.reason = '';
  try {
    const data = await callService('reason', baseParams());
    reasonRows.value = Array.isArray(data) ? data : (data.rows || []);
    await nextTick();
    renderReasonChart();
  } catch (e) {
    errors.reason = e.message || '归因统计失败';
    reasonRows.value = [];
  } finally {
    loading.reason = false;
  }
}

async function loadDuty() {
  loading.duty = true;
  errors.duty = '';
  try {
    const data = await callService('duty', baseParams());
    dutyRows.value = Array.isArray(data) ? data : (data.rows || []);
    await nextTick();
    renderDutyChart();
  } catch (e) {
    errors.duty = e.message || '归因统计失败';
    dutyRows.value = [];
  } finally {
    loading.duty = false;
  }
}

function mount(el) {
  if (!el) return null;
  if (!el.__wdsjChart) {
    el.__wdsjChart = echarts.init(el);
  }
  return el.__wdsjChart;
}

function renderSkuChart() {
  if (!skuChartEl.value) return;
  skuChart = mount(skuChartEl.value) || skuChart;
  if (!skuChart) return;
  const list = skuRows.value.slice(0, 12);
  const plans = list.map((r) => Number(r.plan_qty || 0));
  const actuals = list.map((r) => ({
    value: Number(r.actual_qty || 0),
    itemStyle: { color: Number(r.diff_qty || 0) < 0 ? COLOR.danger : COLOR.primary }
  }));
  skuChart.setOption({
    color: [COLOR.light, COLOR.primary],
    grid: { left: 8, right: 24, top: 34, bottom: 6, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (ps) => {
        const idx = ps[0].dataIndex;
        const row = list[idx] || {};
        return `${row.sku_code}<br/>应收 ${row.plan_qty} · 实收 ${row.actual_qty}<br/>差值 ${fmtDiff(row.diff_qty)}`;
      }
    },
    legend: { data: ['应收', '实收'], right: 0, top: 0, itemWidth: 10, itemHeight: 10, textStyle: { color: COLOR.muted, fontSize: 12 } },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: COLOR.muted, fontSize: 11 } },
    yAxis: {
      type: 'category',
      data: list.map((r) => r.sku_code),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: COLOR.muted, fontSize: 11 }
    },
    series: [
      { name: '应收', type: 'bar', data: plans, barMaxWidth: 9, itemStyle: { color: COLOR.light, borderRadius: [0, 3, 3, 0] } },
      { name: '实收', type: 'bar', data: actuals, barMaxWidth: 9, itemStyle: { borderRadius: [0, 3, 3, 0] } }
    ]
  }, true);
}

function renderReasonChart() {
  if (!reasonChartEl.value) return;
  reasonChart = mount(reasonChartEl.value) || reasonChart;
  if (!reasonChart) return;
  reasonChart.setOption({
    color: PIE_COLORS,
    tooltip: { trigger: 'item', formatter: '{b}：{c} 单（{d}%）' },
    legend: { bottom: 0, itemWidth: 9, itemHeight: 9, textStyle: { color: COLOR.muted, fontSize: 11 } },
    series: [{
      type: 'pie',
      radius: ['46%', '70%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      selectedMode: 'single',
      itemStyle: { borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}\n{c}', fontSize: 11, color: COLOR.muted },
      data: reasonRows.value.map((r) => ({ id: r.id, name: r.name, value: Number(r.value || 0) }))
    }]
  }, true);
  reasonChart.off('click');
  reasonChart.on('click', (p) => {
    if (!p || !p.data) return;
    toggleDrill('reason', p.data);
  });
}

function renderDutyChart() {
  if (!dutyChartEl.value) return;
  dutyChart = mount(dutyChartEl.value) || dutyChart;
  if (!dutyChart) return;
  const list = dutyRows.value;
  dutyChart.setOption({
    grid: { left: 8, right: 26, top: 10, bottom: 6, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b}：{c} 单' },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: COLOR.muted, fontSize: 11 } },
    yAxis: {
      type: 'category',
      data: list.map((r) => r.name),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: COLOR.muted, fontSize: 12 }
    },
    series: [{
      type: 'bar',
      barMaxWidth: 16,
      data: list.map((r) => ({ id: r.id, name: r.name, value: Number(r.value || 0), itemStyle: { color: COLOR.primary, borderRadius: [0, 4, 4, 0] } })),
      label: { show: true, position: 'right', color: COLOR.muted, fontSize: 11 }
    }]
  }, true);
  dutyChart.off('click');
  dutyChart.on('click', (p) => {
    if (!p || !p.data) return;
    toggleDrill('duty', p.data);
  });
}

function toggleDrill(kind, item) {
  if (kind === 'reason') {
    if (drill.reasonId === item.id) {
      drill.reasonId = '';
      drill.reasonName = '';
    } else {
      drill.reasonId = String(item.id);
      drill.reasonName = item.name;
    }
  } else if (drill.dutyId === item.id) {
    drill.dutyId = '';
    drill.dutyName = '';
  } else {
    drill.dutyId = String(item.id);
    drill.dutyName = item.name;
  }
  page.value = 1;
  loadRows();
}

function clearDrill(kind) {
  if (!kind || kind === 'reason') {
    drill.reasonId = '';
    drill.reasonName = '';
  }
  if (!kind || kind === 'duty') {
    drill.dutyId = '';
    drill.dutyName = '';
  }
  page.value = 1;
  loadRows();
}

function selectRow(row) {
  if (!row) return;
  selectedId.value = String(row.id);
  if (tableRef.value) tableRef.value.setCurrentRow(row);
  loadSku(selectedId.value);
}

function selectFirstRow() {
  if (rows.value.length) selectRow(rows.value[0]);
}

function canMove(step) {
  const idx = rows.value.findIndex((r) => String(r.id) === String(selectedId.value));
  if (idx < 0) return false;
  return idx + step >= 0 && idx + step < rows.value.length;
}

function moveSelection(step) {
  const idx = rows.value.findIndex((r) => String(r.id) === String(selectedId.value));
  if (idx < 0) {
    selectFirstRow();
    return;
  }
  const next = rows.value[idx + step];
  if (next) selectRow(next);
}

function openEvidence(row) {
  if (!row) return;
  currentRow.value = row;
  drawerVisible.value = true;
}

function onPageChange(p) {
  page.value = p;
  loadRows();
}

function onThresholdChange() {
  page.value = 1;
  loadRows();
}

function filterQtyDiff() {
  threshold.value = 1;
  page.value = 1;
  loadRows();
  focusTable();
}

function togglePending() {
  pendingOnly.value = !pendingOnly.value;
  page.value = 1;
  loadRows();
}

function clearPending() {
  if (!pendingOnly.value) return;
  pendingOnly.value = false;
  page.value = 1;
  loadRows();
}

function focusTable() {
  const el = document.querySelector('.wdsj-tablecard');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function syncDateRange() {
  if (Array.isArray(dateRange.value) && dateRange.value.length === 2) {
    filters.beginDate = dateRange.value[0] || '';
    filters.endDate = dateRange.value[1] || '';
  } else {
    filters.beginDate = '';
    filters.endDate = '';
  }
}

function applyFilters() {
  syncDateRange();
  page.value = 1;
  refreshAll();
}

function resetFilters() {
  filters.beginDate = '';
  filters.endDate = '';
  filters.packResult = '';
  filters.expireResult = '';
  filters.inspector = '';
  filters.keyword = '';
  dateRange.value = [];
  pendingOnly.value = false;
  drill.reasonId = '';
  drill.reasonName = '';
  drill.dutyId = '';
  drill.dutyName = '';
  threshold.value = 0;
  page.value = 1;
  refreshAll();
}

function quickRange(days) {
  if (!days) {
    dateRange.value = [];
  } else {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    dateRange.value = [fmt(start), fmt(end)];
  }
  applyFilters();
}

function nowText() {
  const d = new Date();
  const p2 = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
}

function refreshAll() {
  updatedAt.value = nowText();
  loadMetrics();
  loadReason();
  loadDuty();
  loadRows();
}

function resizeCharts() {
  [skuChart, reasonChart, dutyChart].forEach((c) => c && c.resize());
}

onMounted(async () => {
  await loadOptions();
  refreshAll();
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => resizeCharts());
    const el = document.querySelector('.wdsj-body');
    if (el) resizeObserver.observe(el);
  }
  window.addEventListener('resize', resizeCharts);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (resizeObserver) resizeObserver.disconnect();
  [skuChart, reasonChart, dutyChart].forEach((c) => c && c.dispose());
  skuChart = reasonChart = dutyChart = null;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button_group = resolveComponent("el-button-group");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[23] || (_cache[23] = createElementVNode("div", { class: "wdsj-head__main" }, [
        createElementVNode("div", { class: "wdsj-head__badge" }, "入库作业 · 收货验收"),
        createElementVNode("h1", { class: "wdsj-head__title" }, "我的收货记录"),
        createElementVNode("p", { class: "wdsj-head__sub" }, "按验收时间回看本期验收单，用应收实收对照条与差值阈值滑杆定位每一行差异")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "wdsj-btn-ghost",
          loading: loading.rows,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[22] || (_cache[22] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("section", _hoisted_6, [
        createVNode(_component_el_form, {
          inline: true,
          class: "wdsj-filter-form",
          onSubmit: _cache[8] || (_cache[8] = withModifiers(() => {}, ["prevent"]))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "验收时间" }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: dateRange.value,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((dateRange).value = $event)),
                  type: "daterange",
                  "value-format": "YYYY-MM-DD",
                  "range-separator": "至",
                  "start-placeholder": "开始日期",
                  "end-placeholder": "结束日期",
                  clearable: true,
                  style: {"width":"260px"}
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "包装结论" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: filters.packResult,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.packResult) = $event)),
                  placeholder: "全部",
                  clearable: "",
                  style: {"width":"140px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.pack, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.name,
                        label: opt.label,
                        value: opt.name
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "效期结论" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: filters.expireResult,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.expireResult) = $event)),
                  placeholder: "全部",
                  clearable: "",
                  style: {"width":"140px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.expire, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.name,
                        label: opt.label,
                        value: opt.name
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "验收人" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: filters.inspector,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.inspector) = $event)),
                  placeholder: "全部",
                  clearable: "",
                  style: {"width":"120px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.inspector, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.name,
                        label: opt.label,
                        value: opt.name
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "单号" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: filters.keyword,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.keyword) = $event)),
                  placeholder: "验收单号 / 入库单号",
                  clearable: "",
                  style: {"width":"200px"},
                  onKeyup: withKeys(applyFilters, ["enter"])
                }, {
                  prefix: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Search))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { class: "wdsj-filter-actions" }, {
              default: withCtx(() => [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: applyFilters
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, { onClick: resetFilters }, {
                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button_group, { class: "wdsj-quick" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[5] || (_cache[5] = $event => (quickRange(30)))
                    }, {
                      default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                        createTextVNode("近 30 天", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[6] || (_cache[6] = $event => (quickRange(90)))
                    }, {
                      default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                        createTextVNode("近 90 天", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[7] || (_cache[7] = $event => (quickRange(0)))
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("全部", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      withDirectives((openBlock(), createElementBlock("section", _hoisted_7, [
        createElementVNode("div", {
          class: "wdsj-kpi wdsj-kpi--a",
          role: "button",
          tabindex: "0",
          onClick: focusTable,
          onKeyup: withKeys(focusTable, ["enter"])
        }, [
          _cache[29] || (_cache[29] = createElementVNode("div", { class: "wdsj-kpi__label" }, "验收单数", -1)),
          createElementVNode("div", _hoisted_8, toDisplayString(metrics.value.check_count), 1),
          _cache[30] || (_cache[30] = createElementVNode("div", { class: "wdsj-kpi__foot" }, "本期参与验收的收货记录", -1)),
          createVNode(_component_el_icon, { class: "wdsj-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Tickets))
            ]),
            _: 1
          })
        ], 32),
        createElementVNode("div", _hoisted_9, [
          _cache[31] || (_cache[31] = createElementVNode("div", { class: "wdsj-kpi__label" }, "抽检批次", -1)),
          createElementVNode("div", _hoisted_10, toDisplayString(metrics.value.item_count), 1),
          _cache[32] || (_cache[32] = createElementVNode("div", { class: "wdsj-kpi__foot" }, "这些单挂载的入库明细批次", -1)),
          createVNode(_component_el_icon, { class: "wdsj-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Box))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", {
          class: "wdsj-kpi wdsj-kpi--c",
          role: "button",
          tabindex: "0",
          onClick: focusTable,
          onKeyup: withKeys(focusTable, ["enter"])
        }, [
          _cache[33] || (_cache[33] = createElementVNode("div", { class: "wdsj-kpi__label" }, "差异单数", -1)),
          createElementVNode("div", _hoisted_11, toDisplayString(metrics.value.diff_count), 1),
          createElementVNode("div", _hoisted_12, "有差异原因 · 占比 " + toDisplayString(metrics.value.diff_ratio) + "%", 1),
          createVNode(_component_el_icon, { class: "wdsj-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          })
        ], 32),
        createElementVNode("div", {
          class: "wdsj-kpi wdsj-kpi--d",
          role: "button",
          tabindex: "0",
          onClick: filterQtyDiff,
          onKeyup: withKeys(filterQtyDiff, ["enter"])
        }, [
          _cache[35] || (_cache[35] = createElementVNode("div", { class: "wdsj-kpi__label" }, "数量差异", -1)),
          createElementVNode("div", _hoisted_13, [
            createTextVNode(toDisplayString(metrics.value.qty_diff_count) + " ", 1),
            _cache[34] || (_cache[34] = createElementVNode("em", null, "单", -1))
          ]),
          createElementVNode("div", _hoisted_14, "实收 − 应收合计 " + toDisplayString(fmtDiff(metrics.value.qty_diff_total)) + " 件", 1),
          createVNode(_component_el_icon, { class: "wdsj-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(TrendCharts))
            ]),
            _: 1
          })
        ], 32)
      ])), [
        [_directive_loading, loading.metrics]
      ]),
      createElementVNode("section", {
        class: normalizeClass(["wdsj-confirmbar", { 'is-error': !!errors.metrics }])
      }, [
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["wdsj-confirm-pill is-pending", { 'is-active': pendingOnly.value }]),
          onClick: togglePending
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          }),
          createElementVNode("span", _hoisted_15, toDisplayString(metrics.value.pending_count), 1),
          _cache[36] || (_cache[36] = createElementVNode("span", null, "待确认", -1))
        ], 2),
        createElementVNode("button", {
          type: "button",
          class: "wdsj-confirm-pill is-confirmed",
          onClick: clearPending
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(CircleCheck))
            ]),
            _: 1
          }),
          createElementVNode("span", _hoisted_16, toDisplayString(metrics.value.confirmed_count), 1),
          _cache[37] || (_cache[37] = createElementVNode("span", null, "已确认", -1))
        ]),
        createElementVNode("button", {
          type: "button",
          class: "wdsj-confirm-pill is-closed",
          onClick: clearPending
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Clock))
            ]),
            _: 1
          }),
          createElementVNode("span", _hoisted_17, toDisplayString(metrics.value.closed_count), 1),
          _cache[38] || (_cache[38] = createElementVNode("span", null, "已关闭", -1))
        ]),
        _cache[39] || (_cache[39] = createElementVNode("span", { class: "wdsj-confirm-tip" }, " 确认状态按父单入库单状态推进：已验收/已上架=已确认，待审核/已审核/到货中=待确认，已作废=已关闭 ", -1))
      ], 2),
      createElementVNode("section", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            _cache[40] || (_cache[40] = createElementVNode("span", { class: "wdsj-sec-title" }, "应收实收对照", -1)),
            (selectedRow.value)
              ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(selectedRow.value.check_no), 1))
              : createCommentVNode("", true)
          ]),
          (selectedRow.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("dl", _hoisted_22, [
                  createElementVNode("div", null, [
                    _cache[41] || (_cache[41] = createElementVNode("dt", null, "入库单号", -1)),
                    createElementVNode("dd", null, toDisplayString(selectedRow.value.inbound_no || '—'), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[42] || (_cache[42] = createElementVNode("dt", null, "委托方", -1)),
                    createElementVNode("dd", {
                      title: selectedRow.value.owner_name
                    }, toDisplayString(selectedRow.value.owner_name || '—'), 9, _hoisted_23)
                  ]),
                  createElementVNode("div", null, [
                    _cache[43] || (_cache[43] = createElementVNode("dt", null, "验收人", -1)),
                    createElementVNode("dd", null, toDisplayString(selectedRow.value.inspector_name || '—'), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[44] || (_cache[44] = createElementVNode("dt", null, "验收时间", -1)),
                    createElementVNode("dd", null, toDisplayString(fmtTime(selectedRow.value.check_time)), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[45] || (_cache[45] = createElementVNode("dt", null, "单据状态", -1)),
                    createElementVNode("dd", null, toDisplayString(selectedRow.value.order_status_name || '—'), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_24, [
                  createElementVNode("div", null, [
                    _cache[46] || (_cache[46] = createElementVNode("span", null, "应收合计", -1)),
                    createElementVNode("strong", null, toDisplayString(skuSum.value.plan), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[47] || (_cache[47] = createElementVNode("span", null, "实收合计", -1)),
                    createElementVNode("strong", null, toDisplayString(skuSum.value.actual), 1)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(skuSum.value.diff < 0 ? 'is-minus' : 'is-plus')
                  }, [
                    _cache[48] || (_cache[48] = createElementVNode("span", null, "差值", -1)),
                    createElementVNode("strong", null, toDisplayString(fmtDiff(skuSum.value.diff)), 1)
                  ], 2)
                ]),
                createElementVNode("div", _hoisted_25, [
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[9] || (_cache[9] = $event => (moveSelection(-1))),
                    disabled: !canMove(-1)
                  }, {
                    default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createTextVNode("上一单", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[10] || (_cache[10] = $event => (moveSelection(1))),
                    disabled: !canMove(1)
                  }, {
                    default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                      createTextVNode("下一单", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: _cache[11] || (_cache[11] = $event => (openEvidence(selectedRow.value)))
                  }, {
                    default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                      createTextVNode("查看证据", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ], 64))
            : (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "选择一张验收单后展示应收实收对照",
                "image-size": 70
              }))
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_26, [
          (errors.sku)
            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.sku), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[12] || (_cache[12] = $event => (loadSku(selectedId.value)))
                }, {
                  default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!skuRows.value.length && !loading.sku)
              ? (openBlock(), createBlock(_component_el_empty, {
                  key: 1,
                  description: "该验收单未挂入库明细，无法对照",
                  "image-size": 70
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: selectFirstRow
                    }, {
                      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                        createTextVNode("回到首行", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                }))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "skuChartEl",
            ref: skuChartEl,
            class: "wdsj-chart wdsj-chart--sku"
          }, null, 512), [
            [vShow, skuRows.value.length]
          ])
        ])), [
          [_directive_loading, loading.sku]
        ])
      ]),
      createElementVNode("section", _hoisted_28, [
        withDirectives((openBlock(), createElementBlock("div", _hoisted_29, [
          _cache[55] || (_cache[55] = createElementVNode("div", { class: "wdsj-sec-head" }, [
            createElementVNode("span", { class: "wdsj-sec-title" }, "差异原因"),
            createElementVNode("span", { class: "wdsj-sec-note" }, "点扇形下钻到差异表")
          ], -1)),
          (errors.reason)
            ? (openBlock(), createElementBlock("div", _hoisted_30, [
                createElementVNode("span", null, toDisplayString(errors.reason), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadReason
                }, {
                  default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "reasonChartEl",
            ref: reasonChartEl,
            class: "wdsj-chart wdsj-chart--reason"
          }, null, 512), [
            [vShow, reasonRows.value.length]
          ]),
          (!reasonRows.value.length && !loading.reason && !errors.reason)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "暂无差异归因",
                "image-size": 60
              }))
            : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.reason]
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_31, [
          _cache[57] || (_cache[57] = createElementVNode("div", { class: "wdsj-sec-head" }, [
            createElementVNode("span", { class: "wdsj-sec-title" }, "责任方"),
            createElementVNode("span", { class: "wdsj-sec-note" }, "点条形下钻到差异表")
          ], -1)),
          (errors.duty)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                createElementVNode("span", null, toDisplayString(errors.duty), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadDuty
                }, {
                  default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "dutyChartEl",
            ref: dutyChartEl,
            class: "wdsj-chart wdsj-chart--duty"
          }, null, 512), [
            [vShow, dutyRows.value.length]
          ]),
          (!dutyRows.value.length && !loading.duty && !errors.duty)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "暂无责任方归因",
                "image-size": 60
              }))
            : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.duty]
        ])
      ]),
      createElementVNode("section", {
        class: "wdsj-card wdsj-tablecard",
        tabindex: "0",
        onKeydown: [
          _cache[18] || (_cache[18] = withKeys(withModifiers($event => (moveSelection(1)), ["prevent"]), ["down"])),
          _cache[19] || (_cache[19] = withKeys(withModifiers($event => (moveSelection(-1)), ["prevent"]), ["up"])),
          _cache[20] || (_cache[20] = withKeys(withModifiers($event => (openEvidence(selectedRow.value)), ["prevent"]), ["enter"]))
        ]
      }, [
        createElementVNode("div", _hoisted_33, [
          _cache[60] || (_cache[60] = createElementVNode("span", { class: "wdsj-sec-title" }, "差异定位表", -1)),
          createElementVNode("span", _hoisted_34, "共 " + toDisplayString(total.value) + " 条 · 每页 " + toDisplayString(perPage) + " 条 · 验收时间倒序", 1),
          (drill.reasonName || drill.dutyName)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                _cache[59] || (_cache[59] = createElementVNode("span", { class: "wdsj-drill__label" }, "当前下钻", -1)),
                (drill.reasonName)
                  ? (openBlock(), createBlock(_component_el_tag, {
                      key: 0,
                      closable: "",
                      onClose: _cache[13] || (_cache[13] = $event => (clearDrill('reason')))
                    }, {
                      default: withCtx(() => [
                        createTextVNode("原因：" + toDisplayString(drill.reasonName), 1)
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (drill.dutyName)
                  ? (openBlock(), createBlock(_component_el_tag, {
                      key: 1,
                      closable: "",
                      type: "warning",
                      onClose: _cache[14] || (_cache[14] = $event => (clearDrill('duty')))
                    }, {
                      default: withCtx(() => [
                        createTextVNode("责任方：" + toDisplayString(drill.dutyName), 1)
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: _cache[15] || (_cache[15] = $event => (clearDrill()))
                }, {
                  default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                    createTextVNode("清除下钻", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            _cache[61] || (_cache[61] = createElementVNode("span", { class: "wdsj-slider__title" }, "差值阈值", -1)),
            createElementVNode("strong", _hoisted_38, "≥ " + toDisplayString(threshold.value) + " 件", 1),
            _cache[62] || (_cache[62] = createElementVNode("span", { class: "wdsj-slider__hint" }, "拖动滑杆按 |实收 − 应收| 收窄差异表，点行即可定位到上方对照区", -1))
          ]),
          createVNode(_component_el_slider, {
            modelValue: threshold.value,
            "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((threshold).value = $event)),
            min: 0,
            max: 30,
            step: 1,
            marks: thresholdMarks,
            onChange: onThresholdChange
          }, null, 8, ["modelValue"])
        ]),
        (errors.rows)
          ? (openBlock(), createElementBlock("div", _hoisted_39, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, toDisplayString(errors.rows), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadRows
              }, {
                default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createBlock(_component_el_table, {
              key: 1,
              ref_key: "tableRef",
              ref: tableRef,
              data: rows.value,
              "row-key": "id",
              "highlight-current-row": "",
              class: "wdsj-table",
              "row-class-name": rowClassName,
              "empty-text": " ",
              onRowClick: selectRow
            }, {
              empty: withCtx(() => [
                createVNode(_component_el_empty, {
                  description: "该条件下没有验收记录",
                  "image-size": 70
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: resetFilters
                    }, {
                      default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  label: "验收单号",
                  "min-width": "150"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("div", _hoisted_40, toDisplayString(row.check_no), 1),
                    createElementVNode("div", _hoisted_41, toDisplayString(row.inbound_no || '未关联入库单'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "验收时间",
                  width: "140"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(fmtTime(row.check_time)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "验收人",
                  width: "86",
                  prop: "inspector_name"
                }),
                createVNode(_component_el_table_column, {
                  label: "包装 / 效期",
                  "min-width": "140"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_tag, {
                      size: "small",
                      class: "wdsj-tag wdsj-tag--pack"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(row.pack_name || '—'), 1)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_el_tag, {
                      size: "small",
                      class: "wdsj-tag wdsj-tag--expire",
                      type: row.expire_result === '已过期' ? 'danger' : (row.expire_result === '临期' ? 'warning' : 'success')
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(row.expire_name || '—'), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "应收",
                  width: "72",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.plan_qty), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "实收",
                  width: "72",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.actual_qty), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "差值",
                  width: "78",
                  align: "right",
                  sortable: ""
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["wdsj-diff", diffClass(row.diff_qty)])
                    }, toDisplayString(fmtDiff(row.diff_qty)), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "差异原因 / 责任方",
                  "min-width": "130"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("div", _hoisted_42, toDisplayString(row.diff_name || '—'), 1),
                    createElementVNode("div", _hoisted_43, toDisplayString(row.duty_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "确认状态",
                  width: "94"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["wdsj-state", confirmClass(row.confirm_state)])
                    }, toDisplayString(row.confirm_state), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "影像",
                  width: "70",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "wdsj-evbtn",
                      title: row.file_name ? '查看验收影像' : '该单无影像',
                      onClick: withModifiers($event => (openEvidence(row)), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Document))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["title", "onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, loading.rows]
            ]),
        createElementVNode("div", _hoisted_44, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[17] || (_cache[17] = $event => ((page).value = $event)),
            "page-size": perPage,
            total: total.value,
            layout: "total, prev, pager, next, jumper",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ], 32)
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerVisible.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((drawerVisible).value = $event)),
      title: "验收证据",
      size: "56%",
      "destroy-on-close": true,
      class: "wdsj-drawer"
    }, {
      default: withCtx(() => [
        (currentRow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_45, [
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "验收单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.check_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "入库单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.inbound_no || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "验收时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtTime(currentRow.value.check_time)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "验收人" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.inspector_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "抽检比例" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.sample_rate != null ? currentRow.value.sample_rate + '%' : '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "确认状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.confirm_state), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "包装结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.pack_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "效期结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.expire_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "差异原因" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.diff_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "责任方" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentRow.value.duty_name || '—'), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("div", _hoisted_46, [
                _cache[65] || (_cache[65] = createElementVNode("div", { class: "wdsj-ev-result__label" }, "验收结论", -1)),
                createElementVNode("div", _hoisted_47, toDisplayString(currentRow.value.check_result || '未填写验收结论'), 1)
              ]),
              (currentRow.value.file_path)
                ? (openBlock(), createElementBlock("div", _hoisted_48, [
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Document))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", _hoisted_50, toDisplayString(currentRow.value.file_name), 1),
                      createElementVNode("span", _hoisted_51, toDisplayString((currentRow.value.file_ext || '').toUpperCase()), 1)
                    ]),
                    createElementVNode("iframe", {
                      src: currentRow.value.file_path,
                      class: "wdsj-ev-frame",
                      title: "验收影像预览"
                    }, null, 8, _hoisted_52)
                  ]))
                : (openBlock(), createBlock(_component_el_empty, {
                    key: 1,
                    description: "无影像",
                    "image-size": 80
                  }, {
                    default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                      createElementVNode("p", { class: "wdsj-empty-line" }, "该单验收时未上传影像", -1)
                    ]))]),
                    _: 1
                  }))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a75e7e6f"]]);

export { Page, Page as default };
