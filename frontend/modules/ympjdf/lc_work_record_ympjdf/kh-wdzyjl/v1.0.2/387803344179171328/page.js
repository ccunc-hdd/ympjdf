const { ref, reactive, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, createCommentVNode, unref, createVNode, withCtx, Fragment, renderList, normalizeClass, createBlock, resolveDynamicComponent, normalizeStyle, withDirectives, vShow, withModifiers  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdzyjl",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "wj-head" };
const _hoisted_3 = { class: "wj-head__main" };
const _hoisted_4 = { class: "wj-chips" };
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
const _hoisted_9 = {
  key: 2,
  class: "chip is-warn"
};
const _hoisted_10 = {
  key: 3,
  class: "chip is-warn"
};
const _hoisted_11 = { class: "wj-head__ops" };
const _hoisted_12 = { class: "wj-head__user" };
const _hoisted_13 = { class: "wj-body" };
const _hoisted_14 = { class: "wj-filter" };
const _hoisted_15 = { class: "fl" };
const _hoisted_16 = { class: "fl fl--grow" };
const _hoisted_17 = {
  key: 0,
  class: "fl__type"
};
const _hoisted_18 = {
  key: 1,
  class: "fl__hint"
};
const _hoisted_19 = { class: "fl" };
const _hoisted_20 = { class: "wj-kpis" };
const _hoisted_21 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_22 = {
  key: 1,
  class: "kpi-grid"
};
const _hoisted_23 = ["title", "onClick"];
const _hoisted_24 = { class: "kpi__label" };
const _hoisted_25 = { class: "kpi__value" };
const _hoisted_26 = {
  key: 0,
  class: "kpi__skel"
};
const _hoisted_27 = { class: "kpi__unit" };
const _hoisted_28 = { class: "kpi__note" };
const _hoisted_29 = { class: "kpi__icon" };
const _hoisted_30 = {
  key: 2,
  class: "wj-kpis__empty"
};
const _hoisted_31 = { class: "wj-fit__text" };
const _hoisted_32 = { class: "wj-charts" };
const _hoisted_33 = { class: "panel panel--trend" };
const _hoisted_34 = {
  key: 0,
  class: "blk-state blk-state--sm"
};
const _hoisted_35 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_36 = { class: "panel panel--ring" };
const _hoisted_37 = {
  key: 0,
  class: "blk-state blk-state--sm"
};
const _hoisted_38 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_39 = { class: "wj-detail" };
const _hoisted_40 = { class: "wj-detail__head" };
const _hoisted_41 = { class: "wj-detail__titleline" };
const _hoisted_42 = { class: "wj-detail__count" };
const _hoisted_43 = {
  key: 0,
  class: "wj-detail__filter"
};
const _hoisted_44 = { class: "wj-detail__ops" };
const _hoisted_45 = {
  key: 0,
  class: "blk-state blk-state--sm"
};
const _hoisted_46 = {
  key: 1,
  class: "wj-detail__table"
};
const _hoisted_47 = {
  key: 0,
  class: "wj-exp"
};
const _hoisted_48 = { class: "wj-exp__text" };
const _hoisted_49 = {
  key: 1,
  class: "wj-exp wj-exp--none"
};
const _hoisted_50 = ["title"];
const _hoisted_51 = {
  key: 1,
  class: "wj-exc-none"
};
const _hoisted_52 = { class: "blk-empty blk-empty--table" };
const _hoisted_53 = { class: "wj-detail__foot" };
const _hoisted_54 = { class: "wj-draw" };
const _hoisted_55 = { class: "wj-draw__head" };
const _hoisted_56 = { class: "wj-draw__day" };
const _hoisted_57 = { class: "wj-draw__sums" };
const _hoisted_58 = { class: "sum" };
const _hoisted_59 = { class: "sum" };
const _hoisted_60 = { class: "sum" };
const _hoisted_61 = {
  key: 0,
  class: "sum is-warn"
};
const _hoisted_62 = {
  key: 0,
  class: "blk-state blk-state--sm"
};
const _hoisted_63 = {
  key: 1,
  class: "blk-empty"
};
const _hoisted_64 = {
  key: 0,
  class: "wj-exc-tag"
};
const _hoisted_65 = {
  key: 1,
  class: "wj-exc-none"
};
const _hoisted_66 = {
  key: 0,
  class: "wj-draw wj-draw--row"
};
const _hoisted_67 = { class: "wj-draw__exc-head" };
const _hoisted_68 = {
  key: 0,
  class: "wj-exc-tag"
};
const _hoisted_69 = {
  key: 1,
  class: "wj-draw__exc-none"
};
const _hoisted_70 = {
  key: 0,
  class: "wj-draw__exc-body"
};
const _hoisted_71 = {
  key: 1,
  class: "wj-draw__exc-body is-mute"
};
const _hoisted_72 = { class: "wj-draw__foot" };
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, CircleCheck, CircleClose, Warning, Timer, Tickets, Box, ArrowRight,
  TrendCharts, PieChart, Document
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
  metrics: '/api/lc/data-service/kh_wdzyjl_metrics',
  trend: '/api/lc/data-service/kh_wdzyjl_trend',
  share: '/api/lc/data-service/kh_wdzyjl_type_share',
  records: '/api/lc/data-service/kh_wdzyjl_records',
  day: '/api/lc/data-service/kh_wdzyjl_day_detail'
};

const WIN_OPTIONS = [
  { key: 'month', label: '本月' },
  { key: '7', label: '近 7 天' },
  { key: '30', label: '近 30 天' }
];
const TYPE_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8', '#C24B4B'];

const win = ref('30');
const typeName = ref('');
const onlyExc = ref(false);
const page = ref(1);
const perPage = ref(PER_PAGE);
const total = ref(0);
const detailRows = ref([]);
const trendRows = ref([]);
const shareRows = ref([]);
const dayRows = ref([]);
const dayKey = ref('');
const dataTime = ref('');
const restoredHint = ref('');
const routeHint = ref('');
const refreshing = ref(false);
const jumping = ref(false);
const expandedKeys = ref([]);
const dayOpen = ref(false);
const rowOpen = ref(false);
const curRow = ref(null);
const trendEl = ref(null);
const ringEl = ref(null);

const metrics = reactive({
  record_cnt: 0,
  qty_sum: 0,
  cost_sum: 0,
  avg_cost_min: null,
  exception_cnt: 0,
  day_cnt: 0
});

const loading = reactive({ metrics: false, trend: false, share: false, detail: false, day: false });
const errors = reactive({ metrics: '', trend: '', share: '', detail: '', day: '' });
const seq = { metrics: 0, trend: 0, share: 0, detail: 0, day: 0 };
let trendChart = null;
let ringChart = null;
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
    return { id: info.userId !== undefined && info.userId !== null ? String(info.userId) : '', name: name }
  } catch (e) {
    return empty
  }
}
const operatorInfo = readOperator();
const operatorName = operatorInfo.name;

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmtNum(v) {
  const n = num(v);
  return n.toLocaleString('zh-CN')
}
function fmt1(v) {
  if (v === null || v === undefined || v === '') return '—'
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toFixed(1)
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
function baseParams() {
  return { win: win.value, typeName: typeName.value, userId: operatorInfo.id }
}
function isExc(row) {
  return !!row && (num(row.has_exception) === 1 || !!(row.exception_desc && String(row.exception_desc).trim()))
}
function typeColor(name) {
  const idx = shareRows.value.findIndex(function (r) { return r.type_name === name });
  return TYPE_COLORS[(idx < 0 ? 0 : idx) % TYPE_COLORS.length]
}

const winLabel = computed(function () {
  const hit = WIN_OPTIONS.filter(function (w) { return w.key === win.value })[0];
  return hit ? hit.label : '近 30 天'
});
const hasFilter = computed(function () {
  return win.value !== '30' || !!typeName.value || onlyExc.value
});
const emptyAll = computed(function () {
  return !loading.metrics && !errors.metrics && num(metrics.record_cnt) === 0
});

const kpiCards = computed(function () {
  return [
    {
      key: 'cnt', label: '记录笔数', value: fmtNum(metrics.record_cnt), unit: ' 笔',
      note: '本窗登录人作业记录数', icon: Tickets, color: '#1B5FA8', tone: 'blue',
      clickable: false, active: false, onClick: function () {}
    },
    {
      key: 'qty', label: '完成数量合计', value: fmtNum(metrics.qty_sum), unit: '',
      note: 'Σ 完成数量（finish_qty）', icon: Box, color: '#2E9E5B', tone: 'green',
      clickable: false, active: false, onClick: function () {}
    },
    {
      key: 'avg', label: '平均单笔耗时', value: fmt1(metrics.avg_cost_min), unit: ' 分',
      note: 'Σ 耗时 ÷ 记录笔数', icon: Timer, color: '#D98A1F', tone: 'amber',
      clickable: false, active: false, onClick: function () {}
    },
    {
      key: 'exc', label: '异常记录', value: fmtNum(metrics.exception_cnt), unit: ' 条',
      note: num(metrics.exception_cnt) > 0 ? '点此只看异常记录' : '本窗无异常记录',
      icon: Warning, color: '#C24B4B', tone: 'red',
      clickable: true, active: onlyExc.value, onClick: function () { toggleOnlyExc(); }
    }
  ]
});

const trendCnt = computed(function () {
  return trendRows.value.reduce(function (a, r) { return a + num(r.record_cnt) }, 0)
});
const trendQty = computed(function () {
  return trendRows.value.reduce(function (a, r) { return a + num(r.qty_sum) }, 0)
});
const shareCnt = computed(function () {
  return shareRows.value.reduce(function (a, r) { return a + num(r.record_cnt) }, 0)
});
const shareQty = computed(function () {
  return shareRows.value.reduce(function (a, r) { return a + num(r.qty_sum) }, 0)
});

const fit = computed(function () {
  const settled = !loading.metrics && !loading.trend && !loading.detail && !errors.metrics && !errors.trend && !errors.detail;
  const cnt = num(metrics.record_cnt);
  const qty = num(metrics.qty_sum);
  const exc = num(metrics.exception_cnt);
  const segs = [];
  let ok = true;
  const cntOk = cnt === trendCnt.value;
  if (!cntOk) ok = false;
  segs.push({ key: 'cnt', text: '笔数 ' + cnt + ' = 趋势 ' + trendCnt.value + (cntOk ? ' ✓' : ' ✗') });
  const qtyOk = qty === trendQty.value;
  if (!qtyOk) ok = false;
  segs.push({ key: 'qty', text: '完成 ' + qty + (qtyOk ? ' = 趋势 ' + trendQty.value : ' ≠ 趋势 ' + trendQty.value) });
  if (!typeName.value && !loading.share) {
    const shareOk = shareCnt.value === cnt && shareQty.value === qty;
    if (!shareOk) ok = false;
    segs.push({ key: 'share', text: '环图 ' + shareCnt.value + ' 笔 / ' + shareQty.value + (shareOk ? ' ✓' : ' ✗') });
  }
  if (onlyExc.value) {
    const excOk = exc === total.value;
    if (!excOk) ok = false;
    segs.push({ key: 'detail', text: '异常 ' + exc + (excOk ? ' = 明细 ' + total.value : ' ≠ 明细 ' + total.value) });
  } else {
    const detailOk = cnt === total.value;
    if (!detailOk) ok = false;
    segs.push({ key: 'detail', text: '明细 ' + total.value + (detailOk ? ' = 笔数 ' + cnt : ' ≠ 笔数 ' + cnt) });
  }
  const text = settled
    ? (ok ? '已咬合：KPI＝趋势＝明细' + (typeName.value ? '' : '＝环图') : '口径未咬合，请重试或检查筛选')
    : '对账中…';
  return { ok: ok && settled, settled: settled, text: text, segs: segs }
});

const exceptionCntInView = computed(function () {
  return detailRows.value.filter(function (r) { return isExc(r) }).length
});

const daySummary = computed(function () {
  const cnt = dayRows.value.length;
  let qty = 0;
  let cost = 0;
  let exc = 0;
  dayRows.value.forEach(function (r) {
    qty += num(r.finish_qty);
    cost += num(r.cost_minutes);
    if (isExc(r)) exc += 1;
  });
  return { cnt: cnt, qty: qty, exc: exc, avg: cnt ? (cost / cnt).toFixed(1) : '—' }
});

async function loadMetrics() {
  const s = ++seq.metrics;
  loading.metrics = true;
  try {
    const res = await callService(API.metrics, Object.assign({}, baseParams()));
    if (s !== seq.metrics) return
    errors.metrics = '';
    const row = res.rows[0] || {};
    metrics.record_cnt = num(row.record_cnt);
    metrics.qty_sum = num(row.qty_sum);
    metrics.cost_sum = num(row.cost_sum);
    metrics.avg_cost_min = row.avg_cost_min === null || row.avg_cost_min === undefined ? null : Number(row.avg_cost_min);
    metrics.exception_cnt = num(row.exception_cnt);
    metrics.day_cnt = num(row.day_cnt);
    if (row.stat_time) dataTime.value = row.stat_time;
  } catch (e) {
    if (s === seq.metrics) errors.metrics = e.message || '指标加载失败';
  } finally {
    if (s === seq.metrics) loading.metrics = false;
  }
}

async function loadTrend() {
  const s = ++seq.trend;
  loading.trend = true;
  try {
    const res = await callService(API.trend, Object.assign({}, baseParams()));
    if (s !== seq.trend) return
    errors.trend = '';
    trendRows.value = res.rows;
    await nextTick();
    renderTrend();
  } catch (e) {
    if (s === seq.trend) {
      errors.trend = e.message || '趋势加载失败';
      trendRows.value = [];
    }
  } finally {
    if (s === seq.trend) loading.trend = false;
  }
}

async function loadShare() {
  const s = ++seq.share;
  loading.share = true;
  try {
    const res = await callService(API.share, { win: win.value, userId: operatorInfo.id });
    if (s !== seq.share) return
    errors.share = '';
    shareRows.value = res.rows;
    await nextTick();
    renderRing();
  } catch (e) {
    if (s === seq.share) {
      errors.share = e.message || '类型占比加载失败';
      shareRows.value = [];
    }
  } finally {
    if (s === seq.share) loading.share = false;
  }
}

async function loadDetail(keepRowId) {
  const s = ++seq.detail;
  loading.detail = true;
  expandedKeys.value = [];
  try {
    const res = await callService(API.records, Object.assign({}, baseParams(), {
      onlyExc: onlyExc.value ? '1' : '',
      page: page.value,
      perPage: perPage.value
    }));
    if (s !== seq.detail) return
    errors.detail = '';
    detailRows.value = res.rows;
    total.value = res.total;
    const wantId = keepRowId || pendingRowId;
    if (wantId) {
      const hit = res.rows.filter(function (r) { return r.record_id === wantId })[0];
      if (hit) {
        pendingRowId = '';
        openRow(hit);
      } else if (page.value === 1) {
        pendingRowId = '';
        restoredHint.value = '原记录不在第 1 页，已回到首条';
      }
    }
  } catch (e) {
    if (s === seq.detail) {
      errors.detail = e.message || '明细加载失败';
      detailRows.value = [];
      total.value = 0;
    }
  } finally {
    if (s === seq.detail) loading.detail = false;
  }
}

let pendingRowId = '';

async function loadDay() {
  const s = ++seq.day;
  loading.day = true;
  try {
    const res = await callService(API.day, {
      win: win.value,
      typeName: typeName.value,
      day: dayKey.value,
      userId: operatorInfo.id
    });
    if (s !== seq.day) return
    errors.day = '';
    dayRows.value = res.rows;
  } catch (e) {
    if (s === seq.day) {
      errors.day = e.message || '当日明细加载失败';
      dayRows.value = [];
    }
  } finally {
    if (s === seq.day) loading.day = false;
  }
}

function afterFilterChange() {
  page.value = 1;
  expandedKeys.value = [];
  syncQuery();
  loadMetrics();
  loadTrend();
  loadShare();
  loadDetail();
}

function onWinChange() {
  typeName.value = '';
  afterFilterChange();
}

function toggleOnlyExc() {
  onlyExc.value = !onlyExc.value;
  syncQuery();
  page.value = 1;
  loadDetail();
}

function onOnlyExc() {
  syncQuery();
  page.value = 1;
  loadDetail();
}

function applyType(name) {
  if (!name) return
  if (typeName.value === name) {
    clearType();
    return
  }
  typeName.value = name;
  afterFilterChange();
}

function clearType() {
  if (!typeName.value) return
  typeName.value = '';
  afterFilterChange();
}

function resetAll() {
  win.value = '30';
  typeName.value = '';
  onlyExc.value = false;
  restoredHint.value = '';
  afterFilterChange();
}

function onPage(p) {
  page.value = p;
  expandedKeys.value = [];
  closeRow();
  syncQuery();
  loadDetail();
  const body = document.querySelector('.wj-detail');
  if (body && body.scrollIntoView) body.scrollIntoView({ block: 'nearest' });
}

function refreshAll() {
  refreshing.value = true;
  Promise.all([loadMetrics(), loadTrend(), loadShare(), loadDetail()]).then(function () {
    if (dayOpen.value) loadDay();
  }).finally(function () {
    refreshing.value = false;
  });
}

function onRowClick(row, column, event) {
  const target = event && event.target;
  if (target && target.closest && target.closest('.el-table__expand-icon')) return
  if (target && target.closest && target.closest('.wj-exp-btn')) return
  openRow(row);
}

function toggleExpand(row) {
  const id = row.record_id;
  const i = expandedKeys.value.indexOf(id);
  if (i >= 0) expandedKeys.value.splice(i, 1);
  else expandedKeys.value.push(id);
}

function onExpandChange(row, expanded) {
  const id = row.record_id;
  const i = expandedKeys.value.indexOf(id);
  if (expanded && i < 0) expandedKeys.value.push(id);
  if (!expanded && i >= 0) expandedKeys.value.splice(i, 1);
}

function rowClass(data) {
  return isExc(data.row) ? 'wj-row--exc' : 'wj-row--clean'
}

function openRow(row) {
  if (!row) return
  curRow.value = row;
  routeHint.value = '';
  rowOpen.value = true;
  syncQuery({ row: row.record_id });
}

function closeRow() {
  rowOpen.value = false;
  curRow.value = null;
}

function onRowClosed() {
  curRow.value = null;
  syncQuery({ row: '' });
}

function openDay(row) {
  if (!row || !row.day) return
  dayKey.value = row.day;
  dayOpen.value = true;
  syncQuery({ day: row.day });
  loadDay();
}

function onDayClosed() {
  dayKey.value = '';
  dayRows.value = [];
  errors.day = '';
  syncQuery({ day: '' });
}

async function goTask() {
  const row = curRow.value;
  if (!row || !row.task_id) return
  const path = '/dynamic/lc_work_task_ympjdf/kh-wdzyrw';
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
    routeHint.value = '作业任务页暂不可达（已按路由带 task=' + row.task_id + '），不影响本页只读查看';
    return
  }
  try {
    await router.push({ path: path, query: { task: row.task_id, type: row.type_name || '' } });
  } catch (e) {
    routeHint.value = '作业任务页暂不可达（已带 task=' + row.task_id + '）';
  }
}

function renderTrend() {
  if (!trendEl.value) return
  if (!trendChart) {
    trendChart = echarts.init(trendEl.value);
    trendChart.on('click', function (p) {
      const row = trendRows.value[p.dataIndex];
      if (row) openDay(row);
    });
  }
  const days = trendRows.value.map(function (r) { return r.day });
  trendChart.setOption({
    grid: { left: 8, right: 16, top: 42, bottom: 6, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'line' },
      formatter: function (items) {
        const day = items[0] ? items[0].axisValue : '';
        const row = trendRows.value.filter(function (r) { return r.day === day })[0] || {};
        return day + '<br/>记录 ' + num(row.record_cnt) + ' 笔<br/>完成数量 ' + num(row.qty_sum) +
          '<br/>平均耗时 ' + fmt1(row.avg_cost_min) + ' 分<br/><span style="color:#5B6B82">点此看当日明细</span>'
      }
    },
    legend: {
      top: 0, left: 'center', icon: 'roundRect', itemWidth: 12, itemHeight: 8,
      textStyle: { color: '#5B6B82', fontSize: 12 }
    },
    xAxis: {
      type: 'category',
      data: days,
      boundaryGap: false,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: [
      {
        type: 'value', name: '完成数量', minInterval: 1,
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#EEF3FA' } },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      },
      {
        type: 'value', name: '分/笔', minInterval: 5,
        nameGap: 16,
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      }
    ],
    series: [
      {
        name: '完成数量', type: 'line', smooth: true, symbol: 'circle', symbolSize: 8,
        itemStyle: { color: '#1B5FA8' },
        lineStyle: { width: 2.5, color: '#1B5FA8' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(27,95,168,.28)' },
            { offset: 1, color: 'rgba(27,95,168,.02)' }
          ])
        },
        emphasis: { scale: 1.2 },
        data: trendRows.value.map(function (r) { return num(r.qty_sum) })
      },
      {
        name: '平均耗时', type: 'line', yAxisIndex: 1, smooth: true, symbol: 'diamond', symbolSize: 8,
        itemStyle: { color: '#D98A1F' },
        lineStyle: { width: 2, type: 'dashed', color: '#D98A1F' },
        emphasis: { scale: 1.2 },
        data: trendRows.value.map(function (r) { return r.avg_cost_min === null ? null : Number(r.avg_cost_min) })
      }
    ]
  }, true);
}

function renderRing() {
  if (!ringEl.value) return
  if (!ringChart) {
    ringChart = echarts.init(ringEl.value);
    ringChart.on('click', function (p) {
      applyType(p.name);
    });
  }
  const rows = shareRows.value;
  const totalQty = rows.reduce(function (a, r) { return a + num(r.qty_sum) }, 0);
  const selected = typeName.value;
  const selRow = selected ? rows.filter(function (r) { return r.type_name === selected })[0] : null;
  const centerVal = selRow ? num(selRow.qty_sum) : totalQty;
  const data = rows.map(function (r, i) {
    const on = !selected || selected === r.type_name;
    return {
      name: r.type_name,
      value: num(r.qty_sum),
      itemStyle: { opacity: on ? 1 : 0.35, borderColor: '#FFFFFF', borderWidth: 2, borderRadius: 6 },
      label: { show: on }
    }
  });
  ringChart.setOption({
    color: TYPE_COLORS,
    tooltip: {
      trigger: 'item',
      formatter: function (p) {
        const row = rows.filter(function (r) { return r.type_name === p.name })[0] || {};
        return p.name + '<br/>完成 ' + num(row.qty_sum) + '（' + p.percent + '%）<br/>记录 ' + num(row.record_cnt) + ' 笔'
      }
    },
    legend: {
      bottom: 0, icon: 'circle', itemWidth: 8, itemHeight: 8,
      textStyle: { color: '#5B6B82', fontSize: 12 },
      formatter: function (name) {
        const row = rows.filter(function (r) { return r.type_name === name })[0];
        const pct = totalQty ? (num(row && row.qty_sum) * 100 / totalQty).toFixed(1) : '0.0';
        return name + ' ' + pct + '%'
      }
    },
    graphic: [
      {
        type: 'text', left: 'center', top: '38%',
        style: { text: String(centerVal), fill: '#06122A', fontSize: 26, fontWeight: 700, textAlign: 'center' }
      },
      {
        type: 'text', left: 'center', top: '50%',
        style: { text: selected ? selected + ' 完成数量' : '完成数量（合计）', fill: '#5B6B82', fontSize: 12, textAlign: 'center' }
      }
    ],
    series: [{
      type: 'pie',
      radius: ['50%', '70%'],
      center: ['50%', '43%'],
      avoidLabelOverlap: true,
      label: {
        show: true,
        color: '#5B6B82',
        fontSize: 11,
        formatter: function (p) { return Number(p.percent) >= 10 ? p.name + '\n' + p.percent + '%' : '' }
      },
      emphasis: { scale: true, scaleSize: 6, itemStyle: { shadowBlur: 16, shadowColor: 'rgba(6,18,42,.18)' } },
      data: data
    }]
  }, true);
}

function syncQuery(patch) {
  try {
    const q = new URLSearchParams(location.search);
    if (patch && Object.prototype.hasOwnProperty.call(patch, 'row')) {
      if (patch.row) q.set('row', patch.row);
      else q.delete('row');
    }
    if (patch && Object.prototype.hasOwnProperty.call(patch, 'day')) {
      if (patch.day) q.set('day', patch.day);
      else q.delete('day');
    }
    q.set('win', win.value);
    if (typeName.value) q.set('type', typeName.value);
    else q.delete('type');
    if (onlyExc.value) q.set('exc', '1');
    else q.delete('exc');
    if (page.value > 1) q.set('page', String(page.value));
    else q.delete('page');
    const qs = q.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  } catch (e) { /* 地址栏不可写时忽略 */ }
}

function restoreQuery() {
  try {
    const q = new URLSearchParams(location.search);
    const w = q.get('win') || '30';
    win.value = ['month', '7', '30'].indexOf(w) >= 0 ? w : '30';
    typeName.value = q.get('type') || '';
    onlyExc.value = q.get('exc') === '1';
    page.value = Math.max(1, num(q.get('page') || '1'));
    pendingRowId = q.get('row') || '';
    const d = q.get('day') || '';
    if (d) {
      dayKey.value = d;
      dayOpen.value = true;
      loadDay();
    }
  } catch (e) { /* 忽略非法 query */ }
}

function onKeydown(e) {
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return
  if (e.key === 'Escape') {
    if (rowOpen.value) closeRow();
    else if (dayOpen.value) dayOpen.value = false;
    return
  }
  if (e.key === 'r' || e.key === 'R') {
    refreshAll();
    return
  }
  if (!detailRows.value.length) return
  const idx = curRow.value ? detailRows.value.findIndex(function (r) { return r.record_id === curRow.value.record_id }) : -1;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? Math.min(idx + 1, detailRows.value.length - 1) : Math.max(idx - 1, 0);
    openRow(detailRows.value[next]);
  } else if (e.key === 'Enter' && curRow.value) {
    openRow(curRow.value);
  }
}

function bindResize() {
  if (typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(function () {
    if (trendChart) trendChart.resize();
    if (ringChart) ringChart.resize();
  });
  if (trendEl.value) resizeObserver.observe(trendEl.value);
  if (ringEl.value) resizeObserver.observe(ringEl.value);
}

onMounted(async function () {
  restoreQuery();
  await Promise.all([loadMetrics(), loadTrend(), loadShare(), loadDetail()]);
  syncQuery();
  await nextTick();
  bindResize();
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(function () {
  window.removeEventListener('keydown', onKeydown);
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (trendChart) { trendChart.dispose(); trendChart = null; }
  if (ringChart) { ringChart.dispose(); ringChart = null; }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[7] || (_cache[7] = createElementVNode("div", { class: "wj-head__titleline" }, [
          createElementVNode("h2", { class: "wj-head__title" }, "我的作业记录"),
          createElementVNode("span", { class: "wj-head__badge" }, "A2 驾驶舱 · 1 栏多区")
        ], -1)),
        _cache[8] || (_cache[8] = createElementVNode("p", { class: "wj-head__sub" }, " 个人作业量只读汇总 · 完成日趋势 × 任务类型占比 × 异常明细 · 点日下钻、点扇形联 KPI 与明细 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(winLabel.value), 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (typeName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, [
                createTextVNode(" 类型：" + toDisplayString(typeName.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "清除类型筛选",
                  onClick: clearType
                }, "×")
              ]))
            : createCommentVNode("", true),
          (onlyExc.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, "只看异常"))
            : createCommentVNode("", true),
          (restoredHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_9, [
                createTextVNode(toDisplayString(restoredHint.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "知道了",
                  onClick: _cache[0] || (_cache[0] = $event => (restoredHint.value = ''))
                }, "×")
              ]))
            : createCommentVNode("", true),
          (routeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_10, [
                createTextVNode(toDisplayString(routeHint.value) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "chip__x",
                  title: "关闭提示",
                  onClick: _cache[1] || (_cache[1] = $event => (routeHint.value = ''))
                }, "×")
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_11, [
        createElementVNode("span", _hoisted_12, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "wj-refresh",
          type: "primary",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("section", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "fl__label" }, "时间窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: win.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((win).value = $event)),
            size: "small",
            onChange: onWinChange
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
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_16, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "fl__label" }, "任务类型", -1)),
          (typeName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(typeName.value), 1))
            : (openBlock(), createElementBlock("span", _hoisted_18, "全部（点右侧环图扇形可下钻）"))
        ]),
        createElementVNode("div", _hoisted_19, [
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "fl__label" }, "异常", -1)),
          createVNode(_component_el_switch, {
            modelValue: onlyExc.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((onlyExc).value = $event)),
            size: "small",
            "inline-prompt": "",
            "active-text": "只看",
            "inactive-text": "全部",
            onChange: onOnlyExc
          }, null, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          class: "wj-clear",
          text: "",
          size: "small",
          disabled: !hasFilter.value,
          onClick: resetAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      createElementVNode("section", _hoisted_20, [
        (errors.metrics)
          ? (openBlock(), createElementBlock("div", _hoisted_21, [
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
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_22, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                return (openBlock(), createElementBlock("article", {
                  key: card.key,
                  class: normalizeClass(["kpi", ['kpi--' + card.tone, { 'is-clickable': card.clickable, 'is-active': card.active, 'is-disabled': !card.clickable }]]),
                  title: card.note,
                  onClick: $event => (card.clickable ? card.onClick() : null)
                }, [
                  createElementVNode("div", _hoisted_24, toDisplayString(card.label), 1),
                  createElementVNode("div", _hoisted_25, [
                    (loading.metrics)
                      ? (openBlock(), createElementBlock("span", _hoisted_26))
                      : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createTextVNode(toDisplayString(card.value), 1),
                          createElementVNode("span", _hoisted_27, toDisplayString(card.unit), 1)
                        ], 64))
                  ]),
                  createElementVNode("div", _hoisted_28, toDisplayString(card.note), 1),
                  createElementVNode("i", _hoisted_29, [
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
                ], 10, _hoisted_23))
              }), 128))
            ])),
        (emptyAll.value)
          ? (openBlock(), createElementBlock("p", _hoisted_30, "本窗没有作业记录，换个时间窗看看。"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", {
        class: normalizeClass(["wj-fit", fit.value.ok ? 'is-ok' : 'is-warn'])
      }, [
        createVNode(_component_el_icon, null, {
          default: withCtx(() => [
            (openBlock(), createBlock(resolveDynamicComponent(fit.value.ok ? unref(CircleCheck) : unref(Warning))))
          ]),
          _: 1
        }),
        createElementVNode("span", _hoisted_31, toDisplayString(fit.value.text), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(fit.value.segs, (seg) => {
          return (openBlock(), createElementBlock("span", {
            key: seg.key,
            class: "wj-fit__seg"
          }, toDisplayString(seg.text), 1))
        }), 128))
      ], 2),
      createElementVNode("section", _hoisted_32, [
        createElementVNode("article", _hoisted_33, [
          _cache[18] || (_cache[18] = createElementVNode("div", { class: "panel__head" }, [
            createElementVNode("h3", { class: "panel__title" }, "完成日走势"),
            createElementVNode("span", { class: "panel__note" }, "完成数量（左轴）· 平均耗时分钟（右轴）· 点数据点看当日明细")
          ], -1)),
          (errors.trend)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                createElementVNode("span", null, "趋势加载失败：" + toDisplayString(errors.trend), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadTrend
                }, {
                  default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!loading.trend && !trendRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(TrendCharts))
                    ]),
                    _: 1
                  }),
                  _cache[17] || (_cache[17] = createElementVNode("p", null, "本窗没有完成记录", -1)),
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    onClick: resetAll
                  }, {
                    default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "panel__chart"
          }, null, 512), [
            [vShow, !errors.trend && (loading.trend || trendRows.value.length)],
            [_directive_loading, loading.trend]
          ])
        ]),
        createElementVNode("article", _hoisted_36, [
          _cache[22] || (_cache[22] = createElementVNode("div", { class: "panel__head" }, [
            createElementVNode("h3", { class: "panel__title" }, "任务类型占比"),
            createElementVNode("span", { class: "panel__note" }, "按完成数量 · 点扇形联 KPI 与明细")
          ], -1)),
          (errors.share)
            ? (openBlock(), createElementBlock("div", _hoisted_37, [
                createElementVNode("span", null, "类型占比加载失败：" + toDisplayString(errors.share), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadShare
                }, {
                  default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!loading.share && !shareRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_38, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(PieChart))
                    ]),
                    _: 1
                  }),
                  _cache[21] || (_cache[21] = createElementVNode("p", null, "本窗没有可分组记录", -1)),
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    onClick: resetAll
                  }, {
                    default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "ringEl",
            ref: ringEl,
            class: "panel__chart"
          }, null, 512), [
            [vShow, !errors.share && (loading.share || shareRows.value.length)],
            [_directive_loading, loading.share]
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_39, [
        createElementVNode("div", _hoisted_40, [
          createElementVNode("div", _hoisted_41, [
            _cache[23] || (_cache[23] = createElementVNode("h3", { class: "wj-detail__title" }, "作业记录明细", -1)),
            createElementVNode("span", _hoisted_42, [
              createTextVNode("共 " + toDisplayString(total.value) + " 条 · 本页 " + toDisplayString(detailRows.value.length) + " 条", 1),
              (exceptionCntInView.value)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(" · 含异常 " + toDisplayString(exceptionCntInView.value) + " 条", 1)
                  ], 64))
                : createCommentVNode("", true)
            ]),
            (typeName.value)
              ? (openBlock(), createElementBlock("span", _hoisted_43, "类型：" + toDisplayString(typeName.value), 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_44, [
            createVNode(_component_el_switch, {
              modelValue: onlyExc.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((onlyExc).value = $event)),
              size: "small",
              "active-text": "只看异常",
              onChange: onOnlyExc
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              text: "",
              size: "small",
              icon: unref(Refresh),
              disabled: loading.detail,
              onClick: loadDetail
            }, {
              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                createTextVNode("重取", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"])
          ])
        ]),
        (errors.detail)
          ? (openBlock(), createElementBlock("div", _hoisted_45, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "明细加载失败：" + toDisplayString(errors.detail), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadDetail
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createElementBlock("div", _hoisted_46, [
              createVNode(_component_el_table, {
                data: detailRows.value,
                size: "small",
                "row-key": "record_id",
                "expand-row-keys": expandedKeys.value,
                "row-class-name": rowClass,
                onRowClick: onRowClick,
                onExpandChange: onExpandChange
              }, {
                empty: withCtx(() => [
                  createElementVNode("div", _hoisted_52, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Document))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", null, toDisplayString(onlyExc.value ? '本窗没有异常记录' : '本窗没有作业记录'), 1),
                    createVNode(_component_el_button, {
                      text: "",
                      size: "small",
                      onClick: resetAll
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    type: "expand",
                    width: "34"
                  }, {
                    default: withCtx(({ row }) => [
                      (isExc(row))
                        ? (openBlock(), createElementBlock("div", _hoisted_47, [
                            _cache[26] || (_cache[26] = createElementVNode("span", { class: "wj-exp__tag" }, "异常说明", -1)),
                            createElementVNode("span", _hoisted_48, toDisplayString(row.exception_desc), 1)
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_49, "本笔无异常说明"))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "finish_time",
                    label: "完成时间",
                    width: "132",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "record_no",
                    label: "记录编号",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "type_name",
                    label: "类型",
                    width: "80"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "wj-type",
                        style: normalizeStyle({ '--t-color': typeColor(row.type_name) })
                      }, toDisplayString(row.type_name), 5)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "finish_qty",
                    label: "完成数量",
                    width: "92",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(fmtNum(row.finish_qty)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "cost_minutes",
                    label: "耗时(分)",
                    width: "88",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(fmtNum(row.cost_minutes)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "异常",
                    "min-width": "230"
                  }, {
                    default: withCtx(({ row }) => [
                      (isExc(row))
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            _cache[27] || (_cache[27] = createElementVNode("span", { class: "wj-exc-tag" }, "异常", -1)),
                            createElementVNode("span", {
                              class: "wj-exc-text",
                              title: row.exception_desc
                            }, toDisplayString(row.exception_desc), 9, _hoisted_50),
                            createVNode(_component_el_button, {
                              class: "wj-exp-btn",
                              text: "",
                              size: "small",
                              onClick: withModifiers($event => (toggleExpand(row)), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(expandedKeys.value.includes(row.record_id) ? '收起' : '展开全文'), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ], 64))
                        : (openBlock(), createElementBlock("span", _hoisted_51, "—"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data", "expand-row-keys"])
            ])), [
              [_directive_loading, loading.detail]
            ]),
        createElementVNode("div", _hoisted_53, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "wj-detail__hint" }, "点行看记录详情与「去作业任务」；异常行可展开全文。", -1)),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "page-size": perPage.value,
            total: total.value,
            "pager-count": 5,
            layout: "total, prev, pager, next",
            background: "",
            small: "",
            disabled: loading.detail,
            onCurrentChange: onPage
          }, null, 8, ["current-page", "page-size", "total", "disabled"])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: dayOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((dayOpen).value = $event)),
      title: "趋势日下钻",
      size: "680px",
      "with-header": true,
      onClosed: onDayClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_54, [
          createElementVNode("div", _hoisted_55, [
            createElementVNode("div", _hoisted_56, toDisplayString(dayKey.value || '—'), 1),
            createElementVNode("div", _hoisted_57, [
              createElementVNode("span", _hoisted_58, [
                createElementVNode("b", null, toDisplayString(daySummary.value.cnt), 1),
                _cache[30] || (_cache[30] = createTextVNode(" 笔", -1))
              ]),
              createElementVNode("span", _hoisted_59, [
                createElementVNode("b", null, toDisplayString(daySummary.value.qty), 1),
                _cache[31] || (_cache[31] = createTextVNode(" 完成数量", -1))
              ]),
              createElementVNode("span", _hoisted_60, [
                createElementVNode("b", null, toDisplayString(daySummary.value.avg), 1),
                _cache[32] || (_cache[32] = createTextVNode(" 分/笔", -1))
              ]),
              (daySummary.value.exc)
                ? (openBlock(), createElementBlock("span", _hoisted_61, [
                    createElementVNode("b", null, toDisplayString(daySummary.value.exc), 1),
                    _cache[33] || (_cache[33] = createTextVNode(" 条异常", -1))
                  ]))
                : createCommentVNode("", true)
            ]),
            _cache[34] || (_cache[34] = createElementVNode("p", { class: "wj-draw__note" }, "本抽屉与趋势点同源：笔数、完成合计、平均耗时与点位一致。", -1))
          ]),
          (errors.day)
            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                createElementVNode("span", null, "当日明细加载失败：" + toDisplayString(errors.day), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadDay
                }, {
                  default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!loading.day && !dayRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_63, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Document))
                    ]),
                    _: 1
                  }),
                  _cache[36] || (_cache[36] = createElementVNode("p", null, "该日没有作业记录", -1))
                ]))
              : withDirectives((openBlock(), createBlock(_component_el_table, {
                  key: 2,
                  data: dayRows.value,
                  size: "small",
                  height: "100%",
                  class: "wj-draw__table",
                  onRowClick: openRow
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "finish_time",
                      label: "完成时间",
                      width: "118",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "record_no",
                      label: "记录编号",
                      "min-width": "118",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "type_name",
                      label: "类型",
                      width: "64"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "task_no",
                      label: "任务号",
                      width: "116",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "finish_qty",
                      label: "数量",
                      width: "62",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "cost_minutes",
                      label: "耗时",
                      width: "62",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "异常",
                      width: "70"
                    }, {
                      default: withCtx(({ row }) => [
                        (isExc(row))
                          ? (openBlock(), createElementBlock("span", _hoisted_64, "异常"))
                          : (openBlock(), createElementBlock("span", _hoisted_65, "—"))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, loading.day]
                ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: rowOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((rowOpen).value = $event)),
      title: "作业记录详情",
      size: "520px",
      "with-header": true,
      onClosed: onRowClosed
    }, {
      default: withCtx(() => [
        (curRow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_66, [
              createVNode(_component_el_descriptions, {
                column: 1,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "记录编号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curRow.value.record_no || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "完成时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curRow.value.finish_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "领取时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curRow.value.receive_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "任务类型" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curRow.value.type_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "任务号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(curRow.value.task_no || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "完成数量" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtNum(curRow.value.finish_qty)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "耗时（分）" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(fmtNum(curRow.value.cost_minutes)), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("div", {
                class: normalizeClass(["wj-draw__exc", { 'is-empty': !isExc(curRow.value) }])
              }, [
                createElementVNode("div", _hoisted_67, [
                  (isExc(curRow.value))
                    ? (openBlock(), createElementBlock("span", _hoisted_68, "异常说明"))
                    : (openBlock(), createElementBlock("span", _hoisted_69, "本笔无异常"))
                ]),
                (isExc(curRow.value))
                  ? (openBlock(), createElementBlock("p", _hoisted_70, toDisplayString(curRow.value.exception_desc), 1))
                  : (openBlock(), createElementBlock("p", _hoisted_71, "该记录没有填写异常说明，无需处置。"))
              ], 2),
              createElementVNode("div", _hoisted_72, [
                _cache[38] || (_cache[38] = createElementVNode("p", { class: "wj-draw__hint" }, "补填或交回在「我的作业任务」完成，本页只读。", -1)),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  icon: unref(ArrowRight),
                  loading: jumping.value,
                  disabled: !curRow.value.task_id,
                  onClick: goTask
                }, {
                  default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                    createTextVNode(" 去作业任务 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon", "loading", "disabled"])
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-475f0730"]]);

export { Page, Page as default };
