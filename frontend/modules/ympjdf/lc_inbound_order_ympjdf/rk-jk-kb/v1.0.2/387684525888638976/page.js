const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, normalizeClass, Fragment, renderList, createBlock, withDirectives, withKeys, createCommentVNode, createStaticVNode, vShow, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "rkkb-page",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "rkkb-head" };
const _hoisted_3 = { class: "rkkb-head__ops" };
const _hoisted_4 = { class: "rkkb-head__time" };
const _hoisted_5 = { class: "rkkb-card rkkb-filter" };
const _hoisted_6 = { class: "rkkb-filter__row" };
const _hoisted_7 = { class: "rkkb-filter__hint" };
const _hoisted_8 = { class: "rkkb-kpis" };
const _hoisted_9 = { class: "rkkb-kpi__value" };
const _hoisted_10 = { class: "rkkb-kpi__value" };
const _hoisted_11 = { class: "rkkb-kpi__value" };
const _hoisted_12 = { class: "rkkb-kpi__foot" };
const _hoisted_13 = { class: "rkkb-kpi__value" };
const _hoisted_14 = { class: "rkkb-kpi__foot" };
const _hoisted_15 = { class: "rkkb-strip__item is-overdue" };
const _hoisted_16 = { class: "rkkb-strip__item is-diff" };
const _hoisted_17 = { class: "rkkb-strip__item is-vol" };
const _hoisted_18 = { class: "rkkb-strip__item is-total" };
const _hoisted_19 = {
  key: 0,
  class: "rkkb-strip__err"
};
const _hoisted_20 = { class: "rkkb-card rkkb-trend" };
const _hoisted_21 = { class: "rkkb-block__head" };
const _hoisted_22 = { class: "rkkb-block__ops" };
const _hoisted_23 = { class: "rkkb-trend__wrap" };
const _hoisted_24 = {
  key: 0,
  class: "rkkb-block__state is-error"
};
const _hoisted_25 = {
  key: 1,
  class: "rkkb-block__state is-empty"
};
const _hoisted_26 = { class: "rkkb-card rkkb-alerts" };
const _hoisted_27 = { class: "rkkb-block__head" };
const _hoisted_28 = { class: "rkkb-block__sub" };
const _hoisted_29 = { class: "is-over" };
const _hoisted_30 = { key: 0 };
const _hoisted_31 = { class: "rkkb-block__ops" };
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "rkkb-alert__no" };
const _hoisted_34 = { class: "rkkb-alert__owner" };
const _hoisted_35 = { class: "rkkb-alert__wh" };
const _hoisted_36 = { class: "rkkb-alert__status" };
const _hoisted_37 = { class: "rkkb-alert__hours" };
const _hoisted_38 = { class: "rkkb-alert__insp" };
const _hoisted_39 = {
  key: 0,
  class: "rkkb-alert__diff"
};
const _hoisted_40 = {
  key: 0,
  class: "rkkb-block__state is-error"
};
const _hoisted_41 = {
  key: 1,
  class: "rkkb-block__state is-empty"
};
const _hoisted_42 = { class: "rkkb-card rkkb-matrix" };
const _hoisted_43 = { class: "rkkb-block__head" };
const _hoisted_44 = { class: "rkkb-block__ops" };
const _hoisted_45 = {
  key: 0,
  class: "rkkb-cellnote"
};
const _hoisted_46 = { class: "rkkb-matrix__wrap" };
const _hoisted_47 = { class: "rkkb-matrix__table" };
const _hoisted_48 = { class: "rowhead" };
const _hoisted_49 = ["tabindex", "onClick", "onKeyup"];
const _hoisted_50 = { class: "cell__num" };
const _hoisted_51 = {
  key: 0,
  class: "cell__vol"
};
const _hoisted_52 = { class: "total" };
const _hoisted_53 = { class: "total" };
const _hoisted_54 = {
  key: 0,
  class: "rkkb-block__state is-error"
};
const _hoisted_55 = {
  key: 1,
  class: "rkkb-block__state is-empty"
};
const _hoisted_56 = { class: "rkkb-card rkkb-queue" };
const _hoisted_57 = { class: "rkkb-block__head" };
const _hoisted_58 = { class: "rkkb-block__sub" };
const _hoisted_59 = { class: "rkkb-block__ops" };
const _hoisted_60 = { class: "rkkb-queue__total" };
const _hoisted_61 = { class: "rkkb-link" };
const _hoisted_62 = { class: "rkkb-queue__foot" };
const _hoisted_63 = {
  key: 0,
  class: "rkkb-block__state is-error"
};
const _hoisted_64 = {
  key: 1,
  class: "rkkb-block__state is-empty"
};
const _hoisted_65 = {
  key: 0,
  class: "rkkb-detail"
};
const _hoisted_66 = { class: "rkkb-detail__head" };
const _hoisted_67 = { class: "rkkb-detail__no" };
const _hoisted_68 = { class: "rkkb-detail__sub" };
const _hoisted_69 = { class: "rkkb-detail__ops" };
const _hoisted_70 = { class: "rkkb-detail__title" };
const _hoisted_71 = {
  key: 0,
  class: "rkkb-block__state is-empty"
};
const _hoisted_72 = {
  key: 1,
  class: "rkkb-check"
};
const _hoisted_73 = { class: "rkkb-check__meta" };
const _hoisted_74 = { class: "rkkb-check__text" };
const _hoisted_75 = {
  key: 2,
  class: "rkkb-block__state is-empty"
};
const _hoisted_76 = {
  key: 3,
  class: "rkkb-block__state is-error"
};
const _hoisted_77 = { class: "rkkb-dialog__hint" };
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Warning, CircleCheck, Clock, CircleClose, Box, Tickets, TrendCharts, Timer  } = window.ElementPlusIconsVue || {};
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
  metrics: '/api/lc/data-service/rk_inbound_board_metrics',
  trend: '/api/lc/data-service/rk_inbound_board_trend',
  matrix: '/api/lc/data-service/rk_inbound_board_matrix',
  alerts: '/api/lc/data-service/rk_inbound_board_alerts',
  queue: '/api/lc/data-service/rk_inbound_board_queue',
  detail: '/api/lc/data-service/rk_inbound_board_detail',
  items: '/api/lc/data-service/rk_inbound_board_items',
  options: '/api/lc/data-service/rk_inbound_board_options'
};

const COLOR = {
  primary: '#1B5FA8',
  light: '#7FB6E8',
  success: '#2E9E5B',
  danger: '#C24B4B'};

const STATUS_TONE = {
  待审核: 'is-idle',
  已审核: 'is-transit',
  到货中: 'is-check',
  已验收: 'is-done',
  已上架: 'is-done',
  已作废: 'is-void'
};

const timeoutOptions = [
  { value: '24', label: '24 小时' },
  { value: '72', label: '72 小时' },
  { value: '120', label: '120 小时' },
  { value: '168', label: '168 小时' }
];

const bodyEl = ref(null);
const trendEl = ref(null);
const alertListEl = ref(null);
const queueTableRef = ref(null);

const filters = reactive({ beginDate: '', endDate: '', warehouseType: '', timeoutHours: '24', inspector: '' });
const dateRange = ref([]);
const mine = ref(false);
const quick = ref(30);
const options = reactive({ warehouse: [], status: [], inspector: [] });

const metrics = ref({
  order_count: 0, to_arrive: 0, in_transit: 0, to_check: 0, checked: 0,
  checked_today: 0, overdue_count: 0, pending_diff: 0, volume_total: 0
});

const trendRows = ref([]);
const matrixRows = ref([]);
const alerts = ref([]);
const queueRows = ref([]);
const queueTotal = ref(0);
const page = ref(1);
const selectedCell = reactive({ warehouse: '', status: '' });
const focusId = ref('');
const updatedAt = ref('');
const alertPaused = ref(false);
const hoverPaused = ref(false);

const loading = reactive({ metrics: false, trend: false, matrix: false, alerts: false, queue: false, detail: false });
const errors = reactive({ metrics: '', trend: '', matrix: '', alerts: '', queue: '', detail: '' });

const drawer = reactive({ visible: false, row: null, items: [] });
const formModal = reactive({ visible: false, title: '', table: '', id: '', mode: 'view' });

let trendChart = null;
let resizeObserver = null;
let alertTimer = null;
let zoomTimer = null;
let windowTimer = null;
let metricsSeq = 0;
let trendSeq = 0;
let matrixSeq = 0;
let alertsSeq = 0;
let queueSeq = 0;
let detailSeq = 0;
let lastZoomKey = '';

const alertList = computed(() => alerts.value.slice(0, 8));
const hasFilter = computed(() => !!(filters.warehouseType || filters.inspector || mine.value || selectedCell.warehouse || filters.beginDate));
const windowLabel = computed(() => (filters.beginDate ? filters.beginDate + ' ~ ' + filters.endDate : '全部批次'));
const windowBatchCount = computed(() => {
  if (!filters.beginDate) return trendRows.value.length
  return trendRows.value.filter((r) => r.day >= filters.beginDate && r.day <= filters.endDate).length
});
const grandTotal = computed(() => matrixRows.value.reduce((sum, row) => sum + Number(row.doc_cnt || 0), 0));
const queueSub = computed(() => {
  if (selectedCell.warehouse) {
    return '矩阵格下钻：' + cellName(selectedCell.warehouse) + ' × ' + statusName(selectedCell.status) + '（全部状态），共 ' + queueTotal.value + ' 单'
  }
  return '默认口径：差异待确认单，按超时小时降序；点行看单据详情，点「去确认」打开验收表单'
});
const formPath = computed(() => {
  const app = appId();
  const path = '/dynamic/' + (formModal.table || 'lc_receipt_check_ympjdf') + '/form';
  return app ? '/app/' + app + path : path
});

function appId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const hit = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return hit ? hit[1] : ''
}

function currentOperator() {
  try {
    const user = window.__HC_STORES__ && window.__HC_STORES__.user;
    return (user && (user.nickName || user.name)) || ''
  } catch (e) {
    return ''
  }
}

async function callService(code, body) {
  const res = await request({ url: SVC_URL[code], method: 'post', data: body || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '数据服务调用失败')
  return res.data
}

function effectiveInspector() {
  if (mine.value) return currentOperator()
  return filters.inspector || ''
}

function baseParams(extra) {
  const params = {};
  if (filters.beginDate) params.beginDate = filters.beginDate;
  if (filters.endDate) params.endDate = filters.endDate;
  if (filters.warehouseType) params.warehouseType = filters.warehouseType;
  if (filters.timeoutHours) params.timeoutHours = String(filters.timeoutHours);
  const insp = effectiveInspector();
  if (insp) params.inspector = insp;
  return Object.assign(params, extra || {})
}

/* ---------------- 格式 ---------------- */
function fmtNum(value) {
  const n = Number(value || 0);
  if (!isFinite(n)) return '0'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 1 })
}
function fmtTime(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}
function fmtDate(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 10)
}
function nowStamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes())
}

/* ---------------- 选项 ---------------- */
async function loadOptions() {
  try {
    const data = await callService('options', { page: 1, perPage: 200 });
    const rows = (data && data.rows) || [];
    options.warehouse = rows.filter((r) => r.kind === 'warehouse');
    options.status = rows.filter((r) => r.kind === 'status');
    options.inspector = rows.filter((r) => r.kind === 'inspector');
  } catch (e) {
    errors.metrics = errors.metrics || '筛选项加载失败';
  }
}

/* ---------------- 区② 指标 ---------------- */
async function loadMetrics() {
  const seq = ++metricsSeq;
  loading.metrics = true;
  errors.metrics = '';
  try {
    const data = await callService('metrics', baseParams({ page: 1, perPage: 1 }));
    if (seq !== metricsSeq) return
    const row = ((data && data.rows) || [])[0] || {};
    metrics.value = {
      order_count: Number(row.order_count || 0),
      to_arrive: Number(row.to_arrive || 0),
      in_transit: Number(row.in_transit || 0),
      to_check: Number(row.to_check || 0),
      checked: Number(row.checked || 0),
      checked_today: Number(row.checked_today || 0),
      overdue_count: Number(row.overdue_count || 0),
      pending_diff: Number(row.pending_diff || 0),
      volume_total: Number(row.volume_total || 0)
    };
    updatedAt.value = nowStamp();
  } catch (e) {
    if (seq === metricsSeq) errors.metrics = e.message || '指标加载失败';
  } finally {
    if (seq === metricsSeq) loading.metrics = false;
  }
}

/* ---------------- 区③ 曲线 ---------------- */
async function loadTrend() {
  const seq = ++trendSeq;
  loading.trend = true;
  errors.trend = '';
  try {
    const data = await callService('trend', baseParams({ page: 1, perPage: 200 }));
    const rows = (data && data.rows) || [];
    trendRows.value = rows.map((r) => ({
      day: String(r.day || '').slice(0, 10),
      arrive_cnt: Number(r.arrive_cnt || 0),
      check_cnt: Number(r.check_cnt || 0),
      overdue_cnt: Number(r.overdue_cnt || 0)
    }));
    await nextTick();
    renderTrend();
    if (!filters.beginDate && trendRows.value.length) {
      applyDefaultWindow();
    }
  } catch (e) {
    errors.trend = e.message || '曲线加载失败';
  } finally {
    if (seq === trendSeq) loading.trend = false;
  }
}

function zoomIndexes() {
  const n = trendRows.value.length;
  if (!n) return [0, 0]
  if (!filters.beginDate) return [0, n - 1]
  let i0 = trendRows.value.findIndex((r) => r.day >= filters.beginDate);
  let i1 = -1;
  for (let i = n - 1; i >= 0; i -= 1) {
    if (trendRows.value[i].day <= filters.endDate) { i1 = i; break }
  }
  if (i0 < 0) i0 = 0;
  if (i1 < 0) i1 = n - 1;
  if (i1 < i0) i1 = i0;
  return [i0, i1]
}

function renderTrend() {
  if (!trendEl.value) return
  if (!trendChart) {
    trendChart = echarts.init(trendEl.value);
    trendChart.on('datazoom', handleZoom);
    resizeObserver = new ResizeObserver(() => { if (trendChart) trendChart.resize(); });
    resizeObserver.observe(trendEl.value);
  }
  const [i0, i1] = zoomIndexes();
  const n = trendRows.value.length || 1;
  const start = n > 1 ? (i0 / (n - 1)) * 100 : 0;
  const end = n > 1 ? (i1 / (n - 1)) * 100 : 100;
  const days = trendRows.value.map((r) => r.day.slice(5));
  const focus = focusId.value ? alerts.value.find((a) => a.id === focusId.value) : null;
  const focusIdx = focus ? trendRows.value.findIndex((r) => r.day === String(focus.actual_arrive_time || '').slice(0, 10)) : -1;

  trendChart.setOption({
    grid: { left: 44, right: 24, top: 22, bottom: 54 },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(6,18,42,.88)',
      borderWidth: 0,
      textStyle: { color: '#fff', fontSize: 12 }
    },
    xAxis: {
      type: 'category',
      data: days,
      boundaryGap: true,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      name: '单量',
      nameTextStyle: { color: '#5B6B82', fontSize: 12 },
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 },
      splitLine: { lineStyle: { color: '#EEF4FB' } }
    },
    dataZoom: [
      {
        type: 'slider',
        xAxisIndex: 0,
        height: 20,
        bottom: 8,
        start,
        end,
        filterMode: 'filter',
        borderColor: '#E3ECF7',
        fillerColor: 'rgba(27,95,168,.10)',
        handleStyle: { color: COLOR.primary, borderColor: COLOR.primary },
        moveHandleStyle: { color: COLOR.light },
        textStyle: { color: '#5B6B82', fontSize: 11 },
        dataBackground: { lineStyle: { color: '#BBD3EC' }, areaStyle: { color: '#EEF5FF' } }
      },
      { type: 'inside', xAxisIndex: 0, zoomOnMouseWheel: true, moveOnMouseMove: true }
    ],
    series: [
      {
        name: '到货单量',
        type: 'bar',
        barMaxWidth: 26,
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2E7BC4' },
            { offset: 1, color: '#7FB6E8' }
          ])
        },
        data: trendRows.value.map((r) => r.arrive_cnt),
        markPoint: focusIdx >= 0
          ? {
              symbol: 'pin',
              symbolSize: 46,
              itemStyle: { color: COLOR.danger },
              label: { color: '#fff', fontSize: 11, formatter: '聚焦' },
              data: [{ coord: [focusIdx, trendRows.value[focusIdx].overdue_cnt], name: focus ? focus.inbound_no : '' }]
            }
          : { data: [] }
      },
      {
        name: '验收完成',
        type: 'line',
        smooth: false,
        symbolSize: 7,
        itemStyle: { color: COLOR.success },
        lineStyle: { width: 2.4, color: COLOR.success },
        data: trendRows.value.map((r) => r.check_cnt)
      },
      {
        name: '超时未验收',
        type: 'line',
        smooth: false,
        symbolSize: 6,
        itemStyle: { color: COLOR.danger },
        lineStyle: { width: 2, type: 'dashed', color: COLOR.danger },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(194,75,75,.22)' },
            { offset: 1, color: 'rgba(194,75,75,0)' }
          ])
        },
        data: trendRows.value.map((r) => r.overdue_cnt)
      }
    ]
  }, { notMerge: true });
}

function handleZoom() {
  if (!trendChart) return
  clearTimeout(zoomTimer);
  zoomTimer = setTimeout(() => {
    const n = trendRows.value.length;
    if (!n) return
    const opt = trendChart.getOption() || {};
    const dz = (opt.dataZoom && opt.dataZoom[0]) || {};
    let start = Number(dz.start);
    let end = Number(dz.end);
    if (!isFinite(start)) start = 0;
    if (!isFinite(end)) end = 100;
    let i0 = Math.round((start / 100) * (n - 1));
    let i1 = Math.round((end / 100) * (n - 1));
    i0 = Math.max(0, Math.min(i0, n - 1));
    i1 = Math.max(i0, Math.min(i1, n - 1));
    if (i1 - i0 < 1 && n > 2) i1 = Math.min(n - 1, i0 + 1);
    const begin = trendRows.value[i0].day;
    const endDay = trendRows.value[i1].day;
    const key = begin + '|' + endDay;
    if (key === lastZoomKey) return
    lastZoomKey = key;
    filters.beginDate = begin;
    filters.endDate = endDay;
    dateRange.value = [begin, endDay];
    quick.value = -1;
    scheduleWindowReload();
  }, 300);
}

function scheduleWindowReload() {
  clearTimeout(windowTimer);
  windowTimer = setTimeout(() => {
    loadMetrics();
    loadMatrix();
    loadAlerts();
    loadQueue(1);
  }, 60);
}

function applyDefaultWindow() {
  const n = trendRows.value.length;
  if (!n) return
  const maxDay = trendRows.value[n - 1].day;
  if (!maxDay) return
  quickWindow(30, true);
}

function windowStart(days) {
  const n = trendRows.value.length;
  if (!n) return ''
  if (!days) return trendRows.value[0].day
  const last = new Date(trendRows.value[n - 1].day + 'T00:00:00');
  last.setDate(last.getDate() - (days - 1));
  const p = (x) => String(x).padStart(2, '0');
  const key = last.getFullYear() + '-' + p(last.getMonth() + 1) + '-' + p(last.getDate());
  const hit = trendRows.value.find((r) => r.day >= key);
  return hit ? hit.day : trendRows.value[0].day
}

function quickWindow(days, silent) {
  if (!trendRows.value.length) {
    quick.value = days;
    return
  }
  quick.value = days;
  const begin = windowStart(days);
  const endDay = trendRows.value[trendRows.value.length - 1].day;
  filters.beginDate = begin;
  filters.endDate = endDay;
  dateRange.value = [begin, endDay];
  lastZoomKey = begin + '|' + endDay;
  if (trendChart) renderTrend();
  if (!silent) scheduleWindowReload();
}

function applyPickerWindow() {
  const range = dateRange.value || [];
  if (!range.length) return
  filters.beginDate = range[0];
  filters.endDate = range[1];
  quick.value = -1;
  lastZoomKey = range[0] + '|' + range[1];
  if (trendChart) renderTrend();
  scheduleWindowReload();
}

function resetZoom() {
  const begin = trendRows.value.length ? trendRows.value[0].day : '';
  const endDay = trendRows.value.length ? trendRows.value[trendRows.value.length - 1].day : '';
  filters.beginDate = begin;
  filters.endDate = endDay;
  dateRange.value = begin ? [begin, endDay] : [];
  quick.value = 0;
  lastZoomKey = begin + '|' + endDay;
  if (trendChart) renderTrend();
  scheduleWindowReload();
  ElMessage.success('已恢复全部批次窗口');
}

/* ---------------- 区⑤ 矩阵 ---------------- */
async function loadMatrix() {
  const seq = ++matrixSeq;
  loading.matrix = true;
  errors.matrix = '';
  try {
    const data = await callService('matrix', baseParams({ page: 1, perPage: 200 }));
    if (seq !== matrixSeq) return
    matrixRows.value = (data && data.rows) || [];
  } catch (e) {
    if (seq === matrixSeq) errors.matrix = e.message || '矩阵加载失败';
  } finally {
    if (seq === matrixSeq) loading.matrix = false;
  }
}

function cellRow(whId, stId) {
  return matrixRows.value.find(
    (r) => String(r.warehouse_name) === String(cellName(whId)) && String(r.status_name) === String(statusName(stId))
  )
}
function cellValue(whId, stId) {
  const hit = cellRow(whId, stId);
  return hit ? Number(hit.doc_cnt || 0) : 0
}
function cellVolume(whId, stId) {
  const hit = cellRow(whId, stId);
  return hit ? Number(hit.volume_total || 0) : 0
}
function cellName(id) {
  const hit = options.warehouse.find((o) => String(o.id) === String(id));
  return hit ? hit.name : ''
}
function statusName(id) {
  const hit = options.status.find((o) => String(o.id) === String(id));
  return hit ? hit.name : ''
}
function rowTotal(whId) {
  return options.status.reduce((sum, st) => sum + cellValue(whId, st.id), 0)
}
function colTotal(stId) {
  return options.warehouse.reduce((sum, wh) => sum + cellValue(wh.id, stId), 0)
}
function cellClass(wh, st) {
  const value = cellValue(wh.id, st.id);
  const selected = String(selectedCell.warehouse) === String(wh.id) && String(selectedCell.status) === String(st.id);
  return {
    'is-zero': !value,
    'is-sel': selected,
    'heat-1': value > 0 && value <= 3,
    'heat-2': value > 3 && value <= 5,
    'heat-3': value > 5,
    'tone-check': st.name === '到货中',
    'tone-done': st.name === '已验收' || st.name === '已上架',
    'tone-void': st.name === '已作废'
  }
}
function pickCell(wh, st) {
  const value = cellValue(wh.id, st.id);
  if (!value) {
    ElMessage.info('该组合当前没有入库单，无法下钻');
    return
  }
  if (String(selectedCell.warehouse) === String(wh.id) && String(selectedCell.status) === String(st.id)) {
    clearCell();
    return
  }
  selectedCell.warehouse = wh.id;
  selectedCell.status = st.id;
  focusId.value = '';
  loadQueue(1);
  loadAlerts();
}
function clearCell() {
  selectedCell.warehouse = '';
  selectedCell.status = '';
  loadQueue(1);
  loadAlerts();
}

/* ---------------- 区④ 告警 ---------------- */
async function loadAlerts() {
  const seq = ++alertsSeq;
  loading.alerts = true;
  errors.alerts = '';
  try {
    const data = await callService('alerts', baseParams({ page: 1, perPage: 200 }));
    if (seq !== alertsSeq) return
    alerts.value = (data && data.rows) || [];
  } catch (e) {
    if (seq === alertsSeq) errors.alerts = e.message || '告警加载失败';
  } finally {
    if (seq === alertsSeq) loading.alerts = false;
  }
}

function alertTone(item) {
  const hours = Number(item.overdue_hours || 0);
  const limit = Number(filters.timeoutHours || 24);
  return {
    'is-over': hours >= limit * 1.5,
    'is-warn': hours >= limit && hours < limit * 1.5
  }
}
function hoursClass(hours) {
  const value = Number(hours || 0);
  const limit = Number(filters.timeoutHours || 24);
  return { 'is-over': value >= limit * 1.5, 'is-warn': value >= limit && value < limit * 1.5 }
}
function statusClass(name) {
  return STATUS_TONE[name] || 'is-idle'
}
function confirmLabel(row) {
  if (!row) return '—'
  if (row.confirm_state) return row.confirm_state
  const name = row.status_name || '';
  if (name === '已验收' || name === '已上架') return '已确认'
  if (name === '已作废') return '已关闭'
  if (!name) return '—'
  return '待确认'
}
function confirmClass(state) {
  if (state === '已确认') return 'is-done'
  if (state === '已关闭') return 'is-void'
  return 'is-warn'
}

function focusAlert(item) {
  focusId.value = item.id;
  pauseScroll(true);
  renderTrend();
  const row = queueRows.value.find((r) => String(r.id) === String(item.id));
  if (row && queueTableRef.value) {
    queueTableRef.value.setCurrentRow(row);
    nextTick(() => {
      const el = document.querySelector('.rkkb-table .el-table__row.current-row');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    });
  }
  openDetail(item);
}

function expandOverdue() {
  selectedCell.warehouse = '';
  selectedCell.status = '';
  loadQueue(1);
}

function relaxTimeout() {
  filters.timeoutHours = '168';
  onContextChange();
}

function toggleAlertScroll() {
  alertPaused.value = !alertPaused.value;
}
function pauseScroll(flag) {
  hoverPaused.value = !!flag;
}
function startAlertTimer() {
  stopAlertTimer();
  alertTimer = setInterval(() => {
    if (alertPaused.value || hoverPaused.value) return
    const el = alertListEl.value;
    if (!el) return
    const step = 46;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) {
      el.scrollTop = 0;
    } else {
      el.scrollTop += step;
    }
  }, 3200);
}
function stopAlertTimer() {
  if (alertTimer) {
    clearInterval(alertTimer);
    alertTimer = null;
  }
}

/* ---------------- 区⑥ 队列 ---------------- */
async function loadQueue(target) {
  const seq = ++queueSeq;
  const nextPage = target || page.value || 1;
  loading.queue = true;
  errors.queue = '';
  try {
    const extra = { page: nextPage, perPage };
    if (selectedCell.warehouse) {
      extra.scope = 'all';
      extra.warehouseType = selectedCell.warehouse;
      extra.status = selectedCell.status;
    }
    const data = await callService('queue', baseParams(extra));
    if (seq !== queueSeq) return
    queueRows.value = (data && data.rows) || [];
    queueTotal.value = Number((data && data.total) || 0);
    page.value = nextPage;
  } catch (e) {
    if (seq === queueSeq) errors.queue = e.message || '队列加载失败';
  } finally {
    if (seq === queueSeq) loading.queue = false;
  }
}
function onPageChange(target) {
  loadQueue(target);
}
function queueRowClass({ row }) {
  return String(row.id) === String(focusId.value) ? 'is-focused' : ''
}

/* ---------------- 区⑦ 抽屉 ---------------- */
async function openDetail(row) {
  const seq = ++detailSeq;
  drawer.row = row;
  drawer.items = [];
  drawer.visible = true;
  loading.detail = true;
  errors.detail = '';
  const orderId = row.id;
  if (!orderId) return
  try {
    const [head, items] = await Promise.all([
      callService('detail', { orderId: String(orderId), page: 1, perPage: 5 }),
      callService('items', { orderId: String(orderId), page: 1, perPage: 50 })
    ]);
    if (seq !== detailSeq) return
    const headRow = ((head && head.rows) || [])[0];
    if (headRow) {
      drawer.row = Object.assign({}, headRow, {
        overdue_hours: row.overdue_hours,
        confirm_state: row.confirm_state || headRow.confirm_state,
        check_id: headRow.check_id || row.check_id || ''
      });
    }
    drawer.items = (items && items.rows) || [];
  } catch (e) {
    if (seq === detailSeq) errors.detail = e.message || '单据详情加载失败';
  } finally {
    if (seq === detailSeq) loading.detail = false;
  }
}
function reloadDetail() {
  if (drawer.row) openDetail(drawer.row);
}
function onDrawerClosed() {
  pauseScroll(false);
}
function openCheckForm(row) {
  if (!row.check_id) {
    ElMessage.warning('该单尚无验收记录，无法打开验收表单');
    return
  }
  formModal.table = 'lc_receipt_check_ympjdf';
  formModal.title = '收货验收记录 · 查看';
  formModal.id = String(row.check_id);
  formModal.mode = 'view';
  formModal.visible = true;
}
function openAuditForm(row) {
  if (!row.id) return
  formModal.table = 'lc_inbound_order_ympjdf';
  formModal.title = '入库单 · 查看审核';
  formModal.id = String(row.id);
  formModal.mode = 'view';
  formModal.visible = true;
}
function onFormClosed() {
  formModal.visible = false;
  loadQueue();
  loadMetrics();
  if (drawer.visible && drawer.row) reloadDetail();
}
function onSwitchMode(mode, id) {
  formModal.mode = mode || 'view';
  if (id) formModal.id = String(id);
}

/* ---------------- 筛选联动 ---------------- */
function onContextChange() {
  loadTrend();
  scheduleWindowReload();
}
function onInspectorChange() {
  mine.value = false;
  scheduleWindowReload();
  loadQueue(1);
}
function onMineChange(flag) {
  filters.inspector = '';
  if (flag && !currentOperator()) {
    mine.value = false;
    ElMessage.warning('未取到当前账号姓名，已恢复全部人员口径');
  }
  scheduleWindowReload();
  loadQueue(1);
}
function focusKpi(kind) {
  if (kind === 'to_check') {
    selectedCell.warehouse = '';
    selectedCell.status = '';
    loadQueue(1);
    return
  }
  if (kind === 'done') {
    ElMessage.info('已验收单请到「我的收货记录」按验收时间回看');
    return
  }
  ElMessage.info('在途/待到货单请到入库单列表按下单状态筛选');
}
function clearWarehouse() {
  filters.warehouseType = '';
  loadTrend();
  scheduleWindowReload();
}
function clearAllFilters() {
  filters.inspector = '';
  filters.warehouseType = '';
  mine.value = false;
  selectedCell.warehouse = '';
  selectedCell.status = '';
  loadTrend();
  scheduleWindowReload();
}
function resetAll() {
  filters.warehouseType = '';
  filters.inspector = '';
  filters.timeoutHours = '24';
  mine.value = false;
  selectedCell.warehouse = '';
  selectedCell.status = '';
  focusId.value = '';
  loadTrend();
  scheduleWindowReload();
  ElMessage.success('已重置筛选与时间窗');
}

async function refreshAll(includeTrend) {
  loadMetrics();
  loadMatrix();
  loadAlerts();
  loadQueue(page.value);
  loadTrend();
}

function onResize() {
  if (trendChart) trendChart.resize();
}

onMounted(async () => {
  await loadOptions();
  await loadTrend();
  await Promise.all([loadMetrics(), loadMatrix(), loadAlerts(), loadQueue(1)]);
  startAlertTimer();
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  stopAlertTimer();
  clearTimeout(zoomTimer);
  clearTimeout(windowTimer);
  window.removeEventListener('resize', onResize);
  if (resizeObserver) resizeObserver.disconnect();
  if (trendChart) {
    trendChart.dispose();
    trendChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_button_group = resolveComponent("el-button-group");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_switch = resolveComponent("el-switch");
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
      _cache[26] || (_cache[26] = createElementVNode("div", { class: "rkkb-head__main" }, [
        createElementVNode("div", { class: "rkkb-head__badge" }, "入库作业 · 值班盯屏"),
        createElementVNode("h1", { class: "rkkb-head__title" }, "入库作业监控看板"),
        createElementVNode("p", { class: "rkkb-head__sub" }, "拖时间窗看批次到货与超时收敛，点告警或矩阵格即联动处置队列与单据详情")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "rkkb-btn-ghost",
          loading: loading.metrics,
          onClick: _cache[0] || (_cache[0] = $event => (refreshAll()))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[25] || (_cache[25] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("main", {
      ref_key: "bodyEl",
      ref: bodyEl,
      class: "rkkb-body"
    }, [
      createElementVNode("section", _hoisted_5, [
        createElementVNode("div", _hoisted_6, [
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "rkkb-filter__label" }, "时间窗", -1)),
          createVNode(_component_el_date_picker, {
            modelValue: dateRange.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((dateRange).value = $event)),
            type: "daterange",
            "value-format": "YYYY-MM-DD",
            "range-separator": "至",
            "start-placeholder": "起始批次日",
            "end-placeholder": "结束批次日",
            clearable: false,
            style: {"width":"250px"},
            onChange: applyPickerWindow
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button_group, { class: "rkkb-quick" }, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                size: "small",
                class: normalizeClass({ 'is-on': quick.value === 30 }),
                onClick: _cache[2] || (_cache[2] = $event => (quickWindow(30)))
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("近 30 天", -1)
                ]))]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_button, {
                size: "small",
                class: normalizeClass({ 'is-on': quick.value === 90 }),
                onClick: _cache[3] || (_cache[3] = $event => (quickWindow(90)))
              }, {
                default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                  createTextVNode("近 90 天", -1)
                ]))]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_button, {
                size: "small",
                class: normalizeClass({ 'is-on': quick.value === 0 }),
                onClick: _cache[4] || (_cache[4] = $event => (quickWindow(0)))
              }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                  createTextVNode("全部", -1)
                ]))]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }),
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "rkkb-filter__label" }, "仓型", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.warehouseType,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((filters.warehouseType) = $event)),
            placeholder: "全部仓型",
            clearable: "",
            style: {"width":"130px"},
            onChange: onContextChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.warehouse, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.id,
                  label: opt.name,
                  value: opt.id
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "rkkb-filter__label" }, "超时阈值", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.timeoutHours,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((filters.timeoutHours) = $event)),
            style: {"width":"110px"},
            onChange: onContextChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(timeoutOptions, (opt) => {
                return createVNode(_component_el_option, {
                  key: opt.value,
                  label: opt.label,
                  value: opt.value
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: filters.inspector,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((filters.inspector) = $event)),
            placeholder: "全部验收员",
            clearable: "",
            disabled: mine.value,
            style: {"width":"130px"},
            onChange: onInspectorChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.inspector, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.id,
                  label: opt.name,
                  value: opt.name
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"]),
          createVNode(_component_el_switch, {
            modelValue: mine.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((mine).value = $event)),
            "active-text": "只看我的",
            onChange: onMineChange
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            class: "rkkb-btn-ghost",
            onClick: resetAll
          }, {
            default: withCtx(() => [...(_cache[30] || (_cache[30] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_7, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Timer))
            ]),
            _: 1
          }),
          createElementVNode("span", null, [
            _cache[34] || (_cache[34] = createTextVNode("窗口 ", -1)),
            createElementVNode("b", null, toDisplayString(windowLabel.value), 1),
            createTextVNode(" · 超时口径：`actual_arrive_time` 起算超过 " + toDisplayString(filters.timeoutHours) + " 小时仍未验收（仅「已审核 / 到货中」计）", 1)
          ]),
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "rkkb-filter__dot" }, "·", -1)),
          createElementVNode("span", null, "共 " + toDisplayString(trendRows.value.length) + " 个批次日，窗口内 " + toDisplayString(windowBatchCount.value) + " 个", 1)
        ])
      ]),
      withDirectives((openBlock(), createElementBlock("section", _hoisted_8, [
        createElementVNode("div", {
          class: "rkkb-kpi rkkb-kpi--arrive",
          role: "button",
          tabindex: "0",
          onClick: _cache[9] || (_cache[9] = $event => (focusKpi('to_arrive'))),
          onKeyup: _cache[10] || (_cache[10] = withKeys($event => (focusKpi('to_arrive')), ["enter"]))
        }, [
          _cache[36] || (_cache[36] = createElementVNode("div", { class: "rkkb-kpi__label" }, "在途单", -1)),
          createElementVNode("div", _hoisted_9, toDisplayString(metrics.value.in_transit), 1),
          _cache[37] || (_cache[37] = createElementVNode("div", { class: "rkkb-kpi__foot" }, "已审核、待到货登记", -1)),
          createVNode(_component_el_icon, { class: "rkkb-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Tickets))
            ]),
            _: 1
          })
        ], 32),
        createElementVNode("div", {
          class: "rkkb-kpi rkkb-kpi--wait",
          role: "button",
          tabindex: "0",
          onClick: _cache[11] || (_cache[11] = $event => (focusKpi('to_arrive'))),
          onKeyup: _cache[12] || (_cache[12] = withKeys($event => (focusKpi('to_arrive')), ["enter"]))
        }, [
          _cache[38] || (_cache[38] = createElementVNode("div", { class: "rkkb-kpi__label" }, "待到货", -1)),
          createElementVNode("div", _hoisted_10, toDisplayString(metrics.value.to_arrive), 1),
          _cache[39] || (_cache[39] = createElementVNode("div", { class: "rkkb-kpi__foot" }, "待审核、尚未确认到货", -1)),
          createVNode(_component_el_icon, { class: "rkkb-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Clock))
            ]),
            _: 1
          })
        ], 32),
        createElementVNode("div", {
          class: "rkkb-kpi rkkb-kpi--check",
          role: "button",
          tabindex: "0",
          onClick: _cache[13] || (_cache[13] = $event => (focusKpi('to_check'))),
          onKeyup: _cache[14] || (_cache[14] = withKeys($event => (focusKpi('to_check')), ["enter"]))
        }, [
          _cache[42] || (_cache[42] = createElementVNode("div", { class: "rkkb-kpi__label" }, "待验收", -1)),
          createElementVNode("div", _hoisted_11, toDisplayString(metrics.value.to_check), 1),
          createElementVNode("div", _hoisted_12, [
            _cache[40] || (_cache[40] = createTextVNode("到货中 · 超时 ", -1)),
            createElementVNode("em", null, toDisplayString(metrics.value.overdue_count), 1),
            _cache[41] || (_cache[41] = createTextVNode(" 单", -1))
          ]),
          createVNode(_component_el_icon, { class: "rkkb-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Box))
            ]),
            _: 1
          })
        ], 32),
        createElementVNode("div", {
          class: "rkkb-kpi rkkb-kpi--done",
          role: "button",
          tabindex: "0",
          onClick: _cache[15] || (_cache[15] = $event => (focusKpi('done'))),
          onKeyup: _cache[16] || (_cache[16] = withKeys($event => (focusKpi('done')), ["enter"]))
        }, [
          _cache[43] || (_cache[43] = createElementVNode("div", { class: "rkkb-kpi__label" }, "已验收", -1)),
          createElementVNode("div", _hoisted_13, toDisplayString(metrics.value.checked), 1),
          createElementVNode("div", _hoisted_14, "窗口内 · 今日 " + toDisplayString(metrics.value.checked_today) + " 单", 1),
          createVNode(_component_el_icon, { class: "rkkb-kpi__icon" }, {
            default: withCtx(() => [
              createVNode(unref(CircleCheck))
            ]),
            _: 1
          })
        ], 32)
      ])), [
        [_directive_loading, loading.metrics]
      ]),
      createElementVNode("section", {
        class: normalizeClass(["rkkb-strip", { 'is-error': !!errors.metrics }])
      }, [
        createElementVNode("span", _hoisted_15, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          }),
          createElementVNode("b", null, toDisplayString(metrics.value.overdue_count), 1),
          _cache[44] || (_cache[44] = createTextVNode(" 超时未验收 ", -1))
        ]),
        createElementVNode("span", _hoisted_16, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(CircleClose))
            ]),
            _: 1
          }),
          createElementVNode("b", null, toDisplayString(metrics.value.pending_diff), 1),
          _cache[45] || (_cache[45] = createTextVNode(" 差异待确认 ", -1))
        ]),
        createElementVNode("span", _hoisted_17, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(TrendCharts))
            ]),
            _: 1
          }),
          createElementVNode("b", null, toDisplayString(fmtNum(metrics.value.volume_total)), 1),
          _cache[46] || (_cache[46] = createTextVNode(" m³ 窗口内体积 ", -1))
        ]),
        createElementVNode("span", _hoisted_18, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Tickets))
            ]),
            _: 1
          }),
          createElementVNode("b", null, toDisplayString(metrics.value.order_count), 1),
          _cache[47] || (_cache[47] = createTextVNode(" 窗口内入库单 ", -1))
        ]),
        (errors.metrics)
          ? (openBlock(), createElementBlock("span", _hoisted_19, [
              createTextVNode(toDisplayString(errors.metrics) + " ", 1),
              createElementVNode("button", {
                type: "button",
                onClick: loadMetrics
              }, "重试")
            ]))
          : createCommentVNode("", true)
      ], 2),
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          _cache[50] || (_cache[50] = createElementVNode("div", null, [
            createElementVNode("h2", { class: "rkkb-block__title" }, "到货批次曲线"),
            createElementVNode("p", { class: "rkkb-block__sub" }, "柱＝到货单量 · 折线＝验收完成量 · 红线＝超时未验收；拖下方双柄选时间窗")
          ], -1)),
          createElementVNode("div", _hoisted_22, [
            _cache[49] || (_cache[49] = createStaticVNode("<span class=\"rkkb-legend\" data-v-7a3c4e47><i class=\"dot dot--arrive\" data-v-7a3c4e47></i>到货</span><span class=\"rkkb-legend\" data-v-7a3c4e47><i class=\"dot dot--check\" data-v-7a3c4e47></i>验收完成</span><span class=\"rkkb-legend\" data-v-7a3c4e47><i class=\"dot dot--over\" data-v-7a3c4e47></i>超时未验收</span>", 3)),
            createVNode(_component_el_button, {
              size: "small",
              class: "rkkb-btn-ghost",
              onClick: resetZoom
            }, {
              default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                createTextVNode("重置窗口", -1)
              ]))]),
              _: 1
            })
          ])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_23, [
          withDirectives(createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "rkkb-trend__chart"
          }, null, 512), [
            [vShow, !errors.trend && trendRows.value.length]
          ]),
          (errors.trend)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.trend), 1),
                createElementVNode("button", {
                  type: "button",
                  onClick: loadTrend
                }, "重试")
              ]))
            : (!loading.trend && !trendRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Box))
                    ]),
                    _: 1
                  }),
                  _cache[51] || (_cache[51] = createElementVNode("span", null, "该仓型无到货记录", -1)),
                  createElementVNode("button", {
                    type: "button",
                    onClick: clearWarehouse
                  }, "看全部仓型")
                ]))
              : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.trend]
        ])
      ]),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", null, [
            _cache[53] || (_cache[53] = createElementVNode("h2", { class: "rkkb-block__title" }, "超时未验收告警", -1)),
            createElementVNode("p", _hoisted_28, [
              _cache[52] || (_cache[52] = createTextVNode(" 共 ", -1)),
              createElementVNode("b", _hoisted_29, toDisplayString(alerts.value.length), 1),
              createTextVNode(" 单 · 阈值 " + toDisplayString(filters.timeoutHours) + "h · 按超时降序 ", 1),
              (alerts.value.length > 8)
                ? (openBlock(), createElementBlock("span", _hoisted_30, "，滚动展示前 8 条（全部见下方队列）"))
                : createCommentVNode("", true)
            ])
          ]),
          createElementVNode("div", _hoisted_31, [
            createVNode(_component_el_button, {
              size: "small",
              class: "rkkb-btn-ghost",
              onClick: toggleAlertScroll
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(alertPaused.value ? '继续滚动' : '暂停滚动'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              size: "small",
              class: "rkkb-btn-ghost",
              onClick: expandOverdue
            }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("全部展开", -1)
              ]))]),
              _: 1
            })
          ])
        ]),
        withDirectives((openBlock(), createElementBlock("div", {
          ref_key: "alertListEl",
          ref: alertListEl,
          class: normalizeClass(["rkkb-alert-list", { 'is-paused': alertPaused.value }]),
          onMouseenter: _cache[17] || (_cache[17] = $event => (pauseScroll(true))),
          onMouseleave: _cache[18] || (_cache[18] = $event => (pauseScroll(false)))
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(alertList.value, (item) => {
            return (openBlock(), createElementBlock("button", {
              key: item.id,
              type: "button",
              class: normalizeClass(["rkkb-alert", alertTone(item)]),
              onClick: $event => (focusAlert(item))
            }, [
              _cache[55] || (_cache[55] = createElementVNode("i", { class: "rkkb-alert__lamp" }, null, -1)),
              createElementVNode("span", _hoisted_33, toDisplayString(item.inbound_no), 1),
              createElementVNode("span", _hoisted_34, toDisplayString(item.owner_name), 1),
              createElementVNode("span", _hoisted_35, toDisplayString(item.warehouse_name), 1),
              createElementVNode("span", _hoisted_36, toDisplayString(item.status_name), 1),
              createElementVNode("span", _hoisted_37, toDisplayString(item.overdue_hours) + " 小时", 1),
              createElementVNode("span", _hoisted_38, toDisplayString(item.inspector_name || '未指派'), 1),
              (String(item.diff_flag) === '1')
                ? (openBlock(), createElementBlock("span", _hoisted_39, "差异"))
                : createCommentVNode("", true)
            ], 10, _hoisted_32))
          }), 128)),
          (errors.alerts)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.alerts), 1),
                createElementVNode("button", {
                  type: "button",
                  onClick: loadAlerts
                }, "重试")
              ]))
            : (!loading.alerts && !alerts.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  }),
                  _cache[56] || (_cache[56] = createElementVNode("span", null, "窗口内无超时单", -1)),
                  createElementVNode("button", {
                    type: "button",
                    onClick: relaxTimeout
                  }, "放宽阈值到 168h")
                ]))
              : createCommentVNode("", true)
        ], 34)), [
          [_directive_loading, loading.alerts]
        ])
      ]),
      createElementVNode("section", _hoisted_42, [
        createElementVNode("div", _hoisted_43, [
          _cache[58] || (_cache[58] = createElementVNode("div", null, [
            createElementVNode("h2", { class: "rkkb-block__title" }, "仓型 × 单据状态"),
            createElementVNode("p", { class: "rkkb-block__sub" }, "点格按「仓型 + 状态」下钻队列；格内数字＝该组合单量，0 值格不可点")
          ], -1)),
          createElementVNode("div", _hoisted_44, [
            (selectedCell.warehouse)
              ? (openBlock(), createElementBlock("span", _hoisted_45, " 已选：" + toDisplayString(cellName(selectedCell.warehouse)) + " × " + toDisplayString(statusName(selectedCell.status)), 1))
              : createCommentVNode("", true),
            createVNode(_component_el_button, {
              size: "small",
              class: "rkkb-btn-ghost",
              disabled: !selectedCell.warehouse,
              onClick: clearCell
            }, {
              default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                createTextVNode("清除格选", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_46, [
          createElementVNode("table", _hoisted_47, [
            createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                _cache[59] || (_cache[59] = createElementVNode("th", { class: "corner" }, "仓型 \\ 状态", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.status, (st) => {
                  return (openBlock(), createElementBlock("th", {
                    key: st.id
                  }, toDisplayString(st.name), 1))
                }), 128)),
                _cache[60] || (_cache[60] = createElementVNode("th", { class: "total" }, "合计", -1))
              ])
            ]),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.warehouse, (wh) => {
                return (openBlock(), createElementBlock("tr", {
                  key: wh.id
                }, [
                  createElementVNode("th", _hoisted_48, toDisplayString(wh.name), 1),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(options.status, (st) => {
                    return (openBlock(), createElementBlock("td", {
                      key: st.id,
                      class: normalizeClass(["cell", cellClass(wh, st)]),
                      tabindex: cellValue(wh.id, st.id) ? 0 : -1,
                      onClick: $event => (pickCell(wh, st)),
                      onKeyup: withKeys($event => (pickCell(wh, st)), ["enter"])
                    }, [
                      createElementVNode("span", _hoisted_50, toDisplayString(cellValue(wh.id, st.id) || '—'), 1),
                      (cellValue(wh.id, st.id))
                        ? (openBlock(), createElementBlock("span", _hoisted_51, toDisplayString(fmtNum(cellVolume(wh.id, st.id))) + " m³", 1))
                        : createCommentVNode("", true)
                    ], 42, _hoisted_49))
                  }), 128)),
                  createElementVNode("th", _hoisted_52, toDisplayString(rowTotal(wh.id)), 1)
                ]))
              }), 128))
            ]),
            createElementVNode("tfoot", null, [
              createElementVNode("tr", null, [
                _cache[61] || (_cache[61] = createElementVNode("th", null, "合计", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.status, (st) => {
                  return (openBlock(), createElementBlock("td", {
                    key: st.id
                  }, toDisplayString(colTotal(st.id)), 1))
                }), 128)),
                createElementVNode("td", _hoisted_53, toDisplayString(grandTotal.value), 1)
              ])
            ])
          ]),
          (errors.matrix)
            ? (openBlock(), createElementBlock("div", _hoisted_54, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.matrix), 1),
                createElementVNode("button", {
                  type: "button",
                  onClick: loadMatrix
                }, "重试")
              ]))
            : (!loading.matrix && !matrixRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_55, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Box))
                    ]),
                    _: 1
                  }),
                  _cache[62] || (_cache[62] = createElementVNode("span", null, "该窗口没有单据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    onClick: resetAll
                  }, "重置筛选")
                ]))
              : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.matrix]
        ])
      ]),
      createElementVNode("section", _hoisted_56, [
        createElementVNode("div", _hoisted_57, [
          createElementVNode("div", null, [
            _cache[63] || (_cache[63] = createElementVNode("h2", { class: "rkkb-block__title" }, "处置队列", -1)),
            createElementVNode("p", _hoisted_58, toDisplayString(queueSub.value), 1)
          ]),
          createElementVNode("div", _hoisted_59, [
            createElementVNode("span", _hoisted_60, [
              _cache[64] || (_cache[64] = createTextVNode("共 ", -1)),
              createElementVNode("b", null, toDisplayString(queueTotal.value), 1),
              _cache[65] || (_cache[65] = createTextVNode(" 单", -1))
            ]),
            createVNode(_component_el_button, {
              size: "small",
              class: "rkkb-btn-ghost",
              disabled: !hasFilter.value,
              onClick: clearAllFilters
            }, {
              default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                createTextVNode("清除筛选", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          ref_key: "queueTableRef",
          ref: queueTableRef,
          data: queueRows.value,
          "row-key": "id",
          size: "small",
          class: "rkkb-table",
          "row-class-name": queueRowClass,
          "max-height": "430",
          onRowClick: openDetail
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: "入库单号",
              "min-width": "132"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", _hoisted_61, toDisplayString(row.inbound_no), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "owner_name",
              label: "委托方",
              "min-width": "126",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "warehouse_name",
              label: "仓型",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              label: "单据状态",
              width: "96"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass(["rkkb-tag", statusClass(row.status_name)])
                }, toDisplayString(row.status_name), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "到货时间",
              width: "132"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(fmtTime(row.actual_arrive_time)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "超时",
              width: "88",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass(["rkkb-hours", hoursClass(row.overdue_hours)])
                }, toDisplayString(row.overdue_hours) + "h", 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "差异原因",
              width: "96"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.diff_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "inspector_name",
              label: "验收员",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              label: "确认状态",
              width: "94"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass(["rkkb-tag", confirmClass(row.confirm_state)])
                }, toDisplayString(row.confirm_state), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "164",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  onClick: withModifiers($event => (openDetail(row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                    createTextVNode("查看单据", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  disabled: !row.check_id,
                  onClick: withModifiers($event => (openCheckForm(row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                    createTextVNode("去确认", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.queue]
        ]),
        createElementVNode("div", _hoisted_62, [
          createElementVNode("span", { class: "rkkb-queue__hint" }, "按超时小时降序，每页 " + toDisplayString(perPage) + " 条"),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[19] || (_cache[19] = $event => ((page).value = $event)),
            "page-size": perPage,
            total: queueTotal.value,
            layout: "prev, pager, next, total",
            background: "",
            small: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ]),
        (errors.queue)
          ? (openBlock(), createElementBlock("div", _hoisted_63, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, toDisplayString(errors.queue), 1),
              createElementVNode("button", {
                type: "button",
                onClick: _cache[20] || (_cache[20] = $event => (loadQueue(1)))
              }, "重试")
            ]))
          : (!loading.queue && !queueRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_64, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                }),
                _cache[69] || (_cache[69] = createElementVNode("span", null, "没有符合筛选的处置单", -1)),
                createElementVNode("button", {
                  type: "button",
                  onClick: clearAllFilters
                }, "清除筛选")
              ]))
            : createCommentVNode("", true)
      ])
    ], 512),
    createVNode(_component_el_drawer, {
      modelValue: drawer.visible,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((drawer.visible) = $event)),
      title: "单据详情",
      size: "62%",
      class: "rkkb-drawer",
      onClosed: onDrawerClosed
    }, {
      default: withCtx(() => [
        (drawer.row)
          ? (openBlock(), createElementBlock("div", _hoisted_65, [
              createElementVNode("div", _hoisted_66, [
                createElementVNode("div", null, [
                  createElementVNode("h3", _hoisted_67, toDisplayString(drawer.row.inbound_no), 1),
                  createElementVNode("p", _hoisted_68, toDisplayString(drawer.row.owner_name) + " · " + toDisplayString(drawer.row.warehouse_name), 1)
                ]),
                createElementVNode("div", _hoisted_69, [
                  createElementVNode("span", {
                    class: normalizeClass(["rkkb-tag", statusClass(drawer.row.status_name)])
                  }, toDisplayString(drawer.row.status_name), 3),
                  createElementVNode("span", {
                    class: normalizeClass(["rkkb-hours", hoursClass(drawer.row.overdue_hours)])
                  }, toDisplayString(drawer.row.overdue_hours) + "h 超时", 3),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[21] || (_cache[21] = $event => (openAuditForm(drawer.row)))
                  }, {
                    default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                      createTextVNode("去审核", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    disabled: !drawer.row.check_id,
                    onClick: _cache[22] || (_cache[22] = $event => (openCheckForm(drawer.row)))
                  }, {
                    default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                      createTextVNode("去确认", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ])
              ]),
              createVNode(_component_el_descriptions, {
                column: 3,
                border: "",
                size: "small",
                class: "rkkb-desc"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "计划到货" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtTime(drawer.row.plan_arrive_time)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "实际到货" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtTime(drawer.row.actual_arrive_time)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "总体积" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtNum(drawer.row.total_volume)) + " m³", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "总重量" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtNum(drawer.row.total_weight)) + " kg", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "验收单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.check_no || '尚未验收'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "验收时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtTime(drawer.row.check_time)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "验收人" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.inspector_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "包装结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.pack_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "效期结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.expire_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "差异原因" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.diff_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "责任方" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drawer.row.duty_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "确认状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(confirmLabel(drawer.row)), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("h4", _hoisted_70, "入库明细（" + toDisplayString(drawer.items.length) + " 行）", 1),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: drawer.items,
                size: "small",
                border: "",
                class: "rkkb-table",
                "max-height": "240"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "sku_code",
                    label: "SKU 编码",
                    "min-width": "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "plan_qty",
                    label: "应收数量",
                    width: "92",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "actual_qty",
                    label: "实收数量",
                    width: "92",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "batch_no",
                    label: "批次号",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "到期日期",
                    width: "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(fmtDate(row.expire_date)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "item_status_name",
                    label: "行状态",
                    width: "90"
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loading.detail]
              ]),
              (!drawer.items.length && !loading.detail)
                ? (openBlock(), createElementBlock("div", _hoisted_71, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Box))
                      ]),
                      _: 1
                    }),
                    _cache[72] || (_cache[72] = createElementVNode("span", null, "该单未挂入库明细", -1))
                  ]))
                : createCommentVNode("", true),
              _cache[74] || (_cache[74] = createElementVNode("h4", { class: "rkkb-detail__title" }, "验收记录", -1)),
              (drawer.row.check_no)
                ? (openBlock(), createElementBlock("div", _hoisted_72, [
                    createElementVNode("p", _hoisted_73, toDisplayString(drawer.row.check_no) + " · " + toDisplayString(fmtTime(drawer.row.check_time)) + " · " + toDisplayString(drawer.row.inspector_name) + " · 包装 " + toDisplayString(drawer.row.pack_name || '—') + " · 效期 " + toDisplayString(drawer.row.expire_name || '—') + " · 差异 " + toDisplayString(drawer.row.diff_name || '无') + " · 责任方 " + toDisplayString(drawer.row.duty_name || '—'), 1),
                    createElementVNode("p", _hoisted_74, toDisplayString(drawer.row.check_result || '无验收结论'), 1)
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_75, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Clock))
                      ]),
                      _: 1
                    }),
                    _cache[73] || (_cache[73] = createElementVNode("span", null, "尚未验收", -1))
                  ])),
              (errors.detail)
                ? (openBlock(), createElementBlock("div", _hoisted_76, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(errors.detail), 1),
                    createElementVNode("button", {
                      type: "button",
                      onClick: reloadDetail
                    }, "重试")
                  ]))
                : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formModal.visible,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((formModal.visible) = $event)),
      title: formModal.title,
      width: "90%",
      top: "5vh",
      "align-center": "",
      "destroy-on-close": "",
      "append-to-body": "",
      class: "rkkb-dialog",
      onClose: onFormClosed
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_77, "平台生成表单 · " + toDisplayString(formModal.title) + " · 只读查看（记录 " + toDisplayString(formModal.id) + "）", 1),
        (formModal.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formModal.mode,
              id: formModal.id,
              onSuccess: onFormClosed,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7a3c4e47"]]);

export { Page, Page as default };
