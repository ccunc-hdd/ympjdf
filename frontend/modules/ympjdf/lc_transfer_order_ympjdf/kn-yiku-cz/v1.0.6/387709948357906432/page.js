const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createBlock, resolveDynamicComponent, createTextVNode, unref, createCommentVNode, withDirectives, withKeys, Fragment, renderList, withModifiers, vShow, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ykcz",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "ykcz-head" };
const _hoisted_3 = { class: "ykcz-head__meta" };
const _hoisted_4 = {
  key: 0,
  class: "ykcz-order"
};
const _hoisted_5 = { class: "ykcz-order__no" };
const _hoisted_6 = {
  key: 1,
  class: "ykcz-order"
};
const _hoisted_7 = { class: "ykcz-head__acts" };
const _hoisted_8 = { class: "ykcz-time" };
const _hoisted_9 = { class: "ykcz-steps" };
const _hoisted_10 = { class: "ykcz-sum" };
const _hoisted_11 = { class: "ykcz-sum__item" };
const _hoisted_12 = { class: "ykcz-sum__item" };
const _hoisted_13 = { class: "ykcz-sum__item" };
const _hoisted_14 = { class: "ykcz-sum__item" };
const _hoisted_15 = {
  key: 0,
  class: "ykcz-resume"
};
const _hoisted_16 = { class: "ykcz-body" };
const _hoisted_17 = { class: "ykcz-pane" };
const _hoisted_18 = { class: "ykcz-pane__head" };
const _hoisted_19 = { class: "ykcz-filters" };
const _hoisted_20 = { class: "ykcz-pane__count" };
const _hoisted_21 = {
  key: 0,
  class: "ykcz-state is-loading"
};
const _hoisted_22 = {
  key: 1,
  class: "ykcz-state is-error"
};
const _hoisted_23 = {
  key: 2,
  class: "ykcz-state is-empty"
};
const _hoisted_24 = {
  key: 3,
  class: "ykcz-grid ykcz-grid--orders"
};
const _hoisted_25 = ["onClick", "onKeydown"];
const _hoisted_26 = { class: "ykcz-card__top" };
const _hoisted_27 = { class: "ykcz-tag is-pending" };
const _hoisted_28 = { class: "ykcz-card__rows" };
const _hoisted_29 = { class: "is-muted" };
const _hoisted_30 = { class: "ykcz-card__rows" };
const _hoisted_31 = { class: "is-muted" };
const _hoisted_32 = { class: "ykcz-card__foot" };
const _hoisted_33 = { class: "ykcz-num" };
const _hoisted_34 = { class: "is-muted" };
const _hoisted_35 = {
  key: 0,
  class: "ykcz-draft-flag"
};
const _hoisted_36 = {
  key: 4,
  class: "ykcz-pager"
};
const _hoisted_37 = { class: "ykcz-pane" };
const _hoisted_38 = { class: "ykcz-pane__head" };
const _hoisted_39 = { class: "ykcz-pane__count" };
const _hoisted_40 = {
  key: 0,
  class: "ykcz-state is-loading"
};
const _hoisted_41 = {
  key: 1,
  class: "ykcz-state is-error"
};
const _hoisted_42 = {
  key: 2,
  class: "ykcz-state is-empty"
};
const _hoisted_43 = { class: "ykcz-qtybar" };
const _hoisted_44 = { class: "ykcz-qtybar__head" };
const _hoisted_45 = { class: "ykcz-num" };
const _hoisted_46 = { class: "ykcz-num is-pass" };
const _hoisted_47 = { class: "ykcz-num is-muted" };
const _hoisted_48 = { class: "ykcz-qtybar__bar" };
const _hoisted_49 = { class: "ykcz-qtybar__note" };
const _hoisted_50 = { class: "ykcz-qtyform" };
const _hoisted_51 = { class: "ykcz-qtyform__after" };
const _hoisted_52 = { class: "ykcz-num" };
const _hoisted_53 = {
  key: 0,
  class: "ykcz-issue is-block"
};
const _hoisted_54 = {
  key: 1,
  class: "ykcz-issue is-pass"
};
const _hoisted_55 = { class: "ykcz-pane" };
const _hoisted_56 = { class: "ykcz-pane__head" };
const _hoisted_57 = { class: "ykcz-filters" };
const _hoisted_58 = { class: "ykcz-pane__count" };
const _hoisted_59 = { class: "ykcz-gap" };
const _hoisted_60 = {
  key: 0,
  class: "ykcz-state is-loading"
};
const _hoisted_61 = {
  key: 1,
  class: "ykcz-state is-error"
};
const _hoisted_62 = {
  key: 2,
  class: "ykcz-state is-empty"
};
const _hoisted_63 = {
  key: 3,
  class: "ykcz-grid ykcz-grid--locs"
};
const _hoisted_64 = ["onClick", "onKeydown"];
const _hoisted_65 = { class: "ykcz-loc__top" };
const _hoisted_66 = { class: "ykcz-loc__name" };
const _hoisted_67 = { class: "ykcz-loc__rings" };
const _hoisted_68 = { class: "ykcz-loc__cap" };
const _hoisted_69 = { class: "ykcz-num" };
const _hoisted_70 = { class: "is-muted" };
const _hoisted_71 = {
  key: 0,
  class: "is-block"
};
const _hoisted_72 = {
  key: 1,
  class: "is-pass"
};
const _hoisted_73 = { class: "ykcz-loc__foot" };
const _hoisted_74 = { class: "is-muted" };
const _hoisted_75 = {
  key: 4,
  class: "ykcz-pager"
};
const _hoisted_76 = { class: "ykcz-pane" };
const _hoisted_77 = { class: "ykcz-pane__head" };
const _hoisted_78 = { class: "ykcz-pane__title" };
const _hoisted_79 = { class: "ykcz-pane__count" };
const _hoisted_80 = {
  key: 0,
  class: "ykcz-state is-loading"
};
const _hoisted_81 = { class: "ykcz-receipt__head" };
const _hoisted_82 = {
  key: 0,
  class: "ykcz-receipt__hint"
};
const _hoisted_83 = { class: "ykcz-receipt__foot" };
const _hoisted_84 = {
  key: 2,
  class: "ykcz-check"
};
const _hoisted_85 = { class: "ykcz-check__list" };
const _hoisted_86 = { class: "ykcz-check__idx" };
const _hoisted_87 = { class: "ykcz-check__label" };
const _hoisted_88 = { class: "ykcz-check__detail" };
const _hoisted_89 = { class: "ykcz-foot" };
const _hoisted_90 = { class: "ykcz-foot__left" };
const _hoisted_91 = { class: "ykcz-foot__right" };
const _hoisted_92 = {
  key: 0,
  class: "is-muted"
};
const _hoisted_93 = { class: "ykcz-dialog__body" };
const _hoisted_94 = { class: "ykcz-dialog__hint" };
const _hoisted_95 = { class: "ykcz-revoke" };


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Document, Clock, CircleCheck, CircleClose, Warning, Files, Box, Location,
  ArrowLeft, ArrowRight, Remove, Loading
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
  orders: '/api/lc/data-service/kn_yiku_cz_orders',
  detail: '/api/lc/data-service/kn_yiku_cz_order_detail',
  ledger: '/api/lc/data-service/kn_yiku_cz_ledger_by_location',
  candidates: '/api/lc/data-service/kn_yiku_cz_location_candidates',
  draft: '/api/lc/data-service/kn_yiku_cz_draft',
  saveDraft: '/api/lc/data-service/kn_yiku_cz_save_draft',
  execute: '/api/lc/data-service/kn_yiku_cz_execute',
  revoke: '/api/lc/data-service/kn_yiku_cz_revoke'
};
const metadataStore = useMetadataStore();
const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
})();

const step = ref(1);
const stamp = ref('');
const loading = reactive({ orders: false, detail: false, ledger: false, cand: false });
const error = reactive({ orders: '', detail: '', ledger: '', cand: '' });
const executing = ref(false);
const revoking = ref(false);

const orders = ref([]);
const ordersTotal = ref(0);
const ordersPage = ref(1);
const filters = reactive({ keyword: '', zone: '', status: '待执行', hasDraft: false, zone3: '', occupy: '', minCap: '', keyword3: '' });
const statusOptions = [
  { value: '待执行', label: '待执行' },
  { value: '已执行', label: '已执行' },
  { value: '已作废', label: '已作废' },
  { value: 'all', label: '全部状态' }
];
const statusLabel = computed(() => (statusOptions.find((s) => s.value === filters.status) || {}).label || '待执行');

const currentId = ref('');
const detail = ref(null);
const ledger = ref(null);
const candidates = ref([]);
const candTotal = ref(0);
const candPage = ref(1);
const qty = ref(1);
const inLocation = ref('');
const pickedLocation = ref(null);
const resumeHint = ref('');
const draftState = ref('idle');
const draftVer = ref(0);
const receipt = ref({ flow_no: '', in_created: false });

const orderOpen = ref(false);
const orderFormId = ref('');
const revokeOpen = ref(false);
const revokeReason = ref('');

const orderPath = '/app/' + (appId || 'ympjdf') + '/dynamic/lc_transfer_order_ympjdf/form';
const current = computed(() => detail.value);
const isDone = computed(() => !!detail.value && detail.value.status_name !== '待执行');
const readonly = computed(() => isDone.value || executing.value);

const zoneOptions = [
  { value: 'LOC-A', label: 'A 区（LOC-A）' },
  { value: 'LOC-B', label: 'B 区（LOC-B）' }
];
const zone3Options = ['A区', 'B区', 'C区', 'D区'];
const capOptions = [10, 20, 30, 40, 50];
const dictOccupy = ref([]);
const occupyOptions = computed(() => dictOccupy.value.length ? dictOccupy.value : [
  { value: '387647723697999872', label: '空闲' },
  { value: '387647723744137216', label: '占用' },
  { value: '387647723786080256', label: '预留' }
]);

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmtTime(v) {
  if (!v) return '—'
  const s = String(v).replace('T', ' ');
  return s.length > 16 ? s.slice(0, 16) : s
}
function nowStamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
    p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
function operatorName() {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    return (u && (u.nickName || u.name)) || '库内作业员'
  } catch (e) {
    return '库内作业员'
  }
}
function statusTone(name) {
  if (name === '已执行') return 'pass'
  if (name === '已作废') return 'void'
  if (name === '待执行') return 'pending'
  return 'pending'
}
function statusIcon(name) {
  if (name === '已执行') return CircleCheck
  if (name === '已作废') return Remove
  return Clock
}
function capPercent(c) {
  const cap = num(c && c.location_capacity) || 1;
  return Math.min(100, Math.round((qty.value / cap) * 100))
}
function occupyTone(name) {
  if (name === '空闲') return 'is-pass'
  if (name === '占用') return 'is-block'
  return 'is-warn'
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
function flattenOptions(nodes, out) {
(nodes || []).forEach((node) => {
    const label = node.label || node.name || '';
    const children = Array.isArray(node.children) ? node.children : [];
    const raw = node.value;
    if (raw === null || raw === undefined || raw === '' || /分类$/.test(label)) {
      if (children.length) flattenOptions(children, out);
      return
    }
    const idValue = node.id === undefined || node.id === null ? raw : node.id;
    if (label) out.push({ value: String(idValue), label: label });
    if (children.length) flattenOptions(children, out);
  });
  return out
}
function loadDicts() {
  try {
    const p = metadataStore.getCategoryTree('lc_location_ympjdf_occupy_status', appId);
    if (p && typeof p.then === 'function') {
      p.then((d) => { dictOccupy.value = flattenOptions(d, []); }).catch(() => { dictOccupy.value = []; });
    } else {
      dictOccupy.value = flattenOptions(p, []);
    }
  } catch (e) {
    dictOccupy.value = [];
  }
}

async function loadOrders(page) {
  if (page) ordersPage.value = page;
  loading.orders = true;
  error.orders = '';
  try {
    const r = await callService(API.orders, {
      keyword: filters.keyword, zone: filters.zone, status: filters.status,
      hasDraft: filters.hasDraft ? '1' : '',
      page: ordersPage.value, perPage: 8
    });
    orders.value = r.rows;
    ordersTotal.value = r.total;
  } catch (e) {
    error.orders = e.message || '待执行单取数失败';
    orders.value = [];
    ordersTotal.value = 0;
  } finally {
    loading.orders = false;
  }
}
function clearFilters() {
  filters.keyword = '';
  filters.zone = '';
  filters.status = '待执行';
  filters.hasDraft = false;
  loadOrders(1);
}

async function loadDetail() {
  if (!currentId.value) return
  loading.detail = true;
  error.detail = '';
  try {
    const r = await callService(API.detail, { transferId: currentId.value });
    detail.value = r.rows[0] || null;
    if (detail.value) {
      const g = parseGraph(detail.value.graph_json);
      draftVer.value = num(g.ver);
      if (g.exec && g.exec.flow_no) receipt.value = { flow_no: g.exec.flow_no, in_created: !!g.exec.in_created };
    }
  } catch (e) {
    error.detail = e.message || '单据详情取数失败';
  } finally {
    loading.detail = false;
  }
}
function parseGraph(raw) {
  if (!raw) return {}
  try {
    const g = JSON.parse(raw);
    return g && typeof g === 'object' ? g : {}
  } catch (e) {
    return {}
  }
}

async function loadLedger() {
  if (!currentId.value) return
  loading.ledger = true;
  error.ledger = '';
  try {
    const r = await callService(API.ledger, { transferId: currentId.value });
    ledger.value = r.rows[0] || null;
  } catch (e) {
    error.ledger = e.message || '台账取数失败';
    ledger.value = null;
  } finally {
    loading.ledger = false;
  }
}

async function loadCandidates(page) {
  if (page) candPage.value = page;
  loading.cand = true;
  error.cand = '';
  try {
    const r = await callService(API.candidates, {
      zone: filters.zone3, occupyStatus: filters.occupy, minCapacity: filters.minCap,
      qty: String(qty.value), keyword: filters.keyword3,
      page: candPage.value, perPage: 12
    });
    candidates.value = r.rows;
    candTotal.value = r.total;
  } catch (e) {
    error.cand = e.message || '库位候选取数失败';
    candidates.value = [];
    candTotal.value = 0;
  } finally {
    loading.cand = false;
  }
}
function relaxCand() {
  filters.minCap = '';
  filters.occupy = '';
  filters.zone3 = '';
  loadCandidates(1);
}

async function selectOrder(row, silent) {
  currentId.value = row.transfer_id;
  step.value = 1;
  resumeHint.value = '';
  qty.value = num(row.transfer_qty) || 1;
  inLocation.value = '';
  pickedLocation.value = null;
  await Promise.all([loadDetail(), loadLedger()]);
  const g = parseGraph(detail.value && detail.value.graph_json);
  if (g.draft && num(g.draft.qty) > 0) {
    qty.value = num(g.draft.qty);
    inLocation.value = g.draft.inLocation || '';
    const target = num(g.step) || 1;
    if (target > 1 && detail.value && detail.value.status_name === '待执行') {
      step.value = target;
      if (target >= 3) await loadCandidates(1);
      if (target === 4 && inLocation.value) {
        const hit = candidates.value.find((c) => c.location_code === inLocation.value);
        if (!hit) inLocation.value = '';
      }
      if (!silent) resumeHint.value = '已恢复到第 ' + target + ' 步（' + fmtTime(g.updated_at) + '），草稿来自本单 graph_json';
    }
  }
  if (!silent && detail.value && detail.value.status_name !== '待执行') step.value = 4;
}

const canNext = computed(() => {
  if (step.value === 1) return !!current.value && current.value.status_name === '待执行'
  if (step.value === 2) return !qtyIssue.value
  if (step.value === 3) return !!pickedLocation.value
  return allValid.value
});

const availPercent = computed(() => {
  if (!ledger.value) return 0
  const stock = num(ledger.value.stock_qty) || 1;
  return Math.min(100, Math.round((num(ledger.value.available_qty) / stock) * 100))
});
const lockPercent = computed(() => {
  if (!ledger.value) return 0
  const stock = num(ledger.value.stock_qty) || 1;
  return Math.max(0, Math.min(100 - availPercent.value, Math.round((num(ledger.value.locked_qty) / stock) * 100)))
});
const qtyIssue = computed(() => {
  if (!ledger.value) return '没有移出台账'
  if (!(qty.value > 0)) return '移库数量必须大于 0'
  if (qty.value > num(ledger.value.available_qty)) {
    return '超出可用量 ' + (qty.value - num(ledger.value.available_qty)) + '（可用 ' + num(ledger.value.available_qty) + '）'
  }
  if (num(ledger.value.remain_days) < 0) return '批次已过期 ' + Math.abs(num(ledger.value.remain_days)) + ' 天，不可移库'
  return ''
});

const validations = computed(() => {
  const list = [];
  const statusOk = !!current.value && current.value.status_name === '待执行';
  list.push({
    key: 'status', label: '单据状态为待执行', ok: statusOk, step: 1,
    detail: statusOk ? '当前状态：待执行' : '当前状态：' + ((current.value && current.value.status_name) || '未选单')
  });
  const avail = ledger.value ? num(ledger.value.available_qty) : 0;
  list.push({
    key: 'qty', label: '移库数量不超过可用量', ok: qty.value > 0 && qty.value <= avail, step: 2,
    detail: '数量 ' + qty.value + ' / 可用 ' + avail
  });
  const cap = pickedLocation.value ? num(pickedLocation.value.location_capacity) : 0;
  list.push({
    key: 'cap', label: '移库数量不超过目标库位容量', ok: qty.value > 0 && qty.value <= cap, step: 3,
    detail: pickedLocation.value ? '数量 ' + qty.value + ' / 容量 ' + cap : '未选目标库位（原单库位不在档案）'
  });
  list.push({
    key: 'loc', label: '目标库位在 M03 库位档案内', ok: !!pickedLocation.value, step: 3,
    detail: pickedLocation.value ? pickedLocation.value.location_code + ' · ' + pickedLocation.value.storage_zone : '需从候选重新选择'
  });
  const flowTotal = detail.value ? num(detail.value.flow_total) : 0;
  list.push({
    key: 'once', label: '本单未执行过（幂等）', ok: flowTotal === 0, step: 4,
    detail: flowTotal === 0 ? '无同号流水' : '已存在 ' + flowTotal + ' 条同号流水，不可重复执行'
  });
  return list
});
const failCount = computed(() => validations.value.filter((v) => !v.ok).length);
const allValid = computed(() => failCount.value === 0 && !!current.value);

const receiptRows = computed(() => {
  const g = parseGraph(detail.value && detail.value.graph_json);
  const e = g.exec || {};
  return [
    { item: '移出台账', before: e.out_before === undefined ? '—' : e.out_before, after: e.out_after === undefined ? '—' : e.out_after, note: (e.out_ledger_no || '') + ' 库位 ' + (e.out_location || '') },
    { item: '移入台账', before: e.in_before === undefined ? '—' : e.in_before, after: e.in_after === undefined ? '—' : e.in_after, note: (e.in_created ? '本次新增行 ' : '既有行 ') + (e.in_location || '') },
    { item: '移库数量', before: e.qty === undefined ? '—' : e.qty, after: e.qty === undefined ? '—' : e.qty, note: '流水 ' + (e.flow_no || '—') },
    { item: 'M09 台账行数', before: e.ledger_total_before === undefined ? '—' : e.ledger_total_before, after: detail.value ? detail.value.ledger_total : '—', note: '新增移入行 1 条' },
    { item: '执行时间', before: '—', after: e.at || '—', note: current.value && current.value.actual_time ? 'M11 actual_time' : '历史单无实际时间' }
  ]
});

function gotoStep(n) {
  if (n < 1 || n > 4) return
  if (n === 3 && !candidates.value.length) loadCandidates(1);
  if (n === 4) loadDetail();
  step.value = n;
}
async function nextStep() {
  if (step.value === 1) {
    if (!canNext.value) return ElMessage.warning('请先选择一张待执行移库单')
    await saveDraft();
    step.value = 2;
    return
  }
  if (step.value === 2) {
    if (qtyIssue.value) return ElMessage.warning(qtyIssue.value)
    await saveDraft();
    step.value = 3;
    loadCandidates(1);
    return
  }
  if (step.value === 3) {
    if (!pickedLocation.value) return ElMessage.warning('请选择一个目标库位')
    await saveDraft();
    await loadDetail();
    step.value = 4;
  }
}
function fillAvail() {
  if (!ledger.value) return
  qty.value = Math.max(1, num(ledger.value.available_qty));
}
function pickLocation(c) {
  if (num(c.location_capacity) < qty.value) {
    ElMessage.warning('该库位容量 ' + num(c.location_capacity) + '，不足本次移出 ' + qty.value);
    return
  }
  if (inLocation.value === c.location_code) {
    inLocation.value = '';
    pickedLocation.value = null;
    return
  }
  inLocation.value = c.location_code;
  pickedLocation.value = c;
}

async function saveDraft() {
  if (!currentId.value || isDone.value) return
  draftState.value = 'saving';
  const g = parseGraph(detail.value && detail.value.graph_json);
  const payload = {
    ver: draftVer.value + 1,
    step: step.value,
    updated_at: nowStamp(),
    draft: { qty: qty.value, inLocation: inLocation.value, fromLedgerId: ledger.value ? ledger.value.ledger_id : '' },
    exec: g.exec || null,
    revoke: g.revoke || null
  };
  try {
    const r = await callService(API.saveDraft, {
      transferId: currentId.value, draftJson: JSON.stringify(payload), draftVer: String(draftVer.value)
    });
    if (!r.affected) {
      draftState.value = 'fail';
      ElMessage.warning('草稿保存被拒（该单已被其它窗口改动），请刷新后重试');
      return
    }
    draftVer.value = payload.ver;
    if (detail.value) detail.value.graph_json = JSON.stringify(payload);
    draftState.value = 'saved';
  } catch (e) {
    draftState.value = 'fail';
    ElMessage.warning('草稿保存失败：' + (e.message || '可点重试'));
  }
}
const draftText = computed(() => {
  if (draftState.value === 'saving') return '保存中'
  if (draftState.value === 'saved') return '已保存 ' + stamp.value
  if (draftState.value === 'fail') return '保存失败，再次编辑可重试'
  return '草稿未变更'
});
const draftIcon = computed(() => (draftState.value === 'saving' ? Loading : CircleCheck));

function buildReceipt(token) {
  const g = parseGraph(detail.value && detail.value.graph_json);
  return JSON.stringify({
    ver: draftVer.value + 1,
    step: 4,
    updated_at: nowStamp(),
    draft: { qty: qty.value, inLocation: inLocation.value, fromLedgerId: ledger.value ? ledger.value.ledger_id : '' },
    exec: {
      token: token, at: nowStamp(), qty: qty.value,
      out_ledger_no: ledger.value ? ledger.value.ledger_no : '',
      out_location: current.value ? current.value.out_location : '',
      out_before: ledger.value ? num(ledger.value.stock_qty) : 0,
      out_after: ledger.value ? Math.max(num(ledger.value.stock_qty) - qty.value, 0) : 0,
      in_location: inLocation.value,
      in_before: 0,
      in_after: qty.value,
      in_created: true,
      ledger_total_before: detail.value ? num(detail.value.ledger_total) : 0,
      flow_no: 'TFL-' + (current.value ? current.value.transfer_no : '')
    },
    revoke: g.revoke || null
  })
}

async function confirmExecute() {
  if (!allValid.value) return
  const txt = '确认执行移库？\\n单号 ' + (current.value ? current.value.transfer_no : '') +
    '，数量 ' + qty.value + '，' + (current.value ? current.value.out_location : '') + ' → ' + inLocation.value +
    '\\n执行后写 M11 状态与实际时间、新增 1 条 M10、回写 M09 移出与移入，不可撤销。';
  try {
    await ElMessageBox.confirm(txt, '执行移库确认', {
      confirmButtonText: '确认执行', cancelButtonText: '再想想', type: 'warning'
    });
  } catch (e) {
    return
  }
  executing.value = true;
  const token = 'EX' + Date.now() + Math.floor(Math.random() * 1000);
  try {
    const r = await callService(API.execute, {
      transferId: currentId.value,
      fromLedgerId: ledger.value ? ledger.value.ledger_id : '',
      inLocation: inLocation.value,
      qty: String(qty.value),
      callId: token,
      receiptJson: buildReceipt(token),
      operator: operatorName()
    });
    if (!r.affected) {
      ElMessage.warning('未写库：该单已被执行或作废，页面已转只读回执');
    } else {
      ElMessage.success('移库已执行，流水与台账已回写');
    }
    await refreshAll();
    step.value = 4;
    draftState.value = 'saved';
  } catch (e) {
    ElMessage.error('执行失败：' + (e.message || '服务异常'));
  } finally {
    executing.value = false;
  }
}

function openRevoke() {
  revokeReason.value = '';
  revokeOpen.value = true;
}
async function doRevoke() {
  if (!revokeReason.value.trim()) return
  revoking.value = true;
  const token = 'RV' + Date.now() + Math.floor(Math.random() * 1000);
  const g = parseGraph(detail.value && detail.value.graph_json);
  const payload = {
    ver: num(g.ver) + 1,
    step: 4,
    updated_at: nowStamp(),
    draft: g.draft || null,
    exec: g.exec || null,
    revoke: { token: token, at: nowStamp(), reason: revokeReason.value.trim(), flow_no: 'TFR-' + (current.value ? current.value.transfer_no : '') }
  };
  try {
    const execInfo = (parseGraph(detail.value && detail.value.graph_json).exec) || {};
    const r = await callService(API.revoke, {
      transferId: currentId.value, callId: token,
      fromLedgerId: ledger.value ? ledger.value.ledger_id : '',
      inLocation: inLocation.value || execInfo.in_location || (detail.value ? detail.value.in_location : ''),
      reason: revokeReason.value.trim(), operator: operatorName(),
      receiptJson: JSON.stringify(payload)
    });
    if (!r.affected) {
      ElMessage.warning('未作废：该单不是「已执行」状态或已作废');
    } else {
      ElMessage.success('已作废，反向流水与台账回滚已写入');
    }
    revokeOpen.value = false;
    await refreshAll();
  } catch (e) {
    ElMessage.error('作废失败：' + (e.message || '服务异常'));
  } finally {
    revoking.value = false;
  }
}

function openOrderForm() {
  if (!current.value) return
  orderFormId.value = current.value.transfer_id;
  orderOpen.value = true;
}
function onOrderClosed() {
  orderFormId.value = '';
}

async function nextOrder() {
  currentId.value = '';
  detail.value = null;
  ledger.value = null;
  candidates.value = [];
  qty.value = 1;
  inLocation.value = '';
  pickedLocation.value = null;
  step.value = 1;
  await loadOrders(1);
  if (orders.value.length) await selectOrder(orders.value[0], true);
}
async function restartFromScratch() {
  try {
    await ElMessageBox.confirm('清空本单草稿并从第 1 步重来？已填数量与目标库位会丢失。', '放弃草稿', {
      confirmButtonText: '清空重来', cancelButtonText: '取消', type: 'warning'
    });
  } catch (e) {
    return
  }
  qty.value = num(current.value && current.value.transfer_qty) || 1;
  inLocation.value = '';
  pickedLocation.value = null;
  contextFreeDraft();
  step.value = 1;
  resumeHint.value = '';
}
async function contextFreeDraft() {
  draftState.value = 'saving';
  try {
    await callService(API.saveDraft, {
      transferId: currentId.value,
      draftJson: JSON.stringify({ ver: draftVer.value + 1, step: 1, updated_at: nowStamp(), draft: null }),
      draftVer: String(draftVer.value)
    });
    draftVer.value += 1;
    draftState.value = 'saved';
  } catch (e) {
    draftState.value = 'fail';
  }
}

async function refreshAll() {
  stamp.value = nowStamp();
  await loadOrders(ordersPage.value);
  if (currentId.value) {
    await Promise.all([loadDetail(), loadLedger()]);
    if (step.value === 3) await loadCandidates(candPage.value);
  }
}

onMounted(async () => {
  stamp.value = nowStamp();
  loadDicts();
  await loadOrders(1);
  if (!orders.value.length) return
  const q = /[?&]transferNo=([^&]+)/.exec(typeof location !== 'undefined' ? location.search : '');
  const wanted = q ? decodeURIComponent(q[1]) : '';
  const target = wanted ? orders.value.find((o) => o.transfer_no === wanted) : orders.value[0];
  await selectOrder(target || orders.value[0], false);
  if (!wanted && detail.value && detail.value.graph_json) {
    const g = parseGraph(detail.value.graph_json);
    if (num(g.step) > 1 && detail.value.status_name === '待执行') {
      resumeHint.value = '已恢复到第 ' + num(g.step) + ' 步（' + fmtTime(g.updated_at) + '），草稿来自本单 graph_json';
    }
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[35] || (_cache[35] = createElementVNode("div", { class: "ykcz-head__main" }, [
        createElementVNode("h1", { class: "ykcz-head__title" }, "移库库位编排"),
        createElementVNode("p", { class: "ykcz-head__sub" }, " 四步办理移库：选单带入 → 填数量核可用量 → 选目标库位核容量 → 校验清单执行。执行写移库单状态与实际时间、 生成 1 条移库流水并回写台账移出与移入；草稿存 graph_json 可断点续填，已执行单可作废并写反向流水。 ")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_4, [
              createElementVNode("span", _hoisted_5, toDisplayString(current.value.transfer_no || '—'), 1),
              createElementVNode("span", {
                class: normalizeClass(["ykcz-tag", 'is-' + statusTone(current.value.status_name)])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(statusIcon(current.value.status_name))))
                  ]),
                  _: 1
                }),
                createTextVNode(toDisplayString(current.value.status_name || '—'), 1)
              ], 2)
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_6, [...(_cache[32] || (_cache[32] = [
              createElementVNode("span", { class: "ykcz-order__no is-idle" }, "未选单", -1)
            ]))])),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", _hoisted_8, "数据时点 " + toDisplayString(stamp.value || '—'), 1),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.detail,
            onClick: refreshAll
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Refresh))
                ]),
                _: 1
              }),
              _cache[33] || (_cache[33] = createElementVNode("span", null, "刷新", -1))
            ]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !current.value,
            onClick: openOrderForm
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Document))
                ]),
                _: 1
              }),
              _cache[34] || (_cache[34] = createElementVNode("span", null, "查看移库单", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createVNode(_component_el_steps, {
        active: step.value - 1,
        "finish-status": "success",
        "process-status": "process",
        "align-center": "",
        class: "ykcz-steps__bar"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_step, {
            title: "选单带入",
            description: "待执行移库单"
          }),
          createVNode(_component_el_step, {
            title: "数量与可用量",
            description: "核移出批次"
          }),
          createVNode(_component_el_step, {
            title: "目标库位",
            description: "核库位容量"
          }),
          createVNode(_component_el_step, {
            title: "校验与执行",
            description: "清单 + 写库"
          })
        ]),
        _: 1
      }, 8, ["active"]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("span", _hoisted_11, [
          _cache[36] || (_cache[36] = createElementVNode("i", null, "单号", -1)),
          createTextVNode(toDisplayString(current.value ? current.value.transfer_no : '—'), 1)
        ]),
        createElementVNode("span", _hoisted_12, [
          _cache[37] || (_cache[37] = createElementVNode("i", null, "数量", -1)),
          createTextVNode(toDisplayString(qty.value), 1)
        ]),
        createElementVNode("span", _hoisted_13, [
          _cache[38] || (_cache[38] = createElementVNode("i", null, "目标库位", -1)),
          createTextVNode(toDisplayString(inLocation.value || '未选'), 1)
        ]),
        createElementVNode("span", _hoisted_14, [
          _cache[39] || (_cache[39] = createElementVNode("i", null, "校验", -1)),
          createElementVNode("b", {
            class: normalizeClass(allValid.value ? 'is-pass' : 'is-block')
          }, toDisplayString(allValid.value ? '全绿' : failCount.value + ' 条未通过'), 3)
        ])
      ]),
      (resumeHint.value)
        ? (openBlock(), createElementBlock("div", _hoisted_15, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Clock))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(resumeHint.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              size: "small",
              onClick: restartFromScratch
            }, {
              default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                createTextVNode("从第 1 步重来", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_button, {
              link: "",
              size: "small",
              onClick: _cache[0] || (_cache[0] = $event => (resumeHint.value = ''))
            }, {
              default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                createTextVNode("知道了", -1)
              ]))]),
              _: 1
            })
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("section", _hoisted_16, [
      withDirectives(createElementVNode("div", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_el_input, {
              modelValue: filters.keyword,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
              size: "small",
              clearable: "",
              placeholder: "单号 / SKU / 移出库位",
              style: {"width":"208px"},
              onKeyup: _cache[2] || (_cache[2] = withKeys($event => (loadOrders(1)), ["enter"])),
              onClear: _cache[3] || (_cache[3] = $event => (loadOrders(1)))
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filters.zone,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.zone) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部库区",
              style: {"width":"128px"},
              onChange: _cache[5] || (_cache[5] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(zoneOptions, (z) => {
                  return createVNode(_component_el_option, {
                    key: z.value,
                    label: z.label,
                    value: z.value
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filters.status,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((filters.status) = $event)),
              size: "small",
              placeholder: "状态",
              style: {"width":"108px"},
              onChange: _cache[7] || (_cache[7] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (st) => {
                  return createVNode(_component_el_option, {
                    key: st.value,
                    label: st.label,
                    value: st.value
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_checkbox, {
              modelValue: filters.hasDraft,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((filters.hasDraft) = $event)),
              size: "small",
              onChange: _cache[9] || (_cache[9] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                createTextVNode("仅看有草稿", -1)
              ]))]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              size: "small",
              onClick: _cache[10] || (_cache[10] = $event => (loadOrders(1)))
            }, {
              default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ]),
          createElementVNode("span", _hoisted_20, toDisplayString(statusLabel.value) + " " + toDisplayString(ordersTotal.value) + " 张 · 每页 8 条", 1)
        ]),
        (loading.orders)
          ? (openBlock(), createElementBlock("div", _hoisted_21, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "ykcz-skeleton"
                })
              }), 64))
            ]))
          : (error.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(error.orders), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[11] || (_cache[11] = $event => (loadOrders()))
                }, {
                  default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!orders.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Files))
                    ]),
                    _: 1
                  }),
                  _cache[47] || (_cache[47] = createElementVNode("p", null, "当前筛选下没有待执行移库单", -1)),
                  createElementVNode("div", null, [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[12] || (_cache[12] = $event => (loadOrders(1)))
                    }, {
                      default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_24, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (o) => {
                    return (openBlock(), createElementBlock("article", {
                      key: o.transfer_id,
                      class: normalizeClass(["ykcz-card", { 'is-active': currentId.value === o.transfer_id }]),
                      tabindex: "0",
                      onClick: $event => (selectOrder(o, false)),
                      onKeydown: withKeys(withModifiers($event => (selectOrder(o, false)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("div", _hoisted_26, [
                        createElementVNode("b", null, toDisplayString(o.transfer_no), 1),
                        createElementVNode("span", _hoisted_27, toDisplayString(o.status_name || '待执行'), 1)
                      ]),
                      createElementVNode("div", _hoisted_28, [
                        createElementVNode("span", null, toDisplayString(o.out_location), 1),
                        _cache[48] || (_cache[48] = createElementVNode("i", null, "→", -1)),
                        createElementVNode("span", _hoisted_29, toDisplayString(o.in_location || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_30, [
                        createElementVNode("span", null, toDisplayString(o.sku_code), 1),
                        createElementVNode("span", _hoisted_31, "批次 " + toDisplayString(o.batch_no || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_32, [
                        createElementVNode("span", _hoisted_33, toDisplayString(o.transfer_qty), 1),
                        createElementVNode("span", _hoisted_34, "计划 " + toDisplayString(fmtTime(o.plan_time)), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["ykcz-avail", { 'is-zero': num(o.avail_qty) <= 0 }])
                        }, "可用 " + toDisplayString(num(o.avail_qty)), 3),
                        (num(o.has_draft) === 1)
                          ? (openBlock(), createElementBlock("span", _hoisted_35, "草稿"))
                          : createCommentVNode("", true)
                      ])
                    ], 42, _hoisted_25))
                  }), 128))
                ])),
        (ordersTotal.value > 8)
          ? (openBlock(), createElementBlock("div", _hoisted_36, [
              createVNode(_component_el_pagination, {
                small: "",
                background: "",
                layout: "prev, pager, next, total",
                total: ordersTotal.value,
                "page-size": 8,
                "current-page": ordersPage.value,
                onCurrentChange: loadOrders
              }, null, 8, ["total", "current-page"])
            ]))
          : createCommentVNode("", true)
      ], 512), [
        [vShow, step.value === 1]
      ]),
      withDirectives(createElementVNode("div", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[49] || (_cache[49] = createElementVNode("span", { class: "ykcz-pane__title" }, "移出台账与移库数量", -1)),
          createElementVNode("span", _hoisted_39, toDisplayString(current.value ? current.value.out_location + ' · ' + (current.value.sku_code || '') : ''), 1)
        ]),
        (loading.ledger)
          ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[50] || (_cache[50] = [
              createElementVNode("div", { class: "ykcz-skeleton" }, null, -1)
            ]))]))
          : (error.ledger)
            ? (openBlock(), createElementBlock("div", _hoisted_41, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(error.ledger), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: loadLedger
                }, {
                  default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!ledger.value)
              ? (openBlock(), createElementBlock("div", _hoisted_42, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Box))
                    ]),
                    _: 1
                  }),
                  _cache[54] || (_cache[54] = createElementVNode("p", null, "该移出库位在台账里没有可用量，无法办理", -1)),
                  createElementVNode("div", null, [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[13] || (_cache[13] = $event => (gotoStep(1)))
                    }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("换一张单", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadLedger
                    }, {
                      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_descriptions, {
                    column: 3,
                    border: "",
                    size: "small",
                    class: "ykcz-desc"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "台账编号" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.ledger_no), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "库位" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.location_code), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "货主" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.owner_name), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "SKU" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.sku_code), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "批次" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.batch_no), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "到期日" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(ledger.value.expire_date) + "（剩 " + toDisplayString(ledger.value.remain_days) + " 天）", 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createElementVNode("div", _hoisted_43, [
                    createElementVNode("div", _hoisted_44, [
                      createElementVNode("span", null, [
                        _cache[55] || (_cache[55] = createTextVNode("在库 ", -1)),
                        createElementVNode("b", _hoisted_45, toDisplayString(num(ledger.value.stock_qty)), 1)
                      ]),
                      createElementVNode("span", null, [
                        _cache[56] || (_cache[56] = createTextVNode("可用 ", -1)),
                        createElementVNode("b", _hoisted_46, toDisplayString(num(ledger.value.available_qty)), 1)
                      ]),
                      createElementVNode("span", null, [
                        _cache[57] || (_cache[57] = createTextVNode("锁定 ", -1)),
                        createElementVNode("b", _hoisted_47, toDisplayString(num(ledger.value.locked_qty)), 1)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_48, [
                      createElementVNode("i", {
                        class: "is-avail",
                        style: normalizeStyle({ width: availPercent.value + '%' })
                      }, null, 4),
                      createElementVNode("i", {
                        class: "is-lock",
                        style: normalizeStyle({ width: lockPercent.value + '%' })
                      }, null, 4)
                    ]),
                    createElementVNode("p", _hoisted_49, [
                      _cache[58] || (_cache[58] = createTextVNode("可用量取 M09 ", -1)),
                      _cache[59] || (_cache[59] = createElementVNode("code", null, "available_qty", -1)),
                      createTextVNode("；同 SKU 其它库位可用合计 " + toDisplayString(num(ledger.value.other_avail_qty)), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_50, [
                    _cache[62] || (_cache[62] = createElementVNode("span", { class: "ykcz-qtyform__label" }, "移库数量", -1)),
                    createVNode(_component_el_input_number, {
                      modelValue: qty.value,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((qty).value = $event)),
                      min: 1,
                      max: 9999,
                      step: 1,
                      size: "default",
                      disabled: readonly.value
                    }, null, 8, ["modelValue", "disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: readonly.value,
                      onClick: fillAvail
                    }, {
                      default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                        createTextVNode("填满可用量", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createElementVNode("span", _hoisted_51, [
                      _cache[61] || (_cache[61] = createTextVNode("执行后移出余量 ", -1)),
                      createElementVNode("b", _hoisted_52, toDisplayString(Math.max(num(ledger.value.stock_qty) - qty.value, 0)), 1)
                    ])
                  ]),
                  (qtyIssue.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_53, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, toDisplayString(qtyIssue.value), 1)
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_54, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleCheck))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, "数量校验通过：可用 " + toDisplayString(num(ledger.value.available_qty)) + "，本次移出 " + toDisplayString(qty.value), 1)
                      ]))
                ], 64))
      ], 512), [
        [vShow, step.value === 2]
      ]),
      withDirectives(createElementVNode("div", _hoisted_55, [
        createElementVNode("div", _hoisted_56, [
          _cache[63] || (_cache[63] = createElementVNode("span", { class: "ykcz-pane__title" }, "目标库位候选", -1)),
          createElementVNode("div", _hoisted_57, [
            createVNode(_component_el_select, {
              modelValue: filters.zone3,
              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((filters.zone3) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部库区",
              style: {"width":"116px"},
              onChange: _cache[16] || (_cache[16] = $event => (loadCandidates(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(zone3Options, (z) => {
                  return createVNode(_component_el_option, {
                    key: z,
                    label: z,
                    value: z
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filters.occupy,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((filters.occupy) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部占用状态",
              style: {"width":"136px"},
              onChange: _cache[18] || (_cache[18] = $event => (loadCandidates(1)))
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(occupyOptions.value, (o) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: o.value,
                    label: o.label,
                    value: o.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filters.minCap,
              "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((filters.minCap) = $event)),
              size: "small",
              clearable: "",
              placeholder: "最小容量",
              style: {"width":"112px"},
              onChange: _cache[20] || (_cache[20] = $event => (loadCandidates(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(capOptions, (c) => {
                  return createVNode(_component_el_option, {
                    key: c,
                    label: '≥ ' + c,
                    value: String(c)
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: filters.keyword3,
              "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((filters.keyword3) = $event)),
              size: "small",
              clearable: "",
              placeholder: "库位编码",
              style: {"width":"148px"},
              onKeyup: _cache[22] || (_cache[22] = withKeys($event => (loadCandidates(1)), ["enter"])),
              onClear: _cache[23] || (_cache[23] = $event => (loadCandidates(1)))
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("span", _hoisted_58, "候选 " + toDisplayString(candTotal.value) + " 个 · 每页 12 条", 1)
        ]),
        createElementVNode("div", _hoisted_59, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          }),
          createElementVNode("span", null, [
            _cache[64] || (_cache[64] = createTextVNode("原单移入库位 ", -1)),
            createElementVNode("b", null, toDisplayString(current.value ? current.value.in_location : '—'), 1),
            _cache[65] || (_cache[65] = createTextVNode(" 不在 M03 库位档案（也不在 M09 台账），容量未知、无法校验容量；请从下方候选选一个真实库位。", -1))
          ])
        ]),
        (loading.cand)
          ? (openBlock(), createElementBlock("div", _hoisted_60, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "ykcz-skeleton"
                })
              }), 64))
            ]))
          : (error.cand)
            ? (openBlock(), createElementBlock("div", _hoisted_61, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(error.cand), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[24] || (_cache[24] = $event => (loadCandidates()))
                }, {
                  default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!candidates.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_62, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Location))
                    ]),
                    _: 1
                  }),
                  _cache[69] || (_cache[69] = createElementVNode("p", null, "当前筛选下没有库位候选", -1)),
                  createElementVNode("div", null, [
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: relaxCand
                    }, {
                      default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                        createTextVNode("放宽容量", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[25] || (_cache[25] = $event => (loadCandidates(1)))
                    }, {
                      default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_63, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(candidates.value, (c) => {
                    return (openBlock(), createElementBlock("article", {
                      key: c.location_id,
                      class: normalizeClass(["ykcz-loc", { 'is-active': inLocation.value === c.location_code, 'is-off': num(c.location_capacity) < qty.value }]),
                      tabindex: "0",
                      onClick: $event => (pickLocation(c)),
                      onKeydown: withKeys(withModifiers($event => (pickLocation(c)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("div", _hoisted_65, [
                        createElementVNode("b", null, toDisplayString(c.location_code), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["ykcz-tag", occupyTone(c.occupy_status_name)])
                        }, toDisplayString(c.occupy_status_name || '—'), 3)
                      ]),
                      createElementVNode("p", _hoisted_66, toDisplayString(c.location_name), 1),
                      createElementVNode("div", _hoisted_67, [
                        createVNode(_component_el_progress, {
                          type: "circle",
                          percentage: capPercent(c),
                          width: 52,
                          "stroke-width": 6,
                          color: num(c.location_capacity) < qty.value ? '#D98A1F' : '#1B5FA8'
                        }, null, 8, ["percentage", "color"]),
                        createElementVNode("div", _hoisted_68, [
                          createElementVNode("span", null, [
                            _cache[70] || (_cache[70] = createTextVNode("容量 ", -1)),
                            createElementVNode("b", _hoisted_69, toDisplayString(num(c.location_capacity)), 1)
                          ]),
                          createElementVNode("span", _hoisted_70, toDisplayString(c.storage_zone) + " · " + toDisplayString(c.storage_attr_name || '—'), 1),
                          (num(c.location_capacity) < qty.value)
                            ? (openBlock(), createElementBlock("span", _hoisted_71, "容量不足（需 " + toDisplayString(qty.value) + "）", 1))
                            : (openBlock(), createElementBlock("span", _hoisted_72, "移入后占 " + toDisplayString(qty.value) + " / " + toDisplayString(num(c.location_capacity)), 1))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_73, [
                        createElementVNode("span", _hoisted_74, toDisplayString(num(c.has_same_batch) > 0 ? '已有同 SKU 台账' : '无同 SKU 台账'), 1)
                      ])
                    ], 42, _hoisted_64))
                  }), 128))
                ])),
        (candTotal.value > 12)
          ? (openBlock(), createElementBlock("div", _hoisted_75, [
              createVNode(_component_el_pagination, {
                small: "",
                background: "",
                layout: "prev, pager, next, total",
                total: candTotal.value,
                "page-size": 12,
                "current-page": candPage.value,
                onCurrentChange: loadCandidates
              }, null, 8, ["total", "current-page"])
            ]))
          : createCommentVNode("", true)
      ], 512), [
        [vShow, step.value === 3]
      ]),
      withDirectives(createElementVNode("div", _hoisted_76, [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("span", _hoisted_78, toDisplayString(isDone.value ? '执行回执' : '执行前校验清单'), 1),
          createElementVNode("span", _hoisted_79, toDisplayString(isDone.value ? (current.value ? current.value.transfer_no : '') : failCount.value + ' 条未通过 / 共 5 条'), 1)
        ]),
        (loading.detail)
          ? (openBlock(), createElementBlock("div", _hoisted_80, [...(_cache[71] || (_cache[71] = [
              createElementVNode("div", { class: "ykcz-skeleton" }, null, -1)
            ]))]))
          : (isDone.value)
            ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["ykcz-receipt", { 'is-void': current.value && current.value.status_name === '已作废' }])
              }, [
                createElementVNode("div", _hoisted_81, [
                  createElementVNode("span", {
                    class: normalizeClass(["ykcz-tag", 'is-' + statusTone(current.value.status_name)])
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(statusIcon(current.value.status_name))))
                      ]),
                      _: 1
                    }),
                    createTextVNode(toDisplayString(current.value.status_name), 1)
                  ], 2),
                  createElementVNode("span", null, [
                    _cache[72] || (_cache[72] = createTextVNode("流水号 ", -1)),
                    createElementVNode("b", null, toDisplayString(receipt.value.flow_no || '—'), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[73] || (_cache[73] = createTextVNode("实际执行时间 ", -1)),
                    createElementVNode("b", null, toDisplayString(current.value.actual_time ? fmtTime(current.value.actual_time) : '—'), 1)
                  ]),
                  (!current.value.actual_time)
                    ? (openBlock(), createElementBlock("span", _hoisted_82, "历史单无实际时间"))
                    : createCommentVNode("", true)
                ]),
                createVNode(_component_el_table, {
                  data: receiptRows.value,
                  size: "small",
                  border: "",
                  class: "ykcz-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "item",
                      label: "口径",
                      "min-width": "132"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "before",
                      label: "执行前",
                      "min-width": "96",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "after",
                      label: "执行后",
                      "min-width": "96",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "note",
                      label: "说明",
                      "min-width": "200",
                      "show-overflow-tooltip": ""
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("p", _hoisted_83, " 本次写库：M11 状态与实际时间 · M10 新增 1 条（" + toDisplayString(receipt.value.flow_no || '—') + "）· M09 移出减量与移入 " + toDisplayString(receipt.value.in_created ? '新增 1 行' : '加量 1 行') + "；当前 M09 " + toDisplayString(detail.value.ledger_total || '—') + " 行、M10 关联 " + toDisplayString(detail.value.rel_total || '—') + " 行。 ", 1)
              ], 2))
            : (openBlock(), createElementBlock("div", _hoisted_84, [
                createElementVNode("div", _hoisted_85, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(validations.value, (v, i) => {
                    return (openBlock(), createElementBlock("div", {
                      key: v.key,
                      class: normalizeClass(["ykcz-check__row", v.ok ? 'is-pass' : 'is-block'])
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          (openBlock(), createBlock(resolveDynamicComponent(v.ok ? unref(CircleCheck) : unref(CircleClose))))
                        ]),
                        _: 2
                      }, 1024),
                      createElementVNode("span", _hoisted_86, toDisplayString(i + 1), 1),
                      createElementVNode("span", _hoisted_87, toDisplayString(v.label), 1),
                      createElementVNode("span", _hoisted_88, toDisplayString(v.detail), 1),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        size: "small",
                        onClick: $event => (gotoStep(v.step))
                      }, {
                        default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                          createTextVNode("去处理", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ], 2))
                  }), 128))
                ]),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: "",
                  size: "small",
                  class: "ykcz-desc"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "移出台账" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(ledger.value ? ledger.value.ledger_no : '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "移出库位" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(current.value ? current.value.out_location : '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "移出前 / 后" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(ledger.value ? num(ledger.value.stock_qty) + ' → ' + Math.max(num(ledger.value.stock_qty) - qty.value, 0) : '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "移入库位" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(inLocation.value || '未选'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "移入前 / 后" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString((pickedLocation.value ? '0（台账无行）' : '—') + ' → ' + (pickedLocation.value ? qty.value : '—')), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "移库原因" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(current.value ? current.value.reason_name || '—' : '—'), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]))
      ], 512), [
        [vShow, step.value === 4]
      ])
    ]),
    createElementVNode("footer", _hoisted_89, [
      createElementVNode("div", _hoisted_90, [
        (step.value > 1)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "default",
              disabled: executing.value,
              onClick: _cache[26] || (_cache[26] = $event => (gotoStep(step.value - 1)))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(ArrowLeft))
                  ]),
                  _: 1
                }),
                _cache[75] || (_cache[75] = createElementVNode("span", null, "上一步", -1))
              ]),
              _: 1
            }, 8, ["disabled"]))
          : createCommentVNode("", true),
        (step.value < 4)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 1,
              type: "primary",
              size: "default",
              disabled: !canNext.value,
              onClick: nextStep
            }, {
              default: withCtx(() => [
                _cache[76] || (_cache[76] = createElementVNode("span", null, "下一步", -1)),
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(ArrowRight))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["disabled"]))
          : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              (!isDone.value)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    type: "primary",
                    size: "default",
                    loading: executing.value,
                    disabled: !allValid.value,
                    onClick: confirmExecute
                  }, {
                    default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                      createTextVNode("执行移库", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"]))
                : createCommentVNode("", true),
              (isDone.value && current.value && current.value.status_name === '已执行')
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "default",
                    disabled: revoking.value,
                    onClick: openRevoke
                  }, {
                    default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                      createTextVNode("作废", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
                : createCommentVNode("", true),
              (isDone.value)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 2,
                    size: "default",
                    onClick: nextOrder
                  }, {
                    default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                      createTextVNode("再办一单", -1)
                    ]))]),
                    _: 1
                  }))
                : createCommentVNode("", true)
            ], 64))
      ]),
      createElementVNode("div", _hoisted_91, [
        createElementVNode("span", {
          class: normalizeClass(["ykcz-save", 'is-' + draftState.value])
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(draftIcon.value)))
            ]),
            _: 1
          }),
          createTextVNode(toDisplayString(draftText.value), 1)
        ], 2),
        (isDone.value)
          ? (openBlock(), createElementBlock("span", _hoisted_92, "该单已" + toDisplayString(current.value && current.value.status_name) + "，不可再执行", 1))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: orderOpen.value,
      "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((orderOpen).value = $event)),
      title: "移库单（只读）",
      width: "80%",
      top: "5vh",
      class: "ykcz-dialog",
      onClosed: onOrderClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_93, [
          createElementVNode("p", _hoisted_94, " 只读查看：单号 " + toDisplayString(orderFormId.value ? (current.value && current.value.transfer_no) : '—') + " · 移出 " + toDisplayString(current.value ? current.value.out_location : '—') + " → 移入 " + toDisplayString(current.value ? current.value.in_location : '—') + " · 数量 " + toDisplayString(current.value ? current.value.transfer_qty : '—'), 1),
          (orderOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: orderPath,
                mode: "view",
                id: orderFormId.value
              }, null, 8, ["id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: revokeOpen.value,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((revokeOpen).value = $event)),
      title: "作废移库单",
      width: "560px",
      class: "ykcz-dialog",
      onClosed: _cache[31] || (_cache[31] = $event => (revokeReason.value = ''))
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[29] || (_cache[29] = $event => (revokeOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[81] || (_cache[81] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "danger",
          loading: revoking.value,
          disabled: !revokeReason.value.trim(),
          onClick: doRevoke
        }, {
          default: withCtx(() => [...(_cache[82] || (_cache[82] = [
            createTextVNode("确认作废", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_95, [
          _cache[80] || (_cache[80] = createElementVNode("p", null, "作废后：M11 写「已作废」、新增 1 条反向 M10 流水（数量为正）、M09 移出量与移入量回滚；该单不可再执行。", -1)),
          createVNode(_component_el_descriptions, {
            column: 2,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "移库单号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(current.value ? current.value.transfer_no : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "移库数量" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(qty.value), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "原流水号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(receipt.value.flow_no || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "将回滚" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(qty.value) + "（移出加回 / 移入扣回）", 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_el_form, {
            "label-width": "72px",
            class: "ykcz-revoke__form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "作废原因",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: revokeReason.value,
                    "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((revokeReason).value = $event)),
                    type: "textarea",
                    rows: 2,
                    maxlength: "100",
                    "show-word-limit": "",
                    placeholder: "例如：移入库位选错，需重新编排"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f2795a76"]]);

export { Page, Page as default };
