const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, normalizeClass, Fragment, renderList, withDirectives, createBlock, withModifiers, resolveDynamicComponent, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};
const draggable = window.vuedraggable || window.draggable;

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bocz",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "bocz-head" };
const _hoisted_3 = { class: "bocz-head__main" };
const _hoisted_4 = { class: "bocz-chips" };
const _hoisted_5 = { class: "chip" };
const _hoisted_6 = { class: "chip is-mute" };
const _hoisted_7 = {
  key: 0,
  class: "chip is-active"
};
const _hoisted_8 = {
  key: 1,
  class: "chip is-save"
};
const _hoisted_9 = { class: "bocz-head__ops" };
const _hoisted_10 = { class: "bocz-head__user" };
const _hoisted_11 = { class: "bocz-kpi" };
const _hoisted_12 = { class: "kpi__num" };
const _hoisted_13 = { class: "kpi kpi--plain" };
const _hoisted_14 = { class: "kpi__num" };
const _hoisted_15 = { class: "kpi kpi--plain" };
const _hoisted_16 = { class: "kpi__num" };
const _hoisted_17 = { class: "kpi kpi--plain" };
const _hoisted_18 = { class: "kpi__num" };
const _hoisted_19 = { class: "kpi kpi--plain" };
const _hoisted_20 = { class: "kpi__num" };
const _hoisted_21 = { class: "kpi__num is-short" };
const _hoisted_22 = { class: "kpi kpi--plain" };
const _hoisted_23 = { class: "kpi__num is-draft" };
const _hoisted_24 = { class: "bocz-body" };
const _hoisted_25 = { class: "bocz-left__filter" };
const _hoisted_26 = { class: "bocz-left__list" };
const _hoisted_27 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_28 = {
  key: 0,
  class: "card-skel"
};
const _hoisted_29 = {
  key: 1,
  class: "blk-state is-empty"
};
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "ocard__top" };
const _hoisted_32 = { class: "ocard__no" };
const _hoisted_33 = { class: "ocard__mid" };
const _hoisted_34 = { class: "ocard__pickup" };
const _hoisted_35 = { class: "ocard__bot" };
const _hoisted_36 = { class: "ocard__time" };
const _hoisted_37 = { class: "ocard__sum" };
const _hoisted_38 = {
  key: 0,
  class: "ocard__draft"
};
const _hoisted_39 = { class: "bocz-left__pager" };
const _hoisted_40 = {
  key: 0,
  class: "blk-state is-empty bocz-right__empty"
};
const _hoisted_41 = { class: "ohead" };
const _hoisted_42 = { class: "ohead__main" };
const _hoisted_43 = { class: "ohead__line" };
const _hoisted_44 = { class: "ohead__no" };
const _hoisted_45 = { class: "tag is-mute" };
const _hoisted_46 = { class: "ohead__meta" };
const _hoisted_47 = { class: "ohead__ops" };
const _hoisted_48 = { class: "lane" };
const _hoisted_49 = {
  key: 0,
  class: "blk-state blk-state--slim"
};
const _hoisted_50 = {
  key: 1,
  class: "lane__skel"
};
const _hoisted_51 = {
  key: 2,
  class: "blk-state is-empty blk-state--slim"
};
const _hoisted_52 = { class: "detail" };
const _hoisted_53 = { class: "detail__head" };
const _hoisted_54 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_55 = { class: "wave" };
const _hoisted_56 = { class: "wave__head" };
const _hoisted_57 = { class: "wave__hint" };
const _hoisted_58 = { class: "wave__body" };
const _hoisted_59 = { class: "wave__poolhead" };
const _hoisted_60 = { class: "wcard" };
const _hoisted_61 = { class: "wcard__sku" };
const _hoisted_62 = { class: "wcard__loc" };
const _hoisted_63 = { class: "wcard__qty" };
const _hoisted_64 = {
  key: 0,
  class: "wave__poolhint"
};
const _hoisted_65 = { class: "wave__slothead" };
const _hoisted_66 = { class: "wave__slotno" };
const _hoisted_67 = { class: "wave__lane" };
const _hoisted_68 = { class: "wave__cnt" };
const _hoisted_69 = { class: "wcard is-slot" };
const _hoisted_70 = { class: "wcard__sku" };
const _hoisted_71 = { class: "wcard__loc" };
const _hoisted_72 = { class: "wcard__qty" };
const _hoisted_73 = {
  key: 0,
  class: "wave__drophint"
};
const _hoisted_74 = { class: "wave__bar" };
const _hoisted_75 = { class: "wave__stat" };
const _hoisted_76 = {
  key: 0,
  class: "wave__block"
};
const _hoisted_77 = { class: "wave__ops" };
const _hoisted_78 = {
  key: 0,
  class: "result"
};
const _hoisted_79 = {
  key: 0,
  class: "result__fail"
};
const BASE = '/api/lc/data-service/';
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, CircleCheck, CircleClose, DocumentRemove, Tickets, Loading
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
  orders: '/api/lc/data-service/ck_boci_cz_orders',
  items: '/api/lc/data-service/ck_boci_cz_items',
  draft: '/api/lc/data-service/ck_boci_cz_draft',
  summary: '/api/lc/data-service/ck_boci_cz_summary',
  lane: '/api/lc/data-service/ck_boci_cz_lane_stat',
  options: '/api/lc/data-service/ck_boci_cz_options'
};
const WRITE = {
  item: 'ck_boci_cz_item_write',
  draft: 'ck_boci_cz_draft_save',
  submit: 'ck_boci_cz_submit'
};
const WAVE_LANES = ['段1', '段2', '段3', '段4'];
const LANE_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8'];

const router = (() => {
  try {
    return useRouter()
  } catch (e) {
    return null
  }
})();

const operatorName = (() => {
  try {
    const store = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (store && (store.userInfo || store.info)) || {};
    return info.nickName || info.userName || info.username || '当前用户'
  } catch (e) {
    return '当前用户'
  }
})();

const filters = reactive({ status: '待拣', win: '', kw: '' });
const orders = ref([]);
const orderTotal = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const selected = ref(null);
const items = ref([]);
const pool = ref([]);
const waves = ref(WAVE_LANES.map((lane, i) => ({ slot: i + 1, lane: lane, items: [] })));
const laneRows = ref([]);
const kpi = reactive({
  pending_cnt: 0, plan_sum: 0, picked_sum: 0, short_rows: 0,
  draft_orders: 0, audited_cnt: 0, picking_cnt: 0
});
const dict = reactive({ orderStatus: [], itemStatus: [], shortReason: [], owner: [] });
const dataTime = ref('');
const refreshing = ref(false);
const saving = ref(false);
const submitting = ref(false);
const jumping = ref(false);
const shortFirst = ref(false);
const dirty = ref(false);
const draftTip = ref('');
const waveSavedAt = ref('');
const draftVer = ref(0);
const confirmOpen = ref(false);
const resultOpen = ref(false);
const result = ref(null);
const laneEl = ref(null);
const leftEl = ref(null);
const rightEl = ref(null);
const loading = reactive({ orders: false, items: false, lane: false });
const errors = reactive({ orders: '', items: '', lane: '' });
const seq = { orders: 0, detail: 0 };
let laneChart = null;
let resizeObserver = null;
let kwTimer = null;
let draftTimer = null;

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function totalOf(data, fallback) {
  if (data && data.total !== undefined && data.total !== null) return Number(data.total)
  return fallback
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data || {}
}
async function callWrite(key, payload) {
  const res = await request({ url: BASE + WRITE[key], method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '写库失败')
  return res.data || {}
}
function stamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function statusClass(name) {
  if (name === '拣货中') return 'st-picking'
  if (name === '已复核') return 'st-done'
  if (name === '已审核') return 'st-audited'
  if (name === '已出库') return 'st-done'
  if (name === '已作废') return 'st-block'
  return 'st-wait'
}
function itemStatusClass(row) {
  if (row.previewStatus === '短拣') return 'st-short'
  if (row.previewStatus === '已复核') return 'st-done'
  if (row.previewStatus === '已拣货') return 'st-done'
  return 'st-wait'
}

const reasonOptions = computed(() => dict.shortReason);
const orderPlanSum = computed(() => items.value.reduce((s, r) => s + num(r.plan_qty), 0));
const orderShortSum = computed(() => items.value.reduce((s, r) => s + num(r.editShort), 0));
const shortRows = computed(() => items.value.filter((r) => num(r.editShort) > 0));
const usedWaveCount = computed(() => waves.value.filter((w) => w.items.length).length);
const nextOrder = computed(() => {
  if (!selected.value) return null
  const idx = orders.value.findIndex((r) => r.id === selected.value.id);
  return idx >= 0 && idx + 1 < orders.value.length ? orders.value[idx + 1] : null
});
const blockReason = computed(() => {
  if (!items.value.length) return '该单没有明细行，无法提交'
  const miss = items.value.filter((r) => num(r.editShort) > 0 && !r.editReason);
  if (miss.length) return '有 ' + miss.length + ' 行短拣未选原因'
  const over = items.value.filter((r) => num(r.editPicked) > num(r.plan_qty));
  if (over.length) return '有 ' + over.length + ' 行实拣超过应发'
  return ''
});
const tableRows = computed(() => {
  const base = items.value.slice();
  if (shortFirst.value) {
    base.sort((a, b) => num(b.editShort) - num(a.editShort) || String(a.pick_location).localeCompare(String(b.pick_location)));
  }
  return base
});
const hasFilter = computed(() => filters.status !== '待拣' || filters.win !== '' || !!filters.kw);

async function loadOptions() {
  try {
    const data = await callService(API.options);
    const rows = rowsOf(data);
    const put = (k, list) => { dict[k] = list; };
    put('orderStatus', rows.filter((r) => r.kind === 'order_status'));
    put('itemStatus', rows.filter((r) => r.kind === 'item_status'));
    put('shortReason', rows.filter((r) => r.kind === 'short_reason'));
    put('owner', rows.filter((r) => r.kind === 'owner'));
  } catch (e) {
    dict.shortReason = [];
  }
}

async function loadSummary() {
  try {
    const data = await callService(API.summary, {
      status: filters.status, win: filters.win, kw: filters.kw
    });
    const row = rowsOf(data)[0] || {};
    kpi.pending_cnt = num(row.pending_cnt);
    kpi.plan_sum = num(row.plan_sum);
    kpi.picked_sum = num(row.picked_sum);
    kpi.short_rows = num(row.short_rows);
    kpi.draft_orders = num(row.draft_orders);
    kpi.audited_cnt = num(row.audited_cnt);
    kpi.picking_cnt = num(row.picking_cnt);
  } catch (e) {
    kpi.pending_cnt = 0;
  }
}

async function loadOrders(reset) {
  const token = ++seq.orders;
  if (reset) page.value = 1;
  loading.orders = true;
  errors.orders = '';
  try {
    const data = await callService(API.orders, {
      status: filters.status, win: filters.win, kw: filters.kw,
      page: page.value, perPage: perPage.value
    });
    if (token !== seq.orders) return
    const rows = rowsOf(data);
    orders.value = rows;
    orderTotal.value = totalOf(data, rows.length);
    dataTime.value = stamp();
    if (!rows.length) {
      selected.value = null;
      items.value = [];
      pool.value = [];
      lanesReset();
      return
    }
    const keep = selected.value ? rows.find((r) => r.id === selected.value.id) : null;
    const target = keep || rows[0];
    await selectOrder(target);
  } catch (e) {
    if (token === seq.orders) errors.orders = e.message || '加载失败';
  } finally {
    if (token === seq.orders) loading.orders = false;
  }
}

function lanesReset() {
  waves.value = WAVE_LANES.map((lane, i) => ({ slot: i + 1, lane: lane, items: [] }));
}

function decorate(item) {
  const picked = item.picked_qty === null || item.picked_qty === undefined ? num(item.plan_qty) : num(item.picked_qty);
  const short = Math.max(num(item.plan_qty) - picked, 0);
  const locked = item.item_status_name === '已复核';
  return Object.assign({}, item, {
    editPicked: picked,
    editShort: short,
    editReason: item.short_reason || '',
    locked: locked,
    previewStatus: locked ? '已复核' : (short > 0 ? '短拣' : (num(item.item_status) ? '已拣货' : '待拣货'))
  })
}

async function selectOrder(row) {
  const token = ++seq.detail;
  selected.value = row;
  items.value = [];
  pool.value = [];
  lanesReset();
  laneRows.value = [];
  draftTip.value = '';
  draftVer.value = 0;
  waveSavedAt.value = '';
  dirty.value = false;
  await loadDetail(row, token);
}

async function loadDetail(row, token) {
  if (!row) return
  const mine = token || ++seq.detail;
  loading.items = true;
  loading.lane = true;
  errors.items = '';
  errors.lane = '';
  try {
    const data = await callService(API.items, { orderId: row.id });
    if (mine !== seq.detail) return
    items.value = rowsOf(data).map(decorate);
  } catch (e) {
    if (mine === seq.detail) errors.items = e.message || '加载失败';
  } finally {
    if (mine === seq.detail) loading.items = false;
  }
  try {
    const data = await callService(API.draft, { orderId: row.id });
    if (mine === seq.detail) applyDraft(rowsOf(data)[0] || {});
  } catch (e) {
    if (mine === seq.detail) applyDraft({});
  }
  await loadLane(row, mine);
}

function applyDraft(draftRow) {
  const raw = draftRow && draftRow.graph_json ? draftRow.graph_json : '';
  if (!raw) {
    lanesReset();
    pool.value = items.value.filter((r) => !r.locked).slice();
    draftTip.value = items.value.length ? '草稿为空' : '';
    return
  }
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    parsed = null;
  }
  if (!parsed || !Array.isArray(parsed.slots)) {
    lanesReset();
    pool.value = items.value.slice();
    draftTip.value = '草稿已损坏，已按空波次';
    return
  }
  const byId = {};
  items.value.forEach((r) => { byId[String(r.id)] = r; });
  const used = {};
  const nextWaves = WAVE_LANES.map((lane, i) => {
    const hit = parsed.slots.find((s) => Number(s.slot) === i + 1);
    const list = [];
    if (hit && Array.isArray(hit.items)) {
      hit.items.forEach((id) => {
        const obj = byId[String(id)];
        if (obj && !used[obj.id]) {
          used[obj.id] = 1;
          list.push(obj);
        }
      });
    }
    return { slot: i + 1, lane: (hit && hit.lane) || lane, items: list }
  });
  waves.value = nextWaves;
  pool.value = items.value.filter((r) => !used[r.id]);
  draftVer.value = num(parsed.ver);
  waveSavedAt.value = parsed.savedAt || '';
  draftTip.value = '草稿 v' + draftVer.value;
}

async function loadLane(row, token) {
  const mine = token || seq.detail;
  loading.lane = true;
  errors.lane = '';
  try {
    const data = await callService(API.lane, { orderId: (row || selected.value || {}).id });
    if (mine !== seq.detail) return
    laneRows.value = rowsOf(data);
    await nextTick();
    renderLane();
  } catch (e) {
    if (mine === seq.detail) errors.lane = e.message || '加载失败';
  } finally {
    if (mine === seq.detail) loading.lane = false;
  }
}

function renderLane() {
  if (!laneEl.value || !laneRows.value.length) return
  if (!laneChart) laneChart = echarts.init(laneEl.value);
  const lanes = laneRows.value.map((r) => r.lane);
  laneChart.setOption({
    grid: { left: 54, right: 24, top: 8, bottom: 20 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: '#5B6B82' } },
    yAxis: { type: 'category', data: lanes, axisTick: { show: false }, axisLabel: { color: '#0B2A52' } },
    series: [{
      type: 'bar',
      barWidth: 14,
      data: laneRows.value.map((r, i) => ({
        value: num(r.row_cnt),
        name: r.lane,
        itemStyle: { color: LANE_COLORS[i % LANE_COLORS.length], borderRadius: [0, 7, 7, 0] }
      })),
      label: { show: true, position: 'right', color: '#0B2A52', formatter: '{c} 行' }
    }]
  });
  laneChart.off('click');
  laneChart.on('click', (p) => {
    const lane = p.name;
    if (lane) addLaneToWave(lane);
  });
}

function onFilterChange() {
  seq.detail++;
  loadSummary();
  loadOrders(true);
}
function onKeywordInput() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => { loadSummary(); loadOrders(true); }, 300);
}
function onPageChange() {
  loadOrders(false);
}
function resetFilter() {
  filters.status = '待拣';
  filters.win = '';
  filters.kw = '';
  loadSummary();
  loadOrders(true);
}
function focusLeft() {
  if (leftEl.value) leftEl.value.scrollTop = 0;
}
function onShortFirstChange() {
  if (num(kpi.short_rows) > 0) shortFirst.value = true;
}
function toggleShortFirst() {
  if (!num(kpi.short_rows)) {
    ElMessage.info('本筛选下没有短拣行');
    return
  }
  shortFirst.value = !shortFirst.value;
}
function sortByShort() {
  shortFirst.value = true;
  ElMessage.success('已按短拣量降序置顶');
}
function addToWave(row) {
  if (row.locked) {
    ElMessage.warning('该行已复核，不能再改');
    return
  }
  const laneKey = laneOf(row.pick_location);
  let target = waves.value.find((w) => w.lane === laneKey) || waves.value[0];
  pool.value = pool.value.filter((x) => x.id !== row.id);
  waves.value.forEach((w) => { w.items = w.items.filter((x) => x.id !== row.id); });
  target.items.push(row);
  markDirty();
}
function laneOf(loc) {
  const txt = String(loc || '');
  const seg = txt.split('-').pop();
  const n = Number(seg);
  if (!n || isNaN(n)) return '段1'
  const idx = Math.min(Math.floor((n - 1) / 25) + 1, 4);
  return '段' + idx
}
function addLaneToWave(lane) {
  const rows = items.value.filter((r) => laneOf(r.pick_location) === lane && !r.locked);
  if (!rows.length) {
    ElMessage.info(lane + ' 没有可加入的行');
    return
  }
  const w = waves.value.find((x) => x.lane === lane) || waves.value[0];
  rows.forEach((r) => {
    if (!w.items.some((x) => x.id === r.id)) w.items.push(r);
    pool.value = pool.value.filter((x) => x.id !== r.id);
  });
  markDirty();
}
function fillAllWaves() {
  pool.value = items.value.filter((r) => !r.locked);
  lanesReset();
  waves.value.forEach((w) => { w.items = []; });
  items.value.filter((r) => !r.locked).forEach((r) => {
    const lane = laneOf(r.pick_location);
    const w = waves.value.find((x) => x.lane === lane) || waves.value[0];
    w.items.push(r);
    pool.value = pool.value.filter((x) => x.id !== r.id);
  });
  markDirty();
  ElMessage.success('已按库位段重排 4 个波次');
}
function clearWave(w) {
  w.items.forEach((r) => {
    if (!pool.value.some((x) => x.id === r.id)) pool.value.push(r);
  });
  w.items = [];
  markDirty();
}
function onDragEnd() {
  markDirty();
}
function markDirty() {
  dirty.value = true;
  draftTip.value = '草稿未保存';
  if (draftTimer) clearTimeout(draftTimer);
  draftTimer = setTimeout(() => { saveDraftNow(true); }, 800);
}

function onPickedChange(row, val) {
  const picked = val === null || val === undefined ? 0 : Number(val);
  if (picked > num(row.plan_qty)) {
    ElMessage.error('实拣不能超过应发 ' + row.plan_qty);
    row.editPicked = num(row.plan_qty);
    row.editShort = 0;
    return
  }
  row.editPicked = picked;
  row.editShort = Math.max(num(row.plan_qty) - picked, 0);
  if (row.editShort > 0) {
    row.previewStatus = '短拣';
  } else {
    row.editReason = '';
    row.previewStatus = '已拣货';
  }
  markDirty();
}
function onReasonChange(row, val) {
  row.editReason = val;
  if (num(row.editShort) > 0 && !val) {
    ElMessage.warning('短拣行必须选原因');
  }
  markDirty();
}
function onRowClick(row) {
  if (!row || row.locked) return
}

function draftPayload() {
  return {
    ver: draftVer.value + 1,
    orderId: selected.value ? selected.value.id : '',
    outboundNo: selected.value ? selected.value.outbound_no : '',
    slots: waves.value.map((w) => ({ slot: w.slot, lane: w.lane, items: w.items.map((r) => r.id) })),
    savedAt: stamp()
  }
}
async function saveDraftNow(silent) {
  if (!selected.value) return
  saving.value = true;
  try {
    const payload = draftPayload();
    await callWrite('draft', {
      orderId: selected.value.id,
      draftJson: JSON.stringify(payload),
      draftVer: String(payload.ver)
    });
    draftVer.value = payload.ver;
    waveSavedAt.value = payload.savedAt;
    dirty.value = false;
    draftTip.value = '草稿已保存 ' + payload.savedAt;
    const hit = orders.value.find((r) => r.id === selected.value.id);
    if (hit) hit.has_draft = 1;
    if (!silent) ElMessage.success('草稿已保存');
    await loadSummary();
  } catch (e) {
    if (!silent) ElMessage.error('草稿保存失败：' + (e.message || ''));
    draftTip.value = '草稿保存失败';
  } finally {
    saving.value = false;
  }
}

function askSubmit() {
  if (blockReason.value) {
    ElMessage.warning(blockReason.value);
    return
  }
  confirmOpen.value = true;
}
async function doSubmit() {
  if (!selected.value) return
  submitting.value = true;
  const done = [];
  const failed = [];
  try {
    for (let i = 0; i < items.value.length; i++) {
      const row = items.value[i];
      if (row.locked) {
        done.push(row.id);
        continue
      }
      try {
        await callWrite('item', {
          itemId: row.id,
          pickedQty: String(row.editPicked),
          shortReason: num(row.editShort) > 0 ? row.editReason : ''
        });
        done.push(row.id);
      } catch (e) {
        failed.push({ id: row.id, no: i + 1, sku: row.sku_code, msg: e.message || '写入失败' });
        break
      }
    }
    let newStatus = '';
    if (!failed.length) {
      const payload = draftPayload();
      await callWrite('submit', {
        orderId: selected.value.id,
        draftJson: JSON.stringify(payload)
      });
      draftVer.value = payload.ver;
      waveSavedAt.value = payload.savedAt;
      dirty.value = false;
      newStatus = await readBackStatus(selected.value.outbound_no);
    }
    result.value = {
      ok: !failed.length,
      written: done.length,
      shortRows: shortRows.value.length,
      statusName: newStatus,
      idem: '已写入 ' + done.length + ' 行；同单重复提交不重复写行',
      failed: failed
    };
    confirmOpen.value = false;
    resultOpen.value = true;
    await loadSummary();
    await loadOrders(false);
    if (!failed.length) ElMessage.success('提交完成：' + done.length + ' 行');
  } catch (e) {
    result.value = {
      ok: false, written: done.length, shortRows: shortRows.value.length,
      statusName: '', idem: '提交中断', failed: [{ id: '', no: done.length + 1, sku: '—', msg: e.message || '提交失败' }]
    };
    confirmOpen.value = false;
    resultOpen.value = true;
  } finally {
    submitting.value = false;
  }
}
async function readBackStatus(outboundNo) {
  try {
    const data = await callService(API.orders, { status: '', win: '', kw: outboundNo, page: 1, perPage: 20 });
    const hit = rowsOf(data).find((r) => r.outbound_no === outboundNo);
    return hit ? hit.status_name : ''
  } catch (e) {
    return ''
  }
}

async function goNextOrder() {
  const target = nextOrder.value;
  resultOpen.value = false;
  if (target) await selectOrder(target);
}

async function probeForm() {
  try {
    const res = await request({
      url: '/api/lowcode/page/registry',
      method: 'get',
      params: { route: '/dynamic/lc_outbound_order_ympjdf/form' }
    });
    return !!(res && res.code === 200 && res.data)
  } catch (e) {
    return false
  }
}
async function openOrderForm() {
  if (!selected.value) return
  jumping.value = true;
  try {
    const ok = await probeForm();
    if (!ok) {
      ElMessage.warning('出库单表单页暂不可达');
      return
    }
    if (router) {
      await router.push({ path: '/dynamic/lc_outbound_order_ympjdf/form', query: { id: selected.value.id, mode: 'view' } });
    } else {
      ElMessage.warning('当前宿主没有路由能力');
    }
  } catch (e) {
    ElMessage.warning('出库单表单页暂不可达');
  } finally {
    jumping.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadOptions();
    await loadSummary();
    await loadOrders(false);
    ElMessage.success('已刷新');
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (laneChart) laneChart.resize();
    });
    if (laneEl.value) resizeObserver.observe(laneEl.value);
  }
  await loadOptions();
  await loadSummary();
  await loadOrders(true);
});
onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect();
  if (laneChart) {
    laneChart.dispose();
    laneChart = null;
  }
  if (kwTimer) clearTimeout(kwTimer);
  if (draftTimer) clearTimeout(draftTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[12] || (_cache[12] = createElementVNode("div", { class: "bocz-head__titleline" }, [
          createElementVNode("h2", { class: "bocz-head__title" }, "拣货波次编排"),
          createElementVNode("span", { class: "bocz-head__badge" }, "A3 主从工作台 · 2 栏")
        ], -1)),
        _cache[13] || (_cache[13] = createElementVNode("p", { class: "bocz-head__sub" }, "左选待拣单 · 右排波次序位并回填实拣短拣 · 提交逐行写库", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "待拣池 " + toDisplayString(kpi.pending_cnt) + " 单", 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (selected.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(selected.value.outbound_no), 1))
            : createCommentVNode("", true),
          (draftTip.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(draftTip.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "bocz-refresh",
          type: "primary",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["kpi", { 'is-off': !kpi.pending_cnt }]),
        onClick: focusLeft
      }, [
        createElementVNode("span", _hoisted_12, toDisplayString(kpi.pending_cnt), 1),
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "kpi__label" }, "待拣单", -1))
      ], 2),
      _cache[22] || (_cache[22] = createElementVNode("span", { class: "kpi__sep" }, "=", -1)),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", _hoisted_14, toDisplayString(kpi.audited_cnt), 1),
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "kpi__label" }, "已审核", -1))
      ]),
      _cache[23] || (_cache[23] = createElementVNode("span", { class: "kpi__plus" }, "+", -1)),
      createElementVNode("div", _hoisted_15, [
        createElementVNode("span", _hoisted_16, toDisplayString(kpi.picking_cnt), 1),
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "kpi__label" }, "拣货中", -1))
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, toDisplayString(num(kpi.plan_sum)), 1),
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "kpi__label" }, "应发合计", -1))
      ]),
      createElementVNode("div", _hoisted_19, [
        createElementVNode("span", _hoisted_20, toDisplayString(num(kpi.picked_sum)), 1),
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "kpi__label" }, "已拣合计", -1))
      ]),
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["kpi", { 'is-off': !num(kpi.short_rows) }]),
        onClick: toggleShortFirst
      }, [
        createElementVNode("span", _hoisted_21, toDisplayString(num(kpi.short_rows)), 1),
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "kpi__label" }, "短拣行", -1))
      ], 2),
      createElementVNode("div", _hoisted_22, [
        createElementVNode("span", _hoisted_23, toDisplayString(num(kpi.draft_orders)), 1),
        _cache[21] || (_cache[21] = createElementVNode("span", { class: "kpi__label" }, "草稿覆盖", -1))
      ]),
      _cache[24] || (_cache[24] = createElementVNode("p", { class: "bocz-kpi__foot" }, "口径：待拣池 = 已审核 + 拣货中；应发/已拣取 M15 行合计，短拣行 = 应发 > 实拣的行数；草稿覆盖 = `graph_json` 非空的单数。", -1))
    ]),
    createElementVNode("div", _hoisted_24, [
      createElementVNode("aside", {
        class: "bocz-left",
        ref_key: "leftEl",
        ref: leftEl
      }, [
        createElementVNode("div", _hoisted_25, [
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "fl__label" }, "状态", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.status,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.status) = $event)),
            size: "small",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "待拣" }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("待拣池", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "已审核" }, {
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                  createTextVNode("已审核", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "拣货中" }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("拣货中", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "fl__label" }, "计划出库窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.win,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.win) = $event)),
            size: "small",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "" }, {
                default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                  createTextVNode("全部", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "7" }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                  createTextVNode("近 7 天", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "30" }, {
                default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                  createTextVNode("近 30 天", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: filters.kw,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.kw) = $event)),
            size: "small",
            class: "fl__kw",
            placeholder: "出库单号 / 货主",
            clearable: "",
            onInput: onKeywordInput
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            class: "bocz-clear",
            text: "",
            size: "small",
            disabled: !hasFilter.value,
            onClick: resetFilter
          }, {
            default: withCtx(() => [...(_cache[31] || (_cache[31] = [
              createTextVNode("清除筛选", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ]),
        createElementVNode("div", _hoisted_26, [
          (errors.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, "待拣单加载失败：" + toDisplayString(errors.orders), 1),
                createVNode(_component_el_button, {
                  text: "",
                  size: "small",
                  onClick: _cache[3] || (_cache[3] = $event => (loadOrders(true)))
                }, {
                  default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (loading.orders)
                  ? (openBlock(), createElementBlock("div", _hoisted_28, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                        return createElementVNode("div", {
                          key: 'sk-' + n,
                          class: "card-skel__item"
                        })
                      }), 64))
                    ]))
                  : (!orders.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_29, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(DocumentRemove))
                          ]),
                          _: 1
                        }),
                        _cache[36] || (_cache[36] = createElementVNode("span", null, "本筛选下没有待拣单", -1)),
                        createVNode(_component_el_button, {
                          text: "",
                          size: "small",
                          onClick: resetFilter
                        }, {
                          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (row) => {
                  return (openBlock(), createElementBlock("button", {
                    key: row.id,
                    type: "button",
                    class: normalizeClass(["ocard", { 'is-active': selected.value && selected.value.id === row.id }]),
                    onClick: $event => (selectOrder(row))
                  }, [
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", _hoisted_32, toDisplayString(row.outbound_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["tag", statusClass(row.status_name)])
                      }, toDisplayString(row.status_name), 3)
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      createElementVNode("span", null, toDisplayString(row.owner_name || '未填货主'), 1),
                      createElementVNode("span", _hoisted_34, toDisplayString(row.pickup_type || '—'), 1)
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      createElementVNode("span", _hoisted_36, toDisplayString(row.plan_out_time), 1),
                      createElementVNode("span", _hoisted_37, toDisplayString(row.item_cnt) + " 行 / 应发 " + toDisplayString(num(row.plan_sum)), 1)
                    ]),
                    (row.has_draft === '1' || row.has_draft === 1)
                      ? (openBlock(), createElementBlock("span", _hoisted_38, "有草稿"))
                      : createCommentVNode("", true)
                  ], 10, _hoisted_30))
                }), 128))
              ], 64))
        ]),
        createElementVNode("div", _hoisted_39, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            total: orderTotal.value,
            layout: "prev, pager, next, total",
            small: "",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ], 512),
      createElementVNode("section", {
        class: "bocz-right",
        ref_key: "rightEl",
        ref: rightEl
      }, [
        (!selected.value)
          ? (openBlock(), createElementBlock("div", _hoisted_40, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Tickets))
                ]),
                _: 1
              }),
              _cache[37] || (_cache[37] = createElementVNode("span", null, "请先在左侧选一张待拣单", -1))
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_41, [
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("div", _hoisted_43, [
                    createElementVNode("h3", _hoisted_44, toDisplayString(selected.value.outbound_no), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["tag", statusClass(selected.value.status_name)])
                    }, toDisplayString(selected.value.status_name), 3),
                    createElementVNode("span", _hoisted_45, toDisplayString(selected.value.pickup_type || '—'), 1)
                  ]),
                  createElementVNode("p", _hoisted_46, " 货主 " + toDisplayString(selected.value.owner_name || '—') + " · 计划出库 " + toDisplayString(selected.value.plan_out_time) + " · 明细 " + toDisplayString(items.value.length) + " 行 · 应发 " + toDisplayString(num(orderPlanSum.value)) + " · 短拣 " + toDisplayString(num(orderShortSum.value)), 1)
                ]),
                createElementVNode("div", _hoisted_47, [
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    loading: jumping.value,
                    onClick: openOrderForm
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("打开出库单", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode(_component_el_switch, {
                    modelValue: shortFirst.value,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((shortFirst).value = $event)),
                    size: "small",
                    "active-text": "短拣优先",
                    onChange: onShortFirstChange
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createElementVNode("div", _hoisted_48, [
                _cache[42] || (_cache[42] = createElementVNode("div", { class: "lane__head" }, [
                  createElementVNode("span", { class: "lane__title" }, "库位段分布"),
                  createElementVNode("span", { class: "lane__hint" }, "点段可把该段行一次性加入序位")
                ], -1)),
                (errors.lane)
                  ? (openBlock(), createElementBlock("div", _hoisted_49, [
                      _cache[40] || (_cache[40] = createElementVNode("span", null, "库位分布加载失败", -1)),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        onClick: loadLane
                      }, {
                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (loading.lane)
                    ? (openBlock(), createElementBlock("div", _hoisted_50))
                    : (!laneRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, [...(_cache[41] || (_cache[41] = [
                          createElementVNode("span", null, "本单没有可分布的明细行", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("div", {
                          key: 3,
                          ref_key: "laneEl",
                          ref: laneEl,
                          class: "lane__chart"
                        }, null, 512))
              ]),
              createElementVNode("div", _hoisted_52, [
                createElementVNode("div", _hoisted_53, [
                  _cache[44] || (_cache[44] = createElementVNode("span", { class: "detail__title" }, "拣货明细", -1)),
                  _cache[45] || (_cache[45] = createElementVNode("span", { class: "detail__hint" }, "实拣≤应发；短拣>0 必须选原因；行拖到右侧序位或点「加入波次」", -1)),
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    disabled: !items.value.length,
                    onClick: sortByShort
                  }, {
                    default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                      createTextVNode("按短拣量排序", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ]),
                (errors.items)
                  ? (openBlock(), createElementBlock("div", _hoisted_54, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", null, "明细加载失败：" + toDisplayString(errors.items), 1),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        onClick: _cache[6] || (_cache[6] = $event => (loadDetail(selected.value)))
                      }, {
                        default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : withDirectives((openBlock(), createBlock(_component_el_table, {
                      key: 1,
                      data: tableRows.value,
                      size: "small",
                      class: "detail__table",
                      height: "100%",
                      "empty-text": "该单暂无明细，先到出库明细生成页补行",
                      onRowClick: onRowClick
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "#",
                          width: "42"
                        }, {
                          default: withCtx(({ $index }) => [
                            createTextVNode(toDisplayString($index + 1), 1)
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
                          prop: "batch_no",
                          label: "批次",
                          width: "96"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "pick_location",
                          label: "拣货库位",
                          width: "104"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "plan_qty",
                          label: "应发",
                          width: "64",
                          align: "right"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "实拣",
                          width: "94"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_input_number, {
                              "model-value": row.editPicked,
                              min: 0,
                              max: Number(row.plan_qty),
                              step: 1,
                              size: "small",
                              "controls-position": "right",
                              disabled: row.locked,
                              onChange: (v) => onPickedChange(row, v)
                            }, null, 8, ["model-value", "max", "disabled", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "短拣",
                          width: "62",
                          align: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass({ 'is-short': row.editShort > 0 })
                            }, toDisplayString(row.editShort), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "短拣原因",
                          width: "126"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_select, {
                              "model-value": row.editReason,
                              size: "small",
                              placeholder: "选原因",
                              disabled: row.locked || row.editShort <= 0,
                              class: normalizeClass({ 'is-need': row.editShort > 0 && !row.editReason }),
                              onChange: (v) => onReasonChange(row, v)
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(reasonOptions.value, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["model-value", "disabled", "class", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "行状态",
                          width: "86"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass(["tag", itemStatusClass(row)])
                            }, toDisplayString(row.previewStatus), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "96",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              text: "",
                              size: "small",
                              disabled: row.locked,
                              onClick: withModifiers($event => (addToWave(row)), ["stop"])
                            }, {
                              default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                                createTextVNode("加入波次", -1)
                              ]))]),
                              _: 1
                            }, 8, ["disabled", "onClick"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])), [
                      [_directive_loading, loading.items]
                    ])
              ]),
              createElementVNode("div", _hoisted_55, [
                createElementVNode("div", _hoisted_56, [
                  _cache[48] || (_cache[48] = createElementVNode("span", { class: "wave__title" }, "波次序位", -1)),
                  createElementVNode("span", _hoisted_57, "拖卡片分组；松手即存草稿（" + toDisplayString(waveSavedAt.value || '未保存') + "）", 1)
                ]),
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("div", {
                    class: normalizeClass(["wave__pool", { 'is-empty': !pool.value.length }])
                  }, [
                    createElementVNode("div", _hoisted_59, [
                      createElementVNode("span", null, "待排序（" + toDisplayString(pool.value.length) + "）", 1),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        disabled: !pool.value.length,
                        onClick: fillAllWaves
                      }, {
                        default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                          createTextVNode("全部按段入位", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createVNode(unref(draggable), {
                      modelValue: pool.value,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((pool).value = $event)),
                      group: { name: 'ckwave' },
                      "item-key": "id",
                      class: "wave__cards",
                      animation: 160,
                      "ghost-class": "is-ghost",
                      onEnd: onDragEnd
                    }, {
                      item: withCtx(({ element }) => [
                        createElementVNode("div", _hoisted_60, [
                          createElementVNode("span", _hoisted_61, toDisplayString(element.sku_code), 1),
                          createElementVNode("span", _hoisted_62, toDisplayString(element.pick_location), 1),
                          createElementVNode("span", _hoisted_63, toDisplayString(element.editPicked) + "/" + toDisplayString(element.plan_qty), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    (!pool.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_64, "草稿为空——从明细表点「加入波次」或拖回来"))
                      : createCommentVNode("", true)
                  ], 2),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(waves.value, (w) => {
                    return (openBlock(), createBlock(unref(draggable), {
                      key: 'w-' + w.slot,
                      modelValue: w.items,
                      "onUpdate:modelValue": $event => ((w.items) = $event),
                      group: { name: 'ckwave' },
                      "item-key": "id",
                      class: normalizeClass(["wave__slot", { 'is-hot': w.items.length }]),
                      animation: 160,
                      "ghost-class": "is-ghost",
                      onEnd: onDragEnd
                    }, {
                      header: withCtx(() => [
                        createElementVNode("div", _hoisted_65, [
                          createElementVNode("span", _hoisted_66, "波次 " + toDisplayString(w.slot), 1),
                          createElementVNode("span", _hoisted_67, toDisplayString(w.lane), 1),
                          createElementVNode("span", _hoisted_68, toDisplayString(w.items.length) + " 行", 1),
                          createVNode(_component_el_button, {
                            text: "",
                            size: "small",
                            disabled: !w.items.length,
                            onClick: withModifiers($event => (clearWave(w)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                              createTextVNode("清空", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "onClick"])
                        ])
                      ]),
                      item: withCtx(({ element }) => [
                        createElementVNode("div", _hoisted_69, [
                          createElementVNode("span", _hoisted_70, toDisplayString(element.sku_code), 1),
                          createElementVNode("span", _hoisted_71, toDisplayString(element.pick_location), 1),
                          createElementVNode("span", _hoisted_72, toDisplayString(element.editPicked) + "/" + toDisplayString(element.plan_qty), 1)
                        ])
                      ]),
                      footer: withCtx(() => [
                        (!w.items.length)
                          ? (openBlock(), createElementBlock("div", _hoisted_73, "拖明细行到这里"))
                          : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1032, ["modelValue", "onUpdate:modelValue", "class"]))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_74, [
                  createElementVNode("div", _hoisted_75, [
                    createElementVNode("span", null, "待提交 " + toDisplayString(items.value.length) + " 行", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["wave__dot", { 'is-on': dirty.value }])
                    }, null, 2),
                    createElementVNode("span", null, toDisplayString(dirty.value ? '草稿未保存' : '草稿已保存 ' + (waveSavedAt.value || '')), 1),
                    (blockReason.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_76, toDisplayString(blockReason.value), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !selected.value,
                      loading: saving.value,
                      onClick: saveDraftNow
                    }, {
                      default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                        createTextVNode("保存草稿", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !items.value.length,
                      onClick: fillAllWaves
                    }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("重排", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      disabled: !!blockReason.value,
                      loading: submitting.value,
                      onClick: askSubmit
                    }, {
                      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                        createTextVNode(" 提交波次 ", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ])
                ])
              ])
            ], 64))
      ], 512)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((confirmOpen).value = $event)),
      title: "提交波次确认",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "bocz-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[8] || (_cache[8] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "出库单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? selected.value.outbound_no : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提交行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(items.value.length) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "短拣行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(shortRows.value.length) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "波次分段" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(usedWaveCount.value) + " 段", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提交后状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(shortRows.value.length ? '短拣行仍需复核，整单转「拣货中」' : '全部行已拣，整单转「已复核」'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[56] || (_cache[56] = createElementVNode("p", { class: "bocz-dialog__tip" }, "提交将逐行写入 M15 实拣/短拣/原因/行状态，并写 M14 单据状态；同单重复提交不会重复写行。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: resultOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((resultOpen).value = $event)),
      title: "提交结果",
      direction: "rtl",
      size: "480px",
      class: "bocz-drawer"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (resultOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          disabled: !nextOrder.value,
          onClick: goNextOrder
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("看下一张待拣单", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        (result.value)
          ? (openBlock(), createElementBlock("div", _hoisted_78, [
              createElementVNode("div", {
                class: normalizeClass(["result__head", result.value.ok ? 'is-ok' : 'is-fail'])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(result.value.ok ? unref(CircleCheck) : unref(CircleClose))))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(result.value.ok ? '提交完成' : '提交失败'), 1)
              ], 2),
              createVNode(_component_el_descriptions, {
                column: 1,
                size: "small",
                border: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "写入行数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.written) + " 行", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "短拣行数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.shortRows) + " 行", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "单据新状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.statusName || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "幂等提示" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.idem), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              (result.value.failed && result.value.failed.length)
                ? (openBlock(), createElementBlock("div", _hoisted_79, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(result.value.failed, (f) => {
                      return (openBlock(), createElementBlock("p", {
                        key: f.id
                      }, "第 " + toDisplayString(f.no) + " 行（" + toDisplayString(f.sku) + "）：" + toDisplayString(f.msg), 1))
                    }), 128))
                  ]))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0296ab1a"]]);

export { Page, Page as default };
