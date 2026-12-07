const { computed, ref, reactive, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, Fragment, renderList, normalizeClass, createBlock, resolveDynamicComponent, createCommentVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "yf-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "yf-head" };
const _hoisted_3 = { class: "yf-head__ops" };
const _hoisted_4 = { class: "yf-head__time" };
const _hoisted_5 = { class: "yf-body" };
const _hoisted_6 = { class: "yf-col yf-col--left" };
const _hoisted_7 = { class: "yf-col__head" };
const _hoisted_8 = { class: "yf-chips" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "yf-state is-loading"
};
const _hoisted_11 = {
  key: 1,
  class: "yf-state is-error"
};
const _hoisted_12 = {
  key: 2,
  class: "yf-state is-empty"
};
const _hoisted_13 = {
  key: 3,
  class: "yf-cards"
};
const _hoisted_14 = ["aria-selected", "onClick"];
const _hoisted_15 = { class: "yf-card__top" };
const _hoisted_16 = { class: "yf-card__no" };
const _hoisted_17 = { class: "yf-card__owner" };
const _hoisted_18 = { class: "yf-card__meta" };
const _hoisted_19 = { class: "yf-card__foot" };
const _hoisted_20 = {
  key: 0,
  class: "yf-card__flag is-done"
};
const _hoisted_21 = {
  key: 1,
  class: "yf-card__flag is-void"
};
const _hoisted_22 = {
  key: 2,
  class: "yf-card__flag"
};
const _hoisted_23 = { class: "yf-col__foot" };
const _hoisted_24 = { class: "yf-col yf-col--right" };
const _hoisted_25 = {
  key: 0,
  class: "yf-col__empty"
};
const _hoisted_26 = { class: "yf-col__head yf-order" };
const _hoisted_27 = { class: "yf-order__main" };
const _hoisted_28 = { class: "yf-order__line" };
const _hoisted_29 = { class: "yf-order__no" };
const _hoisted_30 = { class: "yf-tag is-plain" };
const _hoisted_31 = {
  key: 0,
  class: "yf-tag is-done"
};
const _hoisted_32 = {
  key: 1,
  class: "yf-tag is-void"
};
const _hoisted_33 = {
  key: 2,
  class: "yf-tag is-idle"
};
const _hoisted_34 = { class: "yf-order__meta" };
const _hoisted_35 = { class: "yf-order__ops" };
const _hoisted_36 = { class: "yf-work" };
const _hoisted_37 = { class: "yf-items" };
const _hoisted_38 = {
  key: 0,
  class: "yf-state is-loading"
};
const _hoisted_39 = {
  key: 1,
  class: "yf-state is-error"
};
const _hoisted_40 = {
  key: 2,
  class: "yf-state is-empty"
};
const _hoisted_41 = ["data-item"];
const _hoisted_42 = { class: "yf-batchbox__head" };
const _hoisted_43 = { class: "yf-batch__idx" };
const _hoisted_44 = { class: "yf-opt-avail" };
const _hoisted_45 = ["disabled", "onClick"];
const _hoisted_46 = { class: "yf-batchbox__ops" };
const _hoisted_47 = { class: "yf-batchbox__vol" };
const _hoisted_48 = {
  key: 0,
  class: "yf-batchbox__err"
};
const _hoisted_49 = ["onClick"];
const _hoisted_50 = {
  key: 0,
  class: "yf-ok"
};
const _hoisted_51 = {
  key: 1,
  class: "yf-err"
};
const _hoisted_52 = { class: "yf-zones" };
const _hoisted_53 = { class: "yf-zones__head" };
const _hoisted_54 = { class: "yf-zones__body" };
const _hoisted_55 = {
  key: 0,
  class: "yf-state is-loading"
};
const _hoisted_56 = {
  key: 1,
  class: "yf-state is-empty"
};
const _hoisted_57 = ["onClick"];
const _hoisted_58 = { class: "yf-zone__top" };
const _hoisted_59 = { class: "yf-zone__name" };
const _hoisted_60 = { class: "yf-zone__avail" };
const _hoisted_61 = { class: "yf-zone__foot" };
const _hoisted_62 = {
  key: 0,
  class: "yf-zone__over"
};
const _hoisted_63 = { class: "yf-preview" };
const _hoisted_64 = { class: "yf-modal__hint" };
const BASE = '/api/lc/data-service/';
const pageSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Search, Tickets, Box, CircleCheck, CircleClose, Warning, Clock, View, Delete, Plus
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


/* 读服务：字面量 URL 供服务探针识别；写服务用 BASE 拼接，避免把写口当成分页查询探测 */
const SVC = {
  orders: '/api/lc/data-service/rk_yufen_cz_orders',
  detail: '/api/lc/data-service/rk_yufen_cz_detail',
  items: '/api/lc/data-service/rk_yufen_cz_items',
  zones: '/api/lc/data-service/rk_yufen_cz_zones',
  plan: '/api/lc/data-service/rk_yufen_cz_plan'
};
const WRITE = { saveGraph: 'rk_yufen_cz_save_graph', saveItem: 'rk_yufen_cz_save_item', clearItems: 'rk_yufen_cz_clear_items' };

const statusChips = computed(() => [
  { value: 'pending', label: '待分配', count: counts.pending },
  { value: 'all', label: '全部', count: counts.all },
  { value: 'allocated', label: '已分配', count: counts.allocated }
]);

const orderListEl = ref(null);
const itemsTableRef = ref(null);
const orders = ref([]);
const orderTotal = ref(0);
const orderPage = ref(1);
const filterStatus = ref('pending');
const keyword = ref('');
const counts = reactive({ pending: 0, all: 0, allocated: 0 });
const selectedId = ref('');
const updatedAt = ref('');

const detail = reactive({
  id: '', inbound_no: '', owner_name: '', warehouse_type_name: '', status_name: '',
  plan_arrive_time: '', actual_arrive_time: '', total_volume: 0, total_weight: 0, item_count: 0
});
const items = ref([]);
const zones = ref([]);
const plan = reactive({ graphJson: '', status: 'none', confirmedAt: '' });

const loading = reactive({ orders: false, right: false, write: false });
const errors = reactive({ orders: '', right: '' });

const previewVisible = ref(false);
const viewVisible = ref(false);

let orderSeq = 0;
let rightSeq = 0;
let keywordTimer = null;

const zoneOptions = computed(() => zones.value.map((z) => ({
  zoneKey: z.zone_key,
  label: z.warehouse_code + ' · ' + z.storage_zone,
  capacity_available: z.capacity_available
})));

const totalPlanQty = computed(() => items.value.reduce((sum, row) => sum + Number(row.plan_qty || 0), 0));

/* ---------------- 基础工具 ---------------- */
function appId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const hit = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return hit ? hit[1] : ''
}
function currentOperator() {
  try {
    const user = window.__HC_STORES__ && window.__HC_STORES__.user;
    return (user && (user.nickName || user.name)) || 'huidiandian'
  } catch (e) {
    return 'huidiandian'
  }
}
function pad(n) { return String(n).padStart(2, '0') }
function nowStamp(withSeconds) {
  const d = new Date();
  const base = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  return withSeconds ? base + ':' + pad(d.getSeconds()) : base
}
function fmtNum(v) {
  const n = Number(v || 0);
  if (!isFinite(n)) return '0'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}
function fmtDate(v) {
  if (!v) return '—'
  return String(v).replace('T', ' ').slice(0, 10)
}
function abs(n) { return Math.abs(Number(n || 0)) }
function round2(n) { return Math.round(Number(n || 0) * 100) / 100 }
function statusTone(name) {
  if (name === '已验收' || name === '已上架') return 'is-done'
  if (name === '到货中') return 'is-active'
  if (name === '已作废') return 'is-void'
  return 'is-idle'
}
function rowClassOfIssue(issue) { return issue ? 'is-invalid' : '' }
function itemRowClass({ row }) { return rowClassOfIssue(rowIssue(row)) }

/* ---------------- 请求 ---------------- */
async function callRead(code, body) {
  const res = await request({ url: SVC[code], method: 'post', data: body || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '数据服务调用失败')
  return res.data
}
async function callWrite(code, body) {
  const res = await request({ url: BASE + WRITE[code], method: 'post', data: body || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '写服务调用失败')
  return res.data
}
function unwrap(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length }
  return { rows: (data && data.rows) || [], total: Number((data && data.total) || 0) }
}

/* ---------------- 左栏 ---------------- */
async function loadOrders(preserve) {
  const seq = ++orderSeq;
  loading.orders = true;
  errors.orders = '';
  try {
    const data = await callRead('orders', { status: filterStatus.value, keyword: keyword.value, page: orderPage.value, perPage: pageSize });
    if (seq !== orderSeq) return
    const pack = unwrap(data);
    orders.value = pack.rows;
    orderTotal.value = pack.total;
    updatedAt.value = nowStamp(false);
    if (!orders.value.length) {
      selectedId.value = '';
      clearRight();
      return
    }
    const still = preserve && orders.value.some((o) => String(o.id) === String(selectedId.value));
    if (!still) {
      selectedId.value = String(orders.value[0].id);
      await loadRight(selectedId.value);
    }
  } catch (e) {
    if (seq !== orderSeq) return
    errors.orders = '单据加载失败：' + (e.message || '网络异常');
  } finally {
    if (seq === orderSeq) loading.orders = false;
  }
}

async function loadCounts() {
  try {
    const [p, a, d] = await Promise.all([
      callRead('orders', { status: 'pending', page: 1, perPage: 1 }),
      callRead('orders', { status: 'all', page: 1, perPage: 1 }),
      callRead('orders', { status: 'allocated', page: 1, perPage: 1 })
    ]);
    counts.pending = unwrap(p).total;
    counts.all = unwrap(a).total;
    counts.allocated = unwrap(d).total;
  } catch (e) {
    counts.pending = counts.pending || 0;
    counts.all = counts.all || 0;
    counts.allocated = counts.allocated || 0;
  }
}

function switchStatus(value) {
  if (filterStatus.value === value) return
  filterStatus.value = value;
  orderPage.value = 1;
  loadOrders();
}
function onKeywordInput() {
  clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    orderPage.value = 1;
    loadOrders();
  }, 300);
}
function clearFilter() {
  keyword.value = '';
  filterStatus.value = 'all';
  orderPage.value = 1;
  loadOrders();
}
function selectOrder(id) {
  const next = String(id);
  if (next === String(selectedId.value)) return
  selectedId.value = next;
  loadRight(next);
}
function onListKeydown(event) {
  if (!orders.value.length) return
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
  event.preventDefault();
  const idx = orders.value.findIndex((o) => String(o.id) === String(selectedId.value));
  const nextIdx = event.key === 'ArrowDown' ? Math.min(orders.value.length - 1, idx + 1) : Math.max(0, idx - 1);
  const next = orders.value[nextIdx];
  if (!next || String(next.id) === String(selectedId.value)) return
  selectOrder(next.id);
  const node = orderListEl.value && orderListEl.value.querySelector('.yf-card.is-active');
  if (node) node.scrollIntoView({ block: 'nearest' });
}

/* ---------------- 右栏 ---------------- */
function clearRight() {
  items.value = [];
  zones.value = [];
  plan.graphJson = '';
  plan.status = 'none';
  plan.confirmedAt = '';
  Object.assign(detail, { id: '', inbound_no: '', owner_name: '', warehouse_type_name: '', status_name: '', plan_arrive_time: '', actual_arrive_time: '', total_volume: 0, total_weight: 0, item_count: 0 });
}

async function loadRight(orderId) {
  if (!orderId) return
  const seq = ++rightSeq;
  loading.right = true;
  errors.right = '';
  items.value = [];
  zones.value = [];
  plan.graphJson = '';
  plan.status = 'none';
  const stub = orders.value.find((o) => String(o.id) === String(orderId));
  if (stub) {
    Object.assign(detail, {
      id: String(stub.id),
      inbound_no: stub.inbound_no || '',
      owner_name: stub.owner_name || '',
      warehouse_type_name: stub.warehouse_type_name || '',
      status_name: stub.status_name || '',
      plan_arrive_time: stub.plan_arrive_time || '',
      actual_arrive_time: stub.actual_arrive_time || '',
      total_volume: Number(stub.total_volume || 0),
      total_weight: 0,
      item_count: Number(stub.item_count || 0)
    });
  }
  try {
    const [d, it, z, pl] = await Promise.all([
      callRead('detail', { orderId: String(orderId) }),
      callRead('items', { orderId: String(orderId) }),
      callRead('zones', { orderId: String(orderId) }),
      callRead('plan', { orderId: String(orderId) })
    ]);
    if (seq !== rightSeq) return
    const dRow = (unwrap(d).rows || [])[0] || {};
    Object.assign(detail, {
      id: String(dRow.id || orderId),
      inbound_no: dRow.inbound_no || '',
      owner_name: dRow.owner_name || '',
      warehouse_type_name: dRow.warehouse_type_name || '',
      status_name: dRow.status_name || '',
      plan_arrive_time: dRow.plan_arrive_time || '',
      actual_arrive_time: dRow.actual_arrive_time || '',
      total_volume: Number(dRow.total_volume || 0),
      total_weight: Number(dRow.total_weight || 0),
      item_count: Number(dRow.item_count || 0)
    });
    zones.value = unwrap(z).rows || [];
    const planRow = (unwrap(pl).rows || [])[0] || {};
    plan.graphJson = planRow.graph_json || '';
    const planDoc = parsePlan(plan.graphJson);
    plan.status = planDoc ? planDoc.status : (plan.graphJson ? 'confirmed' : 'none');
    plan.confirmedAt = planDoc ? (planDoc.confirmedAt || '') : '';
    items.value = buildDrafts(unwrap(it).rows || [], planDoc);
    updatedAt.value = nowStamp(false);
  } catch (e) {
    if (seq !== rightSeq) return
    errors.right = '明细加载失败：' + (e.message || '网络异常');
  } finally {
    if (seq === rightSeq) loading.right = false;
  }
}

function parsePlan(text) {
  if (!text) return null
  try { return JSON.parse(text) } catch (e) { return null }
}

function buildDrafts(rows, planDoc) {
  const allocated = planDoc && planDoc.status === 'confirmed' && Array.isArray(planDoc.items) ? planDoc.items : [];
  return rows.map((row) => {
    const hit = allocated.find((x) => String(x.itemId) === String(row.id));
    let batches;
    if (hit && Array.isArray(hit.batches) && hit.batches.length) {
      batches = hit.batches.map((b, i) => ({
        key: String(row.id) + '-' + i + '-' + Math.random().toString(36).slice(2, 6),
        batchNo: b.batchNo || '',
        qty: Number(b.qty || 0),
        produceDate: b.produceDate || '',
        expireDate: b.expireDate || '',
        zoneKey: b.zoneKey || ''
      }));
    } else {
      batches = [{
        key: String(row.id) + '-0',
        batchNo: row.batch_no || '',
        qty: Number(row.plan_qty || 0),
        produceDate: row.produce_date || '',
        expireDate: row.expire_date || '',
        zoneKey: ''
      }];
    }
    return {
      id: String(row.id),
      sku_code: row.sku_code || '',
      plan_qty: Number(row.plan_qty || 0),
      actual_qty: Number(row.actual_qty || 0),
      item_status_name: row.item_status_name || '',
      diff_desc: row.diff_desc || '',
      batches,
      expanded: false
    }
  })
}

/* ---------------- 批次草稿 ---------------- */
function rowSum(row) {
  return round2(row.batches.reduce((s, b) => s + Number(b.qty || 0), 0))
}
function rowVolume(row) {
  if (!totalPlanQty.value) return 0
  return round2(Number(detail.total_volume || 0) * Number(row.plan_qty || 0) / totalPlanQty.value)
}
function batchVolume(row, b) {
  if (!totalPlanQty.value) return 0
  return Number(detail.total_volume || 0) * Number(b.qty || 0) / totalPlanQty.value
}
function rowIssue(row) {
  if (!row.batches.length) return '至少保留一个批次'
  let sum = 0;
  for (const b of row.batches) {
    if (!b.batchNo) return '批次号不能为空'
    if (!(Number(b.qty) > 0)) return '批次数量必须大于 0'
    if (!b.produceDate || !b.expireDate) return '生产/到期日期不能为空'
    if (b.expireDate < b.produceDate) return '到期日期不能早于生产日期'
    if (!b.zoneKey) return '请选择目标库区'
    if (!zones.value.some((z) => z.zone_key === b.zoneKey)) return '目标库区不在候选中'
    sum += Number(b.qty);
  }
  if (abs(sum - Number(row.plan_qty)) > 0.01) return '批次合计与应收不符'
  return ''
}
function invalidRowCount() {
  return items.value.filter((row) => !!rowIssue(row)).length
}
function zoneAssigned(key) {
  let sum = 0;
  for (const row of items.value) {
    for (const b of row.batches) {
      if (b.zoneKey === key) sum += batchVolume(row, b);
    }
  }
  return round2(sum)
}
function isOver(z) {
  return zoneAssigned(z.zone_key) > Number(z.capacity_available) + 0.01
}
function zonePercent(z) {
  const total = Number(z.capacity_total || 0);
  if (!total) return 0
  const used = Number(z.capacity_used || 0) + zoneAssigned(z.zone_key);
  return Math.min(100, Math.round(used / total * 100))
}
function overZoneCount() {
  return zones.value.filter((z) => isOver(z)).length
}
function defaultBatchNo(row, n) {
  const tail = (detail.inbound_no || 'B').replace(/[^A-Za-z0-9]/g, '').slice(-3);
  return 'B' + tail + '-' + n
}
function addBatch(row) {
  const remain = round2(Number(row.plan_qty) - rowSum(row));
  row.batches.push({
    key: String(row.id) + '-' + Date.now() + '-' + row.batches.length,
    batchNo: defaultBatchNo(row, row.batches.length + 1),
    qty: remain > 0 ? remain : 0,
    produceDate: row.batches[0] ? row.batches[0].produceDate : '',
    expireDate: row.batches[0] ? row.batches[0].expireDate : '',
    zoneKey: row.batches[0] ? row.batches[0].zoneKey : ''
  });
  row.expanded = true;
  nextTick(() => setExpanded(row, true));
}
function removeBatch(row, idx) {
  if (row.batches.length === 1) return
  row.batches.splice(idx, 1);
}
function splitEven(row) {
  const n = row.batches.length;
  const each = round2(Number(row.plan_qty) / n);
  let used = 0;
  row.batches.forEach((b, i) => {
    b.qty = i === n - 1 ? round2(Number(row.plan_qty) - used) : each;
    used = round2(used + b.qty);
  });
}
function resetRow(row) {
  const first = row.batches[0] || {};
  row.batches = [{
    key: String(row.id) + '-reset',
    batchNo: first.batchNo || defaultBatchNo(row, 1),
    qty: Number(row.plan_qty),
    produceDate: first.produceDate || '',
    expireDate: first.expireDate || '',
    zoneKey: first.zoneKey || ''
  }];
}
function setExpanded(row, value) {
  if (!itemsTableRef.value) return
  itemsTableRef.value.toggleRowExpansion(row, value);
}
function toggleRow(row) {
  row.expanded = !row.expanded;
  setExpanded(row, row.expanded);
  nextTick(() => {
    if (!row.expanded) return
    const el = document.querySelector('.yf-batchbox[data-item="' + row.id + '"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  });
}

/* ---------------- 确认 / 撤销 / 历史 ---------------- */
const confirmHint = computed(() => {
  if (!selectedId.value) return '先在左侧选择一张入库单'
  if (loading.right) return '正在载入单据明细…'
  if (!items.value.length) return '该单没有入库明细，无法分配'
  if (invalidRowCount()) return '有 ' + invalidRowCount() + ' 行批次校验未通过，请先修正'
  if (overZoneCount()) return '有 ' + overZoneCount() + ' 个库区容量超限，请调整批次归属'
  return '校验通过：' + items.value.length + ' 行 / ' + previewBatches.value.length + ' 个批次可写回'
});
const canConfirm = computed(() => {
  return !!selectedId.value && !loading.right && !!items.value.length && !invalidRowCount() && !overZoneCount()
});

const previewBatches = computed(() => {
  const out = [];
  for (const row of items.value) {
    for (const b of row.batches) {
      const z = zones.value.find((x) => x.zone_key === b.zoneKey);
      out.push({
        skuCode: row.sku_code,
        batchNo: b.batchNo,
        qty: Number(b.qty),
        produceDate: b.produceDate || '—',
        expireDate: b.expireDate || '—',
        zoneLabel: z ? z.warehouse_code + ' · ' + z.storage_zone : '—',
        zoneKey: b.zoneKey
      });
    }
  }
  return out
});
const previewZones = computed(() => {
  const map = {};
  for (const row of items.value) {
    for (const b of row.batches) {
      if (!b.zoneKey) continue
      const z = zones.value.find((x) => x.zone_key === b.zoneKey);
      if (!z) continue
      if (!map[b.zoneKey]) {
        map[b.zoneKey] = {
          warehouseName: z.warehouse_name,
          storageZone: z.storage_zone,
          batchCount: 0,
          volume: 0,
          available: z.capacity_available
        };
      }
      map[b.zoneKey].batchCount += 1;
      map[b.zoneKey].volume = round2(map[b.zoneKey].volume + batchVolume(row, b));
    }
  }
  return Object.keys(map).map((k) => map[k])
});

function buildDoc(status, history, lastPlan) {
  const itemDocs = items.value.map((row) => ({
    itemId: row.id,
    skuCode: row.sku_code,
    planQty: Number(row.plan_qty),
    batches: row.batches.map((b) => {
      const z = zones.value.find((x) => x.zone_key === b.zoneKey) || {};
      return {
        batchNo: b.batchNo,
        qty: Number(b.qty),
        produceDate: b.produceDate,
        expireDate: b.expireDate,
        zoneKey: b.zoneKey,
        warehouseName: z.warehouse_name || '',
        warehouseCode: z.warehouse_code || '',
        storageZone: z.storage_zone || '',
        volume: round2(batchVolume(row, b))
      }
    })
  }));
  const zoneMap = {};
  for (const it of itemDocs) {
    for (const b of it.batches) {
      if (!zoneMap[b.zoneKey]) {
        zoneMap[b.zoneKey] = { zoneKey: b.zoneKey, warehouseName: b.warehouseName, warehouseCode: b.warehouseCode, storageZone: b.storageZone, batchCount: 0, volume: 0 };
      }
      zoneMap[b.zoneKey].batchCount += 1;
      zoneMap[b.zoneKey].volume = round2(zoneMap[b.zoneKey].volume + b.volume);
    }
  }
  const doc = {
    version: 1,
    status,
    orderId: detail.id,
    orderNo: detail.inbound_no,
    operator: currentOperator(),
    confirmedAt: nowStamp(true),
    totalBatches: itemDocs.reduce((s, i) => s + i.batches.length, 0) ,
    items: itemDocs ,
    zones: Object.keys(zoneMap).map((k) => zoneMap[k]) ,
    history
  };
  return doc
}

function snapshotOf(doc) {
  if (!doc) return null
  return { status: doc.status, confirmedAt: doc.confirmedAt || '', totalBatches: doc.totalBatches || 0 }
}

async function confirmAll() {
  if (!canConfirm.value) {
    ElMessage.warning(confirmHint.value);
    return
  }
  try {
    const batchCount = previewBatches.value.length;
    await ElMessageBox.confirm(
      '将把「' + detail.inbound_no + '」的 ' + batchCount + ' 个批次写回，并覆盖该单上一次分配方案；确认后可在右栏撤销。',
      '确认分配',
      { type: 'warning', confirmButtonText: '确认写回', cancelButtonText: '再检查一下' }
    );
  } catch (e) {
    return
  }
  loading.write = true;
  try {
    const prev = parsePlan(plan.graphJson);
    const history = (prev && prev.history) || [];
    for (const row of items.value) {
      const primary = row.batches[0];
      await callWrite('saveItem', {
        itemId: row.id,
        batchNo: primary.batchNo,
        produceDate: primary.produceDate,
        expireDate: primary.expireDate
      });
    }
    const doc = buildDoc('confirmed', history.concat([{
      at: nowStamp(true),
      operator: currentOperator(),
      action: 'confirm',
      before: snapshotOf(prev),
      after: { status: 'confirmed', totalBatches: previewBatches.value.length }
    }]));
    await callWrite('saveGraph', { orderId: detail.id, graphJson: JSON.stringify(doc) });
    previewVisible.value = false;
    await loadRight(detail.id);
    await loadOrders(true);
    await loadCounts();
    ElMessage.success('分配方案已写回：' + batchCount + ' 个批次');
  } catch (e) {
    ElMessage.error('写回失败：' + (e.message || '未知错误') + '；草稿已保留，可重试');
  } finally {
    loading.write = false;
  }
}

async function revokeAll() {
  try {
    await ElMessageBox.confirm(
      '撤销会清空「' + detail.inbound_no + '」已写回的批次号与生产/到期日期（' + (plan.status === 'confirmed' ? '已分配' : '未分配') + '），并保留前值/后值/操作人/时间留痕；不可自动恢复。',
      '撤销分配',
      { type: 'warning', confirmButtonText: '确认撤销', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  loading.write = true;
  try {
    const prev = parsePlan(plan.graphJson) || {};
    const history = prev.history || [];
    const lastPlan = {
      items: prev.items || [],
      zones: prev.zones || [],
      totalBatches: prev.totalBatches || 0,
      confirmedAt: prev.confirmedAt || ''
    };
    await callWrite('clearItems', { orderId: detail.id });
    const doc = {
      version: 1,
      status: 'revoked',
      orderId: detail.id,
      orderNo: detail.inbound_no,
      operator: currentOperator(),
      confirmedAt: nowStamp(true),
      totalBatches: 0,
      items: [],
      zones: [],
      lastPlan,
      history: history.concat([{
        at: nowStamp(true),
        operator: currentOperator(),
        action: 'revoke',
        before: snapshotOf(prev),
        after: { status: 'revoked', totalBatches: 0 }
      }])
    };
    await callWrite('saveGraph', { orderId: detail.id, graphJson: JSON.stringify(doc) });
    await loadRight(detail.id);
    await loadOrders(true);
    await loadCounts();
    ElMessage.success('已撤销分配，批次字段已清空并留痕');
  } catch (e) {
    ElMessage.error('撤销失败：' + (e.message || '未知错误'));
  } finally {
    loading.write = false;
  }
}

async function loadHistory() {
  if (!plan.graphJson) {
    ElMessage.info('尚无分配方案：该单还未确认过批次分配');
    return
  }
  const doc = parsePlan(plan.graphJson);
  if (!doc) {
    ElMessage.error('分配方案解析失败，未改动当前草稿');
    return
  }
  const source = doc.status === 'confirmed' ? doc : doc.lastPlan;
  if (!source || !Array.isArray(source.items) || !source.items.length) {
    ElMessage.info('尚无分配方案');
    return
  }
  const itemMap = {};
  for (const it of items.value) itemMap[String(it.id)] = it;
  let restored = 0;
  for (const it of source.items) {
    const row = itemMap[String(it.itemId)];
    if (!row || !Array.isArray(it.batches) || !it.batches.length) continue
    row.batches = it.batches.map((b, i) => ({
      key: String(row.id) + '-h' + i,
      batchNo: b.batchNo || '',
      qty: Number(b.qty || 0),
      produceDate: b.produceDate || '',
      expireDate: b.expireDate || '',
      zoneKey: b.zoneKey || ''
    }));
    restored += 1;
  }
  if (!restored) {
    ElMessage.info('历史方案与当前明细不匹配，未还原');
    return
  }
  ElMessage.success('已载入' + (doc.status === 'revoked' ? '最近一次（已撤销）' : '') + '方案：' + restored + ' 行');
}

/* ---------------- 预览 / 查看 ---------------- */
function openPreview() {
  if (!canConfirm.value) {
    ElMessage.warning(confirmHint.value);
    return
  }
  previewVisible.value = true;
}
function focusZone(z) {
  const rows = items.value.filter((row) => row.batches.some((b) => b.zoneKey === z.zone_key));
  if (!rows.length) return
  rows.forEach((row) => {
    row.expanded = true;
    setExpanded(row, true);
  });
  nextTick(() => {
    const el = document.querySelector('.yf-batchbox[data-item="' + rows[0].id + '"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  });
}
function openView() {
  if (!detail.id) return
  viewVisible.value = true;
}
function onViewClosed() {}
const formPath = computed(() => {
  const app = appId();
  const p = '/dynamic/lc_inbound_order_ympjdf/form';
  return app ? '/app/' + app + p : p
});

async function refreshAll() {
  await loadCounts();
  await loadOrders(true);
  if (selectedId.value) await loadRight(selectedId.value);
}

onMounted(async () => {
  await loadCounts();
  await loadOrders(false);
});
onBeforeUnmount(() => {
  clearTimeout(keywordTimer);
  orderSeq += 1;
  rightSeq += 1;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[10] || (_cache[10] = createElementVNode("div", { class: "yf-head__main" }, [
        createElementVNode("div", { class: "yf-head__badge" }, "入库作业 · 批次预分配"),
        createElementVNode("h1", { class: "yf-head__title" }, "入库批次预分配"),
        createElementVNode("p", { class: "yf-head__sub" }, "左栏选单、右栏逐行拆批并预置库区；校验数量合计与库区余量后预览确认，一次写回批次方案")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "yf-btn-ghost",
          loading: loading.right,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[9] || (_cache[9] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("aside", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createElementVNode("div", _hoisted_8, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusChips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: chip.value,
                type: "button",
                class: normalizeClass(["yf-chip", { 'is-on': filterStatus.value === chip.value }]),
                onClick: $event => (switchStatus(chip.value))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                createElementVNode("b", null, toDisplayString(chip.count), 1)
              ], 10, _hoisted_9))
            }), 128))
          ]),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            class: "yf-search",
            size: "small",
            clearable: "",
            placeholder: "搜单号 / 委托方",
            onInput: onKeywordInput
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
        createElementVNode("div", {
          ref_key: "orderListEl",
          ref: orderListEl,
          class: "yf-col__body",
          tabindex: "0",
          onKeydown: onListKeydown
        }, [
          (loading.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_10, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "yf-skeleton"
                  })
                }), 64))
              ]))
            : (errors.orders)
              ? (openBlock(), createElementBlock("div", _hoisted_11, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", null, toDisplayString(errors.orders), 1),
                  createElementVNode("button", {
                    type: "button",
                    onClick: _cache[1] || (_cache[1] = $event => (loadOrders()))
                  }, "重试")
                ]))
              : (!orders.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_12, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Box))
                      ]),
                      _: 1
                    }),
                    _cache[11] || (_cache[11] = createElementVNode("span", null, "没有符合条件的入库单", -1)),
                    createElementVNode("button", {
                      type: "button",
                      onClick: clearFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_13, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (o) => {
                      return (openBlock(), createElementBlock("button", {
                        key: o.id,
                        type: "button",
                        class: normalizeClass(["yf-card", { 'is-active': String(o.id) === String(selectedId.value) }]),
                        "aria-selected": String(o.id) === String(selectedId.value),
                        onClick: $event => (selectOrder(o.id))
                      }, [
                        createElementVNode("div", _hoisted_15, [
                          createElementVNode("span", _hoisted_16, toDisplayString(o.inbound_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["yf-tag", statusTone(o.status_name)])
                          }, toDisplayString(o.status_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_17, toDisplayString(o.owner_name), 1),
                        createElementVNode("div", _hoisted_18, [
                          createElementVNode("span", null, toDisplayString(o.warehouse_type_name || '—'), 1),
                          createElementVNode("span", null, "到货 " + toDisplayString(fmtDate(o.plan_arrive_time)), 1)
                        ]),
                        createElementVNode("div", _hoisted_19, [
                          createElementVNode("span", null, toDisplayString(o.item_count) + " 行", 1),
                          createElementVNode("span", null, toDisplayString(fmtNum(o.total_volume)) + " m³", 1),
                          (o.alloc_state === 'allocated')
                            ? (openBlock(), createElementBlock("span", _hoisted_20, "已分配"))
                            : (o.alloc_state === 'revoked')
                              ? (openBlock(), createElementBlock("span", _hoisted_21, "已撤销"))
                              : (openBlock(), createElementBlock("span", _hoisted_22, "待分配"))
                        ])
                      ], 10, _hoisted_14))
                    }), 128))
                  ]))
        ], 544),
        createElementVNode("div", _hoisted_23, [
          createVNode(_component_el_pagination, {
            "current-page": orderPage.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((orderPage).value = $event)),
            "page-size": pageSize,
            total: orderTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[3] || (_cache[3] = $event => (loadOrders()))
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_24, [
        (!selectedId.value)
          ? (openBlock(), createElementBlock("div", _hoisted_25, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Tickets))
                ]),
                _: 1
              }),
              _cache[12] || (_cache[12] = createElementVNode("p", null, "先在左侧选择一张入库单", -1)),
              _cache[13] || (_cache[13] = createElementVNode("span", null, "左栏默认选中待分配的第一张单据", -1))
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_26, [
                createElementVNode("div", _hoisted_27, [
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("span", _hoisted_29, toDisplayString(detail.inbound_no || '—'), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["yf-tag", statusTone(detail.status_name)])
                    }, toDisplayString(detail.status_name || '—'), 3),
                    createElementVNode("span", _hoisted_30, toDisplayString(detail.warehouse_type_name || '—'), 1),
                    (plan.status === 'confirmed')
                      ? (openBlock(), createElementBlock("span", _hoisted_31, "已分配 · " + toDisplayString(plan.confirmedAt), 1))
                      : (plan.status === 'revoked')
                        ? (openBlock(), createElementBlock("span", _hoisted_32, "已撤销"))
                        : (openBlock(), createElementBlock("span", _hoisted_33, "未分配"))
                  ]),
                  createElementVNode("div", _hoisted_34, [
                    createElementVNode("span", null, "委托方 " + toDisplayString(detail.owner_name || '—'), 1),
                    createElementVNode("span", null, "计划 " + toDisplayString(fmtDate(detail.plan_arrive_time)), 1),
                    createElementVNode("span", null, "实际 " + toDisplayString(fmtDate(detail.actual_arrive_time)), 1),
                    createElementVNode("span", null, toDisplayString(fmtNum(detail.total_volume)) + " m³ / " + toDisplayString(fmtNum(detail.total_weight)) + " kg", 1),
                    createElementVNode("span", null, toDisplayString(detail.item_count || items.value.length) + " 行明细", 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_35, [
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "yf-btn-ghost",
                    onClick: openView
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(View))
                        ]),
                        _: 1
                      }),
                      _cache[14] || (_cache[14] = createTextVNode("查看单据 ", -1))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "yf-btn-ghost",
                    onClick: loadHistory
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Clock))
                        ]),
                        _: 1
                      }),
                      _cache[15] || (_cache[15] = createTextVNode("载入历史 ", -1))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "yf-btn-ghost is-danger",
                    disabled: plan.status !== 'confirmed',
                    onClick: revokeAll
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      _cache[16] || (_cache[16] = createTextVNode("撤销分配 ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "yf-btn-ghost",
                    disabled: !canConfirm.value,
                    onClick: openPreview
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Tickets))
                        ]),
                        _: 1
                      }),
                      _cache[17] || (_cache[17] = createTextVNode("预览分配 ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    class: "yf-btn-main",
                    loading: loading.write,
                    disabled: !canConfirm.value,
                    onClick: confirmAll
                  }, {
                    default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                      createTextVNode(" 确认分配 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"])
                ]),
                createElementVNode("p", {
                  class: normalizeClass(["yf-order__hint", { 'is-bad': !canConfirm.value }])
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(canConfirm.value ? unref(CircleCheck) : unref(Warning))))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(confirmHint.value), 1)
                ], 2)
              ]),
              createElementVNode("div", _hoisted_36, [
                createElementVNode("div", _hoisted_37, [
                  (loading.right)
                    ? (openBlock(), createElementBlock("div", _hoisted_38, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                          return createElementVNode("div", {
                            key: n,
                            class: "yf-skeleton"
                          })
                        }), 64))
                      ]))
                    : (errors.right)
                      ? (openBlock(), createElementBlock("div", _hoisted_39, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          createElementVNode("span", null, toDisplayString(errors.right), 1),
                          createElementVNode("button", {
                            type: "button",
                            onClick: _cache[4] || (_cache[4] = $event => (loadRight(selectedId.value)))
                          }, "重试")
                        ]))
                      : (!items.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_40, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(Box))
                              ]),
                              _: 1
                            }),
                            _cache[19] || (_cache[19] = createElementVNode("span", null, "该单还没有入库明细", -1)),
                            createElementVNode("button", {
                              type: "button",
                              onClick: _cache[5] || (_cache[5] = $event => (loadRight(selectedId.value)))
                            }, "刷新")
                          ]))
                        : (openBlock(), createBlock(_component_el_table, {
                            key: 3,
                            ref_key: "itemsTableRef",
                            ref: itemsTableRef,
                            data: items.value,
                            "row-key": "id",
                            size: "small",
                            class: "yf-table",
                            "row-class-name": itemRowClass
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                type: "expand",
                                width: "34"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("div", {
                                    class: "yf-batchbox",
                                    "data-item": row.id
                                  }, [
                                    createElementVNode("div", _hoisted_42, [
                                      createElementVNode("span", null, "批次块 · " + toDisplayString(row.sku_code), 1),
                                      createElementVNode("span", {
                                        class: normalizeClass(["yf-batchbox__sum", { 'is-bad': abs(rowSum(row) - Number(row.plan_qty)) > 0.01 }])
                                      }, " 批次合计 " + toDisplayString(fmtNum(rowSum(row))) + " / 应收 " + toDisplayString(fmtNum(row.plan_qty)), 3)
                                    ]),
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(row.batches, (b, bi) => {
                                      return (openBlock(), createElementBlock("div", {
                                        key: b.key,
                                        class: "yf-batch"
                                      }, [
                                        createElementVNode("span", _hoisted_43, "#" + toDisplayString(bi + 1), 1),
                                        createVNode(_component_el_input, {
                                          modelValue: b.batchNo,
                                          "onUpdate:modelValue": $event => ((b.batchNo) = $event),
                                          size: "small",
                                          placeholder: "批次号",
                                          class: "yf-batch__no"
                                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                        createVNode(_component_el_input_number, {
                                          modelValue: b.qty,
                                          "onUpdate:modelValue": $event => ((b.qty) = $event),
                                          size: "small",
                                          min: 0,
                                          precision: 2,
                                          controls: false,
                                          class: "yf-batch__qty"
                                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                        createVNode(_component_el_date_picker, {
                                          modelValue: b.produceDate,
                                          "onUpdate:modelValue": $event => ((b.produceDate) = $event),
                                          type: "date",
                                          size: "small",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "生产日期",
                                          class: "yf-batch__date"
                                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                        createVNode(_component_el_date_picker, {
                                          modelValue: b.expireDate,
                                          "onUpdate:modelValue": $event => ((b.expireDate) = $event),
                                          type: "date",
                                          size: "small",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "到期日期",
                                          class: "yf-batch__date"
                                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                        createVNode(_component_el_select, {
                                          modelValue: b.zoneKey,
                                          "onUpdate:modelValue": $event => ((b.zoneKey) = $event),
                                          size: "small",
                                          filterable: "",
                                          placeholder: "目标库区",
                                          class: "yf-batch__zone"
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(zoneOptions.value, (z) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: z.zoneKey,
                                                label: z.label,
                                                value: z.zoneKey,
                                                disabled: Number(z.capacity_available) <= 0 && b.zoneKey !== z.zoneKey
                                              }, {
                                                default: withCtx(() => [
                                                  createElementVNode("span", null, toDisplayString(z.label), 1),
                                                  createElementVNode("span", _hoisted_44, "可用 " + toDisplayString(fmtNum(z.capacity_available)), 1)
                                                ]),
                                                _: 2
                                              }, 1032, ["label", "value", "disabled"]))
                                            }), 128))
                                          ]),
                                          _: 2
                                        }, 1032, ["modelValue", "onUpdate:modelValue"]),
                                        createElementVNode("button", {
                                          type: "button",
                                          class: "yf-batch__del",
                                          disabled: row.batches.length === 1,
                                          title: "删除该批次",
                                          onClick: $event => (removeBatch(row, bi))
                                        }, [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(Delete))
                                            ]),
                                            _: 1
                                          })
                                        ], 8, _hoisted_45)
                                      ]))
                                    }), 128)),
                                    createElementVNode("div", _hoisted_46, [
                                      createVNode(_component_el_button, {
                                        link: "",
                                        size: "small",
                                        onClick: $event => (addBatch(row))
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(Plus))
                                            ]),
                                            _: 1
                                          }),
                                          _cache[20] || (_cache[20] = createTextVNode("添加批次", -1))
                                        ]),
                                        _: 1
                                      }, 8, ["onClick"]),
                                      createVNode(_component_el_button, {
                                        link: "",
                                        size: "small",
                                        onClick: $event => (splitEven(row))
                                      }, {
                                        default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                                          createTextVNode("平均拆分", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"]),
                                      createVNode(_component_el_button, {
                                        link: "",
                                        size: "small",
                                        onClick: $event => (resetRow(row))
                                      }, {
                                        default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                                          createTextVNode("按应收重置", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"]),
                                      createElementVNode("span", _hoisted_47, "本行分摊体积 " + toDisplayString(fmtNum(rowVolume(row))) + " m³", 1)
                                    ]),
                                    (rowIssue(row))
                                      ? (openBlock(), createElementBlock("p", _hoisted_48, [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(Warning))
                                            ]),
                                            _: 1
                                          }),
                                          createTextVNode(toDisplayString(rowIssue(row)), 1)
                                        ]))
                                      : createCommentVNode("", true)
                                  ], 8, _hoisted_41)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "sku_code",
                                label: "SKU 编码",
                                "min-width": "132",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                label: "应收",
                                width: "86",
                                align: "right"
                              }, {
                                default: withCtx(({ row }) => [
                                  createTextVNode(toDisplayString(fmtNum(row.plan_qty)), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "实收",
                                width: "86",
                                align: "right"
                              }, {
                                default: withCtx(({ row }) => [
                                  createTextVNode(toDisplayString(fmtNum(row.actual_qty)), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "行状态",
                                width: "92"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(["yf-tag", row.item_status_name === '短溢' ? 'is-warn' : 'is-plain'])
                                  }, toDisplayString(row.item_status_name || '—'), 3)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "批次数",
                                width: "96",
                                align: "center"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "yf-link",
                                    onClick: $event => (toggleRow(row))
                                  }, toDisplayString(row.batches.length) + " 批 · 拆批", 9, _hoisted_49)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "批次合计",
                                width: "100",
                                align: "right"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", {
                                    class: normalizeClass({ 'is-bad': abs(rowSum(row) - Number(row.plan_qty)) > 0.01 })
                                  }, toDisplayString(fmtNum(rowSum(row))), 3)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "校验",
                                "min-width": "150"
                              }, {
                                default: withCtx(({ row }) => [
                                  (!rowIssue(row))
                                    ? (openBlock(), createElementBlock("span", _hoisted_50, [
                                        createVNode(_component_el_icon, null, {
                                          default: withCtx(() => [
                                            createVNode(unref(CircleCheck))
                                          ]),
                                          _: 1
                                        }),
                                        _cache[23] || (_cache[23] = createTextVNode("通过", -1))
                                      ]))
                                    : (openBlock(), createElementBlock("span", _hoisted_51, [
                                        createVNode(_component_el_icon, null, {
                                          default: withCtx(() => [
                                            createVNode(unref(Warning))
                                          ]),
                                          _: 1
                                        }),
                                        createTextVNode(toDisplayString(rowIssue(row)), 1)
                                      ]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"]))
                ]),
                createElementVNode("div", _hoisted_52, [
                  createElementVNode("div", _hoisted_53, [
                    createElementVNode("span", null, "区⑥ 库区容量 · " + toDisplayString(detail.warehouse_type_name || '—'), 1),
                    _cache[24] || (_cache[24] = createElementVNode("span", { class: "yf-zones__sub" }, "已用＝非空闲库位容量合计；本单＝按体积分摊", -1))
                  ]),
                  createElementVNode("div", _hoisted_54, [
                    (loading.right)
                      ? (openBlock(), createElementBlock("div", _hoisted_55, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                            return createElementVNode("div", {
                              key: n,
                              class: "yf-skeleton"
                            })
                          }), 64))
                        ]))
                      : (!zones.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_56, [...(_cache[25] || (_cache[25] = [
                            createElementVNode("span", null, "该仓型暂无库区候选", -1)
                          ]))]))
                        : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(zones.value, (z) => {
                      return (openBlock(), createElementBlock("div", {
                        key: z.zone_key,
                        class: normalizeClass(["yf-zone", { 'is-over': isOver(z), 'is-full': Number(z.capacity_available) <= 0 }]),
                        onClick: $event => (focusZone(z))
                      }, [
                        createElementVNode("div", _hoisted_58, [
                          createElementVNode("b", null, toDisplayString(z.warehouse_code) + " · " + toDisplayString(z.storage_zone), 1),
                          createElementVNode("span", _hoisted_59, toDisplayString(z.warehouse_name), 1),
                          createElementVNode("span", _hoisted_60, "可用 " + toDisplayString(fmtNum(z.capacity_available)), 1)
                        ]),
                        createVNode(_component_el_progress, {
                          percentage: zonePercent(z),
                          "stroke-width": 8,
                          "show-text": false,
                          color: isOver(z) ? '#c24b4b' : (zonePercent(z) >= 80 ? '#d98a1f' : '#1b5fa8')
                        }, null, 8, ["percentage", "color"]),
                        createElementVNode("div", _hoisted_61, [
                          createElementVNode("span", null, "总 " + toDisplayString(fmtNum(z.capacity_total)), 1),
                          createElementVNode("span", null, "已用 " + toDisplayString(fmtNum(z.capacity_used)), 1),
                          createElementVNode("span", null, "本单 " + toDisplayString(fmtNum(zoneAssigned(z.zone_key))), 1),
                          (isOver(z))
                            ? (openBlock(), createElementBlock("span", _hoisted_62, "超出 " + toDisplayString(fmtNum(zoneAssigned(z.zone_key) - Number(z.capacity_available))), 1))
                            : createCommentVNode("", true)
                        ])
                      ], 10, _hoisted_57))
                    }), 128))
                  ])
                ])
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: previewVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((previewVisible).value = $event)),
      title: "分配方案预览",
      size: "52%",
      class: "yf-drawer"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "yf-btn-ghost",
          onClick: _cache[6] || (_cache[6] = $event => (previewVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("返回修改", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          class: "yf-btn-main",
          loading: loading.write,
          onClick: confirmAll
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("确认分配", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_63, [
          createVNode(_component_el_descriptions, {
            column: 2,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "入库单号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.inbound_no), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "委托方" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.owner_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "仓型" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.warehouse_type_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "分配批次数" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(previewBatches.value.length), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "总体积" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtNum(detail.total_volume)) + " m³", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "总重量" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtNum(detail.total_weight)) + " kg", 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[26] || (_cache[26] = createElementVNode("h3", { class: "yf-preview__title" }, "按库区汇总", -1)),
          createVNode(_component_el_table, {
            data: previewZones.value,
            size: "small",
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "warehouseName",
                label: "库房",
                "min-width": "120"
              }),
              createVNode(_component_el_table_column, {
                prop: "storageZone",
                label: "库区",
                width: "80"
              }),
              createVNode(_component_el_table_column, {
                prop: "batchCount",
                label: "批次",
                width: "70",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "volume",
                label: "体积",
                width: "90",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "available",
                label: "可用容量",
                width: "100",
                align: "right"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          _cache[27] || (_cache[27] = createElementVNode("h3", { class: "yf-preview__title" }, "逐行批次", -1)),
          createVNode(_component_el_table, {
            data: previewBatches.value,
            size: "small",
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "skuCode",
                label: "SKU",
                "min-width": "120"
              }),
              createVNode(_component_el_table_column, {
                prop: "batchNo",
                label: "批次号",
                "min-width": "130"
              }),
              createVNode(_component_el_table_column, {
                prop: "qty",
                label: "数量",
                width: "80",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "produceDate",
                label: "生产日期",
                width: "108"
              }),
              createVNode(_component_el_table_column, {
                prop: "expireDate",
                label: "到期日期",
                width: "108"
              }),
              createVNode(_component_el_table_column, {
                prop: "zoneLabel",
                label: "目标库区",
                "min-width": "150"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          _cache[28] || (_cache[28] = createElementVNode("p", { class: "yf-preview__note" }, "确认后覆盖该单上一次方案（按 orderId 幂等），不会新增入库单或明细行。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: viewVisible.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((viewVisible).value = $event)),
      title: "查看入库单",
      width: "80%",
      top: "5vh",
      "align-center": "",
      "destroy-on-close": "",
      class: "yf-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "入库单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.inbound_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "委托方" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.owner_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "单据状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.status_name || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("p", _hoisted_64, "平台生成表单 · 只读查看（记录 " + toDisplayString(detail.id) + "），修改请走入库单维护", 1),
        (viewVisible.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "view",
              id: String(detail.id),
              onSuccess: onViewClosed
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-cf2d1456"]]);

export { Page, Page as default };
