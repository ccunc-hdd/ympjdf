const { reactive, ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createCommentVNode, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeStyle, normalizeClass, withKeys, withDirectives, createBlock, resolveDynamicComponent, withModifiers, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdrkwt",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "wdrkwt-head" };
const _hoisted_3 = { class: "wdrkwt-head__main" };
const _hoisted_4 = { class: "wdrkwt-head__line" };
const _hoisted_5 = { class: "wdrkwt-head__scope" };
const _hoisted_6 = { class: "wdrkwt-head__chips" };
const _hoisted_7 = { class: "wdrkwt-chip" };
const _hoisted_8 = { class: "wdrkwt-chip is-mute" };
const _hoisted_9 = {
  key: 0,
  class: "wdrkwt-chip is-warn"
};
const _hoisted_10 = {
  key: 1,
  class: "wdrkwt-chip is-warn"
};
const _hoisted_11 = { class: "wdrkwt-head__ops" };
const _hoisted_12 = { class: "wdrkwt-block wdrkwt-triage" };
const _hoisted_13 = {
  class: "wdrkwt-triage__tabs",
  role: "tablist",
  "aria-label": "按审批状态切换委托"
};
const _hoisted_14 = ["aria-selected", "title", "onClick"];
const _hoisted_15 = { class: "wdrkwt-seg__name" };
const _hoisted_16 = { class: "wdrkwt-seg__count" };
const _hoisted_17 = { class: "wdrkwt-triage__ops" };
const _hoisted_18 = { class: "wdrkwt-block wdrkwt-kpis" };
const _hoisted_19 = {
  key: 0,
  class: "wdrkwt-state"
};
const _hoisted_20 = { class: "wdrkwt-kpi-grid" };
const _hoisted_21 = ["title", "onClick"];
const _hoisted_22 = { class: "wdrkwt-kpi__top" };
const _hoisted_23 = { class: "wdrkwt-kpi__label" };
const _hoisted_24 = { class: "wdrkwt-kpi__num" };
const _hoisted_25 = { class: "wdrkwt-kpi__hint" };
const _hoisted_26 = { class: "wdrkwt-fit__text" };
const _hoisted_27 = { class: "wdrkwt-fit__urge" };
const _hoisted_28 = {
  key: 0,
  class: "wdrkwt-block wdrkwt-new"
};
const _hoisted_29 = { class: "wdrkwt-new__head" };
const _hoisted_30 = { class: "wdrkwt-new__hint" };
const _hoisted_31 = { class: "wdrkwt-form" };
const _hoisted_32 = { class: "wdrkwt-field" };
const _hoisted_33 = {
  key: 0,
  class: "wdrkwt-field__err"
};
const _hoisted_34 = { class: "wdrkwt-field" };
const _hoisted_35 = {
  key: 0,
  class: "wdrkwt-field__err"
};
const _hoisted_36 = { class: "wdrkwt-field" };
const _hoisted_37 = {
  key: 0,
  class: "wdrkwt-field__err"
};
const _hoisted_38 = { class: "wdrkwt-field wdrkwt-field--wide" };
const _hoisted_39 = { class: "wdrkwt-new__foot" };
const _hoisted_40 = { class: "wdrkwt-new__btns" };
const _hoisted_41 = { class: "wdrkwt-block wdrkwt-stream" };
const _hoisted_42 = { class: "wdrkwt-stream__head" };
const _hoisted_43 = { class: "wdrkwt-stream__hint" };
const _hoisted_44 = {
  key: 0,
  class: "wdrkwt-stream__saved"
};
const _hoisted_45 = {
  key: 0,
  class: "wdrkwt-state"
};
const _hoisted_46 = {
  key: 1,
  class: "wdrkwt-skel"
};
const _hoisted_47 = ["aria-selected", "onClick"];
const _hoisted_48 = { class: "wdrkwt-card__head" };
const _hoisted_49 = { class: "wdrkwt-card__ident" };
const _hoisted_50 = { class: "wdrkwt-card__no" };
const _hoisted_51 = {
  key: 0,
  class: "wdrkwt-card__inbound"
};
const _hoisted_52 = {
  key: 1,
  class: "wdrkwt-card__inbound is-mute"
};
const _hoisted_53 = {
  key: 2,
  class: "wdrkwt-card__urge"
};
const _hoisted_54 = {
  key: 3,
  class: "wdrkwt-card__late"
};
const _hoisted_55 = {
  key: 4,
  class: "wdrkwt-card__saved"
};
const _hoisted_56 = { class: "wdrkwt-card__ops" };
const _hoisted_57 = { class: "wdrkwt-card__body" };
const _hoisted_58 = { class: "wdrkwt-card__cell" };
const _hoisted_59 = { class: "wdrkwt-card__cell" };
const _hoisted_60 = { class: "wdrkwt-card__cell" };
const _hoisted_61 = { class: "wdrkwt-card__cell" };
const _hoisted_62 = { class: "wdrkwt-card__desc" };
const _hoisted_63 = {
  key: 0,
  class: "wdrkwt-edit"
};
const _hoisted_64 = { class: "wdrkwt-form" };
const _hoisted_65 = { class: "wdrkwt-field" };
const _hoisted_66 = { class: "wdrkwt-field" };
const _hoisted_67 = { class: "wdrkwt-field wdrkwt-field--wide" };
const _hoisted_68 = { class: "wdrkwt-edit__foot" };
const _hoisted_69 = { class: "wdrkwt-edit__hint" };
const _hoisted_70 = { class: "wdrkwt-edit__btns" };
const _hoisted_71 = {
  key: 3,
  class: "wdrkwt-empty"
};
const _hoisted_72 = { class: "wdrkwt-empty__title" };
const _hoisted_73 = { class: "wdrkwt-empty__sub" };
const _hoisted_74 = { class: "wdrkwt-empty__btns" };
const _hoisted_75 = { class: "wdrkwt-block wdrkwt-foot" };
const _hoisted_76 = { class: "wdrkwt-foot__info" };
const _hoisted_77 = { class: "wdrkwt-dlg__bar" };
const _hoisted_78 = { class: "wdrkwt-dlg__no" };
const _hoisted_79 = { class: "wdrkwt-dlg__hint" };
const _hoisted_80 = { class: "wdrkwt-dlg__body" };
const _hoisted_81 = { class: "wdrkwt-cancel" };
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Plus, Search, EditPen, View, Right, Clock, Warning, Loading,
  CircleCheck, CircleClose, Lock, DocumentAdd, FolderOpened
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
  cards: '/api/lc/data-service/kh_wdrkwt_cards',
  stat: '/api/lc/data-service/kh_wdrkwt_stat',
  save: '/api/lc/data-service/kh_wdrkwt_card_save',
  act: '/api/lc/data-service/kh_wdrkwt_card_act',
  create: '/api/lc/data-service/kh_wdrkwt_create'
};

const STATUS = {
  draft: { id: '387759919278985216', name: '待提交', color: '#5B6B82', icon: 'Clock' },
  pending: { id: '387759919312539648', name: '待受理', color: '#D98A1F', icon: 'Warning' },
  accepted: { id: '387759919337705472', name: '已受理', color: '#1B5FA8', icon: 'Loading' },
  transferred: { id: '387759919371259904', name: '已转入库单', color: '#2E9E5B', icon: 'CircleCheck' },
  cancelled: { id: '387759919404814336', name: '已撤销', color: '#B9C4D4', icon: 'Lock' }
};
const STATUS_LIST = [STATUS.draft, STATUS.pending, STATUS.accepted, STATUS.transferred, STATUS.cancelled];
const ICONS = { Clock, Warning, Loading, CircleCheck, Lock, CircleClose, DocumentAdd, FolderOpened };

const filters = reactive({ scope: 'mine', status: '', keyword: '' });
const stat = reactive({
  total_cnt: '', draft_cnt: '', pending_cnt: '', accepted_cnt: '',
  closed_cnt: '', transferred_cnt: '', cancelled_cnt: '',
  wait_over_cnt: '', overdue_cnt: '', kpi_sum: '', next_arrive: '', stat_time: ''
});
const cards = ref([]);
const total = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const savedMap = reactive({});
const savedNote = ref('');
const scopeHint = ref('');
const routeHint = ref('');
const refreshing = ref(false);
const loading = reactive({ stat: false, cards: false });
const errors = reactive({ stat: '', cards: '' });
const creating = ref(false);
const creatingSaving = ref(false);
const newDraft = reactive({ applyNo: '', planArriveTime: '', skuCount: 10, applyDesc: '' });
const newErr = reactive({ applyNo: '', planArriveTime: '', skuCount: '' });
const editingId = ref('');
const draft = reactive({ planArriveTime: '', skuCount: 1, applyDesc: '' });
const saving = ref(false);
const actingId = ref('');
const actingKind = ref('');
const focusIndex = ref(-1);
const detailOpen = ref(false);
const detailMode = ref('view');
const detailRow = ref({});
const cancelOpen = ref(false);
const cancelRow = ref({});
const scrollEl = ref(null);
const listEl = ref(null);
const seq = { cards: 0, stat: 0 };
let fallbackDone = false;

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
    const raw = info.userId !== undefined ? info.userId
      : info.id !== undefined ? info.id
        : (u && u.id !== undefined ? u.id : (u && u.userId));
    const name = info.nickName || info.userName || info.username || (u && u.nickName) || '当前用户';
    return { id: raw === undefined || raw === null ? '' : String(raw), name: name }
  } catch (e) {
    return empty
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
const formPath = computed(() => '/app/' + (appId || 'ympjdf') + '/dynamic/lc_inbound_apply_ympjdf/form');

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
  return { rows: rowsOf(d), total: d && d.total !== undefined ? Number(d.total) : rowsOf(d).length }
}
function stamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
function statusMeta(row) {
  return STATUS_LIST.find((s) => s.id === row.status_id)
    || { id: row.status_id || '', name: row.status_name || '未知状态', color: '#5B6B82', icon: 'Clock' }
}
function statusColor(row) {
  return statusMeta(row).color
}
function statusIcon(row) {
  return ICONS[statusMeta(row).icon] || Clock
}
function tagStyle(row) {
  const color = statusColor(row);
  return { color: color, borderColor: color + '55', background: color + '14' }
}

const triage = computed(() => [
  { key: 'all', id: '', name: '全部', count: num(stat.total_cnt), color: '#1B5FA8' },
  { key: 'draft', id: STATUS.draft.id, name: STATUS.draft.name, count: num(stat.draft_cnt), color: STATUS.draft.color },
  { key: 'pending', id: STATUS.pending.id, name: STATUS.pending.name, count: num(stat.pending_cnt), color: STATUS.pending.color },
  { key: 'accepted', id: STATUS.accepted.id, name: STATUS.accepted.name, count: num(stat.accepted_cnt), color: STATUS.accepted.color },
  { key: 'transferred', id: STATUS.transferred.id, name: STATUS.transferred.name, count: num(stat.transferred_cnt), color: STATUS.transferred.color },
  { key: 'cancelled', id: STATUS.cancelled.id, name: STATUS.cancelled.name, count: num(stat.cancelled_cnt), color: STATUS.cancelled.color }
]);

const kpiCards = computed(() => [
  {
    key: 'draft', label: '待提交', value: num(stat.draft_cnt), status: STATUS.draft.id,
    color: STATUS.draft.color, iconComp: Clock, hint: '未提交受理，可改期与撤销'
  },
  {
    key: 'pending', label: '待受理', value: num(stat.pending_cnt), status: STATUS.pending.id,
    color: STATUS.pending.color, iconComp: Warning, hint: '已提交，等仓储受理，可改期'
  },
  {
    key: 'accepted', label: '已受理', value: num(stat.accepted_cnt), status: STATUS.accepted.id,
    color: STATUS.accepted.color, iconComp: Loading, hint: '受理中，只读，追进度'
  },
  {
    key: 'closed', label: '已办结', value: num(stat.closed_cnt), status: '',
    color: STATUS.transferred.color, iconComp: CircleCheck, hint: '已转入库单 ' + num(stat.transferred_cnt) + ' ＋ 已撤销 ' + num(stat.cancelled_cnt)
  }
]);

const fitSum = computed(() => num(stat.draft_cnt) + num(stat.pending_cnt) + num(stat.accepted_cnt) + num(stat.closed_cnt));
const fitOk = computed(() => fitSum.value === num(stat.total_cnt));
const fitClass = computed(() => (fitOk.value ? 'is-ok' : 'is-warn'));
const fitText = computed(() => {
  if (!fitOk.value) {
    return '四数 ' + fitSum.value + ' ≠ 卡片总数 ' + num(stat.total_cnt) + '，差额 ' + (num(stat.total_cnt) - fitSum.value)
  }
  return '已咬合：四数 ' + fitSum.value + ' ＝ 卡片总数 ' + num(stat.total_cnt)
    + '（已办结 ' + num(stat.closed_cnt) + ' ＝ 已转入库单 ' + num(stat.transferred_cnt) + ' ＋ 已撤销 ' + num(stat.cancelled_cnt) + '）'
});

const hasFilter = computed(() => filters.scope !== 'mine' || !!filters.status || !!filters.keyword);
const scopeChip = computed(() => (filters.scope === 'mine' ? '我的委托（SELF）' : '全部委托（跨货主视角）'));
const listHint = computed(() => {
  const scope = filters.scope === 'mine' ? '我的' : '全部';
  const seg = filters.status ? (STATUS_LIST.find((s) => s.id === filters.status) || {}).name : '全部状态';
  const kw = filters.keyword ? ' · 含「' + filters.keyword + '」' : '';
  return '本页 ' + cards.value.length + ' 条 / 共 ' + total.value + ' 条 · ' + scope + ' · ' + seg + kw
});

const emptyKind = computed(() => {
  if (total.value > 0) return ''
  if (filters.scope === 'mine' && num(stat.total_cnt) === 0) return 'mine'
  if (filters.status || filters.keyword) return 'nomatch'
  return 'nodata'
});
const emptyTitle = computed(() => {
  if (emptyKind.value === 'mine') return '登录人名下暂无入库委托'
  if (emptyKind.value === 'nomatch') return '没有匹配的委托单'
  return '本范围还没有入库委托'
});
const emptySub = computed(() => {
  if (emptyKind.value === 'mine') return '可切「全部委托」看其他货主的单，或直接新建一单委托'
  if (emptyKind.value === 'nomatch') return '换个状态段或清空单号关键字再试'
  return '点「新建委托」填单号、预约到货与 SKU 数，保存即落「待提交」'
});
const emptyIcon = computed(() => (emptyKind.value === 'nomatch' ? Search : FolderOpened));

const newValid = computed(() => {
  return newDraft.applyNo.trim().length >= 4
    && !!newDraft.planArriveTime
    && num(newDraft.skuCount) > 0
});
function validateNew() {
  newErr.applyNo = newDraft.applyNo.trim().length >= 4 ? '' : '单号至少 4 位';
  newErr.planArriveTime = newDraft.planArriveTime ? '' : '请选择预约到货时间';
  newErr.skuCount = num(newDraft.skuCount) > 0 ? '' : 'SKU 数需大于 0';
  return !newErr.applyNo && !newErr.planArriveTime && !newErr.skuCount
}
function disablePast(d) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime()
}

const draftValid = computed(() => {
  return !!draft.planArriveTime && num(draft.skuCount) > 0
});
const draftHint = computed(() => {
  if (!draft.planArriveTime) return '预约到货不能为空，保存后立即回写 M19'
  if (num(draft.skuCount) <= 0) return 'SKU 数需大于 0'
  return '仅写计划到货／SKU 数／说明三列，不改单号与转单号'
});

function cancelReason(row) {
  if (row.inbound_no) return '已转单 ' + row.inbound_no + '，不能撤销'
  if (num(row.can_edit)) return '确认后置「已撤销」，可点撤销'
  return row.status_name + ' 状态不可撤销（仅待提交、待受理可撤销）'
}

async function loadStat() {
  const token = ++seq.stat;
  loading.stat = true;
  errors.stat = '';
  try {
    const payload = { userId: filters.scope === 'mine' ? operatorId : '', page: 1, perPage: 1 };
    const res = await callService(API.stat, payload);
    if (token !== seq.stat) return
    const row = res.rows[0] || {};
    Object.keys(stat).forEach((k) => {
      stat[k] = row[k] === undefined || row[k] === null ? '' : row[k];
    });
  } catch (e) {
    if (token !== seq.stat) return
    errors.stat = e.message || '取数失败';
    Object.keys(stat).forEach((k) => { stat[k] = ''; });
  } finally {
    if (token === seq.stat) loading.stat = false;
  }
}

async function loadCards(opts) {
  const keepPage = opts && opts.keepPage;
  if (!keepPage) page.value = 1;
  const token = ++seq.cards;
  loading.cards = true;
  errors.cards = '';
  try {
    const payload = {
      userId: filters.scope === 'mine' ? operatorId : '',
      status: filters.status,
      keyword: filters.keyword.trim(),
      page: page.value,
      perPage: perPage.value
    };
    const res = await callService(API.cards, payload);
    if (token !== seq.cards) return
    cards.value = res.rows;
    total.value = res.total;
    focusIndex.value = res.rows.length ? 0 : -1;
    if (!res.rows.length && page.value > 1) {
      page.value = 1;
      await loadCards({ keepPage: true });
    }
  } catch (e) {
    if (token !== seq.cards) return
    errors.cards = e.message || '取数失败';
    cards.value = [];
    total.value = 0;
  } finally {
    if (token === seq.cards) loading.cards = false;
  }
}

async function maybeFallbackScope() {
  if (fallbackDone || filters.scope !== 'mine' || !operatorId) return
  if (num(stat.total_cnt) > 0) return
  fallbackDone = true;
  scopeHint.value = '登录人名下 0 条委托 · 已切「全部委托」';
  filters.scope = 'all';
  await loadStat();
  await loadCards();
}
async function switchAll() {
  fallbackDone = true;
  filters.scope = 'all';
  filters.status = '';
  scopeHint.value = '已切「全部委托」';
  await loadStat();
  await loadCards();
}

function pickStatus(id) {
  filters.status = id;
  routeHint.value = '';
  loadCards();
}
function onKpiClick(card) {
  if (card.status) pickStatus(card.status);
}
function onScope() {
  filters.status = '';
  scopeHint.value = '';
  page.value = 1;
  loadStat();
  loadCards();
}
function onKeyword() {
  loadCards();
}
function clearFilters() {
  filters.status = '';
  filters.keyword = '';
  filters.scope = 'mine';
  scopeHint.value = '';
  loadStat();
  loadCards();
}
function onPage(p) {
  page.value = p;
  loadCards({ keepPage: true });
  nextTick(() => {
    if (scrollEl.value) scrollEl.value.scrollTop = 0;
  });
}

function refreshAll() {
  refreshing.value = true;
  Promise.all([loadStat(), loadCards()]).finally(() => { refreshing.value = false; });
}
async function afterWrite() {
  await loadCards({ keepPage: true });
  await loadStat();
}

function openCreate() {
  creating.value = true;
  newDraft.applyNo = 'WDRKWT-' + statDate() + '-' + String(Math.floor(Math.random() * 90) + 10);
  newDraft.planArriveTime = '';
  newDraft.skuCount = 10;
  newDraft.applyDesc = '';
  Object.keys(newErr).forEach((k) => { newErr[k] = ''; });
  nextTick(() => {
    if (scrollEl.value) scrollEl.value.scrollTop = 0;
  });
}
function statDate() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate())
}
function closeCreate() {
  creating.value = false;
}
async function saveNew() {
  if (!validateNew()) return
  creatingSaving.value = true;
  try {
    const payload = {
      applyNo: newDraft.applyNo.trim(),
      planArriveTime: newDraft.planArriveTime,
      skuCount: String(num(newDraft.skuCount)),
      applyDesc: newDraft.applyDesc,
      userId: operatorId
    };
    const res = await request({ url: API.create, method: 'post', data: payload });
    const affected = Number((res && res.data) || 0);
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
    if (!affected) throw new Error('单号已存在或三必填不完整')
    creating.value = false;
    ElMessage.success('已保存 ' + payload.applyNo + '，状态「待提交」');
    await loadCards();
    await loadStat();
    nextTick(() => {
      if (scrollEl.value) scrollEl.value.scrollTop = 0;
      if (listEl.value) listEl.value.focus();
    });
  } catch (e) {
    ElMessage.error('新建失败：' + (e.message || '未知错误'));
  } finally {
    creatingSaving.value = false;
  }
}

function startEdit(row) {
  if (!num(row.can_edit)) {
    ElMessage.warning(row.status_name + ' 状态不可补填；已转单的委托请走受理页');
    return
  }
  editingId.value = row.id;
  draft.planArriveTime = row.plan_raw || '';
  draft.skuCount = num(row.sku_count) || 1;
  draft.applyDesc = row.apply_desc || '';
  nextTick(() => {
    const el = document.querySelector('.wdrkwt-card.is-editing');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}
function cancelEdit() {
  editingId.value = '';
}
async function saveCard(row) {
  if (!draftValid.value) {
    ElMessage.warning('预约到货与 SKU 数需填写完整');
    return
  }
  saving.value = true;
  try {
    const payload = {
      applyId: String(row.id),
      planArriveTime: draft.planArriveTime,
      skuCount: String(num(draft.skuCount)),
      applyDesc: draft.applyDesc
    };
    const res = await request({ url: API.save, method: 'post', data: payload });
    const affected = Number((res && res.data) || 0);
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
    if (!affected) throw new Error('该委托状态已变化，未写入')
    savedMap[row.id] = stamp();
    savedNote.value = row.apply_no + ' 已保存 ' + savedMap[row.id];
    editingId.value = '';
    ElMessage.success(row.apply_no + ' 已保存');
    await afterWrite();
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '未知错误'));
  } finally {
    saving.value = false;
  }
}

function askSubmit(row) {
  ElMessageBox.confirm(
    '委托 ' + row.apply_no + ' 提交受理后不可再改期，需由仓储受理；确定提交吗？',
    '提交入库委托',
    { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '取消' }
  ).then(() => doAct(row, 'submit')).catch(() => {});
}
function askCancel(row) {
  if (!num(row.can_cancel)) {
    ElMessage.warning(cancelReason(row));
    return
  }
  cancelRow.value = row;
  cancelOpen.value = true;
}
async function doAct(row, act) {
  actingId.value = row.id;
  actingKind.value = act;
  try {
    const res = await request({ url: API.act, method: 'post', data: { applyId: String(row.id), act: act } });
    const affected = Number((res && res.data) || 0);
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
    if (!affected) {
      ElMessage.warning('该委托状态已变化，已刷新');
    } else {
      ElMessage.success(act === 'submit' ? (row.apply_no + ' 已提交受理') : (row.apply_no + ' 已撤销'));
    }
    cancelOpen.value = false;
    await afterWrite();
  } catch (e) {
    ElMessage.error('操作失败：' + (e.message || '未知错误'));
  } finally {
    actingId.value = '';
    actingKind.value = '';
  }
}
function doCancel() {
  if (!cancelRow.value.id) return
  doAct(cancelRow.value, 'cancel');
}

function openDetail(row) {
  detailRow.value = row;
  detailMode.value = 'view';
  detailOpen.value = true;
}
function onDetailClosed() {
  detailRow.value = {};
  detailMode.value = 'view';
}
function onDetailSwitch(mode) {
  detailMode.value = mode === 'edit' ? 'edit' : 'view';
}
function onDetailSuccess() {
  detailOpen.value = false;
  ElMessage.success('已保存，正在刷新卡片');
  afterWrite();
}
function editFromDetail() {
  const row = detailRow.value;
  detailOpen.value = false;
  if (row && row.id) startEdit(row);
}

async function goProgress(row) {
  const path = '/dynamic/lc_inbound_apply_ympjdf/kh-wdrkjd';
  let registered = false;
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: path } });
    const data = res && res.code === 200 ? res.data : null;
    registered = !!(data && data.pageId);
  } catch (e) {
    registered = false;
  }
  if (!registered || !router) {
    routeHint.value = '入库进度页尚未上线，已按路由模板带单号 ' + (row.apply_no || '—') + '；上线后本按钮直达';
    return
  }
  try {
    await router.push({ path: path, query: { applyNo: row.apply_no } });
  } catch (e) {
    routeHint.value = '入库进度页暂时不可达（已带单号 ' + (row.apply_no || '—') + '）';
  }
}

function onCardsKeydown(e) {
  if (!cards.value.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    focusIndex.value = Math.min(cards.value.length - 1, focusIndex.value + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    focusIndex.value = Math.max(0, focusIndex.value - 1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const row = cards.value[focusIndex.value];
    if (!row) return
    if (num(row.can_edit)) startEdit(row);
    else openDetail(row);
  } else if (e.key === 'Escape') {
    cancelEdit();
  }
}

onMounted(async () => {
  await loadStat();
  await loadCards();
  await maybeFallbackScope();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[12] || (_cache[12] = createElementVNode("h2", { class: "wdrkwt-head__title" }, "我的入库委托", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(scopeChip.value), 1)
        ]),
        _cache[13] || (_cache[13] = createElementVNode("p", { class: "wdrkwt-head__sub" }, "M19 入库委托 · 委托卡就地补填与提交受理 · 写口只动计划到货／SKU 数／说明／审批状态", -1)),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "登录人 " + toDisplayString(unref(operatorName)), 1),
          createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1),
          (scopeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(scopeHint.value), 1))
            : createCommentVNode("", true),
          (routeHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(routeHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_11, [
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"]),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          icon: unref(Plus),
          onClick: openCreate
        }, {
          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
            createTextVNode("新建委托", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("div", {
      ref_key: "scrollEl",
      ref: scrollEl,
      class: "wdrkwt-body"
    }, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(triage.value, (seg) => {
            return (openBlock(), createElementBlock("button", {
              key: seg.key,
              type: "button",
              role: "tab",
              class: normalizeClass(["wdrkwt-seg", { 'is-active': filters.status === seg.id }]),
              style: normalizeStyle({ '--seg-color': seg.color }),
              "aria-selected": filters.status === seg.id ? 'true' : 'false',
              title: seg.name + '：' + seg.count + ' 条',
              onClick: $event => (pickStatus(seg.id))
            }, [
              _cache[16] || (_cache[16] = createElementVNode("i", { class: "wdrkwt-seg__dot" }, null, -1)),
              createElementVNode("span", _hoisted_15, toDisplayString(seg.name), 1),
              createElementVNode("b", _hoisted_16, toDisplayString(seg.count), 1)
            ], 14, _hoisted_14))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_17, [
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.keyword) = $event)),
            class: "wdrkwt-search",
            size: "small",
            clearable: "",
            placeholder: "委托单号／转单号，回车检索",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(onKeyword, ["enter"]),
            onClear: onKeyword
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_radio_group, {
            modelValue: filters.scope,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.scope) = $event)),
            size: "small",
            onChange: onScope
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "mine" }, {
                default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                  createTextVNode("我的委托", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "all" }, {
                default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                  createTextVNode("全部委托", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            disabled: !hasFilter.value,
            onClick: clearFilters
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("清除筛选", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_18, [
        (errors.stat)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "指标加载失败：" + toDisplayString(errors.stat), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadStat
              }, {
                default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              withDirectives((openBlock(), createElementBlock("div", _hoisted_20, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                  return (openBlock(), createElementBlock("article", {
                    key: card.key,
                    class: normalizeClass(["wdrkwt-kpi", { 'is-clickable': !!card.status }]),
                    style: normalizeStyle({ '--kpi-color': card.color }),
                    title: card.hint,
                    onClick: $event => (onKpiClick(card))
                  }, [
                    createElementVNode("div", _hoisted_22, [
                      createElementVNode("span", _hoisted_23, toDisplayString(card.label), 1),
                      createVNode(_component_el_icon, { class: "wdrkwt-kpi__icon" }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock(resolveDynamicComponent(card.iconComp)))
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    createElementVNode("b", _hoisted_24, toDisplayString(card.value), 1),
                    createElementVNode("span", _hoisted_25, toDisplayString(card.hint), 1)
                  ], 14, _hoisted_21))
                }), 128))
              ])), [
                [_directive_loading, loading.stat]
              ]),
              createElementVNode("div", {
                class: normalizeClass(["wdrkwt-fit", fitClass.value])
              }, [
                _cache[21] || (_cache[21] = createElementVNode("span", { class: "wdrkwt-fit__dot" }, null, -1)),
                createElementVNode("span", _hoisted_26, toDisplayString(fitText.value), 1),
                createElementVNode("span", _hoisted_27, [
                  createTextVNode(" 待受理超 48 小时 " + toDisplayString(num(stat.wait_over_cnt)) + " 单 · 计划已过未受理 " + toDisplayString(num(stat.overdue_cnt)) + " 单 ", 1),
                  (num(stat.wait_over_cnt) > 0)
                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(" · 下一预约到货 " + toDisplayString(stat.next_arrive || '—'), 1)
                      ], 64))
                    : createCommentVNode("", true)
                ])
              ], 2)
            ], 64))
      ]),
      (creating.value)
        ? (openBlock(), createElementBlock("section", _hoisted_28, [
            createElementVNode("div", _hoisted_29, [
              _cache[22] || (_cache[22] = createElementVNode("h3", { class: "wdrkwt-new__title" }, "新建入库委托", -1)),
              createElementVNode("span", _hoisted_30, "保存后落「待提交」，创建人 " + toDisplayString(unref(operatorName)) + "；单号全库唯一", 1)
            ]),
            createElementVNode("div", _hoisted_31, [
              createElementVNode("label", _hoisted_32, [
                _cache[23] || (_cache[23] = createElementVNode("span", { class: "wdrkwt-field__label" }, [
                  createElementVNode("i", { class: "wdrkwt-req" }, "*"),
                  createTextVNode("委托单号")
                ], -1)),
                createVNode(_component_el_input, {
                  modelValue: newDraft.applyNo,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((newDraft.applyNo) = $event)),
                  size: "small",
                  maxlength: "50",
                  placeholder: "如 WDRKWT-20261206-01"
                }, null, 8, ["modelValue"]),
                (newErr.applyNo)
                  ? (openBlock(), createElementBlock("em", _hoisted_33, toDisplayString(newErr.applyNo), 1))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("label", _hoisted_34, [
                _cache[24] || (_cache[24] = createElementVNode("span", { class: "wdrkwt-field__label" }, [
                  createElementVNode("i", { class: "wdrkwt-req" }, "*"),
                  createTextVNode("预约到货")
                ], -1)),
                createVNode(_component_el_date_picker, {
                  modelValue: newDraft.planArriveTime,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((newDraft.planArriveTime) = $event)),
                  type: "datetime",
                  size: "small",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  placeholder: "选择预约到货时间",
                  "disabled-date": disablePast
                }, null, 8, ["modelValue"]),
                (newErr.planArriveTime)
                  ? (openBlock(), createElementBlock("em", _hoisted_35, toDisplayString(newErr.planArriveTime), 1))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("label", _hoisted_36, [
                _cache[25] || (_cache[25] = createElementVNode("span", { class: "wdrkwt-field__label" }, [
                  createElementVNode("i", { class: "wdrkwt-req" }, "*"),
                  createTextVNode("SKU 数量")
                ], -1)),
                createVNode(_component_el_input_number, {
                  modelValue: newDraft.skuCount,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((newDraft.skuCount) = $event)),
                  min: 1,
                  max: 99999,
                  size: "small",
                  "controls-position": "right"
                }, null, 8, ["modelValue"]),
                (newErr.skuCount)
                  ? (openBlock(), createElementBlock("em", _hoisted_37, toDisplayString(newErr.skuCount), 1))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("label", _hoisted_38, [
                _cache[26] || (_cache[26] = createElementVNode("span", { class: "wdrkwt-field__label" }, "委托说明", -1)),
                createVNode(_component_el_input, {
                  modelValue: newDraft.applyDesc,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((newDraft.applyDesc) = $event)),
                  size: "small",
                  maxlength: "200",
                  placeholder: "到货批次、包装或卸货要求"
                }, null, 8, ["modelValue"])
              ])
            ]),
            createElementVNode("div", _hoisted_39, [
              _cache[29] || (_cache[29] = createElementVNode("span", { class: "wdrkwt-new__note" }, "提交后状态为「待提交」，可在卡片上继续补填或提交受理", -1)),
              createElementVNode("div", _hoisted_40, [
                createVNode(_component_el_button, {
                  size: "small",
                  disabled: creatingSaving.value,
                  onClick: closeCreate
                }, {
                  default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                    createTextVNode("收起", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  loading: creatingSaving.value,
                  disabled: !newValid.value,
                  onClick: saveNew
                }, {
                  default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                    createTextVNode(" 保存并提交 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          _cache[30] || (_cache[30] = createElementVNode("h3", { class: "wdrkwt-stream__title" }, "委托卡片", -1)),
          createElementVNode("span", _hoisted_43, toDisplayString(listHint.value) + " · ↑↓ 选卡、Enter 补填、Esc 收起 ", 1),
          (savedNote.value)
            ? (openBlock(), createElementBlock("span", _hoisted_44, toDisplayString(savedNote.value), 1))
            : createCommentVNode("", true)
        ]),
        (errors.cards)
          ? (openBlock(), createElementBlock("div", _hoisted_45, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "委托列表加载失败：" + toDisplayString(errors.cards), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadCards
              }, {
                default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (loading.cards)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "wdrkwt-skel__card"
                  }, [...(_cache[32] || (_cache[32] = [
                    createElementVNode("span", {
                      class: "wdrkwt-skel__bar",
                      style: {"width":"32%"}
                    }, null, -1),
                    createElementVNode("span", {
                      class: "wdrkwt-skel__bar",
                      style: {"width":"64%"}
                    }, null, -1),
                    createElementVNode("span", {
                      class: "wdrkwt-skel__bar",
                      style: {"width":"48%"}
                    }, null, -1)
                  ]))])
                }), 64))
              ]))
            : (cards.value.length)
              ? (openBlock(), createElementBlock("div", {
                  key: 2,
                  ref_key: "listEl",
                  ref: listEl,
                  class: "wdrkwt-cards",
                  tabindex: "0",
                  onKeydown: onCardsKeydown
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (row, idx) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.id,
                      class: normalizeClass(["wdrkwt-card", { 'is-focus': focusIndex.value === idx, 'is-editing': editingId.value === row.id, 'is-void': row.status_id === STATUS.cancelled.id }]),
                      style: normalizeStyle({ '--card-color': statusColor(row) }),
                      "aria-selected": focusIndex.value === idx ? 'true' : 'false',
                      onClick: $event => (focusIndex.value = idx)
                    }, [
                      createElementVNode("div", _hoisted_48, [
                        createElementVNode("div", _hoisted_49, [
                          createElementVNode("b", _hoisted_50, toDisplayString(row.apply_no), 1),
                          createElementVNode("span", {
                            class: "wdrkwt-card__tag",
                            style: normalizeStyle(tagStyle(row))
                          }, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(statusIcon(row))))
                              ]),
                              _: 2
                            }, 1024),
                            createTextVNode(toDisplayString(row.status_name), 1)
                          ], 4),
                          (row.inbound_no)
                            ? (openBlock(), createElementBlock("span", _hoisted_51, "转单 " + toDisplayString(row.inbound_no), 1))
                            : (openBlock(), createElementBlock("span", _hoisted_52, "未转单")),
                          (num(row.wait_hours) > 48)
                            ? (openBlock(), createElementBlock("span", _hoisted_53, "待受理 " + toDisplayString(num(row.wait_hours)) + " 小时", 1))
                            : createCommentVNode("", true),
                          (num(row.is_overdue))
                            ? (openBlock(), createElementBlock("span", _hoisted_54, "计划已过"))
                            : createCommentVNode("", true),
                          (savedMap[row.id])
                            ? (openBlock(), createElementBlock("span", _hoisted_55, "已保存 " + toDisplayString(savedMap[row.id]), 1))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_56, [
                          (num(row.can_edit))
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                size: "small",
                                text: "",
                                icon: unref(EditPen),
                                onClick: withModifiers($event => (startEdit(row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                                  createTextVNode("补填／改期", -1)
                                ]))]),
                                _: 1
                              }, 8, ["icon", "onClick"]))
                            : createCommentVNode("", true),
                          (num(row.can_submit))
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 1,
                                size: "small",
                                text: "",
                                type: "primary",
                                loading: actingId.value === row.id && actingKind.value === 'submit',
                                onClick: withModifiers($event => (askSubmit(row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                                  createTextVNode("提交受理", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading", "onClick"]))
                            : createCommentVNode("", true),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            type: "danger",
                            disabled: !num(row.can_cancel),
                            title: cancelReason(row),
                            loading: actingId.value === row.id && actingKind.value === 'cancel',
                            onClick: withModifiers($event => (askCancel(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                              createTextVNode("撤销", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "title", "loading", "onClick"]),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            icon: unref(View),
                            onClick: withModifiers($event => (openDetail(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                              createTextVNode("详情", -1)
                            ]))]),
                            _: 1
                          }, 8, ["icon", "onClick"]),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            icon: unref(Right),
                            onClick: withModifiers($event => (goProgress(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                              createTextVNode("看进度", -1)
                            ]))]),
                            _: 1
                          }, 8, ["icon", "onClick"])
                        ])
                      ]),
                      createElementVNode("div", _hoisted_57, [
                        createElementVNode("div", _hoisted_58, [
                          _cache[38] || (_cache[38] = createElementVNode("span", null, "预约到货", -1)),
                          createElementVNode("b", null, toDisplayString(row.plan_arrive_time || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          _cache[39] || (_cache[39] = createElementVNode("span", null, "SKU 数量", -1)),
                          createElementVNode("b", null, toDisplayString(num(row.sku_count)), 1)
                        ]),
                        createElementVNode("div", _hoisted_60, [
                          _cache[40] || (_cache[40] = createElementVNode("span", null, "申请时间", -1)),
                          createElementVNode("b", null, toDisplayString(row.apply_time || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_61, [
                          _cache[41] || (_cache[41] = createElementVNode("span", null, "转单入库单", -1)),
                          createElementVNode("b", {
                            class: normalizeClass({ 'is-link': !!row.inbound_no })
                          }, toDisplayString(row.inbound_no || '未转单'), 3)
                        ])
                      ]),
                      createElementVNode("p", _hoisted_62, "说明：" + toDisplayString(row.apply_desc || '无'), 1),
                      (editingId.value === row.id)
                        ? (openBlock(), createElementBlock("div", _hoisted_63, [
                            createElementVNode("div", _hoisted_64, [
                              createElementVNode("label", _hoisted_65, [
                                _cache[42] || (_cache[42] = createElementVNode("span", { class: "wdrkwt-field__label" }, [
                                  createElementVNode("i", { class: "wdrkwt-req" }, "*"),
                                  createTextVNode("预约到货")
                                ], -1)),
                                createVNode(_component_el_date_picker, {
                                  modelValue: draft.planArriveTime,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((draft.planArriveTime) = $event)),
                                  type: "datetime",
                                  size: "small",
                                  "value-format": "YYYY-MM-DD HH:mm:ss",
                                  placeholder: "选择预约到货时间"
                                }, null, 8, ["modelValue"])
                              ]),
                              createElementVNode("label", _hoisted_66, [
                                _cache[43] || (_cache[43] = createElementVNode("span", { class: "wdrkwt-field__label" }, [
                                  createElementVNode("i", { class: "wdrkwt-req" }, "*"),
                                  createTextVNode("SKU 数量")
                                ], -1)),
                                createVNode(_component_el_input_number, {
                                  modelValue: draft.skuCount,
                                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((draft.skuCount) = $event)),
                                  min: 1,
                                  max: 99999,
                                  size: "small",
                                  "controls-position": "right"
                                }, null, 8, ["modelValue"])
                              ]),
                              createElementVNode("label", _hoisted_67, [
                                _cache[44] || (_cache[44] = createElementVNode("span", { class: "wdrkwt-field__label" }, "委托说明", -1)),
                                createVNode(_component_el_input, {
                                  modelValue: draft.applyDesc,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((draft.applyDesc) = $event)),
                                  size: "small",
                                  maxlength: "200",
                                  placeholder: "补充到货或包装要求"
                                }, null, 8, ["modelValue"])
                              ])
                            ]),
                            createElementVNode("div", _hoisted_68, [
                              createElementVNode("span", _hoisted_69, toDisplayString(draftHint.value), 1),
                              createElementVNode("div", _hoisted_70, [
                                createVNode(_component_el_button, {
                                  size: "small",
                                  disabled: saving.value,
                                  onClick: cancelEdit
                                }, {
                                  default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                    createTextVNode("取消", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled"]),
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  size: "small",
                                  loading: saving.value,
                                  disabled: !draftValid.value,
                                  onClick: $event => (saveCard(row))
                                }, {
                                  default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                    createTextVNode(" 保存 ", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["loading", "disabled", "onClick"])
                              ])
                            ])
                          ]))
                        : createCommentVNode("", true)
                    ], 14, _hoisted_47))
                  }), 128))
                ], 544))
              : (openBlock(), createElementBlock("div", _hoisted_71, [
                  createVNode(_component_el_icon, { class: "wdrkwt-empty__icon" }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(emptyIcon.value)))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", _hoisted_72, toDisplayString(emptyTitle.value), 1),
                  createElementVNode("p", _hoisted_73, toDisplayString(emptySub.value), 1),
                  createElementVNode("div", _hoisted_74, [
                    (emptyKind.value === 'mine')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: switchAll
                        }, {
                          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                            createTextVNode("切全部委托", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (emptyKind.value === 'nomatch')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          onClick: clearFilters
                        }, {
                          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (emptyKind.value !== 'mine')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          size: "small",
                          onClick: openCreate
                        }, {
                          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                            createTextVNode("新建委托", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]))
      ]),
      createElementVNode("section", _hoisted_75, [
        createElementVNode("span", _hoisted_76, toDisplayString(listHint.value), 1),
        (total.value > 0)
          ? (openBlock(), createBlock(_component_el_pagination, {
              key: 0,
              small: "",
              layout: "total, prev, pager, next",
              "page-size": perPage.value,
              total: total.value,
              "current-page": page.value,
              onCurrentChange: onPage
            }, null, 8, ["page-size", "total", "current-page"]))
          : createCommentVNode("", true)
      ])
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((detailOpen).value = $event)),
      title: "入库委托详情（生成页只读）",
      width: "80%",
      top: "5vh",
      class: "wdrkwt-dlg",
      onClosed: onDetailClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("span", _hoisted_78, toDisplayString(detailRow.value.apply_no || '—'), 1),
          createElementVNode("span", _hoisted_79, "只读查看 · 记录 id " + toDisplayString(detailRow.value.id || '—') + " · 关闭后保留筛选与页位", 1),
          (num(detailRow.value.can_edit))
            ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                size: "small",
                type: "primary",
                text: "",
                onClick: editFromDetail
              }, {
                default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                  createTextVNode("回到卡片补填", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_80, [
          (detailOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: detailMode.value,
                id: detailRow.value.id,
                onSwitchMode: onDetailSwitch,
                onSuccess: onDetailSuccess
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: cancelOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((cancelOpen).value = $event)),
      title: "撤销入库委托",
      width: "420px",
      class: "wdrkwt-dlg"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: actingId.value === cancelRow.value.id,
          onClick: _cache[10] || (_cache[10] = $event => (cancelOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[52] || (_cache[52] = [
            createTextVNode("再想想", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "danger",
          size: "small",
          loading: actingId.value === cancelRow.value.id,
          onClick: doCancel
        }, {
          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
            createTextVNode("确认撤销", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_81, [
          _cache[51] || (_cache[51] = createElementVNode("p", { class: "wdrkwt-cancel__tip" }, "撤销后该委托置「已撤销」，不可再提交受理；此操作不可逆。", -1)),
          createVNode(_component_el_descriptions, {
            column: 1,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "委托单号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(cancelRow.value.apply_no), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(cancelRow.value.status_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "预约到货" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(cancelRow.value.plan_arrive_time), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "转单入库单" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(cancelRow.value.inbound_no || '未转单'), 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c5c9a076"]]);

export { Page, Page as default };
