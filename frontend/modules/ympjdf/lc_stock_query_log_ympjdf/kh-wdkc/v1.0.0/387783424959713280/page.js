const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createVNode, withCtx, createBlock, resolveDynamicComponent, toDisplayString, unref, createCommentVNode, createTextVNode, Fragment, renderList, withKeys, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdkc",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "wdkc-head" };
const _hoisted_3 = { class: "wdkc-head__main" };
const _hoisted_4 = { class: "wdkc-head__line" };
const _hoisted_5 = { class: "wdkc-chips" };
const _hoisted_6 = { class: "wdkc-chip" };
const _hoisted_7 = { class: "wdkc-chip is-mute" };
const _hoisted_8 = { class: "wdkc-chip is-mute" };
const _hoisted_9 = { class: "wdkc-chip is-mute" };
const _hoisted_10 = { class: "wdkc-chip is-warn" };
const _hoisted_11 = {
  key: 0,
  class: "wdkc-chip is-info"
};
const _hoisted_12 = { class: "wdkc-head__ops" };
const _hoisted_13 = { class: "wdkc-grid" };
const _hoisted_14 = { class: "wdkc-col wdkc-col--sku" };
const _hoisted_15 = { class: "wdkc-col__head" };
const _hoisted_16 = { class: "wdkc-col__row" };
const _hoisted_17 = { class: "wdkc-col__count" };
const _hoisted_18 = {
  class: "wdkc-seg",
  role: "group",
  "aria-label": "临期档位"
};
const _hoisted_19 = ["aria-pressed", "onClick"];
const _hoisted_20 = { class: "wdkc-col__body" };
const _hoisted_21 = {
  key: 0,
  class: "wdkc-skel"
};
const _hoisted_22 = {
  key: 1,
  class: "wdkc-state is-error"
};
const _hoisted_23 = {
  key: 2,
  class: "wdkc-state"
};
const _hoisted_24 = {
  key: 3,
  class: "wdkc-cards"
};
const _hoisted_25 = ["aria-selected", "onClick", "onKeyup"];
const _hoisted_26 = { class: "wdkc-card__top" };
const _hoisted_27 = { class: "wdkc-card__code" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "wdkc-card__name" };
const _hoisted_30 = { class: "wdkc-card__nums" };
const _hoisted_31 = { class: "wdkc-kv" };
const _hoisted_32 = { class: "wdkc-kv" };
const _hoisted_33 = { class: "wdkc-kv" };
const _hoisted_34 = { class: "wdkc-card__owner" };
const _hoisted_35 = { class: "wdkc-col__foot" };
const _hoisted_36 = { class: "wdkc-col wdkc-col--batch" };
const _hoisted_37 = { class: "wdkc-col__head wdkc-col__head--flat" };
const _hoisted_38 = { class: "wdkc-col__row" };
const _hoisted_39 = { class: "wdkc-col__count" };
const _hoisted_40 = { class: "wdkc-col__body" };
const _hoisted_41 = {
  key: 0,
  class: "wdkc-skel"
};
const _hoisted_42 = {
  key: 1,
  class: "wdkc-state is-error"
};
const _hoisted_43 = {
  key: 2,
  class: "wdkc-state"
};
const _hoisted_44 = { key: 0 };
const _hoisted_45 = { key: 1 };
const _hoisted_46 = {
  key: 3,
  class: "wdkc-batches"
};
const _hoisted_47 = ["aria-selected", "onClick", "onKeyup"];
const _hoisted_48 = { class: "wdkc-batch__top" };
const _hoisted_49 = { class: "wdkc-batch__no" };
const _hoisted_50 = { class: "wdkc-batch__meta" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = { class: "wdkc-batch__nums" };
const _hoisted_53 = { class: "wdkc-kv" };
const _hoisted_54 = { class: "wdkc-kv" };
const _hoisted_55 = { class: "wdkc-kv" };
const _hoisted_56 = { class: "wdkc-batch__foot" };
const _hoisted_57 = { class: "wdkc-col wdkc-col--flow" };
const _hoisted_58 = { class: "wdkc-col__head wdkc-col__head--flat" };
const _hoisted_59 = { class: "wdkc-col__row" };
const _hoisted_60 = { class: "wdkc-col__count" };
const _hoisted_61 = { class: "wdkc-col__body" };
const _hoisted_62 = {
  key: 0,
  class: "wdkc-sum"
};
const _hoisted_63 = { class: "wdkc-sum__row" };
const _hoisted_64 = { class: "wdkc-sum__no" };
const _hoisted_65 = { class: "wdkc-sum__grid" };
const _hoisted_66 = {
  key: 1,
  class: "wdkc-sum is-empty"
};
const _hoisted_67 = {
  key: 2,
  class: "wdkc-skel"
};
const _hoisted_68 = {
  key: 3,
  class: "wdkc-state is-error"
};
const _hoisted_69 = {
  key: 4,
  class: "wdkc-state"
};
const _hoisted_70 = { key: 0 };
const _hoisted_71 = { key: 1 };
const _hoisted_72 = {
  key: 5,
  class: "wdkc-timeline"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "wdkc-node__card" };
const _hoisted_75 = { class: "wdkc-node__top" };
const _hoisted_76 = { class: "wdkc-node__no" };
const _hoisted_77 = { class: "wdkc-node__type" };
const _hoisted_78 = { class: "wdkc-node__time" };
const _hoisted_79 = { class: "wdkc-node__qty" };
const _hoisted_80 = { class: "wdkc-node__num" };
const _hoisted_81 = { class: "wdkc-node__num is-strong" };
const _hoisted_82 = { class: "wdkc-node__src" };
const _hoisted_83 = ["onClick"];
const _hoisted_84 = {
  key: 1,
  class: "wdkc-ok"
};
const _hoisted_85 = { class: "wdkc-node__meta" };
const _hoisted_86 = {
  key: 0,
  class: "wdkc-detail"
};
const _hoisted_87 = { class: "wdkc-detail__desc" };
const PER_PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, RefreshLeft, Search, WarningFilled, FolderOpened, Box, Connection,
  DocumentCopy, CircleCheck, CircleClose, Clock, Lock, Loading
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
  cards: '/api/lc/data-service/kh_wdkc_cards',
  batches: '/api/lc/data-service/kh_wdkc_batches',
  flows: '/api/lc/data-service/kh_wdkc_flows',
  stat: '/api/lc/data-service/kh_wdkc_stat',
  log: '/api/lc/data-service/kh_wdkc_log'
};
const EXPIRY_OPTIONS = [
  { value: '0', label: '全部' },
  { value: '30', label: '临期 30 天' },
  { value: '60', label: '临期 60 天' },
  { value: '90', label: '临期 90 天' }
];
const STATUS_TONE = { 在库: 'green', 锁定: 'amber', 冻结: 'mute' };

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
  const d = res.data;
  const rows = rowsOf(d);
  return { data: d, rows: rows, total: d && d.total !== undefined ? Number(d.total) : rows.length }
}
function fmt(v) {
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}
function statusTone(name) {
  return STATUS_TONE[name] || 'mute'
}
function queryParams() {
  try {
    const q = new URLSearchParams(location.search);
    return {
      sku: q.get('sku') || '',
      ledger: q.get('ledger') || '',
      exp: q.get('exp') || '0',
      owner: q.get('owner') || '',
      kw: q.get('kw') || ''
    }
  } catch (e) {
    return { sku: '', ledger: '', exp: '0', owner: '', kw: '' }
  }
}
function writeQuery() {
  try {
    const q = new URLSearchParams();
    if (selectedSku.value) q.set('sku', selectedSku.value.sku_code);
    if (selectedLedger.value) q.set('ledger', selectedLedger.value.id);
    if (expiryDays.value !== '0') q.set('exp', expiryDays.value);
    if (ownerName.value) q.set('owner', ownerName.value);
    if (keyword.value) q.set('kw', keyword.value);
    const qs = q.toString();
    const next = location.pathname + (qs ? '?' + qs : '') + location.hash;
    history.replaceState(null, '', next);
  } catch (e) { /* 地址栏不可写时忽略，不影响浏览 */ }
}

const stat = reactive({ sku_cnt: 0, ledger_cnt: 0, stock_sum: 0, expiry_cnt: 0, stat_time: '' });
const ownerOptions = ref([]);
const restoredHint = ref('');
const refreshing = ref(false);

const ownerName = ref('');
const keyword = ref('');
const expiryDays = ref('0');
const page = ref(1);
const cardTotal = ref(0);
const cards = ref([]);
const cardLoading = ref(false);
const cardError = ref('');
const selectedSku = ref(null);

const batches = ref([]);
const batchLoading = ref(false);
const batchError = ref('');
const selectedLedger = ref(null);

const flows = ref([]);
const flowTotal = ref(0);
const flowLoading = ref(false);
const flowError = ref('');
const activeFlow = ref(null);
const brokenCount = computed(() => flows.value.filter((f) => Number(f.chain_flag) === 1).length);

const logState = ref('idle');
const logText = computed(() => {
  if (logState.value === 'saving') return '留痕写入中'
  if (logState.value === 'failed') return '留痕未写'
  if (logState.value === 'done') return '已留痕'
  return '待留痕'
});
const logIcon = computed(() => (logState.value === 'saving' ? Loading : logState.value === 'failed' ? CircleClose : logState.value === 'done' ? CircleCheck : Clock));

const dirtyFilter = computed(() => !!ownerName.value || !!keyword.value || expiryDays.value !== '0');
const emptyCardText = computed(() => (expiryDays.value === '0' ? '没有匹配的 SKU' : '该档位没有临期 SKU'));

let skuSeq = 0;
let ledgerSeq = 0;
let logTimer = null;

async function loadStat() {
  try {
    const res = await callService(API.stat, {
      userId: operatorId,
      ownerName: ownerName.value,
      keyword: keyword.value.trim(),
      expiryDays: expiryDays.value
    });
    const rows = res.rows;
    const head = rows.find((r) => r.kind === 'stat');
    if (head) {
      stat.sku_cnt = num(head.sku_cnt);
      stat.ledger_cnt = num(head.ledger_cnt);
      stat.stock_sum = num(head.stock_sum);
      stat.expiry_cnt = num(head.expiry_cnt);
      stat.stat_time = head.stat_time || '';
    }
    ownerOptions.value = rows.filter((r) => r.kind === 'owner' && r.stat_key)
      .map((r) => ({ name: r.stat_key, count: num(r.value) }));
  } catch (e) {
    stat.stat_time = '';
  }
}

async function loadCards(targetPage) {
  const seq = ++skuSeq;
  cardLoading.value = true;
  cardError.value = '';
  try {
    const res = await callService(API.cards, {
      userId: operatorId,
      ownerName: ownerName.value,
      keyword: keyword.value.trim(),
      expiryDays: expiryDays.value,
      page: targetPage || 1,
      perPage: PER_PAGE
    });
    if (seq !== skuSeq) return
    cards.value = res.rows;
    cardTotal.value = res.total;
    const keep = selectedSku.value && res.rows.find((c) => c.sku_code === selectedSku.value.sku_code);
    if (keep) {
      selectedSku.value = keep;
      writeQuery();
      await loadBatches(keep.sku_code);
    } else if (res.rows.length) {
      await pickSku(res.rows[0], true);
    } else {
      selectedSku.value = null;
      batches.value = [];
      selectedLedger.value = null;
      flows.value = [];
      writeQuery();
    }
  } catch (e) {
    if (seq === skuSeq) {
      cardError.value = e.message || '服务异常';
      cards.value = [];
    }
  } finally {
    if (seq === skuSeq) cardLoading.value = false;
  }
}

async function loadBatches(skuCode) {
  const seq = ++ledgerSeq;
  batchError.value = '';
  if (!skuCode) {
    batches.value = [];
    selectedLedger.value = null;
    flows.value = [];
    return
  }
  batchLoading.value = true;
  try {
    const res = await callService(API.batches, { userId: operatorId, skuCode: skuCode });
    if (seq !== ledgerSeq) return
    batches.value = res.rows;
    const wanted = queryParams().ledger;
    const keep = res.rows.find((b) => b.id === (selectedLedger.value && selectedLedger.value.id))
      || (wanted ? res.rows.find((b) => b.id === wanted) : null);
    if (keep) {
      await pickLedger(keep, true);
    } else if (res.rows.length) {
      await pickLedger(res.rows[0], true);
    } else {
      selectedLedger.value = null;
      flows.value = [];
      writeQuery();
    }
  } catch (e) {
    if (seq === ledgerSeq) {
      batchError.value = e.message || '服务异常';
      batches.value = [];
    }
  } finally {
    if (seq === ledgerSeq) batchLoading.value = false;
  }
}

async function loadFlows(ledgerId) {
  flowError.value = '';
  if (!ledgerId) {
    flows.value = [];
    flowTotal.value = 0;
    activeFlow.value = null;
    return
  }
  flowLoading.value = true;
  try {
    const res = await callService(API.flows, { ledgerId: ledgerId });
    flows.value = res.rows;
    flowTotal.value = res.total;
    activeFlow.value = null;
  } catch (e) {
    flowError.value = e.message || '服务异常';
    flows.value = [];
    flowTotal.value = 0;
  } finally {
    flowLoading.value = false;
  }
}

async function pickSku(card, silent) {
  selectedSku.value = card;
  batches.value = [];
  selectedLedger.value = null;
  flows.value = [];
  activeFlow.value = null;
  writeQuery();
  if (!silent) scheduleLog(card ? card.sku_code : '');
  await loadBatches(card ? card.sku_code : '');
}

async function pickLedger(row, silent) {
  selectedLedger.value = row;
  flows.value = [];
  activeFlow.value = null;
  writeQuery();
  if (!silent) scheduleLog(selectedSku.value ? selectedSku.value.sku_code : '');
  await loadFlows(row ? row.id : '');
}

function toggleFlow(flow) {
  if (activeFlow.value && activeFlow.value.flow_id === flow.flow_id) {
    activeFlow.value = null;
  } else {
    activeFlow.value = flow;
    writeQuery();
    scheduleLog(selectedSku.value ? selectedSku.value.sku_code : '');
  }
}

function onFilterChange() {
  page.value = 1;
  selectedSku.value = null;
  writeQuery();
  loadStat();
  loadCards(1);
  scheduleLog('');
}

function pickExpiry(value) {
  if (expiryDays.value === value) return
  expiryDays.value = value;
  page.value = 1;
  selectedSku.value = null;
  writeQuery();
  loadStat();
  loadCards(1);
  scheduleLog('');
}

function onPageChange(target) {
  selectedSku.value = null;
  loadCards(target);
}

function clearFilters() {
  ownerName.value = '';
  keyword.value = '';
  expiryDays.value = '0';
  page.value = 1;
  selectedSku.value = null;
  writeQuery();
  loadStat();
  loadCards(1);
  scheduleLog('');
}

async function reloadAll() {
  refreshing.value = true;
  try {
    await loadStat();
    await loadCards(page.value);
  } finally {
    refreshing.value = false;
  }
}

function scopeText() {
  const owner = ownerName.value || '全部货主';
  const exp = expiryDays.value === '0' ? '全部效期' : '临期' + expiryDays.value + '天';
  const kw = keyword.value.trim() ? '关键字:' + keyword.value.trim() : '无关键字';
  return owner + '｜' + exp + '｜' + kw + '｜' + (selectedSku.value ? selectedSku.value.sku_code : '未选SKU')
}

function hash36(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) {
    h = ((h << 5) + h + text.charCodeAt(i)) % 2176782336;
  }
  return h.toString(36)
}

function scheduleLog(skuCode) {
  if (logTimer) clearTimeout(logTimer);
  logState.value = 'idle';
  logTimer = setTimeout(() => { writeLog(skuCode || (selectedSku.value ? selectedSku.value.sku_code : '')); }, 800);
}

async function writeLog(skuCode) {
  const scope = scopeText();
  const bucket = Math.floor(Date.now() / 60000);
  const queryNo = 'TEST-QRY-' + hash36(scope + '|' + (skuCode || '')) + '-' + bucket;
  logState.value = 'saving';
  try {
    await callService(API.log, {
      queryNo: queryNo,
      queryScope: scope.slice(0, 190),
      skuCode: skuCode || '',
      queryUser: operatorName,
      resultCount: String(cardTotal.value),
      userId: operatorId
    });
    logState.value = 'done';
  } catch (e) {
    logState.value = 'failed';
  }
}

async function copyText(text) {
  if (!text) return
  try {
    await navigator.clipboard.writeText(String(text));
  } catch (e) { /* 剪贴板不可用时静默，不影响浏览 */ }
}

async function bootstrap() {
  const q = queryParams();
  if (q.exp) expiryDays.value = q.exp;
  if (q.owner) ownerName.value = q.owner;
  if (q.kw) keyword.value = q.kw;
  await loadStat();
  await loadCards(1);
  if (q.sku || q.ledger) {
    const bySku = q.sku ? cards.value.find((c) => c.sku_code === q.sku) : null;
    if (bySku) {
      restoredHint.value = '已按链接复原选中';
    } else {
      restoredHint.value = '原选中已失效，已回到首条';
    }
  }
  nextTick(() => { writeQuery(); });
  scheduleLog('');
}

onMounted(bootstrap);
onBeforeUnmount(() => {
  if (logTimer) clearTimeout(logTimer);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[7] || (_cache[7] = createElementVNode("h1", { class: "wdkc-head__title" }, "我的库存", -1)),
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "wdkc-head__badge" }, "货物 → 批次 → 流水", -1)),
          createElementVNode("span", {
            class: normalizeClass(["wdkc-logstat", 'is-' + logState.value])
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(logIcon.value)))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(logText.value), 1)
          ], 2)
        ]),
        _cache[9] || (_cache[9] = createElementVNode("p", { class: "wdkc-head__sub" }, "按货主与临期档选 SKU 卡，中栏看该 SKU 的台账批次与库位，末栏看选中台账的摘要与库存流水；三级默认选中，流水前后数量不连续处如实标断链。", -1)),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", _hoisted_6, "登录人 " + toDisplayString(unref(operatorName)), 1),
          createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1),
          createElementVNode("span", _hoisted_8, "SKU " + toDisplayString(stat.sku_cnt) + " · 台账 " + toDisplayString(stat.ledger_cnt), 1),
          createElementVNode("span", _hoisted_9, "在库合计 " + toDisplayString(fmt(stat.stock_sum)), 1),
          createElementVNode("span", _hoisted_10, "临期 30 天 " + toDisplayString(stat.expiry_cnt) + " 批", 1),
          (restoredHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(restoredHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          icon: unref(RefreshLeft),
          disabled: !dirtyFilter.value,
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("aside", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          createElementVNode("div", _hoisted_16, [
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "wdkc-col__title" }, "① SKU", -1)),
            createElementVNode("span", _hoisted_17, "共 " + toDisplayString(cardTotal.value) + " 条", 1)
          ]),
          createVNode(_component_el_select, {
            modelValue: ownerName.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((ownerName).value = $event)),
            size: "small",
            placeholder: "全部货主",
            clearable: "",
            class: "wdkc-owner",
            disabled: !ownerOptions.value.length,
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(ownerOptions.value, (o) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: o.name,
                  label: o.name + '（' + o.count + '）',
                  value: o.name
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"]),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            size: "small",
            placeholder: "SKU 编码 / 货物名",
            clearable: "",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(onFilterChange, ["enter"]),
            onClear: onFilterChange
          }, null, 8, ["modelValue", "prefix-icon"]),
          createElementVNode("div", _hoisted_18, [
            (openBlock(), createElementBlock(Fragment, null, renderList(EXPIRY_OPTIONS, (opt) => {
              return createElementVNode("button", {
                key: 'exp' + opt.value,
                type: "button",
                class: normalizeClass(["wdkc-seg__btn", { 'is-on': expiryDays.value === opt.value }]),
                "aria-pressed": expiryDays.value === opt.value ? 'true' : 'false',
                onClick: $event => (pickExpiry(opt.value))
              }, toDisplayString(opt.label), 11, _hoisted_19)
            }), 64))
          ])
        ]),
        createElementVNode("div", _hoisted_20, [
          (cardLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: 'sk' + n,
                    class: "wdkc-skel__card"
                  })
                }), 64)),
                _cache[13] || (_cache[13] = createElementVNode("em", { class: "wdkc-skel__note" }, "加载中…", -1))
              ]))
            : (cardError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(WarningFilled))
                    ]),
                    _: 1
                  }),
                  _cache[15] || (_cache[15] = createElementVNode("b", null, "SKU 卡加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(cardError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "primary",
                    onClick: _cache[2] || (_cache[2] = $event => (loadCards(page.value)))
                  }, {
                    default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!cards.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_23, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(FolderOpened))
                      ]),
                      _: 1
                    }),
                    createElementVNode("b", null, toDisplayString(emptyCardText.value), 1),
                    _cache[17] || (_cache[17] = createElementVNode("span", null, "可切换货主、放宽临期档或清空关键字", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      text: "",
                      type: "primary",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_24, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (c) => {
                      return (openBlock(), createElementBlock("li", {
                        key: c.sku_code,
                        class: normalizeClass(["wdkc-card", { 'is-on': selectedSku.value && selectedSku.value.sku_code === c.sku_code }]),
                        "aria-selected": selectedSku.value && selectedSku.value.sku_code === c.sku_code ? 'true' : 'false',
                        role: "option",
                        tabindex: "0",
                        onClick: $event => (pickSku(c)),
                        onKeyup: withKeys($event => (pickSku(c)), ["enter"])
                      }, [
                        _cache[22] || (_cache[22] = createElementVNode("span", { class: "wdkc-card__bar" }, null, -1)),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("b", _hoisted_27, toDisplayString(c.sku_code), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wdkc-dot", 'is-' + c.expire_level]),
                            title: '最近到期 ' + (c.nearest_expire || '—')
                          }, null, 10, _hoisted_28)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          (Number(c.goods_matched) === 1)
                            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                createTextVNode(toDisplayString(c.goods_name), 1)
                              ], 64))
                            : (openBlock(), createBlock(_component_el_tooltip, {
                                key: 1,
                                content: "货物档案（M04）与本 SKU 无同名记录，按编码展示，不推断名称",
                                placement: "top"
                              }, {
                                default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                                  createElementVNode("span", { class: "wdkc-unmatch" }, "未匹配货物档案", -1)
                                ]))]),
                                _: 1
                              }))
                        ]),
                        createElementVNode("div", _hoisted_30, [
                          createElementVNode("span", _hoisted_31, [
                            _cache[19] || (_cache[19] = createElementVNode("em", null, "在库", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(c.stock_qty)), 1)
                          ]),
                          createElementVNode("span", _hoisted_32, [
                            _cache[20] || (_cache[20] = createElementVNode("em", null, "批次", -1)),
                            createElementVNode("b", null, toDisplayString(c.batch_cnt), 1)
                          ]),
                          createElementVNode("span", _hoisted_33, [
                            _cache[21] || (_cache[21] = createElementVNode("em", null, "到期", -1)),
                            createElementVNode("b", {
                              class: normalizeClass('is-' + c.expire_level)
                            }, toDisplayString(c.nearest_expire || '—'), 3)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_34, toDisplayString(c.owner_name), 1)
                      ], 42, _hoisted_25))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            size: "small",
            background: "",
            layout: "total, prev, pager, next",
            "page-size": PER_PAGE,
            total: cardTotal.value,
            disabled: cardLoading.value,
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total", "disabled"])
        ])
      ]),
      createElementVNode("aside", _hoisted_36, [
        createElementVNode("div", _hoisted_37, [
          createElementVNode("div", _hoisted_38, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "wdkc-col__title" }, "② 台账批次", -1)),
            createElementVNode("span", _hoisted_39, toDisplayString(selectedSku.value ? selectedSku.value.sku_code : '未选 SKU'), 1)
          ]),
          _cache[24] || (_cache[24] = createElementVNode("p", { class: "wdkc-col__hint" }, "台账行来自 M09，每 SKU 恰 1 行；到期色阶 ≤7 天红、≤30 天黄", -1))
        ]),
        createElementVNode("div", _hoisted_40, [
          (batchLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_41, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'bs' + n,
                    class: "wdkc-skel__card"
                  })
                }), 64)),
                _cache[25] || (_cache[25] = createElementVNode("em", { class: "wdkc-skel__note" }, "加载台账…", -1))
              ]))
            : (batchError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_42, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(WarningFilled))
                    ]),
                    _: 1
                  }),
                  _cache[27] || (_cache[27] = createElementVNode("b", null, "台账加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(batchError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "primary",
                    onClick: _cache[4] || (_cache[4] = $event => (loadBatches(selectedSku.value && selectedSku.value.sku_code)))
                  }, {
                    default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!batches.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_43, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Box))
                      ]),
                      _: 1
                    }),
                    createElementVNode("b", null, toDisplayString(selectedSku.value ? '该 SKU 没有库存台账' : '点左栏任一 SKU 看台账'), 1),
                    (selectedSku.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_44, "可换一个 SKU，或核对 M09 是否已录入"))
                      : (openBlock(), createElementBlock("span", _hoisted_45, "SKU → 台账 → 流水为三级联动"))
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_46, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(batches.value, (b) => {
                      return (openBlock(), createElementBlock("li", {
                        key: b.id,
                        class: normalizeClass(["wdkc-batch", { 'is-on': selectedLedger.value && selectedLedger.value.id === b.id }]),
                        "aria-selected": selectedLedger.value && selectedLedger.value.id === b.id ? 'true' : 'false',
                        role: "option",
                        tabindex: "0",
                        onClick: $event => (pickLedger(b)),
                        onKeyup: withKeys($event => (pickLedger(b)), ["enter"])
                      }, [
                        _cache[31] || (_cache[31] = createElementVNode("span", { class: "wdkc-batch__bar" }, null, -1)),
                        createElementVNode("div", _hoisted_48, [
                          createElementVNode("b", _hoisted_49, toDisplayString(b.ledger_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wdkc-tag", 'is-' + statusTone(b.status_name)])
                          }, toDisplayString(b.status_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_50, [
                          createElementVNode("span", {
                            class: "wdkc-batch__loc",
                            title: "点击复制库位编码",
                            onClick: withModifiers($event => (copyText(b.location_code)), ["stop"])
                          }, toDisplayString(b.location_code || '—'), 9, _hoisted_51),
                          createElementVNode("span", {
                            class: normalizeClass(["wdkc-batch__exp", 'is-' + b.expire_level])
                          }, "到期 " + toDisplayString(b.expire_date || '—'), 3)
                        ]),
                        createElementVNode("div", _hoisted_52, [
                          createElementVNode("span", _hoisted_53, [
                            _cache[28] || (_cache[28] = createElementVNode("em", null, "在库", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(b.stock_qty)), 1)
                          ]),
                          createElementVNode("span", _hoisted_54, [
                            _cache[29] || (_cache[29] = createElementVNode("em", null, "可用", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(b.available_qty)), 1)
                          ]),
                          createElementVNode("span", _hoisted_55, [
                            _cache[30] || (_cache[30] = createElementVNode("em", null, "锁定", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(b.locked_qty)), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_56, [
                          createElementVNode("span", null, "批次 " + toDisplayString(b.batch_no || '—'), 1),
                          createElementVNode("span", null, "流水 " + toDisplayString(b.flow_cnt) + " 笔", 1)
                        ])
                      ], 42, _hoisted_47))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_57, [
        createElementVNode("div", _hoisted_58, [
          createElementVNode("div", _hoisted_59, [
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "wdkc-col__title" }, "③ 台账摘要与流水", -1)),
            createElementVNode("span", _hoisted_60, toDisplayString(flowTotal.value) + " 笔变动", 1)
          ]),
          _cache[33] || (_cache[33] = createElementVNode("p", { class: "wdkc-col__hint" }, "按变动时间倒序；勾稽口径＝本笔变动前 vs 上一笔变动后", -1))
        ]),
        createElementVNode("div", _hoisted_61, [
          (selectedLedger.value)
            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                createElementVNode("div", _hoisted_63, [
                  createElementVNode("span", _hoisted_64, toDisplayString(selectedLedger.value.ledger_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["wdkc-tag", 'is-' + statusTone(selectedLedger.value.status_name)])
                  }, toDisplayString(selectedLedger.value.status_name), 3),
                  _cache[35] || (_cache[35] = createElementVNode("span", { class: "wdkc-sum__spacer" }, null, -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    icon: unref(DocumentCopy),
                    onClick: _cache[5] || (_cache[5] = $event => (copyText(selectedLedger.value.ledger_no)))
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("复制编号", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ]),
                createElementVNode("div", _hoisted_65, [
                  createElementVNode("span", null, [
                    _cache[36] || (_cache[36] = createElementVNode("em", null, "库位", -1)),
                    createElementVNode("b", null, toDisplayString(selectedLedger.value.location_code || '—'), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[37] || (_cache[37] = createElementVNode("em", null, "批次", -1)),
                    createElementVNode("b", null, toDisplayString(selectedLedger.value.batch_no || '—'), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[38] || (_cache[38] = createElementVNode("em", null, "在库", -1)),
                    createElementVNode("b", null, toDisplayString(fmt(selectedLedger.value.stock_qty)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[39] || (_cache[39] = createElementVNode("em", null, "可用", -1)),
                    createElementVNode("b", null, toDisplayString(fmt(selectedLedger.value.available_qty)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[40] || (_cache[40] = createElementVNode("em", null, "到期", -1)),
                    createElementVNode("b", {
                      class: normalizeClass('is-' + selectedLedger.value.expire_level)
                    }, toDisplayString(selectedLedger.value.expire_date || '—'), 3)
                  ]),
                  createElementVNode("span", null, [
                    _cache[41] || (_cache[41] = createElementVNode("em", null, "勾稽", -1)),
                    createElementVNode("b", {
                      class: normalizeClass(brokenCount.value ? 'is-red' : 'is-green')
                    }, toDisplayString(brokenCount.value ? brokenCount.value + ' 笔断链' : '连续'), 3)
                  ])
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_66, [...(_cache[42] || (_cache[42] = [
                createElementVNode("span", null, "点中栏任一台账看摘要", -1)
              ]))])),
          (flowLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_67, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'fs' + n,
                    class: "wdkc-skel__node"
                  })
                }), 64)),
                _cache[43] || (_cache[43] = createElementVNode("em", { class: "wdkc-skel__note" }, "加载流水…", -1))
              ]))
            : (flowError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_68, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(WarningFilled))
                    ]),
                    _: 1
                  }),
                  _cache[45] || (_cache[45] = createElementVNode("b", null, "流水加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(flowError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "primary",
                    onClick: _cache[6] || (_cache[6] = $event => (loadFlows(selectedLedger.value && selectedLedger.value.id)))
                  }, {
                    default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!flows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_69, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Connection))
                      ]),
                      _: 1
                    }),
                    createElementVNode("b", null, toDisplayString(selectedLedger.value ? '该台账没有库存流水' : '选中台账后显示流水'), 1),
                    (selectedLedger.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_70, "关系表 sys_lc_data_relation 未绑定该台账，或 M10 尚无记录"))
                      : (openBlock(), createElementBlock("span", _hoisted_71, "流水是本页第三级，随台账切换"))
                  ]))
                : (openBlock(), createElementBlock("ol", _hoisted_72, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(flows.value, (f, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: f.flow_id,
                        class: normalizeClass(["wdkc-node", { 'is-on': activeFlow.value && activeFlow.value.flow_id === f.flow_id, 'is-broken': Number(f.chain_flag) === 1 }]),
                        onClick: $event => (toggleFlow(f))
                      }, [
                        _cache[48] || (_cache[48] = createElementVNode("span", { class: "wdkc-node__axis" }, [
                          createElementVNode("i")
                        ], -1)),
                        createElementVNode("div", _hoisted_74, [
                          createElementVNode("div", _hoisted_75, [
                            createElementVNode("b", _hoisted_76, toDisplayString(f.flow_no), 1),
                            createElementVNode("span", _hoisted_77, toDisplayString(f.change_type_name), 1),
                            createElementVNode("span", _hoisted_78, toDisplayString(f.change_time), 1)
                          ]),
                          createElementVNode("div", _hoisted_79, [
                            createElementVNode("span", _hoisted_80, toDisplayString(fmt(f.before_qty)), 1),
                            _cache[46] || (_cache[46] = createElementVNode("span", { class: "wdkc-node__arrow" }, "→", -1)),
                            createElementVNode("span", {
                              class: normalizeClass(["wdkc-node__num", Number(f.change_qty) >= 0 ? 'is-up' : 'is-down'])
                            }, toDisplayString(Number(f.change_qty) > 0 ? '+' : '') + toDisplayString(fmt(f.change_qty)), 3),
                            _cache[47] || (_cache[47] = createElementVNode("span", { class: "wdkc-node__arrow" }, "→", -1)),
                            createElementVNode("span", _hoisted_81, toDisplayString(fmt(f.after_qty)), 1),
                            createElementVNode("span", _hoisted_82, toDisplayString(f.source_no || '无来源单号'), 1),
                            (Number(f.chain_flag) === 1)
                              ? (openBlock(), createElementBlock("span", {
                                  key: 0,
                                  class: "wdkc-broken",
                                  onClick: withModifiers($event => (toggleFlow(f)), ["stop"])
                                }, "断链", 8, _hoisted_83))
                              : (openBlock(), createElementBlock("span", _hoisted_84, "勾稽连续"))
                          ]),
                          createElementVNode("div", _hoisted_85, [
                            createElementVNode("span", null, "操作人 " + toDisplayString(f.operator_name || '—'), 1),
                            createElementVNode("span", null, "第 " + toDisplayString(flows.value.length - idx) + " 笔 / 共 " + toDisplayString(flows.value.length) + " 笔", 1)
                          ]),
                          (activeFlow.value && activeFlow.value.flow_id === f.flow_id)
                            ? (openBlock(), createElementBlock("div", _hoisted_86, [
                                createVNode(_component_el_descriptions, {
                                  column: 2,
                                  size: "small",
                                  border: ""
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_descriptions_item, { label: "流水号" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(f.flow_no), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "变动类型" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(f.change_type_name), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "来源单号" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(f.source_no || '—'), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "变动时间" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(f.change_time), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "变动前" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fmt(f.before_qty)), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "变动量" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fmt(f.change_qty)), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "变动后" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fmt(f.after_qty)), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_el_descriptions_item, { label: "操作人" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(f.operator_name || '—'), 1)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024),
                                createElementVNode("p", _hoisted_87, toDisplayString(f.change_desc || '该笔无变动说明'), 1),
                                createElementVNode("p", {
                                  class: normalizeClass(["wdkc-detail__chain", Number(f.chain_flag) === 1 ? 'is-red' : 'is-green'])
                                }, [
                                  (Number(f.chain_flag) === 1)
                                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                        createTextVNode(" 断链：上一笔结存 " + toDisplayString(f.prev_after === null || f.prev_after === undefined ? '—（首笔）' : fmt(f.prev_after)) + "，本笔记 " + toDisplayString(fmt(f.before_qty)) + "，差 " + toDisplayString(fmt(f.chain_gap)) + "；按源数据如实展示，未做补齐。 ", 1)
                                      ], 64))
                                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                        createTextVNode("勾稽连续：本笔变动前＝上一笔变动后；首笔无对照，按台账在库数反向核。")
                                      ], 64))
                                ], 2)
                              ]))
                            : createCommentVNode("", true)
                        ])
                      ], 10, _hoisted_73))
                    }), 128))
                  ]))
        ])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e00cb3fd"]]);

export { Page, Page as default };
