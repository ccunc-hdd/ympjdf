const { computed, ref, reactive, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createVNode, withCtx, createBlock, resolveDynamicComponent, toDisplayString, unref, createCommentVNode, createTextVNode, Fragment, renderList, withKeys, createStaticVNode, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cksq",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "cksq-head" };
const _hoisted_3 = { class: "cksq-head__main" };
const _hoisted_4 = { class: "cksq-head__line" };
const _hoisted_5 = { class: "cksq-head__chips" };
const _hoisted_6 = { class: "cksq-chip" };
const _hoisted_7 = { class: "cksq-chip is-mute" };
const _hoisted_8 = { class: "cksq-chip is-mute" };
const _hoisted_9 = {
  key: 0,
  class: "cksq-chip is-warn"
};
const _hoisted_10 = { class: "cksq-head__ops" };
const _hoisted_11 = { class: "cksq-main" };
const _hoisted_12 = { class: "cksq-flow" };
const _hoisted_13 = {
  class: "cksq-steps",
  role: "tablist",
  "aria-label": "出库申请三步"
};
const _hoisted_14 = ["aria-selected", "title", "onClick"];
const _hoisted_15 = { class: "cksq-step__dot" };
const _hoisted_16 = { class: "cksq-step__body" };
const _hoisted_17 = { class: "cksq-step__title" };
const _hoisted_18 = { class: "cksq-step__desc" };
const _hoisted_19 = {
  key: 0,
  class: "cksq-done"
};
const _hoisted_20 = { class: "cksq-done__icon" };
const _hoisted_21 = { class: "cksq-done__no" };
const _hoisted_22 = { class: "cksq-done__grid" };
const _hoisted_23 = { class: "cksq-done__v is-warn" };
const _hoisted_24 = { class: "cksq-done__v" };
const _hoisted_25 = { class: "cksq-done__v" };
const _hoisted_26 = { class: "cksq-done__v" };
const _hoisted_27 = { class: "cksq-done__v" };
const _hoisted_28 = {
  key: 0,
  class: "cksq-done__tip"
};
const _hoisted_29 = { class: "cksq-done__ops" };
const _hoisted_30 = {
  key: 1,
  class: "cksq-goods"
};
const _hoisted_31 = { class: "cksq-goods__bar" };
const _hoisted_32 = { class: "cksq-goods__meta" };
const _hoisted_33 = {
  key: 0,
  class: "cksq-skel"
};
const _hoisted_34 = {
  key: 1,
  class: "cksq-state is-error"
};
const _hoisted_35 = { class: "cksq-state__sub" };
const _hoisted_36 = {
  key: 2,
  class: "cksq-state is-empty"
};
const _hoisted_37 = { class: "cksq-state__sub" };
const _hoisted_38 = { class: "cksq-state__ops" };
const _hoisted_39 = {
  key: 3,
  class: "cksq-goods__list"
};
const _hoisted_40 = ["disabled", "title", "onClick"];
const _hoisted_41 = { class: "cksq-col c1" };
const _hoisted_42 = { class: "cksq-goods__sku" };
const _hoisted_43 = { class: "cksq-goods__name" };
const _hoisted_44 = { class: "cksq-col c2" };
const _hoisted_45 = { class: "cksq-col c3" };
const _hoisted_46 = { class: "cksq-col c4 is-strong" };
const _hoisted_47 = { class: "cksq-col c5" };
const _hoisted_48 = { class: "cksq-col c6" };
const _hoisted_49 = { class: "cksq-pager" };
const _hoisted_50 = {
  key: 2,
  class: "cksq-form"
};
const _hoisted_51 = {
  key: 0,
  class: "cksq-form__pick"
};
const _hoisted_52 = { class: "cksq-form__pick-no" };
const _hoisted_53 = { class: "cksq-form__pick-name" };
const _hoisted_54 = { class: "cksq-form__pick-avail" };
const _hoisted_55 = {
  key: 1,
  class: "cksq-state is-empty"
};
const _hoisted_56 = { class: "cksq-form__hint" };
const _hoisted_57 = { class: "cksq-form__foot-tip" };
const _hoisted_58 = {
  key: 3,
  class: "cksq-check"
};
const _hoisted_59 = { class: "cksq-check__sub" };
const _hoisted_60 = { class: "cksq-check__list" };
const _hoisted_61 = { class: "cksq-check__label" };
const _hoisted_62 = { class: "cksq-check__val" };
const _hoisted_63 = {
  key: 1,
  class: "cksq-check__ok"
};
const _hoisted_64 = { class: "cksq-check__sum" };
const _hoisted_65 = {
  key: 0,
  class: "cksq-check__block"
};
const _hoisted_66 = { class: "cksq-actions" };
const _hoisted_67 = { class: "cksq-actions__left" };
const _hoisted_68 = {
  key: 1,
  class: "cksq-actions__save"
};
const _hoisted_69 = {
  key: 0,
  class: "cksq-actions__right"
};
const _hoisted_70 = { class: "cksq-side" };
const _hoisted_71 = { class: "cksq-side__head" };
const _hoisted_72 = { class: "cksq-side__body" };
const _hoisted_73 = { class: "cksq-side__row" };
const _hoisted_74 = { class: "cksq-side__row" };
const _hoisted_75 = { class: "cksq-side__row" };
const _hoisted_76 = { class: "cksq-side__row" };
const _hoisted_77 = { class: "cksq-side__row" };
const _hoisted_78 = { class: "cksq-side__row" };
const _hoisted_79 = { class: "cksq-side__row is-block" };
const _hoisted_80 = { class: "cksq-lights" };
const _hoisted_81 = { class: "cksq-mine" };
const _hoisted_82 = { class: "cksq-mine__bar" };
const _hoisted_83 = { class: "cksq-mine__meta" };
const _hoisted_84 = {
  key: 0,
  class: "cksq-skel"
};
const _hoisted_85 = {
  key: 1,
  class: "cksq-state is-error"
};
const _hoisted_86 = { class: "cksq-state__sub" };
const _hoisted_87 = {
  key: 2,
  class: "cksq-state is-empty"
};
const _hoisted_88 = { class: "cksq-mine__list" };
const _hoisted_89 = ["title", "onClick"];
const _hoisted_90 = { class: "cksq-mine__cell" };
const _hoisted_91 = { class: "cksq-mine__cell" };
const _hoisted_92 = { class: "cksq-mine__cell is-mute" };
const _hoisted_93 = { class: "cksq-pager" };
const _hoisted_94 = { class: "cksq-confirm" };
const _hoisted_95 = { class: "cksq-confirm__line" };
const _hoisted_96 = { class: "cksq-confirm__line" };
const _hoisted_97 = { class: "cksq-confirm__line" };
const _hoisted_98 = { class: "cksq-confirm__line" };
const _hoisted_99 = { class: "cksq-dlg" };

// --- Browser Console & Prototype Safeguards ---
const PER_PAGE = 8;
const MINE_PAGE_SIZE = 8;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, Search, CircleCheck, CircleClose, Clock, Lock, Warning, Document,
  Tickets, ArrowLeft, ArrowRight, FolderOpened, Box, Loading
 } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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


const router = useRouter();

const API = {
  sku: '/api/lc/data-service/kh_wdcksq_sku_list',
  avail: '/api/lc/data-service/kh_wdcksq_sku_avail',
  stat: '/api/lc/data-service/kh_wdcksq_page_stat',
  myList: '/api/lc/data-service/kh_wdcksq_my_list',
  draftGet: '/api/lc/data-service/kh_wdcksq_draft_get',
  draftCreate: '/api/lc/data-service/kh_wdcksq_draft_create',
  draftSave: '/api/lc/data-service/kh_wdcksq_draft_save',
  submit: '/api/lc/data-service/kh_wdcksq_submit'
};
const PICKUP_TYPES = ['送货上门', '门店自提', '承运配送'];
const MINE_STATUS = ['全部', '待提交', '待审核', '已受理', '已转出库单', '已撤销'];
const STEPS = [
  { no: 1, title: '选货', desc: '选 SKU 看可用量' },
  { no: 2, title: '提货', desc: '方式·时间·数量' },
  { no: 3, title: '提交', desc: '校验并提交' }
];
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
const detailPath = computed(() => '/app/' + (appId || 'ympjdf') + '/dynamic/lc_outbound_apply_ympjdf/form');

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
  return { data: d, rows: rowsOf(d), total: d && d.total !== undefined ? Number(d.total) : rowsOf(d).length }
}
function nowHM() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
function newApplyNo() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  const stamp = '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
  return 'CKSQ-' + stamp + '-' + p(Math.floor(Math.random() * 90) + 10)
}

const step = ref(1);
const reachableStep = ref(1);
const refreshed = ref(false);
const refreshing = ref(false);
const panelRef = ref(null);
const restoredHint = ref('');

const stat = reactive({ total_cnt: 0, draft_cnt: 0, pending_cnt: 0, stat_time: '' });
const draft = reactive({ id: '', applyNo: '', state: 'idle', savedAt: '', err: '' });
const draftIcon = computed(() => (draft.state === 'saving' ? Loading : draft.state === 'failed' ? CircleClose : Clock));
const draftText = computed(() => {
  if (draft.state === 'saving') return '保存中'
  if (draft.state === 'failed') return '草稿保存失败'
  if (draft.savedAt) return '已存 ' + draft.savedAt
  return '未保存'
});

const skuRows = ref([]);
const skuTotal = ref(0);
const skuPage = ref(1);
const skuKeyword = ref('');
const skuIncludeZero = ref(false);
const skuLoading = ref(false);
const skuError = ref('');
const selectedSku = ref(null);
const availableNum = ref(0);

const form = reactive({ pickupType: '', planPickTime: '', qty: null, note: '' });
const timeRef = ref(null);
const qtyRef = ref(null);
const noteRef = ref(null);

const submitting = ref(false);
const confirmOpen = ref(false);
const result = ref(null);

const mineOpen = ref(false);
const mineRows = ref([]);
const mineTotal = ref(0);
const minePage = ref(1);
const mineStatus = ref('全部');
const mineLoading = ref(false);
const mineError = ref('');

const detailOpen = ref(false);
const detailId = ref('');

function tomorrowStart() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  return d.getTime()
}
function toTime(text) {
  if (!text) return NaN
  return new Date(String(text).replace(/-/g, '/')).getTime()
}
const qtyOk = computed(() => {
  const q = num(form.qty);
  return q > 0 && availableNum.value > 0 && q <= availableNum.value
});
const timeOk = computed(() => {
  const t = toTime(form.planPickTime);
  return !isNaN(t) && t >= tomorrowStart()
});
const noteOk = computed(() => String(form.note || '').trim().length > 0);
const typeOk = computed(() => PICKUP_TYPES.indexOf(form.pickupType) >= 0);

const qtyError = computed(() => {
  if (form.qty === null || form.qty === undefined || form.qty === '') return ''
  const q = num(form.qty);
  if (q <= 0) return '数量要大于 0'
  if (availableNum.value > 0 && q > availableNum.value) return '超出可用量 ' + availableNum.value + '，请改小'
  return ''
});
const timeError = computed(() => {
  if (!form.planPickTime) return ''
  if (!timeOk.value) return '提货时间不早于明天 00:00'
  return ''
});
const pickupError = computed(() => (form.pickupType ? '' : ''));

const step2Valid = computed(() => typeOk.value && timeOk.value && qtyOk.value);
const checks = computed(() => [
  { key: 'qty', label: '数量不超过可用量', ok: qtyOk.value, value: '数量 ' + num(form.qty) + ' / 可用 ' + availableNum.value, step: 2 },
  { key: 'time', label: '提货时间不早于明天 00:00', ok: timeOk.value, value: form.planPickTime || '未选', step: 2 },
  { key: 'note', label: '提货说明已填', ok: noteOk.value, value: noteOk.value ? '已填 ' + String(form.note).length + ' 字' : '未填', step: 2 }
]);
const allOk = computed(() => checks.value.every((c) => c.ok));
const passedCount = computed(() => checks.value.filter((c) => c.ok).length);
const progressRate = computed(() => {
  let done = 1;
  if (qtyOk.value) done += 1;
  if (timeOk.value) done += 1;
  if (noteOk.value) done += 1;
  if (typeOk.value) done += 1;
  return Math.min(100, Math.round((done / 5) * 100))
});

function blockPastDay(d) {
  const t = new Date(d);
  t.setHours(0, 0, 0, 0);
  return t.getTime() < tomorrowStart()
}

function tagClass(name) {
  if (name === '待提交') return 'is-draft'
  if (name === '待审核') return 'is-wait'
  if (name === '已受理') return 'is-run'
  if (name === '已转出库单') return 'is-done'
  if (name === '已撤销') return 'is-off'
  return 'is-draft'
}

async function loadStat() {
  try {
    const r = await callService(API.stat, { userId: operatorId });
    const row = r.rows[0] || {};
    stat.total_cnt = num(row.total_cnt);
    stat.draft_cnt = num(row.draft_cnt);
    stat.pending_cnt = num(row.pending_cnt);
    stat.stat_time = row.stat_time || '';
  } catch (e) {
    stat.stat_time = '';
  }
}

async function loadSku(page) {
  skuLoading.value = true;
  skuError.value = '';
  try {
    const r = await callService(API.sku, {
      keyword: skuKeyword.value,
      includeZero: skuIncludeZero.value ? '1' : '0',
      page: page || 1,
      perPage: PER_PAGE
    });
    skuRows.value = r.rows;
    skuTotal.value = r.total;
    skuPage.value = page || 1;
  } catch (e) {
    skuError.value = e.message;
    skuRows.value = [];
  } finally {
    skuLoading.value = false;
  }
}
function reloadSku(page) {
  loadSku(page || 1);
}
function onSkuPage(p) {
  loadSku(p);
}
function clearSkuKeyword() {
  skuKeyword.value = '';
  loadSku(1);
}
function showZeroRows() {
  skuIncludeZero.value = true;
  loadSku(1);
}

async function pickSku(row) {
  if (!num(row.pickable)) return
  selectedSku.value = row;
  availableNum.value = num(row.available_qty);
  if (form.qty !== null && num(form.qty) > availableNum.value) form.qty = availableNum.value;
  await refreshAvail(row.sku_code);
  onFormTouch();
}
async function refreshAvail(skuCode) {
  try {
    const r = await callService(API.avail, { skuCode: skuCode });
    const row = r.rows[0];
    if (row) {
      availableNum.value = num(row.available_qty);
      if (selectedSku.value) {
        selectedSku.value = Object.assign({}, selectedSku.value, {
          available_qty: row.available_qty,
          locked_qty: row.locked_qty,
          stock_qty: row.stock_qty,
          goods_name: row.goods_name
        });
      }
    }
  } catch (e) {
    availableNum.value = selectedSku.value ? num(selectedSku.value.available_qty) : 0;
  }
}
function clearPick() {
  selectedSku.value = null;
  availableNum.value = 0;
  form.qty = null;
}

function goStep(n) {
  if (n === step.value) return
  if (n > reachableStep.value) return
  step.value = n;
  scheduleDraftSave();
  nextTick(() => {
    if (panelRef.value) panelRef.value.scrollTop = 0;
  });
}
function nextStep() {
  if (step.value === 1) {
    if (!selectedSku.value) return
    step.value = 2;
    reachableStep.value = Math.max(reachableStep.value, 2);
  } else if (step.value === 2) {
    if (!step2Valid.value) return
    step.value = 3;
    reachableStep.value = 3;
  }
  scheduleDraftSave();
  nextTick(() => {
    if (panelRef.value) panelRef.value.scrollTop = 0;
  });
}
function prevStep() {
  if (step.value > 1) step.value = step.value - 1;
  scheduleDraftSave();
}
function locate(c) {
  step.value = c.step;
  nextTick(() => {
    if (c.key === 'qty' && qtyRef.value) qtyRef.value.focus();
    if (c.key === 'time' && timeRef.value) timeRef.value.focus();
    if (c.key === 'note' && noteRef.value) noteRef.value.focus();
  });
}

function onFormTouch() {
  scheduleDraftSave();
}
function onNoteBlur() {
  scheduleDraftSave();
}

function composeDraft() {
  const sku = selectedSku.value ? selectedSku.value.sku_code : '';
  const note = String(form.note || '').replace(/#/g, '＃').replace(/\r?\n/g, ' ');
  return ['DRAFT', 'step=' + step.value, 'sku=' + sku, 'qty=' + (form.qty === null ? '' : form.qty), 'note=' + note].join('#')
}
function parseDraft(text) {
  const out = { step: 1, sku: '', qty: null, note: '' };
  if (!text || text.indexOf('DRAFT#') !== 0) return out
  const noteAt = text.indexOf('#note=');
  out.note = noteAt >= 0 ? text.slice(noteAt + 6) : '';
  const head = noteAt >= 0 ? text.slice(0, noteAt) : text;
  head.split('#').forEach((seg) => {
    const i = seg.indexOf('=');
    if (i < 0) return
    const k = seg.slice(0, i);
    const v = seg.slice(i + 1);
    if (k === 'step') out.step = Math.min(3, Math.max(1, num(v) || 1));
    if (k === 'sku') out.sku = v;
    if (k === 'qty') out.qty = num(v) || null;
  });
  return out
}

let saveTimer = null;
function scheduleDraftSave() {
  if (!selectedSku.value) return
  draft.state = draft.savedAt ? 'saved' : 'idle';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveDraft();
  }, 500);
}
async function saveDraft() {
  if (!selectedSku.value) return
  draft.state = 'saving';
  const desc = composeDraft();
  try {
    if (!draft.id) {
      const no = draft.applyNo || newApplyNo();
      await callService(API.draftCreate, { applyNo: no, applyDesc: desc, userId: operatorId });
      const got = await callService(API.draftGet, { userId: operatorId });
      const row = got.rows[0];
      if (row) {
        draft.id = row.id;
        draft.applyNo = row.apply_no;
      }
    } else {
      await callService(API.draftSave, {
        applyId: draft.id,
        userId: operatorId,
        pickupType: form.pickupType,
        planPickTime: form.planPickTime,
        applyDesc: desc
      });
    }
    draft.state = 'saved';
    draft.savedAt = nowHM();
    draft.err = '';
  } catch (e) {
    draft.state = 'failed';
    draft.err = e.message;
  }
}
async function restoreDraft() {
  try {
    const r = await callService(API.draftGet, { userId: operatorId });
    const row = r.rows[0];
    if (!row || num(row.is_draft) !== 1) return false
    const parsed = parseDraft(row.apply_desc);
    if (!parsed.sku) return false
    draft.id = row.id;
    draft.applyNo = row.apply_no;
    draft.savedAt = String(row.saved_at || '').slice(11, 19);
    form.note = parsed.note || '';
    form.pickupType = row.pickup_type || '';
    form.planPickTime = row.plan_pick_time || '';
    form.qty = parsed.qty;
    const hit = skuRows.value.filter((x) => x.sku_code === parsed.sku)[0];
    if (hit) {
      selectedSku.value = hit;
      availableNum.value = num(hit.available_qty);
    } else {
      selectedSku.value = { sku_code: parsed.sku, goods_name: '—', owner_name: '—', available_qty: 0, locked_qty: 0, stock_qty: 0, pickable: 1 };
      await refreshAvail(parsed.sku);
    }
    step.value = parsed.step;
    reachableStep.value = Math.max(parsed.step, 2);
    restoredHint.value = '已恢复上次填到第 ' + parsed.step + ' 步';
    setTimeout(() => {
      restoredHint.value = '';
    }, 6000);
    return true
  } catch (e) {
    return false
  }
}

function finalDesc() {
  const qty = num(form.qty);
  const note = String(form.note || '').trim();
  return '提货数量 ' + qty + '；' + (note ? '说明：' + note : '说明：无')
}

function askSubmit() {
  if (!allOk.value) return
  confirmOpen.value = true;
}
async function doSubmit() {
  if (!draft.id || submitting.value) return
  submitting.value = true;
  try {
    const body = { applyId: draft.id, applyDesc: finalDesc() };
    const r = await callService(API.submit, body);
    const affected = num(r.data);
    let reused = false;
    if (affected === 0) {
      const mine = await callService(API.myList, { userId: operatorId, status: '待审核', page: 1, perPage: 30 });
      const hit = mine.rows.filter((x) => x.apply_no === draft.applyNo)[0];
      if (!hit) throw new Error('提交未生效：该单状态已变化，请刷新后重试')
      reused = true;
    }
    result.value = {
      apply_no: draft.applyNo,
      status_name: '待审核',
      pickup_type: form.pickupType,
      plan_pick_time: form.planPickTime,
      qty_text: num(form.qty) + '（' + (form.note || '无说明') + '）',
      apply_time: nowHM(),
      reused: reused
    };
    confirmOpen.value = false;
    draft.id = '';
    draft.savedAt = '';
    draft.state = 'idle';
    loadStat();
  } catch (e) {
    confirmOpen.value = false;
    skuError.value = '';
    window.console && window.console.warn('[kh-wdcksq] submit failed:', e.message);
    result.value = null;
    draft.state = 'failed';
    draft.err = e.message;
  } finally {
    submitting.value = false;
  }
}
function restart() {
  result.value = null;
  step.value = 1;
  reachableStep.value = 1;
  form.pickupType = '';
  form.planPickTime = '';
  form.qty = null;
  form.note = '';
  selectedSku.value = null;
  availableNum.value = 0;
  draft.id = '';
  draft.applyNo = '';
  draft.savedAt = '';
  draft.state = 'idle';
  loadSku(1);
  loadStat();
}
function goProgress() {
  const no = result.value ? result.value.apply_no : '';
  const url = '/app/' + (appId || 'ympjdf') + '/dynamic/lc_outbound_apply_ympjdf/kh-wdckjd?applyNo=' + encodeURIComponent(no);
  router.push(url).catch(() => {
    restoredHint.value = '出库进度页未就绪，单号已记在结果卡上';
  });
}

async function loadMine(page) {
  mineLoading.value = true;
  mineError.value = '';
  const p = page || 1;
  try {
    const status = mineStatus.value === '全部' ? '' : mineStatus.value;
    const r = await callService(API.myList, { userId: operatorId, status: status, page: p, perPage: MINE_PAGE_SIZE });
    mineRows.value = r.rows;
    mineTotal.value = r.total;
    minePage.value = p;
  } catch (e) {
    mineError.value = e.message;
    mineRows.value = [];
  } finally {
    mineLoading.value = false;
  }
}
function openMine() {
  mineOpen.value = true;
  loadMine(1);
}
function onMineClosed() {
  mineStatus.value = '全部';
}
function openDetail(row) {
  detailId.value = row.id;
  detailOpen.value = true;
}
function onDetailClosed() {
  detailId.value = '';
}
function onDetailSwitch() {
  detailId.value = '';
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadStat();
    await loadSku(skuPage.value);
  } finally {
    refreshing.value = false;
    refreshed.value = true;
  }
}

onMounted(async () => {
  await loadSku(1);
  await loadStat();
  await restoreDraft();
});

onBeforeUnmount(() => {
  clearTimeout(saveTimer);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[20] || (_cache[20] = createElementVNode("h2", { class: "cksq-head__title" }, "我的出库申请", -1)),
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "cksq-head__badge" }, "三步提货向导", -1)),
          createElementVNode("span", {
            class: normalizeClass(["cksq-draft", 'is-' + draft.state])
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(draftIcon.value)))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(draftText.value), 1)
          ], 2)
        ]),
        _cache[22] || (_cache[22] = createElementVNode("p", { class: "cksq-head__sub" }, "M20 出库申请 · 选货看可用量 → 填提货方式与时间 → 过三项校验后提交，中途离开可续填", -1)),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", _hoisted_6, "登录人 " + toDisplayString(unref(operatorName)), 1),
          createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1),
          createElementVNode("span", _hoisted_8, "我的申请 " + toDisplayString(stat.total_cnt || 0) + " 单", 1),
          (restoredHint.value)
            ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(restoredHint.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          icon: unref(Tickets),
          onClick: openMine
        }, {
          default: withCtx(() => [...(_cache[23] || (_cache[23] = [
            createTextVNode("我的申请", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("ol", _hoisted_13, [
          (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s) => {
            return createElementVNode("li", {
              key: s.no,
              class: normalizeClass(["cksq-step", { 'is-active': step.value === s.no, 'is-done': step.value > s.no, 'is-locked': s.no > reachableStep.value }]),
              role: "tab",
              "aria-selected": step.value === s.no ? 'true' : 'false',
              title: s.title + '：' + s.desc,
              onClick: $event => (goStep(s.no))
            }, [
              createElementVNode("span", _hoisted_15, [
                (step.value > s.no)
                  ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleCheck))
                      ]),
                      _: 1
                    }))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(s.no), 1)
                    ], 64))
              ]),
              createElementVNode("span", _hoisted_16, [
                createElementVNode("b", _hoisted_17, toDisplayString(s.title), 1),
                createElementVNode("em", _hoisted_18, toDisplayString(s.desc), 1)
              ])
            ], 10, _hoisted_14)
          }), 64))
        ]),
        createElementVNode("div", {
          ref_key: "panelRef",
          ref: panelRef,
          class: "cksq-panel"
        }, [
          (result.value)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  })
                ]),
                _cache[32] || (_cache[32] = createElementVNode("h3", { class: "cksq-done__title" }, "申请已提交，等待仓储审核", -1)),
                createElementVNode("p", _hoisted_21, toDisplayString(result.value.apply_no), 1),
                createElementVNode("div", _hoisted_22, [
                  _cache[25] || (_cache[25] = createElementVNode("span", { class: "cksq-done__k" }, "状态", -1)),
                  createElementVNode("b", _hoisted_23, toDisplayString(result.value.status_name), 1),
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "cksq-done__k" }, "提货方式", -1)),
                  createElementVNode("b", _hoisted_24, toDisplayString(result.value.pickup_type || '—'), 1),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "cksq-done__k" }, "预计提货", -1)),
                  createElementVNode("b", _hoisted_25, toDisplayString(result.value.plan_pick_time || '—'), 1),
                  _cache[28] || (_cache[28] = createElementVNode("span", { class: "cksq-done__k" }, "数量摘要", -1)),
                  createElementVNode("b", _hoisted_26, toDisplayString(result.value.qty_text || '—'), 1),
                  _cache[29] || (_cache[29] = createElementVNode("span", { class: "cksq-done__k" }, "提交时间", -1)),
                  createElementVNode("b", _hoisted_27, toDisplayString(result.value.apply_time || '—'), 1)
                ]),
                (result.value.reused)
                  ? (openBlock(), createElementBlock("p", _hoisted_28, "该单此前已提交，本次未重复建单（幂等命中）"))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_29, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    icon: unref(ArrowRight),
                    onClick: goProgress
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("看出库进度", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"]),
                  createVNode(_component_el_button, {
                    icon: unref(Refresh),
                    onClick: restart
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("再申请一单", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ])
              ]))
            : (step.value === 1)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  createElementVNode("div", _hoisted_31, [
                    createVNode(_component_el_input, {
                      modelValue: skuKeyword.value,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((skuKeyword).value = $event)),
                      size: "small",
                      clearable: "",
                      placeholder: "SKU 编码 / 货主，回车检索",
                      "prefix-icon": unref(Search),
                      onKeyup: _cache[1] || (_cache[1] = withKeys($event => (reloadSku(1)), ["enter"])),
                      onClear: _cache[2] || (_cache[2] = $event => (reloadSku(1)))
                    }, null, 8, ["modelValue", "prefix-icon"]),
                    createVNode(_component_el_switch, {
                      modelValue: skuIncludeZero.value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((skuIncludeZero).value = $event)),
                      size: "small",
                      "active-text": "显示无可用 SKU",
                      onChange: _cache[4] || (_cache[4] = $event => (reloadSku(1)))
                    }, null, 8, ["modelValue"]),
                    createElementVNode("span", _hoisted_32, "共 " + toDisplayString(skuTotal.value) + " 个 SKU · 每页 " + toDisplayString(PER_PAGE) + " 条", 1)
                  ]),
                  (skuLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_33, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                          return createElementVNode("span", {
                            key: i,
                            class: "cksq-skel__row"
                          })
                        }), 64))
                      ]))
                    : (skuError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_34, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          _cache[34] || (_cache[34] = createElementVNode("p", { class: "cksq-state__title" }, "选货清单加载失败", -1)),
                          createElementVNode("p", _hoisted_35, toDisplayString(skuError.value), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[5] || (_cache[5] = $event => (reloadSku(skuPage.value)))
                          }, {
                            default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!skuRows.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_36, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(FolderOpened))
                              ]),
                              _: 1
                            }),
                            _cache[38] || (_cache[38] = createElementVNode("p", { class: "cksq-state__title" }, "没有可提的 SKU", -1)),
                            createElementVNode("p", _hoisted_37, toDisplayString(skuKeyword.value ? '没有匹配「' + skuKeyword.value + '」的 SKU' : '名下暂无可用库存'), 1),
                            createElementVNode("div", _hoisted_38, [
                              (skuKeyword.value)
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 0,
                                    size: "small",
                                    onClick: clearSkuKeyword
                                  }, {
                                    default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                                      createTextVNode("清除检索", -1)
                                    ]))]),
                                    _: 1
                                  }))
                                : createCommentVNode("", true),
                              (!skuIncludeZero.value)
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 1,
                                    size: "small",
                                    onClick: showZeroRows
                                  }, {
                                    default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                                      createTextVNode("显示无可用 SKU", -1)
                                    ]))]),
                                    _: 1
                                  }))
                                : createCommentVNode("", true),
                              createVNode(_component_el_button, {
                                size: "small",
                                text: "",
                                onClick: _cache[6] || (_cache[6] = $event => (reloadSku(1)))
                              }, {
                                default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                                  createTextVNode("刷新", -1)
                                ]))]),
                                _: 1
                              })
                            ])
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_39, [
                            _cache[39] || (_cache[39] = createStaticVNode("<div class=\"cksq-goods__head\" data-v-dffac698><span class=\"cksq-col c1\" data-v-dffac698>SKU / 货物</span><span class=\"cksq-col c2\" data-v-dffac698>货主</span><span class=\"cksq-col c3\" data-v-dffac698>在库</span><span class=\"cksq-col c4\" data-v-dffac698>可用</span><span class=\"cksq-col c5\" data-v-dffac698>锁定</span><span class=\"cksq-col c6\" data-v-dffac698>到期日</span></div>", 1)),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(skuRows.value, (row) => {
                              return (openBlock(), createElementBlock("button", {
                                key: row.sku_code,
                                type: "button",
                                class: normalizeClass(["cksq-goods__row", { 'is-active': selectedSku.value && selectedSku.value.sku_code === row.sku_code, 'is-off': !num(row.pickable) }]),
                                disabled: !num(row.pickable),
                                title: !num(row.pickable) ? row.sku_code + '：可用 0，提不了' : row.sku_code + ' · 可用 ' + row.available_qty,
                                onClick: $event => (pickSku(row))
                              }, [
                                createElementVNode("span", _hoisted_41, [
                                  createElementVNode("b", _hoisted_42, toDisplayString(row.sku_code), 1),
                                  createElementVNode("em", _hoisted_43, toDisplayString(row.goods_name), 1)
                                ]),
                                createElementVNode("span", _hoisted_44, toDisplayString(row.owner_name), 1),
                                createElementVNode("span", _hoisted_45, toDisplayString(num(row.stock_qty)), 1),
                                createElementVNode("span", _hoisted_46, toDisplayString(num(row.available_qty)), 1),
                                createElementVNode("span", _hoisted_47, toDisplayString(num(row.locked_qty)), 1),
                                createElementVNode("span", _hoisted_48, toDisplayString(row.expire_date || '—'), 1)
                              ], 10, _hoisted_40))
                            }), 128))
                          ])),
                  createElementVNode("div", _hoisted_49, [
                    createVNode(_component_el_pagination, {
                      small: "",
                      layout: "total, prev, pager, next",
                      "page-size": PER_PAGE,
                      total: skuTotal.value,
                      "current-page": skuPage.value,
                      onCurrentChange: onSkuPage
                    }, null, 8, ["total", "current-page"])
                  ])
                ]))
              : (step.value === 2)
                ? (openBlock(), createElementBlock("div", _hoisted_50, [
                    (selectedSku.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, [
                          createElementVNode("span", _hoisted_52, toDisplayString(selectedSku.value.sku_code), 1),
                          createElementVNode("span", _hoisted_53, toDisplayString(selectedSku.value.goods_name), 1),
                          createElementVNode("span", _hoisted_54, "可用 " + toDisplayString(availableNum.value) + " · 锁定 " + toDisplayString(num(selectedSku.value.locked_qty)), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            onClick: clearPick
                          }, {
                            default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                              createTextVNode("清除选择", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_55, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Box))
                            ]),
                            _: 1
                          }),
                          _cache[42] || (_cache[42] = createElementVNode("p", { class: "cksq-state__title" }, "先在第 1 步选一个 SKU", -1)),
                          _cache[43] || (_cache[43] = createElementVNode("p", { class: "cksq-state__sub" }, "选中后才能填提货方式与数量", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[7] || (_cache[7] = $event => (goStep(1)))
                          }, {
                            default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                              createTextVNode("回第 1 步", -1)
                            ]))]),
                            _: 1
                          })
                        ])),
                    createVNode(_component_el_form, {
                      "label-width": "104px",
                      class: "cksq-form__body",
                      disabled: !selectedSku.value
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "提货方式",
                          required: "",
                          error: pickupError.value
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_radio_group, {
                              modelValue: form.pickupType,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.pickupType) = $event)),
                              onChange: onFormTouch
                            }, {
                              default: withCtx(() => [
                                (openBlock(), createElementBlock(Fragment, null, renderList(PICKUP_TYPES, (t) => {
                                  return createVNode(_component_el_radio, {
                                    key: t,
                                    label: t,
                                    value: t,
                                    border: "",
                                    size: "small"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(t), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["label", "value"])
                                }), 64))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["error"]),
                        createVNode(_component_el_form_item, {
                          label: "预计提货",
                          required: "",
                          error: timeError.value
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_date_picker, {
                              ref_key: "timeRef",
                              ref: timeRef,
                              modelValue: form.planPickTime,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.planPickTime) = $event)),
                              type: "datetime",
                              size: "small",
                              placeholder: "不早于明天 00:00",
                              "value-format": "YYYY-MM-DD HH:mm:ss",
                              format: "YYYY-MM-DD HH:mm",
                              "disabled-date": blockPastDay,
                              onChange: onFormTouch
                            }, null, 8, ["modelValue"]),
                            _cache[44] || (_cache[44] = createElementVNode("span", { class: "cksq-form__hint" }, "最早可选明天 00:00", -1))
                          ]),
                          _: 1
                        }, 8, ["error"]),
                        createVNode(_component_el_form_item, {
                          label: "提货数量",
                          required: "",
                          error: qtyError.value
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              ref_key: "qtyRef",
                              ref: qtyRef,
                              modelValue: form.qty,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.qty) = $event)),
                              min: 1,
                              max: 999999,
                              step: 1,
                              size: "small",
                              "controls-position": "right",
                              onChange: onFormTouch
                            }, null, 8, ["modelValue"]),
                            createElementVNode("span", _hoisted_56, "可用 " + toDisplayString(availableNum.value) + "，超出会被拦阻", 1)
                          ]),
                          _: 1
                        }, 8, ["error"]),
                        createVNode(_component_el_form_item, { label: "提货说明" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              ref_key: "noteRef",
                              ref: noteRef,
                              modelValue: form.note,
                              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.note) = $event)),
                              type: "textarea",
                              rows: 3,
                              maxlength: "200",
                              "show-word-limit": "",
                              placeholder: "写清包装、装车或交接要求（提交前必须有内容）",
                              onBlur: onNoteBlur
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createElementVNode("p", _hoisted_57, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[45] || (_cache[45] = createTextVNode(" 第 3 步会核对三项：数量≤可用、时间不早于明天、说明已填；说明留空也能先下一步，但提交会被拦。 ", -1))
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_58, [
                    _cache[50] || (_cache[50] = createElementVNode("h3", { class: "cksq-check__title" }, "提交前自检", -1)),
                    createElementVNode("p", _hoisted_59, toDisplayString(passedCount.value) + " / 3 项通过 · 全绿才可提交", 1),
                    createElementVNode("ul", _hoisted_60, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                        return (openBlock(), createElementBlock("li", {
                          key: c.key,
                          class: normalizeClass(["cksq-check__item", c.ok ? 'is-ok' : 'is-bad'])
                        }, [
                          createVNode(_component_el_icon, { class: "cksq-check__icon" }, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(c.ok ? unref(CircleCheck) : unref(CircleClose))))
                            ]),
                            _: 2
                          }, 1024),
                          createElementVNode("span", _hoisted_61, toDisplayString(c.label), 1),
                          createElementVNode("span", _hoisted_62, toDisplayString(c.value), 1),
                          (!c.ok)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                size: "small",
                                text: "",
                                type: "danger",
                                onClick: $event => (locate(c))
                              }, {
                                default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                  createTextVNode("定位", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]))
                            : (openBlock(), createElementBlock("span", _hoisted_63, "通过"))
                        ], 2))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_64, [
                      _cache[47] || (_cache[47] = createElementVNode("span", { class: "cksq-check__sum-k" }, "数量", -1)),
                      createElementVNode("b", null, toDisplayString(form.qty || 0), 1),
                      _cache[48] || (_cache[48] = createElementVNode("span", { class: "cksq-check__sum-k" }, "方式", -1)),
                      createElementVNode("b", null, toDisplayString(form.pickupType || '—'), 1),
                      _cache[49] || (_cache[49] = createElementVNode("span", { class: "cksq-check__sum-k" }, "提货", -1)),
                      createElementVNode("b", null, toDisplayString(form.planPickTime || '—'), 1)
                    ]),
                    (!allOk.value)
                      ? (openBlock(), createElementBlock("p", _hoisted_65, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Lock))
                            ]),
                            _: 1
                          }),
                          createTextVNode("还差 " + toDisplayString(3 - passedCount.value) + " 项，红项点「定位」回上一步改。 ", 1)
                        ]))
                      : createCommentVNode("", true)
                  ]))
        ], 512),
        createElementVNode("footer", _hoisted_66, [
          createElementVNode("div", _hoisted_67, [
            (step.value > 1 && !result.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  icon: unref(ArrowLeft),
                  onClick: prevStep
                }, {
                  default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                    createTextVNode("上一步", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon"]))
              : createCommentVNode("", true),
            (draft.savedAt)
              ? (openBlock(), createElementBlock("span", _hoisted_68, "上次保存 " + toDisplayString(draft.savedAt), 1))
              : createCommentVNode("", true)
          ]),
          (!result.value)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                (step.value === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      icon: unref(ArrowRight),
                      disabled: !selectedSku.value,
                      onClick: nextStep
                    }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("下一步", -1)
                      ]))]),
                      _: 1
                    }, 8, ["icon", "disabled"]))
                  : (step.value === 2)
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        type: "primary",
                        icon: unref(ArrowRight),
                        disabled: !step2Valid.value,
                        onClick: nextStep
                      }, {
                        default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                          createTextVNode("下一步", -1)
                        ]))]),
                        _: 1
                      }, 8, ["icon", "disabled"]))
                    : (openBlock(), createBlock(_component_el_button, {
                        key: 2,
                        type: "primary",
                        icon: unref(Document),
                        disabled: !allOk.value,
                        loading: submitting.value,
                        onClick: askSubmit
                      }, {
                        default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                          createTextVNode("提交申请", -1)
                        ]))]),
                        _: 1
                      }, 8, ["icon", "disabled", "loading"]))
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("aside", _hoisted_70, [
        createElementVNode("div", _hoisted_71, [
          _cache[55] || (_cache[55] = createElementVNode("h3", { class: "cksq-side__title" }, "已填摘要", -1)),
          createElementVNode("span", {
            class: "cksq-side__ring",
            style: normalizeStyle({ '--rate': progressRate.value + '%' })
          }, [
            createElementVNode("i", null, toDisplayString(progressRate.value) + "%", 1)
          ], 4)
        ]),
        createElementVNode("div", _hoisted_72, [
          createElementVNode("p", _hoisted_73, [
            _cache[56] || (_cache[56] = createElementVNode("span", null, "SKU", -1)),
            createElementVNode("b", null, toDisplayString(selectedSku.value ? selectedSku.value.sku_code : '—'), 1)
          ]),
          createElementVNode("p", _hoisted_74, [
            _cache[57] || (_cache[57] = createElementVNode("span", null, "货物", -1)),
            createElementVNode("b", null, toDisplayString(selectedSku.value ? selectedSku.value.goods_name : '—'), 1)
          ]),
          createElementVNode("p", _hoisted_75, [
            _cache[58] || (_cache[58] = createElementVNode("span", null, "可用 / 锁定", -1)),
            createElementVNode("b", null, toDisplayString(selectedSku.value ? availableNum.value + ' / ' + num(selectedSku.value.locked_qty) : '—'), 1)
          ]),
          createElementVNode("p", _hoisted_76, [
            _cache[59] || (_cache[59] = createElementVNode("span", null, "数量", -1)),
            createElementVNode("b", null, toDisplayString(form.qty || '—'), 1)
          ]),
          createElementVNode("p", _hoisted_77, [
            _cache[60] || (_cache[60] = createElementVNode("span", null, "提货方式", -1)),
            createElementVNode("b", null, toDisplayString(form.pickupType || '—'), 1)
          ]),
          createElementVNode("p", _hoisted_78, [
            _cache[61] || (_cache[61] = createElementVNode("span", null, "预计提货", -1)),
            createElementVNode("b", null, toDisplayString(form.planPickTime || '—'), 1)
          ]),
          createElementVNode("p", _hoisted_79, [
            _cache[62] || (_cache[62] = createElementVNode("span", null, "说明", -1)),
            createElementVNode("b", null, toDisplayString(form.note || '—'), 1)
          ]),
          createElementVNode("ul", _hoisted_80, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
              return (openBlock(), createElementBlock("li", {
                key: 'l-' + c.key,
                class: normalizeClass(c.ok ? 'is-ok' : 'is-bad')
              }, [
                _cache[63] || (_cache[63] = createElementVNode("i", { class: "cksq-lights__dot" }, null, -1)),
                createTextVNode(toDisplayString(c.label), 1)
              ], 2))
            }), 128))
          ]),
          _cache[64] || (_cache[64] = createElementVNode("p", { class: "cksq-side__hint" }, "草稿寄存在 M20「待提交」行的申请说明里，提交后自动剥离。", -1))
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: mineOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((mineOpen).value = $event)),
      title: "我的出库申请",
      size: "560px",
      onClosed: onMineClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_81, [
          createElementVNode("div", _hoisted_82, [
            createVNode(_component_el_radio_group, {
              modelValue: mineStatus.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((mineStatus).value = $event)),
              size: "small",
              onChange: _cache[13] || (_cache[13] = $event => (loadMine(1)))
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(MINE_STATUS, (s) => {
                  return createVNode(_component_el_radio_button, {
                    key: s,
                    label: s,
                    value: s
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(s), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createElementVNode("span", _hoisted_83, "共 " + toDisplayString(mineTotal.value) + " 单", 1)
          ]),
          (mineLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_84, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: i,
                    class: "cksq-skel__row"
                  })
                }), 64))
              ]))
            : (mineError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_85, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[66] || (_cache[66] = createElementVNode("p", { class: "cksq-state__title" }, "我的申请加载失败", -1)),
                  createElementVNode("p", _hoisted_86, toDisplayString(mineError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[14] || (_cache[14] = $event => (loadMine(minePage.value)))
                  }, {
                    default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!mineRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_87, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(FolderOpened))
                      ]),
                      _: 1
                    }),
                    _cache[68] || (_cache[68] = createElementVNode("p", { class: "cksq-state__title" }, "名下还没有出库申请", -1)),
                    _cache[69] || (_cache[69] = createElementVNode("p", { class: "cksq-state__sub" }, "关闭抽屉，按三步填一张即可", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[15] || (_cache[15] = $event => (mineOpen.value = false))
                    }, {
                      default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                        createTextVNode("去填第一单", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("ul", _hoisted_88, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(mineRows.value, (row) => {
                        return (openBlock(), createElementBlock("li", {
                          key: row.id,
                          class: "cksq-mine__item"
                        }, [
                          createElementVNode("button", {
                            type: "button",
                            class: "cksq-mine__no",
                            title: '查看 ' + row.apply_no,
                            onClick: $event => (openDetail(row))
                          }, toDisplayString(row.apply_no), 9, _hoisted_89),
                          createElementVNode("span", {
                            class: normalizeClass(["cksq-tag", tagClass(row.status_name)])
                          }, toDisplayString(row.status_name), 3),
                          createElementVNode("span", _hoisted_90, toDisplayString(row.pickup_type || '—'), 1),
                          createElementVNode("span", _hoisted_91, toDisplayString(row.plan_pick_time || '—'), 1),
                          createElementVNode("span", _hoisted_92, toDisplayString(row.outbound_no || '未转单'), 1)
                        ]))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_93, [
                      createVNode(_component_el_pagination, {
                        small: "",
                        layout: "total, prev, pager, next",
                        "page-size": MINE_PAGE_SIZE,
                        total: mineTotal.value,
                        "current-page": minePage.value,
                        onCurrentChange: loadMine
                      }, null, 8, ["total", "current-page"])
                    ])
                  ], 64))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((confirmOpen).value = $event)),
      title: "提交出库申请",
      width: "420px",
      class: "cksq-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[17] || (_cache[17] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[75] || (_cache[75] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[76] || (_cache[76] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_94, [
          createElementVNode("p", _hoisted_95, [
            _cache[70] || (_cache[70] = createElementVNode("span", null, "申请单号", -1)),
            createElementVNode("b", null, toDisplayString(draft.applyNo || '提交时生成'), 1)
          ]),
          createElementVNode("p", _hoisted_96, [
            _cache[71] || (_cache[71] = createElementVNode("span", null, "提货方式", -1)),
            createElementVNode("b", null, toDisplayString(form.pickupType || '—'), 1)
          ]),
          createElementVNode("p", _hoisted_97, [
            _cache[72] || (_cache[72] = createElementVNode("span", null, "预计提货", -1)),
            createElementVNode("b", null, toDisplayString(form.planPickTime || '—'), 1)
          ]),
          createElementVNode("p", _hoisted_98, [
            _cache[73] || (_cache[73] = createElementVNode("span", null, "数量", -1)),
            createElementVNode("b", null, toDisplayString(form.qty || 0), 1)
          ]),
          _cache[74] || (_cache[74] = createElementVNode("p", { class: "cksq-confirm__note" }, "提交后进入「待审核」，本页不再可改；需要变更请联系仓储撤回。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((detailOpen).value = $event)),
      title: "出库申请详情（生成页只读）",
      width: "80%",
      top: "5vh",
      onClosed: onDetailClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          _cache[80] || (_cache[80] = createElementVNode("p", { class: "cksq-dlg__bar" }, "关闭后保留主区当前步与草稿，不重取列表", -1)),
          createVNode(_component_el_descriptions, {
            column: 2,
            size: "small",
            border: "",
            class: "cksq-dlg__desc"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "记录 id" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailId.value || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "所属模型" }, {
                default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                  createTextVNode("出库申请单 M20（lc_outbound_apply_ympjdf）", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "字段口径" }, {
                default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                  createTextVNode("单号、提货方式、预计提货、审批状态、转单号", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "本页只读" }, {
                default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                  createTextVNode("不改任何字段，变更走仓储受理", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }),
          (detailOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: detailPath.value,
                mode: "view",
                id: detailId.value,
                onSwitchMode: onDetailSwitch
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-dffac698"]]);

export { Page, Page as default };
