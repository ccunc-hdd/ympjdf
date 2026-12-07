const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, createBlock, withKeys, normalizeStyle, withModifiers, resolveDynamicComponent  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wyhsq",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "wyhsq-head" };
const _hoisted_3 = { class: "wyhsq-head__main" };
const _hoisted_4 = { class: "wyhsq-head__line" };
const _hoisted_5 = {
  key: 0,
  class: "wyhsq-chip is-info"
};
const _hoisted_6 = { class: "wyhsq-chips" };
const _hoisted_7 = { class: "wyhsq-chip" };
const _hoisted_8 = { class: "wyhsq-chip is-mute" };
const _hoisted_9 = { class: "wyhsq-chip is-mute" };
const _hoisted_10 = { class: "wyhsq-chip is-warn" };
const _hoisted_11 = { class: "wyhsq-chip is-danger" };
const _hoisted_12 = { class: "wyhsq-chip is-green" };
const _hoisted_13 = {
  key: 0,
  class: "wyhsq-chip is-info"
};
const _hoisted_14 = { class: "wyhsq-head__ops" };
const _hoisted_15 = { class: "wyhsq-grid" };
const _hoisted_16 = { class: "wyhsq-zone wyhsq-zone--queue" };
const _hoisted_17 = { class: "wyhsq-zone__head" };
const _hoisted_18 = { class: "wyhsq-zone__title-row" };
const _hoisted_19 = { class: "wyhsq-zone__count" };
const _hoisted_20 = {
  class: "wyhsq-seg",
  role: "group",
  "aria-label": "审批状态筛选"
};
const _hoisted_21 = ["aria-pressed", "onClick"];
const _hoisted_22 = { class: "wyhsq-filters" };
const _hoisted_23 = { class: "wyhsq-zone__body" };
const _hoisted_24 = {
  key: 0,
  class: "wyhsq-skel"
};
const _hoisted_25 = {
  key: 1,
  class: "wyhsq-state is-error"
};
const _hoisted_26 = {
  key: 2,
  class: "wyhsq-state is-empty"
};
const _hoisted_27 = {
  key: 3,
  class: "wyhsq-queue"
};
const _hoisted_28 = ["aria-selected", "onClick"];
const _hoisted_29 = { class: "wyhsq-card__top" };
const _hoisted_30 = { class: "wyhsq-card__no" };
const _hoisted_31 = { class: "wyhsq-card__mid" };
const _hoisted_32 = { class: "wyhsq-card__store" };
const _hoisted_33 = { class: "wyhsq-card__qty" };
const _hoisted_34 = { class: "wyhsq-card__bot" };
const _hoisted_35 = { class: "wyhsq-card__flags" };
const _hoisted_36 = {
  key: 0,
  class: "wyhsq-flag is-danger"
};
const _hoisted_37 = {
  key: 1,
  class: "wyhsq-flag is-warn"
};
const _hoisted_38 = { class: "wyhsq-zone__foot" };
const _hoisted_39 = { class: "wyhsq-zone wyhsq-zone--detail" };
const _hoisted_40 = { class: "wyhsq-zone__head" };
const _hoisted_41 = { class: "wyhsq-zone__title-row" };
const _hoisted_42 = {
  key: 0,
  class: "wyhsq-zone__count"
};
const _hoisted_43 = { class: "wyhsq-zone__body" };
const _hoisted_44 = { class: "wyhsq-detail-wrap" };
const _hoisted_45 = {
  key: 0,
  class: "wyhsq-skel wyhsq-skel--lines"
};
const _hoisted_46 = {
  key: 1,
  class: "wyhsq-state is-error"
};
const _hoisted_47 = {
  key: 2,
  class: "wyhsq-state is-empty"
};
const _hoisted_48 = {
  key: 3,
  class: "wyhsq-panel wyhsq-panel--detail"
};
const _hoisted_49 = { class: "wyhsq-panel__head" };
const _hoisted_50 = { class: "wyhsq-panel__no" };
const _hoisted_51 = { class: "wyhsq-panel__ops" };
const _hoisted_52 = { class: "wyhsq-detail__hint" };
const _hoisted_53 = { class: "wyhsq-panel wyhsq-panel--avail" };
const _hoisted_54 = { class: "wyhsq-panel__head" };
const _hoisted_55 = { class: "wyhsq-avail__sum" };
const _hoisted_56 = { class: "wyhsq-panel__ops" };
const _hoisted_57 = {
  key: 0,
  class: "wyhsq-skel wyhsq-skel--bars"
};
const _hoisted_58 = {
  key: 1,
  class: "wyhsq-state is-error is-mini"
};
const _hoisted_59 = {
  key: 2,
  class: "wyhsq-state is-empty is-mini"
};
const _hoisted_60 = {
  key: 3,
  class: "wyhsq-avail"
};
const _hoisted_61 = { class: "wyhsq-bar__name" };
const _hoisted_62 = { class: "wyhsq-bar__track" };
const _hoisted_63 = { class: "wyhsq-bar__num" };
const _hoisted_64 = { class: "wyhsq-bar__owner" };
const _hoisted_65 = {
  key: 0,
  class: "wyhsq-avail__more"
};
const _hoisted_66 = { class: "wyhsq-panel wyhsq-panel--form" };
const _hoisted_67 = {
  key: 0,
  class: "wyhsq-form__err"
};
const _hoisted_68 = { class: "wyhsq-form__ops" };
const _hoisted_69 = { class: "wyhsq-zone wyhsq-zone--timeline" };
const _hoisted_70 = { class: "wyhsq-zone__head" };
const _hoisted_71 = { class: "wyhsq-zone__title-row" };
const _hoisted_72 = { class: "wyhsq-zone__count" };
const _hoisted_73 = { class: "wyhsq-zone__body" };
const _hoisted_74 = { class: "wyhsq-timeline-wrap" };
const _hoisted_75 = {
  key: 0,
  class: "wyhsq-skel wyhsq-skel--nodes"
};
const _hoisted_76 = {
  key: 1,
  class: "wyhsq-state is-error"
};
const _hoisted_77 = {
  key: 2,
  class: "wyhsq-state is-empty"
};
const _hoisted_78 = {
  key: 3,
  class: "wyhsq-tl"
};
const _hoisted_79 = { class: "wyhsq-tl__dot" };
const _hoisted_80 = { class: "wyhsq-tl__card" };
const _hoisted_81 = { class: "wyhsq-tl__line" };
const _hoisted_82 = { class: "wyhsq-tl__label" };
const _hoisted_83 = {
  key: 0,
  class: "wyhsq-tag is-danger"
};
const _hoisted_84 = { class: "wyhsq-tl__desc" };
const _hoisted_85 = { class: "wyhsq-actions" };
const _hoisted_86 = { class: "wyhsq-actions__slot" };
const PER_PAGE = 10;
const AVAIL_FIRST = 6;
const AVAIL_ALL = 50;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, RefreshLeft, Search, WarningFilled, FolderOpened, Document, DocumentCopy,
  Clock, CircleCheck, Van, CircleClose, EditPen
 } = window.ElementPlusIconsVue || {};
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  queue: '/api/lc/data-service/kh_wdyhsq_queue',
  stat: '/api/lc/data-service/kh_wdyhsq_stat',
  detail: '/api/lc/data-service/kh_wdyhsq_detail',
  avail: '/api/lc/data-service/kh_wdyhsq_avail',
  submit: '/api/lc/data-service/kh_wdyhsq_submit',
  withdraw: '/api/lc/data-service/kh_wdyhsq_withdraw'
};
const STATUS_ORDER = ['待提交', '待审核', '已受理', '已转出库单', '已撤销'];
const TONE = { 待提交: 'is-mute', 待审核: 'is-warn', 已受理: 'is-blue', 已转出库单: 'is-green', 已撤销: 'is-faint' };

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
function fmt(v) {
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}
function shortDate(v) {
  const s = String(v || '');
  return s.length >= 10 ? s.slice(5, 10) : (s || '—')
}
function shortTime(v) {
  const s = String(v || '');
  return s.length >= 16 ? s.slice(5, 16) : (s || '—')
}
function statusKeyByName(name) {
  const hit = statusRows.value.find(r => r.status_name === name);
  return hit ? hit.status_key : ''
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
function affected(data) {
  if (data === null || data === undefined) return 0
  if (typeof data === 'number') return data
  if (typeof data === 'string' && data !== '') return Number(data) || 0
  if (typeof data === 'object') {
    const v = data.affected !== undefined ? data.affected : (data.count !== undefined ? data.count : data.total);
    return Number(v) || 0
  }
  return 0
}

const stat = reactive({
  queue_cnt: 0, pending_cnt: 0, overdue_cnt: 0, transferred_cnt: 0,
  available_sum: 0, store_cnt: 0, stat_time: ''
});
const statusRows = ref([]);
const storeRows = ref([]);
const availTotal = ref(0);
const availNote = ref('全仓口径');

const storeOptions = computed(() => storeRows.value.map(r => r.status_key || r.status_name).filter(Boolean));

const statusKey = ref('all');
const storeName = ref('');
const keyword = ref('');
const page = ref(1);

const queueRows = ref([]);
const queueTotal = ref(0);
const queueLoading = ref(false);
const queueError = ref(false);
const refreshing = ref(false);
const restoredHint = ref('');
let queueSeq = 0;

const selected = ref(null);
const detail = ref(null);
const detailLoading = ref(false);
const detailError = ref(false);
let detailSeq = 0;

const availRows = ref([]);
const availTotalRows = ref(0);
const availExpanded = ref(false);
const availLoading = ref(false);
const availError = ref(false);

const submitting = ref(false);
const withdrawing = ref(false);
const formError = ref('');
const formRef = ref(null);

function todayStr() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day
}
function tomorrowStr() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day
}
const form = reactive({
  storeName: '',
  totalQty: 10,
  requireDate: tomorrowStr(),
  summary: ''
});
const rules = {
  storeName: [{ required: true, message: '请选择或填写门店', trigger: 'change' }],
  totalQty: [
    { required: true, message: '请填要货数量', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (!value || Number(value) <= 0) callback(new Error('要货数量须大于 0'));
        else if (Number(value) > availTotal.value) callback(new Error('超出全仓可供量 ' + fmt(availTotal.value)));
        else callback();
      },
      trigger: ['blur', 'change']
    }
  ],
  requireDate: [
    { required: true, message: '请选需求日期', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value && value < todayStr()) callback(new Error('需求日不得早于今天'));
        else callback();
      },
      trigger: 'change'
    }
  ]
};

const statusSegs = computed(() => {
  const list = [{ key: 'all', label: '全部', cnt: num(stat.queue_cnt), tone: 'is-blue' }];
  const sorted = statusRows.value.slice().sort((a, b) => STATUS_ORDER.indexOf(a.status_name) - STATUS_ORDER.indexOf(b.status_name));
  sorted.forEach(r => {
    list.push({ key: r.status_key, label: r.status_name, cnt: num(r.cnt), tone: TONE[r.status_name] || 'is-mute' });
  });
  return list
});
const dirtyFilter = computed(() => statusKey.value !== 'all' || !!storeName.value || !!keyword.value);
const qtyOver = computed(() => Number(form.totalQty) > num(availTotal.value));
const overQty = computed(() => Number(form.totalQty) - num(availTotal.value));
const canSubmit = computed(() => {
  return !!form.storeName && Number(form.totalQty) > 0 && !qtyOver.value && !!form.requireDate && form.requireDate >= todayStr()
});
const withdrawable = computed(() => !!detail.value && detail.value.status_name === '待审核');

function statusTone(name) {
  return TONE[name] || 'is-mute'
}
function isOverdue(row) {
  return Number(row.overdue_flag) === 1
}
function barWidth(item) {
  const max = Math.max.apply(null, availRows.value.map(r => num(r.available_qty)).concat([1]));
  return Math.max(4, Math.round(num(item.available_qty) / max * 100)) + '%'
}
const availBars = computed(() => availExpanded.value ? availRows.value : availRows.value.slice(0, AVAIL_FIRST));

const timeline = computed(() => {
  const d = detail.value;
  if (!d) return []
  const name = d.status_name;
  const withdrawn = name === '已撤销';
  const idx = STATUS_ORDER.indexOf(name);
  const overdue = Number(d.overdue_flag) === 1;
  const nodes = [
    { key: 'submit', label: '提交申请', icon: EditPen, desc: '提交时间 ' + (d.apply_time || '—') },
    { key: 'audit', label: '待审核', icon: Clock, desc: '' },
    { key: 'accept', label: '已受理', icon: CircleCheck, desc: '' },
    { key: 'transfer', label: '已转出库单', icon: Van, desc: d.outbound_no ? '出库单 ' + d.outbound_no : '未转单' }
  ];
  if (withdrawn) {
    return [
      { key: 'submit', label: '提交申请', icon: EditPen, desc: '提交时间 ' + (d.apply_time || '—'), state: 'done' },
      { key: 'revoked', label: '已撤销', icon: CircleClose, desc: '已撤回，不再进入审批', state: 'revoked' },
      { key: 'accept', label: '已受理', icon: CircleCheck, desc: '已撤回，未受理', state: 'pending' },
      { key: 'transfer', label: '已转出库单', icon: Van, desc: '已撤回，未转单', state: 'pending' }
    ]
  }
  const cur = idx < 0 ? 0 : idx;
  nodes.forEach((n, i) => {
    n.state = i < cur ? 'done' : (i === cur ? 'current' : 'pending');
  });
  if (name === '待审核') {
    nodes[1].desc = overdue ? '已等待 ' + d.pending_days + ' 天（超过 2 天）' : '已等待 ' + d.pending_days + ' 天';
  } else if (name === '已受理' || name === '已转出库单') {
    nodes[1].desc = '审批通过';
    nodes[2].desc = name === '已转出库单' ? '已完成受理' : '备货中，等待转出库单';
  } else if (name === '待提交') {
    nodes[1].desc = '待提交，未进入审批';
    nodes[2].desc = '未开始';
    nodes[3].desc = '未转单';
  }
  return nodes
});

function queryState() {
  try {
    const q = new URLSearchParams(location.search);
    return {
      status: q.get('status') || '',
      store: q.get('store') || '',
      kw: q.get('kw') || '',
      apply: q.get('apply') || '',
      page: q.get('page') || ''
    }
  } catch (e) {
    return { status: '', store: '', kw: '', apply: '', page: '' }
  }
}
function writeQuery() {
  try {
    const q = new URLSearchParams();
    if (statusKey.value !== 'all') q.set('status', statusKey.value);
    if (storeName.value) q.set('store', storeName.value);
    if (keyword.value) q.set('kw', keyword.value);
    if (selected.value) q.set('apply', selected.value.id);
    if (page.value > 1) q.set('page', String(page.value));
    const qs = q.toString();
    const next = location.pathname + (qs ? '?' + qs : '') + location.hash;
    history.replaceState(null, '', next);
  } catch (e) { /* 地址栏不可写时忽略 */ }
}

async function loadStat() {
  try {
    const res = await callService(API.stat, {
      userId: operatorId, storeName: storeName.value, keyword: keyword.value
    });
    statusRows.value = [];
    storeRows.value = [];
    res.rows.forEach(r => {
      if (r.kind === 'stat') {
        stat.queue_cnt = num(r.queue_cnt);
        stat.pending_cnt = num(r.pending_cnt);
        stat.overdue_cnt = num(r.overdue_cnt);
        stat.transferred_cnt = num(r.transferred_cnt);
        stat.available_sum = num(r.available_sum);
        stat.store_cnt = num(r.store_cnt);
        stat.stat_time = r.stat_time || '';
        availTotal.value = num(r.available_sum);
        availNote.value = '全仓口径';
      } else if (r.kind === 'store') {
        storeRows.value.push(r);
      } else {
        statusRows.value.push(r);
      }
    });
  } catch (e) {
    stat.stat_time = '';
  }
}

async function loadQueue(reselect) {
  const mine = ++queueSeq;
  queueLoading.value = true;
  queueError.value = false;
  try {
    const res = await callService(API.queue, {
      userId: operatorId,
      storeName: storeName.value,
      statusId: statusKey.value,
      keyword: keyword.value,
      page: page.value,
      perPage: PER_PAGE
    });
    if (mine !== queueSeq) return null
    queueRows.value = res.rows;
    queueTotal.value = res.total;
    if (!res.rows.length) {
      selected.value = null;
      detail.value = null;
      return null
    }
    let target = null;
    if (reselect && selected.value) {
      target = res.rows.find(r => r.id === selected.value.id) || null;
    }
    if (!target) target = res.rows[0];
    selectRow(target, true);
    return target
  } catch (e) {
    if (mine !== queueSeq) return null
    queueError.value = true;
    queueRows.value = [];
    queueTotal.value = 0;
    return null
  } finally {
    if (mine === queueSeq) queueLoading.value = false;
  }
}

function selectRow(row, silent) {
  selected.value = row;
  if (!silent && !form.storeName) form.storeName = row.store_name || '';
  loadDetail(row.id);
  writeQuery();
}

async function loadDetail(applyId) {
  const mine = ++detailSeq;
  detailLoading.value = true;
  detailError.value = false;
  try {
    const res = await callService(API.detail, { applyId: applyId, userId: operatorId });
    if (mine !== detailSeq) return
    detail.value = res.rows.length ? res.rows[0] : null;
    if (detail.value && detail.value.available_sum !== undefined && !availTotal.value) {
      availTotal.value = num(detail.value.available_sum);
    }
  } catch (e) {
    if (mine !== detailSeq) return
    detailError.value = true;
    detail.value = null;
  } finally {
    if (mine === detailSeq) detailLoading.value = false;
  }
}
function reloadDetail() {
  if (selected.value) loadDetail(selected.value.id);
}

async function loadAvail(all) {
  availLoading.value = true;
  availError.value = false;
  try {
    const res = await callService(API.avail, {
      keyword: '', page: 1, perPage: all ? AVAIL_ALL : AVAIL_FIRST
    });
    availRows.value = res.rows;
    availTotalRows.value = res.total;
  } catch (e) {
    availError.value = true;
    availRows.value = [];
  } finally {
    availLoading.value = false;
  }
}
function toggleAvail() {
  availExpanded.value = !availExpanded.value;
  loadAvail(availExpanded.value);
  writeQuery();
}

function pickStatus(key) {
  if (statusKey.value === key) return
  statusKey.value = key;
  page.value = 1;
  selected.value = null;
  detail.value = null;
  loadQueue();
  writeQuery();
}
function onFilterChange() {
  page.value = 1;
  loadStat();
  loadQueue();
  writeQuery();
}
function onPageChange(p) {
  page.value = p;
  loadQueue();
  writeQuery();
}
function clearFilters() {
  statusKey.value = 'all';
  storeName.value = '';
  keyword.value = '';
  page.value = 1;
  loadStat();
  loadQueue();
  writeQuery();
}
async function reloadAll() {
  refreshing.value = true;
  try {
    await loadStat();
    await loadQueue(true);
    if (availExpanded.value) await loadAvail(true);
  } finally {
    refreshing.value = false;
  }
}

function disablePast(date) {
  return date.getTime() < new Date(todayStr() + 'T00:00:00').getTime()
}
function resetForm() {
  form.storeName = '';
  form.totalQty = 10;
  form.requireDate = tomorrowStr();
  form.summary = '';
  formError.value = '';
  if (formRef.value) formRef.value.clearValidate();
}
function newApplyNo() {
  const s = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 5).toUpperCase();
  return 'TEST-M21R-' + s + r
}

async function submitForm() {
  if (submitting.value) return
  formError.value = '';
  if (!form.storeName) {
    formError.value = '请选择或填写门店';
    return
  }
  if (Number(form.totalQty) <= 0) {
    formError.value = '要货数量须大于 0';
    return
  }
  if (qtyOver.value) {
    formError.value = '超出全仓可供量 ' + fmt(availTotal.value) + '，当前 ' + fmt(form.totalQty);
    return
  }
  if (!form.requireDate || form.requireDate < todayStr()) {
    formError.value = '需求日不得早于今天';
    return
  }
  submitting.value = true;
  try {
    const res = await callService(API.submit, {
      applyNo: newApplyNo(),
      storeName: form.storeName,
      totalQty: String(form.totalQty),
      requireDate: form.requireDate,
      summary: form.summary,
      userId: operatorId
    });
    const n = affected(res.data);
    if (n < 1) {
      formError.value = '提交未写入：超出可供量或单号重复，请刷新后重试';
      ElMessage.warning(formError.value);
      return
    }
    ElMessage.success('要货申请已提交，状态「待审核」');
    const keepStore = form.storeName;
    statusKey.value = statusKeyByName('待审核') || 'all';
    page.value = 1;
    resetForm();
    form.storeName = keepStore;
    await loadStat();
    await loadQueue();
    writeQuery();
  } catch (e) {
    formError.value = '提交失败：' + (e && e.message ? e.message : '网络异常');
    ElMessage.error(formError.value);
  } finally {
    submitting.value = false;
  }
}

async function confirmWithdraw() {
  if (!detail.value || !withdrawable.value || withdrawing.value) return
  const row = detail.value;
  try {
    await ElMessageBox.confirm(
      '撤回后不可恢复：' + row.apply_no + '（' + row.store_name + '，数量 ' + fmt(row.total_qty) + '）',
      '确认撤回要货申请',
      { confirmButtonText: '确认撤回', cancelButtonText: '再想想', type: 'warning', customClass: 'wyhsq-confirm' }
    );
  } catch (e) {
    return
  }
  withdrawing.value = true;
  try {
    const res = await callService(API.withdraw, { applyId: row.id, userId: operatorId });
    const n = affected(res.data);
    if (n < 1) {
      ElMessage.warning('该单已不可撤回，正在刷新');
    } else {
      ElMessage.success('已撤回，状态「已撤销」');
    }
    await loadStat();
    await loadQueue(true);
    if (selected.value) await loadDetail(selected.value.id);
    writeQuery();
  } catch (e) {
    ElMessage.error('撤回失败：' + (e && e.message ? e.message : '网络异常'));
  } finally {
    withdrawing.value = false;
  }
}

function goArrivals(row) {
  const store = row && row.store_name ? row.store_name : (storeName.value || '');
  const prefix = location.pathname.replace(/\/dynamic\/.*$/, '');
  const url = prefix + '/dynamic/lc_delivery_order_ympjdf/kh-wddh' + (store ? '?store=' + encodeURIComponent(store) : '');
  location.assign(url);
}

function copyText(text) {
  if (!text) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
      ElMessage.success('已复制：' + text);
      return
    }
  } catch (e) { /* 降级 */ }
  ElMessage.info(text);
}

function restoreState() {
  const q = queryState();
  if (q.status) statusKey.value = q.status;
  if (q.store) {
    storeName.value = q.store;
    form.storeName = q.store;
  }
  if (q.kw) keyword.value = q.kw;
  if (q.page && Number(q.page) > 0) page.value = Number(q.page);
  return q
}

async function bootstrap() {
  const q = restoreState();
  await loadStat();
  await loadAvail(false);
  const first = await loadQueue();
  if (q.apply) {
    const hit = queueRows.value.find(r => r.id === q.apply);
    if (hit) selectRow(hit, true);
    else if (first) restoredHint.value = '单号已失效，已回到首条';
  }
  if (first) form.storeName = form.storeName || first.store_name || '';
}

onMounted(bootstrap);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_tooltip = resolveComponent("el-tooltip");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[13] || (_cache[13] = createElementVNode("h1", { class: "wyhsq-head__title" }, "我的要货申请", -1)),
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "wyhsq-head__badge" }, "队列 → 详情 → 时间轴", -1)),
          (restoredHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(restoredHint.value), 1))
            : createCommentVNode("", true)
        ]),
        _cache[15] || (_cache[15] = createElementVNode("p", { class: "wyhsq-head__sub" }, "左栏按审批状态切本店要货队列，中栏看选中单详情与全仓可供量并就地新建要货，右栏看审批时间轴与撤回、到货入口。", -1)),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "登录人 " + toDisplayString(unref(operatorName)), 1),
          createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1),
          createElementVNode("span", _hoisted_9, "排队 " + toDisplayString(stat.queue_cnt) + " 单", 1),
          createElementVNode("span", _hoisted_10, "待审核 " + toDisplayString(stat.pending_cnt), 1),
          createElementVNode("span", _hoisted_11, "超 2 天 " + toDisplayString(stat.overdue_cnt), 1),
          createElementVNode("span", _hoisted_12, "全仓可供 " + toDisplayString(fmt(availTotal.value)), 1),
          (availNote.value)
            ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(availNote.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_14, [
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          icon: unref(RefreshLeft),
          disabled: !dirtyFilter.value,
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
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
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_15, [
      createElementVNode("aside", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "wyhsq-zone__title" }, "① 要货队列", -1)),
            createElementVNode("span", _hoisted_19, "共 " + toDisplayString(queueTotal.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_20, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusSegs.value, (seg) => {
              return (openBlock(), createElementBlock("button", {
                key: 'seg' + seg.key,
                type: "button",
                class: normalizeClass(["wyhsq-seg__btn", [seg.tone, { 'is-on': statusKey.value === seg.key }]]),
                "aria-pressed": statusKey.value === seg.key,
                onClick: $event => (pickStatus(seg.key))
              }, [
                createElementVNode("span", null, toDisplayString(seg.label), 1),
                createElementVNode("em", null, toDisplayString(seg.cnt), 1)
              ], 10, _hoisted_21))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_22, [
            createVNode(_component_el_select, {
              modelValue: storeName.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((storeName).value = $event)),
              size: "small",
              placeholder: "全部门店",
              clearable: "",
              class: "wyhsq-store",
              onChange: onFilterChange
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(storeOptions.value, (s) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: s,
                    label: s,
                    value: s
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
              size: "small",
              placeholder: "单号 / 门店",
              clearable: "",
              "prefix-icon": unref(Search),
              onKeyup: withKeys(onFilterChange, ["enter"]),
              onClear: onFilterChange
            }, null, 8, ["modelValue", "prefix-icon"])
          ])
        ]),
        createElementVNode("div", _hoisted_23, [
          createVNode(_component_el_scrollbar, { class: "wyhsq-scroll" }, {
            default: withCtx(() => [
              (queueLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                      return createElementVNode("div", {
                        key: 'qs' + i,
                        class: "wyhsq-skel__card"
                      })
                    }), 64))
                  ]))
                : (queueError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_25, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(WarningFilled))
                        ]),
                        _: 1
                      }),
                      _cache[20] || (_cache[20] = createElementVNode("p", null, "队列加载失败", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: _cache[2] || (_cache[2] = $event => (loadQueue()))
                      }, {
                        default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!queueRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_26, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(FolderOpened))
                          ]),
                          _: 1
                        }),
                        _cache[22] || (_cache[22] = createElementVNode("p", null, "本店暂无要货单", -1)),
                        (statusKey.value !== 'all')
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              size: "small",
                              text: "",
                              onClick: _cache[3] || (_cache[3] = $event => (pickStatus('all')))
                            }, {
                              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                                createTextVNode("切全部状态", -1)
                              ]))]),
                              _: 1
                            }))
                          : createCommentVNode("", true)
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_27, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(queueRows.value, (row) => {
                          return (openBlock(), createElementBlock("button", {
                            key: 'q' + row.id,
                            type: "button",
                            class: normalizeClass(["wyhsq-card", { 'is-on': selected.value && selected.value.id === row.id, 'is-overdue': isOverdue(row) }]),
                            "aria-selected": !!(selected.value && selected.value.id === row.id),
                            onClick: $event => (selectRow(row))
                          }, [
                            createElementVNode("div", _hoisted_29, [
                              createElementVNode("span", _hoisted_30, toDisplayString(row.apply_no), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["wyhsq-tag", statusTone(row.status_name)])
                              }, toDisplayString(row.status_name), 3)
                            ]),
                            createElementVNode("div", _hoisted_31, [
                              createElementVNode("span", _hoisted_32, toDisplayString(row.store_name), 1),
                              createElementVNode("span", _hoisted_33, toDisplayString(fmt(row.total_qty)), 1)
                            ]),
                            createElementVNode("div", _hoisted_34, [
                              createElementVNode("span", null, "需求 " + toDisplayString(shortDate(row.require_date)), 1),
                              createElementVNode("span", null, "申请 " + toDisplayString(shortTime(row.apply_time)), 1)
                            ]),
                            createElementVNode("div", _hoisted_35, [
                              (isOverdue(row))
                                ? (openBlock(), createElementBlock("span", _hoisted_36, [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        createVNode(unref(WarningFilled))
                                      ]),
                                      _: 1
                                    }),
                                    createTextVNode("已等 " + toDisplayString(row.pending_days) + " 天（>2 天） ", 1)
                                  ]))
                                : (row.status_name === '待审核')
                                  ? (openBlock(), createElementBlock("span", _hoisted_37, "已等 " + toDisplayString(row.pending_days) + " 天", 1))
                                  : createCommentVNode("", true),
                              createElementVNode("span", {
                                class: normalizeClass(["wyhsq-flag", row.outbound_no ? 'is-green' : 'is-mute'])
                              }, toDisplayString(row.outbound_no ? '已转单 ' + row.outbound_no : '未转单'), 3)
                            ])
                          ], 10, _hoisted_28))
                        }), 128))
                      ]))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_38, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            total: queueTotal.value,
            "page-size": PER_PAGE,
            "current-page": page.value,
            disabled: queueLoading.value,
            onCurrentChange: onPageChange
          }, null, 8, ["total", "current-page", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_39, [
        createElementVNode("div", _hoisted_40, [
          createElementVNode("div", _hoisted_41, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "wyhsq-zone__title" }, "② 详情与要货", -1)),
            (detail.value)
              ? (openBlock(), createElementBlock("span", _hoisted_42, toDisplayString(detail.value.apply_no), 1))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_43, [
          createVNode(_component_el_scrollbar, { class: "wyhsq-scroll" }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_44, [
                (detailLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_45, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                        return createElementVNode("div", {
                          key: 'ds' + i,
                          class: "wyhsq-skel__line"
                        })
                      }), 64))
                    ]))
                  : (detailError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_46, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(WarningFilled))
                          ]),
                          _: 1
                        }),
                        _cache[25] || (_cache[25] = createElementVNode("p", null, "详情加载失败", -1)),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: reloadDetail
                        }, {
                          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!detail.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_47, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Document))
                            ]),
                            _: 1
                          }),
                          _cache[26] || (_cache[26] = createElementVNode("p", null, "点左栏任一单看详情", -1))
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_48, [
                          createElementVNode("div", _hoisted_49, [
                            createElementVNode("span", _hoisted_50, toDisplayString(detail.value.apply_no), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["wyhsq-tag", statusTone(detail.value.status_name)])
                            }, toDisplayString(detail.value.status_name), 3),
                            createElementVNode("span", _hoisted_51, [
                              createVNode(_component_el_button, {
                                size: "small",
                                text: "",
                                icon: unref(DocumentCopy),
                                onClick: _cache[4] || (_cache[4] = $event => (copyText(detail.value.apply_no)))
                              }, {
                                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                                  createTextVNode("复制单号", -1)
                                ]))]),
                                _: 1
                              }, 8, ["icon"]),
                              (detail.value.outbound_no)
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 0,
                                    size: "small",
                                    text: "",
                                    type: "primary",
                                    onClick: _cache[5] || (_cache[5] = $event => (goArrivals(detail.value)))
                                  }, {
                                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                                      createTextVNode("看转单", -1)
                                    ]))]),
                                    _: 1
                                  }))
                                : createCommentVNode("", true)
                            ])
                          ]),
                          createVNode(_component_el_descriptions, {
                            column: 2,
                            border: "",
                            size: "small",
                            class: "wyhsq-desc"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_descriptions_item, { label: "门店" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.store_name), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "要货数量" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(fmt(detail.value.total_qty)), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "需求日期" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.require_date || '—'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.apply_time), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "审批状态" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.status_name), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "转单出库单号" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.outbound_no || '未转单'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, {
                                label: "摘要",
                                span: 2
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.summary || '—'), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createElementVNode("div", _hoisted_52, [
                            createElementVNode("span", null, "需求日距今 " + toDisplayString(detail.value.require_in_days) + " 天", 1),
                            createElementVNode("span", null, "本店待审核合计 " + toDisplayString(fmt(detail.value.pending_qty)), 1)
                          ])
                        ])),
                createElementVNode("div", _hoisted_53, [
                  createElementVNode("div", _hoisted_54, [
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "wyhsq-panel__title" }, "全仓可供量", -1)),
                    createElementVNode("span", _hoisted_55, toDisplayString(fmt(availTotal.value)), 1),
                    createElementVNode("span", _hoisted_56, [
                      createVNode(_component_el_button, {
                        size: "small",
                        text: "",
                        type: "primary",
                        onClick: toggleAvail
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(availExpanded.value ? '收起' : '展开全部'), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _cache[33] || (_cache[33] = createElementVNode("p", { class: "wyhsq-avail__note" }, [
                    createTextVNode("口径：M09 全仓 "),
                    createElementVNode("code", null, "available_qty"),
                    createTextVNode(" 合计；M09 无门店字段，暂无可供量按门店拆分。")
                  ], -1)),
                  (availLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_57, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                          return createElementVNode("div", {
                            key: 'as' + i,
                            class: "wyhsq-skel__line"
                          })
                        }), 64))
                      ]))
                    : (availError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_58, [
                          _cache[31] || (_cache[31] = createElementVNode("p", null, "可供量加载失败", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            onClick: _cache[6] || (_cache[6] = $event => (loadAvail()))
                          }, {
                            default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!availRows.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[32] || (_cache[32] = [
                            createElementVNode("p", null, "M09 暂无可用库存", -1)
                          ]))]))
                        : (openBlock(), createElementBlock("div", _hoisted_60, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(availBars.value, (item) => {
                              return (openBlock(), createElementBlock("div", {
                                key: 'av' + item.sku_code,
                                class: "wyhsq-bar"
                              }, [
                                createElementVNode("span", _hoisted_61, toDisplayString(item.sku_code), 1),
                                createElementVNode("span", _hoisted_62, [
                                  createElementVNode("i", {
                                    style: normalizeStyle({ width: barWidth(item) })
                                  }, null, 4)
                                ]),
                                createElementVNode("span", _hoisted_63, toDisplayString(fmt(item.available_qty)), 1),
                                createElementVNode("span", _hoisted_64, toDisplayString(item.owner_name), 1)
                              ]))
                            }), 128)),
                            (availTotalRows.value > availRows.value.length)
                              ? (openBlock(), createElementBlock("div", _hoisted_65, " 仅列 " + toDisplayString(availRows.value.length) + " / " + toDisplayString(availTotalRows.value) + " 个 SKU ", 1))
                              : createCommentVNode("", true)
                          ]))
                ]),
                createElementVNode("div", _hoisted_66, [
                  _cache[36] || (_cache[36] = createElementVNode("div", { class: "wyhsq-panel__head" }, [
                    createElementVNode("span", { class: "wyhsq-panel__title" }, "新建要货"),
                    createElementVNode("span", { class: "wyhsq-panel__sub" }, "落 M21 1 行「待审核」")
                  ], -1)),
                  createVNode(_component_el_form, {
                    ref_key: "formRef",
                    ref: formRef,
                    model: form,
                    rules: rules,
                    "label-width": "76px",
                    size: "small",
                    class: "wyhsq-form",
                    onSubmit: _cache[11] || (_cache[11] = withModifiers(() => {}, ["prevent"]))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: "门店",
                        prop: "storeName"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: form.storeName,
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.storeName) = $event)),
                            filterable: "",
                            "allow-create": "",
                            "default-first-option": "",
                            placeholder: "选门店或手填",
                            class: "wyhsq-form__store"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(storeOptions.value, (s) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: 'fs' + s,
                                  label: s,
                                  value: s
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, {
                        label: "要货数量",
                        prop: "totalQty"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: form.totalQty,
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.totalQty) = $event)),
                            min: 1,
                            step: 10,
                            precision: 0,
                            class: "wyhsq-form__num"
                          }, null, 8, ["modelValue"]),
                          createElementVNode("span", {
                            class: normalizeClass(["wyhsq-form__tip", { 'is-danger': qtyOver.value }])
                          }, [
                            createTextVNode(" 可申请上限 " + toDisplayString(fmt(availTotal.value)), 1),
                            (qtyOver.value)
                              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                  createTextVNode("，超出 " + toDisplayString(fmt(overQty.value)), 1)
                                ], 64))
                              : createCommentVNode("", true)
                          ], 2)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, {
                        label: "需求日期",
                        prop: "requireDate"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_date_picker, {
                            modelValue: form.requireDate,
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.requireDate) = $event)),
                            type: "date",
                            "value-format": "YYYY-MM-DD",
                            placeholder: "需求日",
                            "disabled-date": disablePast,
                            class: "wyhsq-form__date"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "摘要" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: form.summary,
                            "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.summary) = $event)),
                            maxlength: "60",
                            "show-word-limit": "",
                            placeholder: "选填：补货原因"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      (formError.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_67, toDisplayString(formError.value), 1))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_68, [
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: resetForm
                        }, {
                          default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                            createTextVNode("重置", -1)
                          ]))]),
                          _: 1
                        }),
                        createVNode(_component_el_button, {
                          size: "small",
                          type: "primary",
                          disabled: !canSubmit.value,
                          loading: submitting.value,
                          onClick: submitForm
                        }, {
                          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                            createTextVNode(" 提交要货 ", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "loading"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["model"])
                ])
              ])
            ]),
            _: 1
          })
        ])
      ]),
      createElementVNode("aside", _hoisted_69, [
        createElementVNode("div", _hoisted_70, [
          createElementVNode("div", _hoisted_71, [
            _cache[37] || (_cache[37] = createElementVNode("span", { class: "wyhsq-zone__title" }, "③ 审批时间轴", -1)),
            createElementVNode("span", _hoisted_72, toDisplayString(detail.value ? detail.value.status_name : '未选中'), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_73, [
          createVNode(_component_el_scrollbar, { class: "wyhsq-scroll" }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_74, [
                (detailLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_75, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                        return createElementVNode("div", {
                          key: 'ts' + i,
                          class: "wyhsq-skel__line"
                        })
                      }), 64))
                    ]))
                  : (detailError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_76, [
                        _cache[39] || (_cache[39] = createElementVNode("p", null, "时间轴渲染失败", -1)),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: reloadDetail
                        }, {
                          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!detail.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_77, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Clock))
                            ]),
                            _: 1
                          }),
                          _cache[40] || (_cache[40] = createElementVNode("p", null, "未选中要货单", -1))
                        ]))
                      : (openBlock(), createElementBlock("ol", _hoisted_78, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node) => {
                            return (openBlock(), createElementBlock("li", {
                              key: node.key,
                              class: normalizeClass(["wyhsq-tl__node", ['is-' + node.state, { 'is-overdue': node.state === 'current' && detail.value.overdue_flag == 1 }]])
                            }, [
                              createElementVNode("span", _hoisted_79, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(node.icon)))
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              createElementVNode("div", _hoisted_80, [
                                createElementVNode("div", _hoisted_81, [
                                  createElementVNode("span", _hoisted_82, toDisplayString(node.label), 1),
                                  (node.state === 'current' && detail.value.overdue_flag == 1)
                                    ? (openBlock(), createElementBlock("span", _hoisted_83, "超 2 天"))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("p", _hoisted_84, toDisplayString(node.desc), 1)
                              ])
                            ], 2))
                          }), 128))
                        ])),
                createElementVNode("div", _hoisted_85, [
                  _cache[43] || (_cache[43] = createElementVNode("div", { class: "wyhsq-actions__head" }, "本单动作", -1)),
                  createVNode(_component_el_tooltip, {
                    disabled: withdrawable.value,
                    content: "仅「待审核」可撤回；已受理、已转出库单、已撤销不可撤",
                    placement: "top"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("span", _hoisted_86, [
                        createVNode(_component_el_button, {
                          class: "wyhsq-btn-withdraw",
                          size: "small",
                          type: "danger",
                          plain: "",
                          disabled: !withdrawable.value || withdrawing.value,
                          loading: withdrawing.value,
                          icon: unref(RefreshLeft),
                          onClick: confirmWithdraw
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("撤回", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "loading", "icon"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    icon: unref(Van),
                    onClick: _cache[12] || (_cache[12] = $event => (goArrivals(detail.value)))
                  }, {
                    default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                      createTextVNode("看我的到货", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"]),
                  _cache[44] || (_cache[44] = createElementVNode("ul", { class: "wyhsq-rules" }, [
                    createElementVNode("li", null, "撤回仅限「待审核」，撤回后状态变「已撤销」不可恢复。"),
                    createElementVNode("li", null, "待审核超过 2 天，时间轴当前节点标红并计入页头「超 2 天」。"),
                    createElementVNode("li", null, "到货查看按本单门店跳「我的到货」，不改变本单状态。")
                  ], -1))
                ])
              ])
            ]),
            _: 1
          })
        ])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-60d611cb"]]);

export { Page, Page as default };
