const { reactive, ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createCommentVNode, createVNode, withCtx, createTextVNode, Fragment, renderList, withKeys, createBlock, normalizeStyle, resolveDynamicComponent, normalizeClass, createStaticVNode, withDirectives, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ckjd",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "ckjd-head" };
const _hoisted_3 = { class: "ckjd-head__main" };
const _hoisted_4 = { class: "ckjd-head__row" };
const _hoisted_5 = { class: "ckjd-head__chip" };
const _hoisted_6 = { class: "ckjd-head__chip is-accent" };
const _hoisted_7 = { class: "ckjd-head__meta" };
const _hoisted_8 = {
  key: 0,
  class: "ckjd-head__chip is-warn"
};
const _hoisted_9 = { class: "ckjd-head__ops" };
const _hoisted_10 = { class: "ckjd-filter" };
const _hoisted_11 = { class: "ckjd-filter__find" };
const _hoisted_12 = { class: "ckjd-kpi" };
const _hoisted_13 = { class: "ckjd-kpi__icon" };
const _hoisted_14 = { class: "ckjd-kpi__text" };
const _hoisted_15 = { class: "ckjd-kpi__label" };
const _hoisted_16 = { class: "ckjd-kpi__num" };
const _hoisted_17 = { class: "ckjd-kpi__val" };
const _hoisted_18 = { class: "ckjd-kpi__unit" };
const _hoisted_19 = {
  key: 0,
  class: "ckjd-kpi__skel is-loading"
};
const _hoisted_20 = {
  key: 1,
  class: "ckjd-kpi__note"
};
const _hoisted_21 = { class: "ckjd-slider__head" };
const _hoisted_22 = { class: "ckjd-slider__badge" };
const _hoisted_23 = { class: "ckjd-slider__hit" };
const _hoisted_24 = {
  key: 0,
  class: "ckjd-state is-error"
};
const _hoisted_25 = { class: "ckjd-state__icon" };
const _hoisted_26 = { class: "ckjd-state__sub" };
const _hoisted_27 = { class: "ckjd-no" };
const _hoisted_28 = {
  key: 0,
  class: "ckjd-flag"
};
const _hoisted_29 = { class: "ckjd-time" };
const _hoisted_30 = ["title", "onClick"];
const _hoisted_31 = {
  key: 1,
  class: "ckjd-mute"
};
const _hoisted_32 = { class: "ckjd-time" };
const _hoisted_33 = {
  key: 0,
  class: "ckjd-time"
};
const _hoisted_34 = {
  key: 1,
  class: "ckjd-mute"
};
const _hoisted_35 = {
  key: 1,
  class: "ckjd-mute"
};
const _hoisted_36 = { class: "ckjd-state is-empty" };
const _hoisted_37 = { class: "ckjd-state__icon" };
const _hoisted_38 = { class: "ckjd-state__title" };
const _hoisted_39 = { class: "ckjd-state__sub" };
const _hoisted_40 = { class: "ckjd-state__ops" };
const _hoisted_41 = { class: "ckjd-pager" };
const _hoisted_42 = { class: "ckjd-pager__info" };
const _hoisted_43 = { class: "ckjd-buckets" };
const _hoisted_44 = { class: "ckjd-buckets__head" };
const _hoisted_45 = { class: "ckjd-buckets__meta" };
const _hoisted_46 = {
  key: 0,
  class: "ckjd-buckets__skel is-loading"
};
const _hoisted_47 = {
  key: 1,
  class: "ckjd-state is-error is-inline"
};
const _hoisted_48 = {
  key: 2,
  class: "ckjd-buckets__list"
};
const _hoisted_49 = ["title", "onClick"];
const _hoisted_50 = { class: "ckjd-bucket__name" };
const _hoisted_51 = { class: "ckjd-bucket__bar" };
const _hoisted_52 = { class: "ckjd-bucket__val" };
const _hoisted_53 = { class: "ckjd-detail__head" };
const _hoisted_54 = { class: "ckjd-detail__meta" };
const _hoisted_55 = {
  key: 1,
  class: "ckjd-mute"
};
const _hoisted_56 = { class: "ckjd-detail__foot" };
const _hoisted_57 = {
  key: 1,
  class: "ckjd-state is-empty is-inline"
};
const _hoisted_58 = { class: "ckjd-dlg__body" };
const _hoisted_59 = {
  key: 1,
  class: "ckjd-dlg__none"
};
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, Search, Document, Clock, Warning, CircleCheck, CircleClose, FolderOpened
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
  orders: '/api/lc/data-service/kh_wdckjd_orders',
  metrics: '/api/lc/data-service/kh_wdckjd_metrics',
  windows: '/api/lc/data-service/kh_wdckjd_window_span',
  buckets: '/api/lc/data-service/kh_wdckjd_diff_bucket'
};
const WINDOWS = [
  { key: '7', label: '近 7 天' },
  { key: '30', label: '近 30 天' },
  { key: '90', label: '近 90 天' }
];
const LATE_STOPS = [0, 1, 3, 7];
const LATE_MARKS = { 0: '0', 1: '1', 3: '3', 7: '7' };
const STATUS_COLOR = {
  待提交: '#5B6B82',
  待审核: '#D98A1F',
  已受理: '#1B5FA8',
  已转出库单: '#2E9E5B',
  已撤销: '#B9C4D4'
};

const filters = reactive({ win: '30', keyword: '' });
const metrics = ref({});
const windowRows = ref([]);
const orders = ref([]);
const buckets = ref([]);
const total = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const lateMin = ref(0);
const sliderVal = ref(0);
const selectedId = ref('');
const timeoutOnly = ref(false);
const refreshing = ref(false);
const dlgOpen = ref(false);
const dlgRow = reactive({ outbound_no: '', outbound_id: '', order_status: '', pickup_type: '', plan_pick_time: '', actual_out_time: '' });
const urlHint = ref('');
const pendingApplyNo = ref('');
const loading = reactive({ orders: false, metrics: false, buckets: false, windows: false });
const errors = reactive({ orders: '', metrics: '', buckets: '', windows: '' });
const scroller = ref(null);
const sliderBox = ref(null);
const tableBox = ref(null);
const detailBox = ref(null);
const seq = { orders: 0, metrics: 0, buckets: 0, windows: 0 };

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
const outboundPath = computed(() => '/app/' + (appId || 'ympjdf') + '/dynamic/lc_outbound_order_ympjdf/form');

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

const windowLabel = computed(() => {
  const hit = WINDOWS.find((w) => w.key === String(filters.win));
  return hit ? hit.label : '近 30 天'
});
function windowCount(key) {
  const hit = windowRows.value.find((r) => String(r.key) === String(key));
  return hit ? num(hit.value) : 0
}
const totalNum = computed(() => num(metrics.value.window_cnt));
const avgDiffText = computed(() => {
  if (!num(metrics.value.transferred_cnt)) return '—（本窗口未转单）'
  const v = Number(metrics.value.avg_diff);
  if (isNaN(v)) return '—'
  return (v > 0 ? '晚 ' + v + ' 天' : v < 0 ? '提前 ' + Math.abs(v) + ' 天' : '当天')
});
const timeoutNote = computed(() => '超时 ' + num(metrics.value.timeout_cnt) + ' 单');
const kpiCards = computed(() => [
  { key: 'total', label: '本窗口申请', value: showNum(metrics.value.window_cnt), unit: '单', icon: Document, color: '#1B5FA8' },
  { key: 'pending', label: '待审核', value: showNum(metrics.value.pending_cnt), unit: '单', icon: Clock, color: '#D98A1F' },
  { key: 'timeout', label: '超时（>2 天待审核）', value: showNum(metrics.value.timeout_cnt), unit: '单', icon: Warning, color: '#C24B4B' },
  { key: 'transferred', label: '已转出库单', value: showNum(metrics.value.transferred_cnt), unit: '单', icon: CircleCheck, color: '#2E9E5B' }
]);
function showNum(v) {
  return v === undefined || v === null || v === '' ? '—' : String(v)
}
const selected = computed(() => orders.value.find((r) => r.id === selectedId.value) || null);
const emptyTitle = computed(() => (lateMin.value ? '阈值 ' + lateMin.value + ' 天以上没有迟到单' : '本窗口没有申请'));
const emptySub = computed(() => (lateMin.value
  ? '把阈值调低或归零可以看到准点与提前的行'
  : '可以切到近 90 天，或清空检索条件'));

function statusColor(row) {
  return STATUS_COLOR[row.status_name] || '#5B6B82'
}
function isTimeout(row) {
  return String(row.is_timeout) === '1'
}
function diffText(row) {
  const d = Number(row.diff_days);
  if (isNaN(d)) return '—'
  if (d > 0) return '晚 ' + d + ' 天'
  if (d < 0) return '提前 ' + Math.abs(d) + ' 天'
  return '当天'
}
function diffClass(row) {
  const d = Number(row.diff_days);
  if (isNaN(d) || d === 0) return 'is-even'
  return d > 0 ? 'is-late' : 'is-early'
}
function rowClass({ row }) {
  return row.id === selectedId.value ? 'is-current' : ''
}
function bucketPct(b) {
  const base = totalNum.value || 0;
  if (!base) return 0
  return Math.min(100, Math.round((num(b.value) / base) * 100))
}
function bucketColor(b) {
  return String(b.key) === '0' ? '#2E9E5B' : '#C24B4B'
}
function bucketStop(b) {
  const map = { 0: 0, '1-2': 1, '3-6': 3, '7+': 7 };
  return map[String(b.key)] !== undefined ? map[String(b.key)] : 0
}
function bucketOn(b) {
  return lateMin.value === bucketStop(b)
}
function snapStop(v) {
  const n = num(v);
  let hit = 0;
  for (let i = 0; i < LATE_STOPS.length; i += 1) {
    if (n >= LATE_STOPS[i]) hit = LATE_STOPS[i];
  }
  return hit
}

async function loadOrders() {
  const token = ++seq.orders;
  loading.orders = true;
  errors.orders = '';
  try {
    const body = {
      userId: operatorId,
      windowDays: String(filters.win),
      lateMin: String(lateMin.value),
      keyword: filters.keyword,
      timeoutOnly: timeoutOnly.value ? '1' : '',
      page: String(page.value),
      perPage: String(perPage.value)
    };
    const out = await callService(API.orders, body);
    if (token !== seq.orders) return
    orders.value = out.rows;
    total.value = out.total;
    if (out.rows.some((r) => r.id === pendingApplyNo.value)) {
      selectedId.value = pendingApplyNo.value;
      pendingApplyNo.value = '';
    } else if (!out.rows.some((r) => r.id === selectedId.value)) {
      selectedId.value = out.rows.length ? out.rows[0].id : '';
    }
    syncUrl();
  } catch (e) {
    if (token === seq.orders) {
      errors.orders = String(e && e.message ? e.message : e);
      orders.value = [];
      total.value = 0;
    }
  } finally {
    if (token === seq.orders) loading.orders = false;
  }
}

async function loadMetrics() {
  const token = ++seq.metrics;
  loading.metrics = true;
  errors.metrics = '';
  try {
    const out = await callService(API.metrics, {
      userId: operatorId,
      windowDays: String(filters.win),
      keyword: filters.keyword
    });
    if (token !== seq.metrics) return
    metrics.value = out.rows[0] || {};
  } catch (e) {
    if (token === seq.metrics) {
      metrics.value = {};
      errors.metrics = String(e && e.message ? e.message : e);
    }
  } finally {
    if (token === seq.metrics) loading.metrics = false;
  }
}

async function loadWindows() {
  const token = ++seq.windows;
  loading.windows = true;
  errors.windows = '';
  try {
    const out = await callService(API.windows, { userId: operatorId, page: '1', perPage: '10' });
    if (token !== seq.windows) return
    windowRows.value = out.rows;
  } catch (e) {
    if (token === seq.windows) {
      windowRows.value = [];
      errors.windows = String(e && e.message ? e.message : e);
    }
  } finally {
    if (token === seq.windows) loading.windows = false;
  }
}

async function loadBuckets() {
  const token = ++seq.buckets;
  loading.buckets = true;
  errors.buckets = '';
  try {
    const out = await callService(API.buckets, {
      userId: operatorId,
      windowDays: String(filters.win),
      keyword: filters.keyword,
      page: '1',
      perPage: '10'
    });
    if (token !== seq.buckets) return
    buckets.value = out.rows;
  } catch (e) {
    if (token === seq.buckets) {
      buckets.value = [];
      errors.buckets = String(e && e.message ? e.message : e);
    }
  } finally {
    if (token === seq.buckets) loading.buckets = false;
  }
}

function reloadByFilter() {
  page.value = 1;
  selectedId.value = '';
  loadMetrics();
  loadBuckets();
  loadOrders();
}
function pickWindow(key) {
  filters.win = String(key);
  reloadByFilter();
}
function onKeyword() {
  reloadByFilter();
}
function clearKeyword() {
  filters.keyword = '';
  reloadByFilter();
}
function onSlide(v) {
  const stop = snapStop(v);
  if (sliderVal.value !== stop) sliderVal.value = stop;
  if (lateMin.value === stop) {
    syncUrl();
    return
  }
  lateMin.value = stop;
  page.value = 1;
  selectedId.value = '';
  loadOrders();
}
function resetLate() {
  sliderVal.value = 0;
  lateMin.value = 0;
  page.value = 1;
  selectedId.value = '';
  loadOrders();
}
function pickBucket(b) {
  const stop = bucketStop(b);
  sliderVal.value = stop;
  lateMin.value = stop;
  page.value = 1;
  selectedId.value = '';
  loadOrders();
  nextTick(() => {
    if (tableBox.value && tableBox.value.scrollIntoView) tableBox.value.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
}
function toggleTimeout() {
  timeoutOnly.value = !timeoutOnly.value;
  page.value = 1;
  selectedId.value = '';
  loadOrders();
}
function pickRow(row) {
  if (!row || !row.id) return
  selectedId.value = row.id;
  syncUrl();
  nextTick(() => {
    if (detailBox.value && detailBox.value.scrollIntoView) {
      detailBox.value.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  });
}
function clearSel() {
  selectedId.value = '';
  syncUrl();
}
function onPage(p) {
  page.value = p;
  selectedId.value = '';
  loadOrders();
}
function openOutbound(row) {
  if (!row || !row.outbound_id) return
  dlgRow.outbound_no = row.outbound_no || '';
  dlgRow.outbound_id = row.outbound_id || '';
  dlgRow.order_status = row.order_status || '';
  dlgRow.pickup_type = row.pickup_type || '';
  dlgRow.plan_pick_time = row.plan_pick_time || '';
  dlgRow.actual_out_time = row.actual_out_time || '';
  dlgOpen.value = true;
}
function onDlgClosed() {
  dlgRow.outbound_id = '';
}
function onDlgSwitch() {
  dlgOpen.value = false;
  urlHint.value = '本页只读：出库单编辑请到出库单管理';
  setTimeout(() => { urlHint.value = ''; }, 4000);
}

function syncUrl() {
  try {
    const params = new URLSearchParams(location.search);
    params.set('win', String(filters.win));
    params.set('late', String(lateMin.value));
    if (selectedId.value) params.set('applyNo', selectedId.value);
    else params.delete('applyNo');
    const query = params.toString();
    const url = location.pathname + (query ? '?' + query : '') + location.hash;
    if (location.pathname.indexOf('/dynamic/') >= 0) history.replaceState(null, '', url);
  } catch (e) {
    urlHint.value = '地址栏状态未同步（不影响使用）';
  }
}
function restoreUrl() {
  try {
    const params = new URLSearchParams(location.search);
    const win = params.get('win');
    if (win && WINDOWS.some((w) => w.key === win)) filters.win = win;
    const late = params.get('late');
    if (late !== null && LATE_STOPS.indexOf(Number(late)) >= 0) {
      lateMin.value = Number(late);
      sliderVal.value = Number(late);
    }
    const applyNo = params.get('applyNo');
    if (applyNo) pendingApplyNo.value = applyNo;
  } catch (e) {
    urlHint.value = '地址栏参数读取失败（按默认窗口）';
  }
}

async function refreshAll() {
  refreshing.value = true;
  await Promise.all([loadWindows(), loadMetrics(), loadBuckets()]);
  await loadOrders();
  refreshing.value = false;
}

onMounted(() => {
  restoreUrl();
  loadWindows();
  loadMetrics();
  loadBuckets();
  loadOrders();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[8] || (_cache[8] = createElementVNode("h2", { class: "ckjd-head__title" }, "我的出库进度", -1)),
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "ckjd-head__scope" }, "我的出库申请", -1)),
          createElementVNode("span", _hoisted_5, "窗口 " + toDisplayString(windowLabel.value), 1),
          createElementVNode("span", _hoisted_6, "阈值 " + toDisplayString(lateMin.value ? '迟到 ≥' + lateMin.value + ' 天' : '全部'), 1)
        ]),
        _cache[12] || (_cache[12] = createElementVNode("p", { class: "ckjd-head__sub" }, "M20 申请 × M14/M17 实际 · 计划与实际双列对照 · 只读，不写任何业务表", -1)),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", null, "登录人 " + toDisplayString(unref(operatorName)), 1),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "ckjd-head__dot" }, null, -1)),
          createElementVNode("span", null, "数据截至 " + toDisplayString(metrics.value.stat_time || '—'), 1),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "ckjd-head__dot" }, null, -1)),
          createElementVNode("span", null, "本窗口 " + toDisplayString(metrics.value.window_cnt === '' || metrics.value.window_cnt === undefined ? '—' : metrics.value.window_cnt) + " 单", 1),
          (urlHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(urlHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", {
      ref_key: "scroller",
      ref: scroller,
      class: "ckjd-body"
    }, [
      createElementVNode("section", _hoisted_10, [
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
        createElementVNode("div", _hoisted_11, [
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "申请单号 / 转单号，回车检索",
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
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("清除筛选", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "ckjd-filter__hint" }, "按申请时间距今取窗；切窗清空选中并回第 1 页", -1))
      ]),
      createElementVNode("section", _hoisted_12, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("article", {
            key: k.key,
            class: "ckjd-kpi__card",
            style: normalizeStyle({ '--k-color': k.color })
          }, [
            createElementVNode("span", _hoisted_13, [
              (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
            ]),
            createElementVNode("div", _hoisted_14, [
              createElementVNode("span", _hoisted_15, toDisplayString(k.label), 1),
              createElementVNode("div", _hoisted_16, [
                createElementVNode("b", _hoisted_17, toDisplayString(k.value), 1),
                createElementVNode("em", _hoisted_18, toDisplayString(k.unit), 1)
              ])
            ]),
            (k.key === 'timeout')
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: normalizeClass(["ckjd-kpi__act", { 'is-on': timeoutOnly.value }]),
                  onClick: toggleTimeout
                }, toDisplayString(timeoutOnly.value ? '取消只看超时' : '只看超时'), 3))
              : createCommentVNode("", true)
          ], 4))
        }), 128)),
        (loading.metrics)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("span", {
                  key: i,
                  class: "ckjd-skel"
                })
              }), 64))
            ]))
          : (openBlock(), createElementBlock("p", _hoisted_20, [
              _cache[16] || (_cache[16] = createElementVNode("i", { class: "ckjd-kpi__dot" }, null, -1)),
              createTextVNode(" 超时 ⊂ 待审核（申请距今 > 2 天），四数不求和 · 平均差异 " + toDisplayString(avgDiffText.value) + " · " + toDisplayString(timeoutNote.value), 1)
            ]))
      ]),
      createElementVNode("section", {
        ref_key: "sliderBox",
        ref: sliderBox,
        class: "ckjd-slider"
      }, [
        createElementVNode("div", _hoisted_21, [
          _cache[18] || (_cache[18] = createElementVNode("h3", { class: "ckjd-slider__title" }, "延误阈值", -1)),
          createElementVNode("span", _hoisted_22, toDisplayString(lateMin.value ? '迟到 ≥ ' + lateMin.value + ' 天' : '全部（含准点）'), 1),
          createElementVNode("span", _hoisted_23, "命中 " + toDisplayString(total.value) + " 单" + toDisplayString(lateMin.value ? ' · 阈值调高只减不增' : ''), 1),
          (lateMin.value)
            ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                size: "small",
                text: "",
                onClick: resetLate
              }, {
                default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                  createTextVNode("归零", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        createVNode(_component_el_slider, {
          modelValue: sliderVal.value,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((sliderVal).value = $event)),
          min: 0,
          max: 7,
          step: 1,
          "show-stops": "",
          marks: LATE_MARKS,
          "show-tooltip": false,
          onChange: onSlide
        }, null, 8, ["modelValue"]),
        _cache[19] || (_cache[19] = createElementVNode("p", { class: "ckjd-slider__hint" }, "刻度 0 / 1 / 3 / 7 天；松手吸附到最近刻度，按「实际出库−计划提货」的天数筛行", -1))
      ], 512),
      createElementVNode("section", {
        ref_key: "tableBox",
        ref: tableBox,
        class: "ckjd-table"
      }, [
        _cache[26] || (_cache[26] = createStaticVNode("<div class=\"ckjd-table__head\" data-v-4a593021><h3 class=\"ckjd-table__title\" data-v-4a593021>计划与实际对照</h3><span class=\"ckjd-table__meta\" data-v-4a593021>左申请 M20 · 右实际 M14/M17 只读 · 差异=实际−计划</span><span class=\"ckjd-table__legend\" data-v-4a593021><i class=\"ckjd-dot is-late\" data-v-4a593021></i>迟到<i class=\"ckjd-dot is-early\" data-v-4a593021></i>提前<i class=\"ckjd-dot is-none\" data-v-4a593021></i>未转单</span></div>", 1)),
        (errors.orders)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [
              createElementVNode("i", _hoisted_25, [
                createVNode(unref(CircleClose))
              ]),
              _cache[21] || (_cache[21] = createElementVNode("p", { class: "ckjd-state__title" }, "对照表加载失败", -1)),
              createElementVNode("p", _hoisted_26, toDisplayString(errors.orders), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadOrders
              }, {
                default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: orders.value,
                "row-key": "id",
                size: "small",
                "highlight-current-row": "",
                "row-class-name": rowClass,
                class: "ckjd-table__grid",
                onRowClick: pickRow
              }, {
                empty: withCtx(() => [
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("i", _hoisted_37, [
                      createVNode(unref(FolderOpened))
                    ]),
                    createElementVNode("p", _hoisted_38, toDisplayString(emptyTitle.value), 1),
                    createElementVNode("p", _hoisted_39, toDisplayString(emptySub.value), 1),
                    createElementVNode("div", _hoisted_40, [
                      (lateMin.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            size: "small",
                            onClick: resetLate
                          }, {
                            default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                              createTextVNode("阈值归零", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true),
                      (filters.keyword)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            size: "small",
                            onClick: clearKeyword
                          }, {
                            default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                              createTextVNode("清除筛选", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true),
                      (String(filters.win) !== '90')
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 2,
                            size: "small",
                            type: "primary",
                            onClick: _cache[4] || (_cache[4] = $event => (pickWindow('90')))
                          }, {
                            default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                              createTextVNode("切到近 90 天", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true)
                    ])
                  ])
                ]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "申请单号 / 状态",
                    "min-width": "176"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_27, toDisplayString(row.apply_no), 1),
                      createElementVNode("em", {
                        class: "ckjd-tag",
                        style: normalizeStyle({ color: statusColor(row), borderColor: statusColor(row) })
                      }, toDisplayString(row.status_name), 5),
                      (isTimeout(row))
                        ? (openBlock(), createElementBlock("em", _hoisted_28, "超时"))
                        : createCommentVNode("", true)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "提货方式",
                    prop: "pickup_type",
                    width: "96"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "计划提货",
                    width: "128"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_29, toDisplayString(row.plan_pick_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "转单号",
                    width: "136"
                  }, {
                    default: withCtx(({ row }) => [
                      (row.has_outbound)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "ckjd-link",
                            title: '出库单 ' + row.outbound_no + '（只读）',
                            onClick: withModifiers($event => (openOutbound(row)), ["stop"])
                          }, toDisplayString(row.outbound_no), 9, _hoisted_30))
                        : (openBlock(), createElementBlock("span", _hoisted_31, "未转单"))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "出库时间",
                    width: "128"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_32, toDisplayString(row.actual_out_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "签收时间",
                    width: "128"
                  }, {
                    default: withCtx(({ row }) => [
                      (row.sign_time)
                        ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(row.sign_time), 1))
                        : (openBlock(), createElementBlock("span", _hoisted_34, "未签收"))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "差异",
                    width: "98"
                  }, {
                    default: withCtx(({ row }) => [
                      (row.has_outbound)
                        ? (openBlock(), createElementBlock("span", {
                            key: 0,
                            class: normalizeClass(["ckjd-diff", diffClass(row)])
                          }, toDisplayString(diffText(row)), 3))
                        : (openBlock(), createElementBlock("span", _hoisted_35, "—"))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "",
                    width: "60",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        size: "small",
                        text: "",
                        onClick: withModifiers($event => (pickRow(row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                          createTextVNode("看对照", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loading.orders]
              ]),
              createElementVNode("div", _hoisted_41, [
                createElementVNode("span", _hoisted_42, "第 " + toDisplayString(page.value) + " 页 · 每页 " + toDisplayString(perPage.value) + " 条 · 共 " + toDisplayString(total.value) + " 条", 1),
                createVNode(_component_el_pagination, {
                  small: "",
                  layout: "total, prev, pager, next",
                  total: total.value,
                  "page-size": perPage.value,
                  "current-page": page.value,
                  onCurrentChange: onPage
                }, null, 8, ["total", "page-size", "current-page"])
              ])
            ], 64))
      ], 512),
      createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          _cache[27] || (_cache[27] = createElementVNode("h3", { class: "ckjd-buckets__title" }, "偏差档位分布", -1)),
          createElementVNode("span", _hoisted_45, "点档位把阈值设到该档下限 · 四档合计=窗口内 " + toDisplayString(metrics.value.window_cnt || 0) + " 单", 1)
        ]),
        (loading.buckets)
          ? (openBlock(), createElementBlock("div", _hoisted_46, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("span", {
                  key: i,
                  class: "ckjd-skel"
                })
              }), 64))
            ]))
          : (errors.buckets)
            ? (openBlock(), createElementBlock("div", _hoisted_47, [
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "ckjd-state__title" }, "档位统计失败", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadBuckets
                }, {
                  default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_48, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(buckets.value, (b) => {
                  return (openBlock(), createElementBlock("button", {
                    key: b.key,
                    type: "button",
                    class: normalizeClass(["ckjd-bucket", { 'is-on': bucketOn(b) }]),
                    title: '阈值设为 ' + bucketStop(b) + ' 天',
                    onClick: $event => (pickBucket(b))
                  }, [
                    createElementVNode("span", _hoisted_50, toDisplayString(b.name), 1),
                    createElementVNode("span", _hoisted_51, [
                      createVNode(_component_el_progress, {
                        percentage: bucketPct(b),
                        "stroke-width": 10,
                        "show-text": false,
                        color: bucketColor(b)
                      }, null, 8, ["percentage", "color"])
                    ]),
                    createElementVNode("b", _hoisted_52, toDisplayString(b.value), 1)
                  ], 10, _hoisted_49))
                }), 128))
              ]))
      ]),
      createElementVNode("section", {
        ref_key: "detailBox",
        ref: detailBox,
        class: normalizeClass(["ckjd-detail", { 'is-open': !!selected.value }])
      }, [
        createElementVNode("div", _hoisted_53, [
          _cache[31] || (_cache[31] = createElementVNode("h3", { class: "ckjd-detail__title" }, "对照行详情", -1)),
          createElementVNode("span", _hoisted_54, toDisplayString(selected.value ? selected.value.apply_no + ' · ' + selected.value.status_name : '点任一行看差异构成'), 1),
          (selected.value)
            ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                size: "small",
                text: "",
                onClick: clearSel
              }, {
                default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                  createTextVNode("收起", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        (selected.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_descriptions, {
                column: 3,
                size: "small",
                border: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selected.value.apply_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "提货方式" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selected.value.pickup_type || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "计划提货" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selected.value.plan_pick_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "实际出库" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selected.value.actual_out_time || '尚未转出库单'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "签收时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selected.value.sign_time || (selected.value.has_outbound ? '未签收' : '未转单')), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "差异构成" }, {
                    default: withCtx(() => [
                      (selected.value.has_outbound)
                        ? (openBlock(), createElementBlock("span", {
                            key: 0,
                            class: normalizeClass(["ckjd-diff", diffClass(selected.value)])
                          }, toDisplayString(diffText(selected.value)), 3))
                        : (openBlock(), createElementBlock("span", _hoisted_55, "—"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("div", _hoisted_56, [
                _cache[33] || (_cache[33] = createElementVNode("span", { class: "ckjd-detail__note" }, " 差异＝实际出库−计划提货（天）；签收时间经 M14→M15 明细→M17 关系链取最早一次；无链显「未签收」。 ", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  disabled: !selected.value.has_outbound,
                  title: selected.value.has_outbound ? '' : '未转出库单',
                  onClick: _cache[5] || (_cache[5] = $event => (openOutbound(selected.value)))
                }, {
                  default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                    createTextVNode("查看出库单", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "title"])
              ])
            ], 64))
          : (openBlock(), createElementBlock("div", _hoisted_57, [...(_cache[34] || (_cache[34] = [
              createElementVNode("p", { class: "ckjd-state__title" }, "尚未选中行", -1),
              createElementVNode("p", { class: "ckjd-state__sub" }, "点任一行看差异构成；收起后清掉 URL 中的 applyNo", -1)
            ]))]))
      ], 2)
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: dlgOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((dlgOpen).value = $event)),
      title: "出库单（只读）",
      width: "76%",
      top: "7vh",
      class: "ckjd-dlg",
      onClosed: onDlgClosed,
      onSwitchMode: onDlgSwitch
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[6] || (_cache[6] = $event => (dlgOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "出库单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlgRow.outbound_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "单据状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlgRow.order_status || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提货方式" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlgRow.pickup_type || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "计划提货" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlgRow.plan_pick_time || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "实际出库" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlgRow.actual_out_time || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "本页只读" }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("不改任何字段，出库执行走仓储作业页", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_58, [
          (dlgOpen.value && dlgRow.outbound_id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: outboundPath.value,
                mode: 'view',
                id: dlgRow.outbound_id
              }, null, 8, ["path", "id"]))
            : (openBlock(), createElementBlock("p", _hoisted_59, "该申请还没有转出库单，暂无出库单可看。"))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4a593021"]]);

export { Page, Page as default };
