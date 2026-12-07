const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, unref, createTextVNode, withKeys, createCommentVNode, withModifiers, createBlock, resolveDynamicComponent, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jcj",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "jcj-head" };
const _hoisted_3 = { class: "jcj-head__meta" };
const _hoisted_4 = { class: "jcj-chips" };
const _hoisted_5 = { class: "jcj-num" };
const _hoisted_6 = { class: "jcj-head__acts" };
const _hoisted_7 = { class: "jcj-time" };
const _hoisted_8 = { class: "jcj-grid" };
const _hoisted_9 = { class: "jcj-col jcj-col--orders" };
const _hoisted_10 = { class: "jcj-col__head" };
const _hoisted_11 = { class: "jcj-col__title" };
const _hoisted_12 = { class: "jcj-col__count" };
const _hoisted_13 = { class: "jcj-filters" };
const _hoisted_14 = { class: "jcj-review" };
const _hoisted_15 = { class: "jcj-review__cond" };
const _hoisted_16 = {
  key: 0,
  class: "jcj-review__why"
};
const _hoisted_17 = {
  key: 0,
  class: "jcj-state"
};
const _hoisted_18 = {
  key: 1,
  class: "jcj-state is-error"
};
const _hoisted_19 = {
  key: 2,
  class: "jcj-state"
};
const _hoisted_20 = { class: "jcj-state__acts" };
const _hoisted_21 = ["id", "aria-selected", "onClick"];
const _hoisted_22 = { class: "jcj-ord__top" };
const _hoisted_23 = { class: "jcj-ord__no" };
const _hoisted_24 = ["title"];
const _hoisted_25 = { class: "jcj-ord__foot" };
const _hoisted_26 = { class: "jcj-ord__date" };
const _hoisted_27 = { class: "jcj-ord__kpi" };
const _hoisted_28 = { class: "jcj-col__foot" };
const _hoisted_29 = { class: "jcj-col jcj-col--items" };
const _hoisted_30 = { class: "jcj-col__head" };
const _hoisted_31 = { class: "jcj-col__title" };
const _hoisted_32 = { class: "jcj-col__count" };
const _hoisted_33 = { class: "jcj-filters" };
const _hoisted_34 = {
  key: 0,
  class: "jcj-state"
};
const _hoisted_35 = {
  key: 1,
  class: "jcj-state is-error"
};
const _hoisted_36 = {
  key: 2,
  class: "jcj-state"
};
const _hoisted_37 = ["aria-selected", "onClick"];
const _hoisted_38 = { class: "jcj-item__top" };
const _hoisted_39 = { class: "jcj-item__loc" };
const _hoisted_40 = { class: "jcj-item__batch" };
const _hoisted_41 = { class: "jcj-item__nums" };
const _hoisted_42 = { class: "jcj-num" };
const _hoisted_43 = { class: "jcj-item__foot" };
const _hoisted_44 = { class: "jcj-item__reason" };
const _hoisted_45 = {
  key: 0,
  class: "jcj-tag is-bad"
};
const _hoisted_46 = {
  key: 0,
  class: "jcj-item__op"
};
const _hoisted_47 = { class: "jcj-col__foot" };
const _hoisted_48 = { class: "jcj-col jcj-col--ledger" };
const _hoisted_49 = { class: "jcj-col__head" };
const _hoisted_50 = { class: "jcj-col__title" };
const _hoisted_51 = { class: "jcj-col__count" };
const _hoisted_52 = { class: "jcj-filters" };
const _hoisted_53 = {
  key: 0,
  class: "jcj-state"
};
const _hoisted_54 = {
  key: 1,
  class: "jcj-state is-error"
};
const _hoisted_55 = {
  key: 2,
  class: "jcj-state"
};
const _hoisted_56 = { class: "jcj-card" };
const _hoisted_57 = { class: "jcj-card__head" };
const _hoisted_58 = { class: "jcj-num" };
const _hoisted_59 = { class: "jcj-num is-ok" };
const _hoisted_60 = { class: "jcj-num is-mute" };
const _hoisted_61 = { class: "jcj-adjust" };
const _hoisted_62 = { class: "jcj-adjust__calc" };
const _hoisted_63 = { class: "jcj-num" };
const _hoisted_64 = { class: "jcj-num" };
const _hoisted_65 = {
  key: 0,
  class: "jcj-adjust__why"
};
const _hoisted_66 = { class: "jcj-card" };
const _hoisted_67 = { class: "jcj-card__head" };
const _hoisted_68 = { class: "jcj-card__count" };
const _hoisted_69 = {
  key: 0,
  class: "jcj-state"
};
const _hoisted_70 = {
  key: 1,
  class: "jcj-state is-error"
};
const _hoisted_71 = {
  key: 2,
  class: "jcj-state"
};
const _hoisted_72 = { class: "jcj-flows__foot" };
const _hoisted_73 = { class: "jcj-dialog__body" };
const _hoisted_74 = { class: "jcj-dialog__hint" };
const _hoisted_75 = { class: "jcj-dialog__meta" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Document, Warning, CircleCheck, CircleClose, TrendCharts, Remove, Loading
 } = window.ElementPlusIconsVue || {};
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
  stat: '/api/lc/data-service/kn_jicheng_order_stat',
  orders: '/api/lc/data-service/kn_jicheng_orders',
  items: '/api/lc/data-service/kn_jicheng_items',
  ledger: '/api/lc/data-service/kn_jicheng_item_ledger',
  flows: '/api/lc/data-service/kn_jicheng_item_flows',
  saveItem: '/api/lc/data-service/kn_jicheng_save_item',
  adjust: '/api/lc/data-service/kn_jicheng_adjust',
  review: '/api/lc/data-service/kn_jicheng_review'
};
const TABLE = {
  order: 'lc_stocktake_order_ympjdf',
  item: 'lc_stocktake_item_ympjdf',
  ledger: 'lc_stock_ledger_ympjdf',
  flow: 'lc_stock_flow_ympjdf'
};

const metadataStore = useMetadataStore();
const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : 'ympjdf'
})();

const stamp = ref('');
const stat = ref({ order_total: 0, review_total: 0, wait_item_total: 0, no_ledger_total: 0 });
const loading = reactive({ stat: false, orders: false, items: false, ledger: false, flows: false });
const error = reactive({ orders: '', items: '', ledger: '', flows: '' });
const savingId = ref('');
const adjusting = ref(false);
const reviewing = ref(false);

const orders = ref([]);
const ordersTotal = ref(0);
const ordersPage = ref(1);
const filters = reactive({ status: '差异待复核', keyword: '', mine: false });
const statusOptions = [
  { value: '差异待复核', label: '差异待复核' },
  { value: '待盘点', label: '待盘点' },
  { value: '盘点中', label: '盘点中' },
  { value: '已调整', label: '已调整' },
  { value: '已关闭', label: '已关闭' },
  { value: 'all', label: '全部状态' }
];
const currentOrder = ref(null);

const items = ref([]);
const itemsTotal = ref(0);
const itemsPage = ref(1);
const sortMode = ref('priority');
const currentItem = ref(null);

const ledger = ref(null);
const flows = ref([]);
const flowsTotal = ref(0);
const flowsPage = ref(1);
const lastFlowNo = ref('');

const dialog = reactive({ open: false, title: '', hint: '', path: '', id: '' });

let seqItems = 0;
let seqLedger = 0;
let seqFlows = 0;

const operatorName = (() => {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (u && (u.userInfo || u.info)) || {};
    return info.nickName || info.userName || info.username || 'admin'
  } catch (e) {
    return 'admin'
  }
})();

const chips = computed(() => ([
  { key: 'order', label: '盘点单', value: num(stat.value.order_total), tone: 'mute' },
  { key: 'review', label: '差异待复核', value: num(stat.value.review_total), tone: 'warn' },
  { key: 'wait', label: '待调整明细', value: num(stat.value.wait_item_total), tone: 'warn' },
  { key: 'noledger', label: '无台账明细', value: num(stat.value.no_ledger_total), tone: 'bad' }
]));

const itemsDiffTotal = computed(() => items.value.reduce((sum, row) => sum + num(row.diff_qty), 0));
const itemsDiffRows = computed(() => items.value.filter((row) => num(row.diff_qty) !== 0).length);
const currentPending = computed(() => items.value.filter((row) => isPending(row)).length);
const canReview = computed(() => {
  if (!currentOrder.value) return false
  return num(currentOrder.value.wait_total) === 0 && currentPending.value === 0 && !reviewing.value
});
const reviewBlockReason = computed(() => {
  if (!currentOrder.value) return ''
  if (num(currentOrder.value.wait_total) > 0) return '待调整 ' + currentOrder.value.wait_total + ' 条'
  if (currentPending.value > 0) return '待补数 ' + currentPending.value + ' 条'
  return ''
});
const waitTone = computed(() => (currentOrder.value && num(currentOrder.value.wait_total) > 0 ? 'is-warn' : 'is-ok'));
const pendingTone = computed(() => (currentPending.value > 0 ? 'is-warn' : 'is-ok'));

const locationMismatch = computed(() => {
  if (!ledger.value || !ledger.value.ledger_location) return false
  return String(ledger.value.item_location || '') !== String(ledger.value.ledger_location)
});
const bookGap = computed(() => {
  if (!ledger.value || !ledger.value.ledger_id) return 0
  return num(ledger.value.book_qty) - num(ledger.value.stock_qty)
});
const afterAvailable = computed(() => {
  if (!ledger.value) return 0
  return num(ledger.value.available_qty) + num(ledger.value.real_qty) - num(ledger.value.stock_qty)
});
const canAdjust = computed(() => {
  if (!ledger.value || adjusting.value) return false
  return String(ledger.value.can_adjust) === '1' && !ledger.value.block_reason
});
const ledgerTone = computed(() => {
  const name = (ledger.value && ledger.value.ledger_status_name) || '';
  if (name === '在库') return 'ok'
  if (name === '锁定') return 'warn'
  if (name === '冻结') return 'bad'
  return 'mute'
});
const displayItems = computed(() => {
  const rows = items.value.slice();
  if (sortMode.value !== 'priority') return rows
  return rows.sort((a, b) => {
    const p = effectivePriority(a) - effectivePriority(b);
    if (p !== 0) return p
    return num(b.diff_qty) - num(a.diff_qty)
  })
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function signed(value) {
  const n = num(value);
  return n > 0 ? '+' + n : String(n)
}
function shortDate(value) {
  if (!value) return '—'
  return String(value).slice(0, 10)
}
function stampOf(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  return data && Array.isArray(data.rows) ? data.rows : []
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const d = res.data;
  if (typeof d === 'number') return { affected: d, rows: [], total: 0 }
  const rows = rowsOf(d);
  return { rows: rows, total: Number(d && d.total !== undefined ? d.total : rows.length) }
}

function diffLabel(value) {
  const n = num(value);
  if (n > 0) return '盘盈'
  if (n < 0) return '盘亏'
  return '账实相符'
}
function diffTone(row) {
  const n = num(row && row.diff_qty);
  if (n > 0) return 'ok'
  if (n < 0) return 'bad'
  return 'mute'
}
function adjustTone(name) {
  if (name === '已调整') return 'ok'
  if (name === '待调整') return 'warn'
  return 'mute'
}
function statusTone(name) {
  if (name === '差异待复核') return 'warn'
  if (name === '已调整') return 'ok'
  if (name === '已关闭') return 'mute'
  if (name === '盘点中') return 'primary'
  return 'mute'
}
function statusIcon(name) {
  if (name === '已调整') return CircleCheck
  if (name === '差异待复核') return Warning
  if (name === '已关闭') return Remove
  return Loading
}
function isPending(row) {
  return row.real_qty === null || row.real_qty === undefined || row.book_qty === null || row.book_qty === undefined
}
function effectivePriority(row) {
  const hit = row.priorityOverride;
  if (hit) return hit
  const n = Math.abs(num(row.diff_qty));
  if (n >= 20) return 1
  if (n > 0) return 2
  return 3
}
function priorityLabel(p) {
  if (p === 1) return '高'
  if (p === 2) return '中'
  return '低'
}
function flowRowClass({ row }) {
  return row.flow_no && row.flow_no === lastFlowNo.value ? 'is-fresh' : ''
}

async function loadStat() {
  loading.stat = true;
  try {
    const r = await callService(API.stat, {});
    stat.value = r.rows[0] || stat.value;
    stamp.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  } catch (e) {
    ElMessage.warning('页头口径取数失败：' + (e.message || '服务异常'));
  } finally {
    loading.stat = false;
  }
}

async function loadOrders(page) {
  if (page) ordersPage.value = page;
  loading.orders = true;
  error.orders = '';
  try {
    const r = await callService(API.orders, {
      status: filters.status, keyword: filters.keyword, mine: filters.mine ? operatorName : '',
      page: ordersPage.value, perPage: 6
    });
    const list = r.rows.map((row) => ({ ...row }));
    orders.value = list;
    ordersTotal.value = r.total;
    const keep = currentOrder.value && list.filter((row) => row.order_id === currentOrder.value.order_id)[0];
    if (keep) {
      currentOrder.value = keep;
    } else if (list.length) {
      selectOrder(list[0]);
    } else {
      currentOrder.value = null;
      items.value = [];
      itemsTotal.value = 0;
      currentItem.value = null;
      ledger.value = null;
      flows.value = [];
      flowsTotal.value = 0;
    }
  } catch (e) {
    error.orders = e.message || '盘点单取数失败';
    orders.value = [];
    ordersTotal.value = 0;
  } finally {
    loading.orders = false;
  }
}

function scrollToEl(container, id) {
  nextTick(() => {
    const box = container && container.value;
    const el = box && box.querySelector('#' + id);
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' });
  });
}
const bodyOrders = ref(null);
const bodyItems = ref(null);
const bodyLedger = ref(null);

function selectOrder(row) {
  if (!row) return
  if (currentOrder.value && currentOrder.value.order_id === row.order_id && currentItem.value) return
  currentOrder.value = row;
  seqItems += 1;
  seqLedger += 1;
  seqFlows += 1;
  items.value = [];
  itemsTotal.value = 0;
  itemsPage.value = 1;
  currentItem.value = null;
  ledger.value = null;
  flows.value = [];
  flowsTotal.value = 0;
  scrollToEl(bodyOrders, 'ord-' + row.order_id);
  loadItems(row.order_id, true);
}

async function loadItems(orderId, autoSelect) {
  if (!orderId) {
    items.value = [];
    itemsTotal.value = 0;
    return
  }
  const seq = ++seqItems;
  loading.items = true;
  error.items = '';
  try {
    const r = await callService(API.items, {
      orderId: String(orderId), sortMode: sortMode.value, page: itemsPage.value, perPage: 10
    });
    if (seq !== seqItems) return
    items.value = r.rows.map((row) => ({ ...row, editQty: num(row.real_qty), priorityOverride: 0, prioOp: '' }));
    itemsTotal.value = r.total;
    if (autoSelect) {
      if (items.value.length) selectItem(items.value[0]);
      else {
        currentItem.value = null;
        ledger.value = null;
        flows.value = [];
        flowsTotal.value = 0;
      }
    }
  } catch (e) {
    if (seq !== seqItems) return
    error.items = e.message || '盘点明细取数失败';
    items.value = [];
    itemsTotal.value = 0;
  } finally {
    if (seq === seqItems) loading.items = false;
  }
}
function loadItemsPage(page) {
  itemsPage.value = page;
  loadItems(currentOrder.value && currentOrder.value.order_id, true);
}

function selectItem(row) {
  if (!row) return
  currentItem.value = row;
  seqLedger += 1;
  seqFlows += 1;
  ledger.value = null;
  flows.value = [];
  flowsTotal.value = 0;
  flowsPage.value = 1;
  loadLedger(row.item_id);
  loadFlows(1, row.item_id);
}

async function loadLedger(itemId) {
  const seq = ++seqLedger;
  loading.ledger = true;
  error.ledger = '';
  try {
    const r = await callService(API.ledger, { itemId: String(itemId) });
    if (seq !== seqLedger) return
    ledger.value = r.rows[0] || null;
  } catch (e) {
    if (seq !== seqLedger) return
    error.ledger = e.message || '台账取数失败';
    ledger.value = null;
  } finally {
    if (seq === seqLedger) loading.ledger = false;
  }
}
function reloadLedger() {
  if (currentItem.value) loadLedger(currentItem.value.item_id);
}

async function loadFlows(page, itemId) {
  const target = itemId || (currentItem.value && currentItem.value.item_id);
  if (!target) return
  if (page) flowsPage.value = page;
  const seq = ++seqFlows;
  loading.flows = true;
  error.flows = '';
  try {
    const r = await callService(API.flows, { itemId: String(target), page: flowsPage.value, perPage: 5 });
    if (seq !== seqFlows) return
    flows.value = r.rows;
    flowsTotal.value = r.total;
  } catch (e) {
    if (seq !== seqFlows) return
    error.flows = e.message || '流水取数失败';
    flows.value = [];
    flowsTotal.value = 0;
  } finally {
    if (seq === seqFlows) loading.flows = false;
  }
}

function onEditQty(row) {
  row.diff_qty = num(row.editQty) - num(row.book_qty);
  row.diff_label = diffLabel(row.diff_qty);
}

async function saveItem(row) {
  if (isPending(row) || row.editQty === null || row.editQty === undefined) {
    ElMessage.warning('实盘或账面缺一侧，先补齐再保存');
    return
  }
  savingId.value = row.item_id;
  try {
    const r = await callService(API.saveItem, { itemId: String(row.item_id), realQty: String(num(row.editQty)) });
    if (!r.affected) {
      ElMessage.warning('未保存：该行已调整或不在可编辑状态');
    } else {
      ElMessage.success('已保存 · 差异 ' + signed(num(row.editQty) - num(row.book_qty)));
    }
    await loadItems(currentOrder.value && currentOrder.value.order_id, false);
    if (currentItem.value) {
      currentItem.value = items.value.filter((it) => it.item_id === currentItem.value.item_id)[0] || currentItem.value;
    }
    await loadLedger(currentItem.value && currentItem.value.item_id);
    await loadOrders();
    await loadStat();
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '服务异常'));
  } finally {
    savingId.value = '';
  }
}

function setPriority(row, level) {
  row.priorityOverride = level;
  row.prioOp = operatorName;
}

function confirmAdjust() {
  if (!ledger.value || !currentItem.value) return
  const l = ledger.value;
  const before = num(l.stock_qty);
  const after = num(l.real_qty);
  const availBefore = num(l.available_qty);
  const availAfter = availBefore + after - before;
  ElMessageBox.confirm(
    '盘点单 ' + (currentOrder.value ? currentOrder.value.stocktake_no : '') + ' · 批次 ' + l.batch_no +
    '\n在库 ' + before + ' → ' + after + '，可用 ' + availBefore + ' → ' + availAfter +
    '\n将新增 1 条盘点调整流水并把该明细置为已调整，不可撤销。',
    '按差异调整', { type: 'warning', confirmButtonText: '确认调整', cancelButtonText: '取消' }
  ).then(() => { doAdjust(); }).catch(() => {});
}

async function doAdjust() {
  if (!ledger.value) return
  adjusting.value = true;
  const callId = 'jcj' + Date.now();
  try {
    const r = await callService(API.adjust, {
      itemId: String(currentItem.value.item_id),
      ledgerId: String(ledger.value.ledger_id),
      realQty: String(num(ledger.value.real_qty)),
      callId: callId,
      stocktakeNo: currentOrder.value ? currentOrder.value.stocktake_no : '',
      operator: operatorName
    });
    if (!r.affected) {
      ElMessage.warning('未写库：本行无需调整或已调整');
    } else {
      lastFlowNo.value = 'JCR-' + currentItem.value.item_id;
      ElMessage.success('已调整 · 新增 1 条盘点调整流水');
    }
    await loadItems(currentOrder.value && currentOrder.value.order_id, false);
    if (currentItem.value) {
      currentItem.value = items.value.filter((it) => it.item_id === currentItem.value.item_id)[0] || currentItem.value;
    }
    await loadLedger(currentItem.value && currentItem.value.item_id);
    await loadFlows(1, currentItem.value && currentItem.value.item_id);
    await loadOrders();
    await loadStat();
  } catch (e) {
    ElMessage.error('调整失败：' + (e.message || '服务异常'));
  } finally {
    adjusting.value = false;
  }
}

function confirmReview() {
  if (!currentOrder.value || !canReview.value) return
  ElMessageBox.confirm(
    '盘点单 ' + currentOrder.value.stocktake_no + ' 将转为「已调整」并写实际完成时间。\n前置：待调整 0 条、待补数 0 条（当前满足）。',
    '复核通过', { type: 'warning', confirmButtonText: '确认通过', cancelButtonText: '取消' }
  ).then(() => { doReview(); }).catch(() => {});
}

async function doReview() {
  reviewing.value = true;
  try {
    const r = await callService(API.review, { orderId: String(currentOrder.value.order_id) });
    if (!r.affected) {
      ElMessage.warning('未写库：仍有待调整或待补数明细，或该单已复核');
    } else {
      ElMessage.success('复核通过 · 单据已转已调整');
    }
    await loadOrders();
    await loadStat();
  } catch (e) {
    ElMessage.error('复核失败：' + (e.message || '服务异常'));
  } finally {
    reviewing.value = false;
  }
}

function openForm(kind, row) {
  const map = {
    order: () => ({ title: '查看盘点单', table: TABLE.order, id: currentOrder.value && currentOrder.value.order_id,
      hint: '只读查看：盘点单 ' + (currentOrder.value ? currentOrder.value.stocktake_no : '—') }),
    item: () => ({ title: '查看盘点明细', table: TABLE.item, id: currentItem.value && currentItem.value.item_id,
      hint: '只读查看：明细 ' + (currentItem.value ? currentItem.value.location_code : '—') + ' / ' + (currentItem.value ? currentItem.value.batch_no : '—') }),
    ledger: () => ({ title: '查看库存台账', table: TABLE.ledger, id: ledger.value && ledger.value.ledger_id,
      hint: '只读查看：台账 ' + (ledger.value ? ledger.value.ledger_no : '—') }),
    flow: () => ({ title: '查看库存流水', table: TABLE.flow, id: row && row.flow_id,
      hint: '只读查看：流水 ' + (row ? row.flow_no : '—') })
  };
  const cfg = map[kind] && map[kind]();
  if (!cfg || !cfg.id) return
  dialog.title = cfg.title;
  dialog.hint = cfg.hint;
  dialog.path = '/app/' + appId + '/dynamic/' + cfg.table + '/form';
  dialog.id = cfg.id;
  dialog.open = true;
}

function clearOrderFilters() {
  filters.status = '差异待复核';
  filters.keyword = '';
  filters.mine = false;
  loadOrders(1);
}
function seeAllOrders() {
  filters.status = 'all';
  filters.mine = false;
  loadOrders(1);
}
function moveOrder(step) {
  if (!orders.value.length) return
  const idx = orders.value.findIndex((row) => currentOrder.value && row.order_id === currentOrder.value.order_id);
  const next = orders.value[Math.min(Math.max(idx + step, 0), orders.value.length - 1)];
  if (next) selectOrder(next);
}
function moveItem(step) {
  const list = displayItems.value;
  if (!list.length) return
  const idx = list.findIndex((row) => currentItem.value && row.item_id === currentItem.value.item_id);
  const next = list[Math.min(Math.max(idx + step, 0), list.length - 1)];
  if (next) selectItem(next);
}

async function refreshAll() {
  await loadStat();
  await loadOrders(ordersPage.value);
}

onMounted(async () => {
  downloadDicts();
  await loadStat();
  await loadOrders(1);
});

function downloadDicts() {
  const dicts = [
    'lc_stocktake_order_ympjdf_stocktake_status',
    'lc_stocktake_item_ympjdf_adjust_status',
    'lc_stocktake_item_ympjdf_diff_reason'
  ];
  dicts.forEach((key) => {
    try {
      const p = metadataStore.getCategoryTree(key, appId);
      if (p && typeof p.then === 'function') p.then(() => {}).catch(() => {});
    } catch (e) {
      /* 字典缺失时服务侧已兜底返回中文名，不阻断页面 */
    }
  });
}

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[27] || (_cache[27] = createElementVNode("div", { class: "jcj-head__main" }, [
        createElementVNode("h1", { class: "jcj-head__title" }, "库存作业集成"),
        createElementVNode("p", { class: "jcj-head__sub" }, " 三栏串起盘点单 → 盘点明细 → 台账与流水：左栏选单、中栏逐条核账实并填实盘、右栏按批次看台账与近 90 天流水并就地按差异调整；调整写台账与流水，复核对齐单据状态。 ")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
            return (openBlock(), createElementBlock("span", {
              key: chip.key,
              class: normalizeClass(["jcj-chip", 'is-' + chip.tone])
            }, [
              createElementVNode("i", null, toDisplayString(chip.label), 1),
              createElementVNode("b", _hoisted_5, toDisplayString(chip.value), 1)
            ], 2))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "数据时点 " + toDisplayString(stamp.value || '—'), 1),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.stat,
            onClick: refreshAll
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Refresh))
                ]),
                _: 1
              }),
              _cache[25] || (_cache[25] = createElementVNode("span", null, "刷新", -1))
            ]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !currentOrder.value,
            onClick: _cache[0] || (_cache[0] = $event => (openForm('order')))
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Document))
                ]),
                _: 1
              }),
              _cache[26] || (_cache[26] = createElementVNode("span", null, "查看盘点单", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ])
    ]),
    createElementVNode("main", _hoisted_8, [
      createElementVNode("section", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[28] || (_cache[28] = createElementVNode("span", { class: "jcj-col__no" }, "①", -1)),
            _cache[29] || (_cache[29] = createTextVNode("盘点单 ", -1)),
            createElementVNode("span", _hoisted_12, toDisplayString(ordersTotal.value) + " 张 · 每页 6 条", 1)
          ]),
          createElementVNode("div", _hoisted_13, [
            createVNode(_component_el_select, {
              modelValue: filters.status,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.status) = $event)),
              size: "small",
              style: {"width":"108px"},
              onChange: _cache[2] || (_cache[2] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (s) => {
                  return createVNode(_component_el_option, {
                    key: s.value,
                    label: s.label,
                    value: s.value
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: filters.keyword,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.keyword) = $event)),
              size: "small",
              clearable: "",
              placeholder: "单号 / 盘点人 / 范围",
              style: {"width":"132px"},
              onKeyup: _cache[4] || (_cache[4] = withKeys($event => (loadOrders(1)), ["enter"])),
              onClear: _cache[5] || (_cache[5] = $event => (loadOrders(1)))
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_checkbox, {
              modelValue: filters.mine,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((filters.mine) = $event)),
              size: "small",
              onChange: _cache[7] || (_cache[7] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                createTextVNode("我的盘点", -1)
              ]))]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              onClick: _cache[8] || (_cache[8] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("span", _hoisted_15, [
              _cache[32] || (_cache[32] = createTextVNode(" 待调整 ", -1)),
              createElementVNode("b", {
                class: normalizeClass(waitTone.value)
              }, toDisplayString(currentOrder.value ? currentOrder.value.wait_total : '—'), 3),
              _cache[33] || (_cache[33] = createTextVNode(" 条 · 待补数 ", -1)),
              createElementVNode("b", {
                class: normalizeClass(pendingTone.value)
              }, toDisplayString(currentPending.value), 3),
              _cache[34] || (_cache[34] = createTextVNode(" 条 ", -1))
            ]),
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              disabled: !canReview.value,
              loading: reviewing.value,
              onClick: confirmReview
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                }),
                _cache[35] || (_cache[35] = createElementVNode("span", null, "复核通过", -1))
              ]),
              _: 1
            }, 8, ["disabled", "loading"]),
            (!canReview.value && currentOrder.value)
              ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(reviewBlockReason.value), 1))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "bodyOrders",
          ref: bodyOrders,
          class: "jcj-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[10] || (_cache[10] = withKeys(withModifiers($event => (moveOrder(1)), ["prevent"]), ["down"])),
            _cache[11] || (_cache[11] = withKeys(withModifiers($event => (moveOrder(-1)), ["prevent"]), ["up"]))
          ]
        }, [
          (loading.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "jcj-skeleton"
                  })
                }), 64))
              ]))
            : (error.orders)
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", null, toDisplayString(error.orders), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[9] || (_cache[9] = $event => (loadOrders()))
                  }, {
                    default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!orders.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Remove))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", null, toDisplayString(filters.mine ? '当前账号不在盘点人名单，没有本人参与的盘点单' : '当前筛选下没有盘点单'), 1),
                    createElementVNode("div", _hoisted_20, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearOrderFilters
                      }, {
                        default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        size: "small",
                        text: "",
                        onClick: seeAllOrders
                      }, {
                        default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                          createTextVNode("看全部单据", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(orders.value, (row) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.order_id,
                      class: normalizeClass(["jcj-ord", { 'is-active': currentOrder.value && currentOrder.value.order_id === row.order_id }]),
                      id: 'ord-' + row.order_id,
                      "aria-selected": currentOrder.value && currentOrder.value.order_id === row.order_id ? 'true' : 'false',
                      onClick: $event => (selectOrder(row))
                    }, [
                      createElementVNode("div", _hoisted_22, [
                        createElementVNode("span", _hoisted_23, toDisplayString(row.stocktake_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["jcj-tag", 'is-' + statusTone(row.status_name)])
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(statusIcon(row.status_name))))
                            ]),
                            _: 2
                          }, 1024),
                          createTextVNode(toDisplayString(row.status_name), 1)
                        ], 2)
                      ]),
                      createElementVNode("p", {
                        class: "jcj-ord__scope",
                        title: row.stocktake_scope
                      }, toDisplayString(row.stocktake_scope), 9, _hoisted_24),
                      createElementVNode("div", _hoisted_25, [
                        createElementVNode("span", null, toDisplayString(row.stocktake_user || '未指派'), 1),
                        createElementVNode("span", _hoisted_26, toDisplayString(shortDate(row.plan_end_time)), 1),
                        createElementVNode("span", _hoisted_27, [
                          _cache[39] || (_cache[39] = createTextVNode(" 明细 ", -1)),
                          createElementVNode("b", null, toDisplayString(row.item_total), 1),
                          _cache[40] || (_cache[40] = createTextVNode(" · 待调 ", -1)),
                          createElementVNode("b", {
                            class: normalizeClass({ 'is-warn': Number(row.wait_total) > 0 })
                          }, toDisplayString(row.wait_total), 3)
                        ])
                      ])
                    ], 10, _hoisted_21))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: ordersTotal.value,
            "page-size": 6,
            "current-page": ordersPage.value,
            onCurrentChange: loadOrders
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[41] || (_cache[41] = createElementVNode("span", { class: "jcj-col__no" }, "②", -1)),
            _cache[42] || (_cache[42] = createTextVNode("盘点明细 ", -1)),
            createElementVNode("span", _hoisted_32, toDisplayString(itemsTotal.value) + " 条 · 差异 " + toDisplayString(itemsDiffTotal.value) + " · 差异行 " + toDisplayString(itemsDiffRows.value), 1)
          ]),
          createElementVNode("div", _hoisted_33, [
            createVNode(_component_el_select, {
              modelValue: sortMode.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((sortMode).value = $event)),
              size: "small",
              style: {"width":"116px"},
              onChange: _cache[13] || (_cache[13] = $event => (loadItems(currentOrder.value && currentOrder.value.order_id, true)))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "按优先级",
                  value: "priority"
                }),
                createVNode(_component_el_option, {
                  label: "原始顺序",
                  value: "origin"
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        createElementVNode("div", {
          ref_key: "bodyItems",
          ref: bodyItems,
          class: "jcj-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[19] || (_cache[19] = withKeys(withModifiers($event => (moveItem(1)), ["prevent"]), ["down"])),
            _cache[20] || (_cache[20] = withKeys(withModifiers($event => (moveItem(-1)), ["prevent"]), ["up"]))
          ]
        }, [
          (loading.items)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "jcj-skeleton"
                  })
                }), 64))
              ]))
            : (error.items)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", null, toDisplayString(error.items), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[14] || (_cache[14] = $event => (loadItems(currentOrder.value && currentOrder.value.order_id)))
                  }, {
                    default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!items.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Remove))
                      ]),
                      _: 1
                    }),
                    _cache[45] || (_cache[45] = createElementVNode("p", null, "该盘点单下暂无明细", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[15] || (_cache[15] = $event => (loadItems(currentOrder.value && currentOrder.value.order_id)))
                    }, {
                      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(displayItems.value, (row) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.item_id,
                      class: normalizeClass(["jcj-item", { 'is-active': currentItem.value && currentItem.value.item_id === row.item_id, 'is-pending': isPending(row), 'is-done': row.adjust_name === '已调整' }]),
                      "aria-selected": currentItem.value && currentItem.value.item_id === row.item_id ? 'true' : 'false',
                      onClick: $event => (selectItem(row))
                    }, [
                      createElementVNode("div", _hoisted_38, [
                        createElementVNode("span", _hoisted_39, toDisplayString(row.location_code), 1),
                        createElementVNode("span", _hoisted_40, toDisplayString(row.batch_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["jcj-prio", 'is-p' + effectivePriority(row)])
                        }, " 优先级 " + toDisplayString(priorityLabel(effectivePriority(row))), 3)
                      ]),
                      createElementVNode("div", _hoisted_41, [
                        createElementVNode("span", null, [
                          _cache[46] || (_cache[46] = createElementVNode("i", null, "账面", -1)),
                          createElementVNode("b", _hoisted_42, toDisplayString(num(row.book_qty)), 1)
                        ]),
                        createElementVNode("span", null, [
                          _cache[47] || (_cache[47] = createElementVNode("i", null, "实盘", -1)),
                          createVNode(_component_el_input_number, {
                            modelValue: row.editQty,
                            "onUpdate:modelValue": $event => ((row.editQty) = $event),
                            min: 0,
                            max: 99999,
                            step: 1,
                            size: "small",
                            disabled: row.adjust_name === '已调整',
                            "controls-position": "right",
                            class: "jcj-item__input",
                            onClick: _cache[16] || (_cache[16] = withModifiers(() => {}, ["stop"])),
                            onChange: $event => (onEditQty(row))
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
                        ]),
                        createElementVNode("span", null, [
                          _cache[48] || (_cache[48] = createElementVNode("i", null, "差异", -1)),
                          createElementVNode("b", {
                            class: normalizeClass(["jcj-num jcj-diff", diffTone(row)])
                          }, toDisplayString(signed(num(row.diff_qty))), 3)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_43, [
                        createElementVNode("span", {
                          class: normalizeClass(["jcj-tag", 'is-' + diffTone(row)])
                        }, toDisplayString(row.diff_label || diffLabel(row.diff_qty)), 3),
                        createElementVNode("span", {
                          class: normalizeClass(["jcj-tag", 'is-' + adjustTone(row.adjust_name)])
                        }, toDisplayString(row.adjust_name), 3),
                        createElementVNode("span", _hoisted_44, toDisplayString(row.diff_reason_name || '—'), 1),
                        (row.match_flag === '0')
                          ? (openBlock(), createElementBlock("span", _hoisted_45, "无台账"))
                          : createCommentVNode("", true),
                        createElementVNode("span", {
                          class: "jcj-item__acts",
                          onClick: _cache[18] || (_cache[18] = withModifiers(() => {}, ["stop"]))
                        }, [
                          createVNode(_component_el_select, {
                            "model-value": String(effectivePriority(row)),
                            size: "small",
                            style: {"width":"84px"},
                            class: "jcj-item__prio",
                            onChange: (v) => setPriority(row, Number(v))
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                label: "高",
                                value: "1"
                              }),
                              createVNode(_component_el_option, {
                                label: "中",
                                value: "2"
                              }),
                              createVNode(_component_el_option, {
                                label: "低",
                                value: "3"
                              })
                            ]),
                            _: 1
                          }, 8, ["model-value", "onChange"]),
                          createVNode(_component_el_button, {
                            size: "small",
                            loading: savingId.value === row.item_id,
                            disabled: isPending(row) || row.adjust_name === '已调整',
                            onClick: $event => (saveItem(row))
                          }, {
                            default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                              createTextVNode("保存本行", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading", "disabled", "onClick"]),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            onClick: _cache[17] || (_cache[17] = $event => (openForm('item')))
                          }, {
                            default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                              createTextVNode("查看明细", -1)
                            ]))]),
                            _: 1
                          })
                        ])
                      ]),
                      (row.prioOp)
                        ? (openBlock(), createElementBlock("p", _hoisted_46, "人工改档 · " + toDisplayString(row.prioOp), 1))
                        : createCommentVNode("", true)
                    ], 10, _hoisted_37))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_47, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: itemsTotal.value,
            "page-size": 10,
            "current-page": itemsPage.value,
            onCurrentChange: loadItemsPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_48, [
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            _cache[51] || (_cache[51] = createElementVNode("span", { class: "jcj-col__no" }, "③", -1)),
            _cache[52] || (_cache[52] = createTextVNode("台账与流水 ", -1)),
            createElementVNode("span", _hoisted_51, toDisplayString(ledger.value ? (ledger.value.ledger_no || ledger.value.batch_no) : '未选明细'), 1)
          ]),
          createElementVNode("div", _hoisted_52, [
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              onClick: reloadLedger
            }, {
              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                createTextVNode("重新匹配", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              disabled: !ledger.value || !ledger.value.ledger_id,
              onClick: _cache[21] || (_cache[21] = $event => (openForm('ledger')))
            }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("查看台账", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", {
          ref_key: "bodyLedger",
          ref: bodyLedger,
          class: "jcj-col__body jcj-ledger"
        }, [
          (loading.ledger)
            ? (openBlock(), createElementBlock("div", _hoisted_53, [...(_cache[55] || (_cache[55] = [
                createElementVNode("div", { class: "jcj-skeleton" }, null, -1),
                createElementVNode("div", { class: "jcj-skeleton" }, null, -1)
              ]))]))
            : (error.ledger)
              ? (openBlock(), createElementBlock("div", _hoisted_54, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", null, toDisplayString(error.ledger), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadLedger
                  }, {
                    default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!ledger.value)
                ? (openBlock(), createElementBlock("div", _hoisted_55, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Remove))
                      ]),
                      _: 1
                    }),
                    _cache[57] || (_cache[57] = createElementVNode("p", null, "请先在中栏选择一条盘点明细", -1))
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    (ledger.value.match_flag === '0' || !ledger.value.ledger_id)
                      ? (openBlock(), createBlock(_component_el_alert, {
                          key: 0,
                          type: "error",
                          closable: false,
                          title: "无台账，需补上架",
                          class: "jcj-alert"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" 批次 " + toDisplayString(ledger.value.batch_no) + " 在库存台账中不存在，本行不可调账；请先补上架再复核该盘点单。 ", 1)
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (ledger.value.match_flag !== '0' && locationMismatch.value)
                      ? (openBlock(), createBlock(_component_el_alert, {
                          key: 1,
                          type: "warning",
                          closable: false,
                          title: "库位编码不一致，按批次匹配",
                          class: "jcj-alert"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" 盘点明细库位 " + toDisplayString(ledger.value.item_location) + " ≠ 台账库位 " + toDisplayString(ledger.value.ledger_location) + "；同批次在台账唯一，按批次定位。 ", 1)
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (bookGap.value !== 0)
                      ? (openBlock(), createBlock(_component_el_alert, {
                          key: 2,
                          type: "warning",
                          closable: false,
                          title: "账面与台账在库数不一致",
                          class: "jcj-alert"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" 盘点账面 " + toDisplayString(num(ledger.value.book_qty)) + " · 台账在库 " + toDisplayString(num(ledger.value.stock_qty)) + "，差 " + toDisplayString(signed(bookGap.value)) + "；调整按台账实值记账。 ", 1)
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    createElementVNode("div", _hoisted_56, [
                      createElementVNode("div", _hoisted_57, [
                        _cache[58] || (_cache[58] = createElementVNode("span", { class: "jcj-card__title" }, "库存台账", -1)),
                        createElementVNode("span", {
                          class: normalizeClass(["jcj-tag", 'is-' + ledgerTone.value])
                        }, toDisplayString(ledger.value.ledger_status_name || '—'), 3)
                      ]),
                      createVNode(_component_el_descriptions, {
                        column: 2,
                        size: "small",
                        border: "",
                        class: "jcj-desc"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_descriptions_item, { label: "台账编号" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.ledger_no || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "货主" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.owner_name || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "SKU" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.sku_code || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "批次" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.batch_no), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "M13 库位" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.item_location), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "M09 库位" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.ledger_location || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "在库" }, {
                            default: withCtx(() => [
                              createElementVNode("b", _hoisted_58, toDisplayString(num(ledger.value.stock_qty)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "可用 / 锁定" }, {
                            default: withCtx(() => [
                              createElementVNode("b", _hoisted_59, toDisplayString(num(ledger.value.available_qty)), 1),
                              _cache[59] || (_cache[59] = createTextVNode(" / ", -1)),
                              createElementVNode("b", _hoisted_60, toDisplayString(num(ledger.value.locked_qty)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "到期日" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(ledger.value.expire_date || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "差异" }, {
                            default: withCtx(() => [
                              createElementVNode("b", {
                                class: normalizeClass(["jcj-num", diffTone(ledger.value)])
                              }, toDisplayString(signed(num(ledger.value.diff_qty))), 3)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createElementVNode("div", _hoisted_61, [
                        createElementVNode("div", _hoisted_62, [
                          createElementVNode("span", null, [
                            _cache[60] || (_cache[60] = createTextVNode("调整后：在库 ", -1)),
                            createElementVNode("b", _hoisted_63, toDisplayString(num(ledger.value.real_qty)), 1)
                          ]),
                          createElementVNode("span", null, [
                            _cache[61] || (_cache[61] = createTextVNode("可用 ", -1)),
                            createElementVNode("b", _hoisted_64, toDisplayString(num(ledger.value.available_qty)), 1),
                            _cache[62] || (_cache[62] = createTextVNode(" → ", -1)),
                            createElementVNode("b", {
                              class: normalizeClass(["jcj-num", { 'is-bad': afterAvailable.value < 0 }])
                            }, toDisplayString(afterAvailable.value), 3)
                          ]),
                          (ledger.value.block_reason)
                            ? (openBlock(), createElementBlock("span", _hoisted_65, toDisplayString(ledger.value.block_reason), 1))
                            : createCommentVNode("", true)
                        ]),
                        createVNode(_component_el_button, {
                          type: "primary",
                          size: "small",
                          disabled: !canAdjust.value,
                          loading: adjusting.value,
                          onClick: confirmAdjust
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(TrendCharts))
                              ]),
                              _: 1
                            }),
                            _cache[63] || (_cache[63] = createElementVNode("span", null, "按差异调整", -1))
                          ]),
                          _: 1
                        }, 8, ["disabled", "loading"])
                      ])
                    ]),
                    createElementVNode("div", _hoisted_66, [
                      createElementVNode("div", _hoisted_67, [
                        _cache[64] || (_cache[64] = createElementVNode("span", { class: "jcj-card__title" }, "近 90 天流水", -1)),
                        createElementVNode("span", _hoisted_68, "共 " + toDisplayString(flowsTotal.value) + " 笔 · 每页 5 条", 1)
                      ]),
                      (loading.flows)
                        ? (openBlock(), createElementBlock("div", _hoisted_69, [...(_cache[65] || (_cache[65] = [
                            createElementVNode("div", { class: "jcj-skeleton" }, null, -1)
                          ]))]))
                        : (error.flows)
                          ? (openBlock(), createElementBlock("div", _hoisted_70, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              createElementVNode("p", null, toDisplayString(error.flows), 1),
                              createVNode(_component_el_button, {
                                size: "small",
                                onClick: _cache[22] || (_cache[22] = $event => (loadFlows(flowsPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!flows.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_71, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Remove))
                                  ]),
                                  _: 1
                                }),
                                _cache[68] || (_cache[68] = createElementVNode("p", null, "近 90 天无变动", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: _cache[23] || (_cache[23] = $event => (loadFlows(flowsPage.value)))
                                }, {
                                  default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                                    createTextVNode("刷新", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                createVNode(_component_el_table, {
                                  data: flows.value,
                                  size: "small",
                                  class: "jcj-table",
                                  "row-class-name": flowRowClass
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_table_column, {
                                      prop: "flow_no",
                                      label: "流水号",
                                      width: "150",
                                      "show-overflow-tooltip": ""
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createVNode(_component_el_button, {
                                          link: "",
                                          type: "primary",
                                          size: "small",
                                          onClick: $event => (openForm('flow', row))
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(row.flow_no), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"])
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "change_type_name",
                                      label: "类型",
                                      width: "86",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "source_no",
                                      label: "来源单据",
                                      width: "126",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "before_qty",
                                      label: "变动前",
                                      width: "76",
                                      align: "right"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "change_qty",
                                      label: "变动",
                                      width: "70",
                                      align: "right"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createElementVNode("b", {
                                          class: normalizeClass({ 'is-bad': num(row.change_qty) < 0, 'is-ok': num(row.change_qty) > 0 })
                                        }, toDisplayString(signed(num(row.change_qty))), 3)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "after_qty",
                                      label: "变动后",
                                      width: "76",
                                      align: "right"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "operator_name",
                                      label: "操作人",
                                      width: "110",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "change_time",
                                      label: "变动时间",
                                      "min-width": "140",
                                      "show-overflow-tooltip": ""
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createTextVNode(toDisplayString(stampOf(row.change_time)), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["data"]),
                                createElementVNode("div", _hoisted_72, [
                                  createVNode(_component_el_pagination, {
                                    small: "",
                                    background: "",
                                    layout: "prev, pager, next",
                                    total: flowsTotal.value,
                                    "page-size": 5,
                                    "current-page": flowsPage.value,
                                    onCurrentChange: loadFlows
                                  }, null, 8, ["total", "current-page"])
                                ])
                              ], 64))
                    ])
                  ], 64))
        ], 512)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dialog.open,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((dialog.open) = $event)),
      title: dialog.title,
      width: "80%",
      top: "5vh",
      class: "jcj-dialog",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_73, [
          createElementVNode("p", _hoisted_74, toDisplayString(dialog.hint), 1),
          createElementVNode("p", _hoisted_75, "只读查看 · " + toDisplayString(dialog.title) + " · 记录 " + toDisplayString(dialog.id) + "（在本页不改字段，改数请回到对应栏）", 1),
          (dialog.open)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: dialog.path,
                mode: "view",
                id: dialog.id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9361be29"]]);

export { Page, Page as default };
