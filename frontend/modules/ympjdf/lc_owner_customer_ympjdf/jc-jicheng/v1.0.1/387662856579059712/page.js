const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createCommentVNode, normalizeClass, normalizeStyle, withKeys, Fragment, renderList, withModifiers, createBlock, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jic",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "jic-head" };
const _hoisted_3 = { class: "jic-head__intro" };
const _hoisted_4 = { class: "jic-chips" };
const _hoisted_5 = { class: "jic-chip" };
const _hoisted_6 = { class: "jic-chip" };
const _hoisted_7 = { class: "jic-chip is-mute" };
const _hoisted_8 = { class: "jic-head__ops" };
const _hoisted_9 = { class: "jic-head__op" };
const _hoisted_10 = {
  key: 0,
  class: "jic-badge"
};
const _hoisted_11 = { class: "jic-verify__num" };
const _hoisted_12 = { class: "jic-verify__num" };
const _hoisted_13 = { class: "jic-verify__track" };
const _hoisted_14 = { class: "jic-body" };
const _hoisted_15 = { class: "jic-col jic-col--owner" };
const _hoisted_16 = { class: "jic-col__head" };
const _hoisted_17 = { class: "jic-col__row" };
const _hoisted_18 = { class: "jic-col__count" };
const _hoisted_19 = { class: "jic-seg" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = {
  key: 0,
  class: "jic-skel"
};
const _hoisted_22 = {
  key: 1,
  class: "jic-state is-error"
};
const _hoisted_23 = { class: "jic-state__main" };
const _hoisted_24 = {
  key: 2,
  class: "jic-state"
};
const _hoisted_25 = {
  key: 3,
  class: "jic-cards"
};
const _hoisted_26 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_27 = { class: "jic-card__top" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "jic-card__code" };
const _hoisted_30 = { class: "jic-card__meta" };
const _hoisted_31 = { class: "jic-card__meta" };
const _hoisted_32 = { key: 0 };
const _hoisted_33 = { class: "jic-card__ops" };
const _hoisted_34 = { class: "jic-col__foot" };
const _hoisted_35 = { class: "jic-col jic-col--wh" };
const _hoisted_36 = { class: "jic-col__head" };
const _hoisted_37 = { class: "jic-col__row" };
const _hoisted_38 = { class: "jic-col__count" };
const _hoisted_39 = {
  key: 0,
  class: "jic-skel"
};
const _hoisted_40 = {
  key: 1,
  class: "jic-state is-error"
};
const _hoisted_41 = { class: "jic-state__main" };
const _hoisted_42 = {
  key: 2,
  class: "jic-state"
};
const _hoisted_43 = {
  key: 3,
  class: "jic-cards"
};
const _hoisted_44 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_45 = { class: "jic-card__top" };
const _hoisted_46 = ["title"];
const _hoisted_47 = { class: "jic-tag is-info" };
const _hoisted_48 = { class: "jic-card__code" };
const _hoisted_49 = { class: "jic-card__meta" };
const _hoisted_50 = { class: "jic-free" };
const _hoisted_51 = { class: "jic-free__track" };
const _hoisted_52 = { class: "jic-col__foot" };
const _hoisted_53 = { class: "jic-col jic-col--loc" };
const _hoisted_54 = { class: "jic-col__head" };
const _hoisted_55 = { class: "jic-col__row" };
const _hoisted_56 = { class: "jic-col__count" };
const _hoisted_57 = { class: "jic-zones" };
const _hoisted_58 = {
  key: 0,
  class: "jic-zone is-mute"
};
const _hoisted_59 = { class: "jic-filters" };
const _hoisted_60 = { class: "jic-col__hint" };
const _hoisted_61 = {
  key: 0,
  class: "jic-skel jic-skel--table"
};
const _hoisted_62 = {
  key: 1,
  class: "jic-state is-error"
};
const _hoisted_63 = { class: "jic-state__main" };
const _hoisted_64 = {
  key: 2,
  class: "jic-state"
};
const _hoisted_65 = ["title"];
const _hoisted_66 = { class: "jic-col__foot" };
const _hoisted_67 = { class: "jic-form" };
const _hoisted_68 = { class: "jic-form__row" };
const _hoisted_69 = { class: "jic-form__readonly" };
const _hoisted_70 = { class: "jic-form__row" };
const _hoisted_71 = { class: "jic-form__row" };
const _hoisted_72 = { class: "jic-form__row" };
const _hoisted_73 = {
  key: 0,
  class: "jic-form__warn"
};
const _hoisted_74 = { class: "jic-drawer" };
const _hoisted_75 = { class: "jic-drawer__hint" };
const _hoisted_76 = { class: "jic-drawer__list" };
const _hoisted_77 = { class: "jic-drawer__meta" };
const _hoisted_78 = {
  key: 0,
  class: "jic-state"
};
const _hoisted_79 = { class: "jic-form__row" };
const _hoisted_80 = { class: "jic-drawer__count" };
const _hoisted_81 = { class: "jic-drawer" };
const _hoisted_82 = {
  key: 0,
  class: "jic-state"
};
const OWNER_TABLE = 'lc_owner_customer_ympjdf';
const LOC_TABLE = 'lc_location_ympjdf';
const IDLE = '387647723697999872';
const ownerSize = 8;

const whSize = 6;

const locSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Search, Tickets  } = window.ElementPlusIconsVue || {};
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
  owners: '/api/lc/data-service/jc_jicheng_owners',
  warehouses: '/api/lc/data-service/jc_jicheng_warehouses',
  locations: '/api/lc/data-service/jc_jicheng_location_list',
  zones: '/api/lc/data-service/jc_jicheng_zone_capacity'
};

const FALLBACK = {
  occupy: [
    { value: '387647723697999872', label: '空闲' },
    { value: '387647723744137216', label: '占用' },
    { value: '387647723786080256', label: '预留' }
  ],
  attr: [
    { value: '387647723047882752', label: '常温' },
    { value: '387647723102408704', label: '冷藏' },
    { value: '387647723156934656', label: '冷冻' },
    { value: '387647723207266304', label: '危化' }
  ],
  locStatus: [
    { value: '387647724239065088', label: '启用' },
    { value: '387647724293591040', label: '停用' },
    { value: '387647724343922688', label: '维修' }
  ],
  ownerStatus: [
    { value: '387647711060561920', label: '启用' },
    { value: '387647711119282176', label: '停用' }
  ],
  whType: [
    { value: '387647716920004608', label: '平库' },
    { value: '387647716982919168', label: '立体库' },
    { value: '387647717045833728', label: '冷藏库' },
    { value: '387647717100359680', label: '恒温库' }
  ]
};

const metadataStore = useMetadataStore();
const appId = currentAppId();

const owners = ref([]);
const ownerId = ref('');
const ownerKeyword = ref('');
const ownerStatus = ref('');
const ownerLoading = ref(false);
const ownerError = ref('');
const ownerPage = ref(1);
const warehouses = ref([]);
const warehouseId = ref('');
const whKeyword = ref('');
const whType = ref('');
const whLoading = ref(false);
const whError = ref('');
const whPage = ref(1);
const locations = ref([]);
const locKeyword = ref('');
const locAttr = ref('');
const locOccupy = ref('');
const locLoading = ref(false);
const locError = ref('');
const locPage = ref(1);
const selectedLocs = ref([]);
const savingIds = reactive({});
const highlightId = ref('');

const zoneRows = ref([]);
const traces = ref([]);
const operator = ref(currentOperator());

const dicts = reactive({
  occupy: FALLBACK.occupy.slice(),
  attr: FALLBACK.attr.slice(),
  locStatus: FALLBACK.locStatus.slice(),
  ownerStatus: FALLBACK.ownerStatus.slice(),
  whType: FALLBACK.whType.slice()
});

const ownerEdit = reactive({
  visible: false,
  saving: false,
  id: '',
  owner_name: '',
  owner_code: '',
  capacity_quota: 0,
  contract_end_date: '',
  reason: ''
});
const ownerForm = reactive({ visible: false, id: '', name: '', code: '', path: '' });
const locForm = reactive({ visible: false, id: '', name: '', code: '', warehouse: '', path: '' });
const release = reactive({
  visible: false,
  loading: false,
  warehouse_name: '',
  rows: [],
  checkMap: {},
  reason: ''
});
const trace = reactive({ visible: false });

let ownerTimer = null;
let whTimer = null;
let locTimer = null;
let seqOwner = 0;
let seqWh = 0;
let seqLoc = 0;

const ownerBody = ref(null);
const whBody = ref(null);
const locBody = ref(null);

const currentOwner = computed(() => owners.value.find((o) => String(o.owner_id) === String(ownerId.value)) || null);
const currentWh = computed(() => warehouses.value.find((w) => String(w.warehouse_id) === String(warehouseId.value)) || null);
const ownerQuota = computed(() => num(currentOwner.value && currentOwner.value.capacity_quota));
const lockedCapacity = computed(() => num(currentWh.value && currentWh.value.locked_capacity));
const refDiff = computed(() => ownerQuota.value - lockedCapacity.value);
const lockPercent = computed(() => {
  const base = Math.max(ownerQuota.value, lockedCapacity.value, 1);
  return Math.max(0, Math.min(100, Math.round((lockedCapacity.value / base) * 100)))
});
const pagedOwners = computed(() => owners.value.slice((ownerPage.value - 1) * ownerSize, ownerPage.value * ownerSize));
const pagedWarehouses = computed(() => warehouses.value.slice((whPage.value - 1) * whSize, whPage.value * whSize));
const pagedLocations = computed(() => locations.value.slice((locPage.value - 1) * locSize, locPage.value * locSize));
const occupyOptions = computed(() => dicts.occupy);
const attrOptions = computed(() => dicts.attr);
const whTypeOptions = computed(() => dicts.whType);
const ownerStatusOptions = computed(() => [{ value: '', label: '全部' }].concat(dicts.ownerStatus));

const ownerEditWarn = computed(() => {
  if (!ownerEdit.visible) return ''
  const quota = num(ownerEdit.capacity_quota);
  if (quota > 0 && quota < lockedCapacity.value) {
    return '提示：新上限低于当前库房已锁定容量 ' + fmt(lockedCapacity.value) + ' m³，仍可保存，但请核对是否超配。'
  }
  return ''
});
const ownerEditValid = computed(
  () => num(ownerEdit.capacity_quota) > 0 && String(ownerEdit.reason || '').trim().length >= 4
);
const releaseIds = computed(() =>
  Object.keys(release.checkMap).filter((k) => release.checkMap[k] === true)
);

const diffRows = computed(() => locations.value.filter((row) => isDiffRow(row)));
const verifyTone = computed(() => {
  if (!currentOwner.value || !currentWh.value) return 'mute'
  if (diffRows.value.length) return 'bad'
  if (refDiff.value < 0) return 'warn'
  return 'ok'
});

const zoneChips = computed(() => {
  const map = {};
  zoneRows.value.forEach((row) => {
    const zone = row.storage_zone || '';
    const key = zone || '未分区';
    if (!map[key]) map[key] = { zone: key, count: 0, locked: 0, tone: 'idle' };
    const count = num(row.loc_count);
    map[key].count += count;
    if (row.occupy_status_label !== '空闲') map[key].locked += count;
  });
  return Object.keys(map).map((k) => {
    const item = map[k];
    item.tone = item.locked > 0 ? 'busy' : 'idle';
    return item
  })
});

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
function currentOperator() {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    return (u && (u.nickName || u.name)) || '当前用户'
  } catch (e) {
    return '当前用户'
  }
}
function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmt(v) {
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 1 })
}
function nowStamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return (
    d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
    p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
  )
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return rowsOf(res.data)
}
async function putRow(table, id, data) {
  const res = await request({ url: '/lowCode/data/' + table + '/' + id, method: 'put', data: data });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '保存失败')
  return res.data
}
async function getRow(table, id) {
  const res = await request({ url: '/lowCode/data/' + table + '/' + id, method: 'get' });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '读取失败')
  const d = res.data;
  return Array.isArray(d) ? d[0] : d
}

function loadDicts() {
  const defs = [
    ['lc_location_ympjdf_occupy_status', 'occupy'],
    ['lc_location_ympjdf_storage_attr', 'attr'],
    ['lc_location_ympjdf_location_status', 'locStatus'],
    ['lc_owner_customer_ympjdf_owner_status', 'ownerStatus'],
    ['lc_warehouse_ympjdf_warehouse_type', 'whType']
  ];
  defs.forEach(([type, key]) => {
    try {
      const got = metadataStore.getCategoryTree(type, appId);
      const apply = (data) => {
        const list = flattenOptions(data, []);
        if (list.length) dicts[key] = list;
      };
      if (got && typeof got.then === 'function') got.then(apply).catch(() => {});
      else apply(got);
    } catch (e) {
      /* 保留 FALLBACK，页面仍可筛选用 */
    }
  });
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
    const value = node.id === undefined || node.id === null ? raw : node.id;
    if (label) out.push({ value: String(value), label: label });
    if (children.length) flattenOptions(children, out);
  });
  return out
}
function labelOf(list, value) {
  const hit = (list || []).find((o) => String(o.value) === String(value));
  return hit ? hit.label : ''
}

function ownerTone(o) {
  return o.owner_status_label === '启用' ? 'ok' : 'mute'
}
function expTone(o) {
  const d = Number(o.days_left);
  if (isNaN(d)) return 'mute'
  if (d <= 0) return 'bad'
  if (d <= 30) return 'warn'
  return 'ok'
}
function expText(o) {
  const d = Number(o.days_left);
  if (isNaN(d)) return ''
  if (d < 0) return '已过期 ' + Math.abs(d) + ' 天'
  if (d === 0) return '今天到期'
  if (d <= 30) return Math.ceil(d) + ' 天后到期'
  return ''
}
function locStatusTone(row) {
  const label = row.location_status_label;
  if (label === '启用') return 'ok'
  if (label === '维修') return 'warn'
  return 'bad'
}
function occupyTone(row) {
  const label = row.occupy_status_label;
  if (label === '空闲') return 'idle'
  if (label === '预留') return 'reserved'
  return 'busy'
}
function freePercent(w) {
  const usable = num(w.usable_capacity);
  const free = num(w.free_capacity);
  if (usable <= 0) return 0
  return Math.max(0, Math.min(100, Math.round((free / usable) * 100)))
}
function isOwnerActive(o) {
  return String(o.owner_id) === String(ownerId.value)
}
function isWhActive(w) {
  return String(w.warehouse_id) === String(warehouseId.value)
}
function isDiffRow(row) {
  const occupied = (row.occupy_status_label || '') !== '空闲';
  const enabled = (row.location_status_label || '') === '启用';
  const cap = num(row.location_capacity);
  const usable = num(currentWh.value && currentWh.value.usable_capacity);
  return (occupied && !enabled) || (usable > 0 && cap > usable)
}
function rowSelectable(row) {
  return (row.occupy_status_label || '') === '空闲' && (row.location_status_label || '') === '启用' && !isAttrMismatch(row)
}
function canEditStatus(row) {
  return (row.location_status_label || '') === '启用' && !savingIds[row.location_id]
}
function isAttrMismatch(row) {
  return !!locAttr.value && row.storage_attr !== locAttr.value
}
function rowClass({ row }) {
  const cls = [];
  if (!rowSelectable(row)) cls.push('is-grey');
  if (isDiffRow(row)) cls.push('is-diff');
  if (String(row.location_id) === String(highlightId.value)) cls.push('is-diff-hit');
  return cls.join(' ')
}

function onOwnerSearch() {
  clearTimeout(ownerTimer);
  ownerTimer = setTimeout(() => reloadOwners(), 320);
}
function onWhSearch() {
  clearTimeout(whTimer);
  whTimer = setTimeout(() => reloadWarehouses(), 320);
}
function onLocSearch() {
  clearTimeout(locTimer);
  locTimer = setTimeout(() => reloadLocations(), 320);
}
function pickOwnerStatus(value) {
  if (ownerStatus.value === value) return
  ownerStatus.value = value;
  reloadOwners();
}
function clearOwnerFilter() {
  ownerKeyword.value = '';
  ownerStatus.value = '';
  reloadOwners();
}
function clearWhFilter() {
  whKeyword.value = '';
  whType.value = '';
  reloadWarehouses();
}
function onOwnerPage(p) {
  ownerPage.value = p;
}
function onWhPage(p) {
  whPage.value = p;
}
function onLocPage(p) {
  locPage.value = p;
  selectedLocs.value = [];
}

async function reloadAll() {
  await reloadOwners(true);
}

async function reloadOwners(forceFirst) {
  const seq = ++seqOwner;
  ownerLoading.value = true;
  ownerError.value = '';
  try {
    const rows = await callService(API.owners, {
      keyword: ownerKeyword.value.trim(),
      ownerStatus: ownerStatus.value
    });
    if (seq !== seqOwner) return
    owners.value = rows;
    ownerPage.value = 1;
    const keep = rows.find((o) => String(o.owner_id) === String(ownerId.value));
    const next = forceFirst ? rows[0] : keep || rows[0];
    if (next) {
      const changed = String(next.owner_id) !== String(ownerId.value);
      ownerId.value = String(next.owner_id);
      if (changed || forceFirst) await reloadWarehouses();
    } else {
      ownerId.value = '';
      warehouses.value = [];
      locations.value = [];
      zoneRows.value = [];
    }
  } catch (e) {
    if (seq !== seqOwner) return
    ownerError.value = e.message || '货主加载失败';
  } finally {
    if (seq === seqOwner) ownerLoading.value = false;
  }
}

async function reloadWarehouses(deep) {
  if (!ownerId.value) {
    warehouses.value = [];
    locations.value = [];
    zoneRows.value = [];
    return
  }
  const seq = ++seqWh;
  whLoading.value = true;
  whError.value = '';
  try {
    const rows = await callService(API.warehouses, {
      keyword: whKeyword.value.trim(),
      warehouseType: whType.value
    });
    if (seq !== seqWh) return
    warehouses.value = rows;
    whPage.value = 1;
    const keep = rows.find((w) => String(w.warehouse_id) === String(warehouseId.value));
    const next = keep || rows[0];
    if (next) {
      warehouseId.value = String(next.warehouse_id);
      if (deep !== false) await reloadLocations();
    } else {
      warehouseId.value = '';
      locations.value = [];
      zoneRows.value = [];
    }
  } catch (e) {
    if (seq !== seqWh) return
    whError.value = e.message || '库房加载失败';
  } finally {
    if (seq === seqWh) whLoading.value = false;
  }
}

async function reloadLocations(keepPage) {
  if (!warehouseId.value) {
    locations.value = [];
    return
  }
  const seq = ++seqLoc;
  locLoading.value = true;
  locError.value = '';
  try {
    const rows = await callService(API.locations, {
      warehouseId: warehouseId.value,
      keyword: locKeyword.value.trim(),
      storageAttr: locAttr.value,
      occupyStatus: locOccupy.value
    });
    if (seq !== seqLoc) return
    locations.value = rows;
    if (!keepPage) locPage.value = 1;
    selectedLocs.value = [];
    await loadZoneStat();
  } catch (e) {
    if (seq !== seqLoc) return
    locError.value = e.message || '库位加载失败';
  } finally {
    if (seq === seqLoc) locLoading.value = false;
  }
}

async function loadZoneStat() {
  if (!warehouseId.value) {
    zoneRows.value = [];
    return
  }
  try {
    zoneRows.value = await callService(API.zones, { warehouseId: warehouseId.value });
  } catch (e) {
    zoneRows.value = [];
  }
}

async function selectOwner(o) {
  if (String(o.owner_id) === String(ownerId.value)) return
  ownerId.value = String(o.owner_id);
  warehouses.value = [];
  locations.value = [];
  zoneRows.value = [];
  whLoading.value = true;
  locLoading.value = true;
  await reloadWarehouses();
  await nextTick();
  scrollActive(ownerBody.value);
}
async function selectWarehouse(w) {
  if (String(w.warehouse_id) === String(warehouseId.value)) return
  warehouseId.value = String(w.warehouse_id);
  locations.value = [];
  zoneRows.value = [];
  locLoading.value = true;
  await reloadLocations();
  await nextTick();
  scrollActive(whBody.value);
}
function scrollActive(box) {
  if (!box) return
  const el = box.querySelector('.is-active');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}
function onOwnerKey(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    moveOwner(e.key === 'ArrowDown' ? 1 : -1);
  }
}
function moveOwner(step) {
  const list = pagedOwners.value;
  if (!list.length) return
  let i = list.findIndex((o) => isOwnerActive(o));
  i = i < 0 ? 0 : i + step;
  if (i < 0 || i >= list.length) {
    const total = Math.ceil(owners.value.length / ownerSize);
    if (i >= list.length && ownerPage.value < total) {
      ownerPage.value += 1;
      nextTick(() => moveOwner(0));
    }
    return
  }
  selectOwner(list[i]);
}
function onWhKey(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    moveWh(e.key === 'ArrowDown' ? 1 : -1);
  }
}
function moveWh(step) {
  const list = pagedWarehouses.value;
  if (!list.length) return
  let i = list.findIndex((w) => isWhActive(w));
  i = i < 0 ? 0 : i + step;
  if (i < 0 || i >= list.length) {
    const total = Math.ceil(warehouses.value.length / whSize);
    if (i >= list.length && whPage.value < total) {
      whPage.value += 1;
      nextTick(() => moveWh(0));
    }
    return
  }
  selectWarehouse(list[i]);
}

function openOwnerEdit(o) {
  ownerEdit.visible = true;
  ownerEdit.saving = false;
  ownerEdit.id = String(o.owner_id);
  ownerEdit.owner_name = o.owner_name;
  ownerEdit.owner_code = o.owner_code;
  ownerEdit.capacity_quota = num(o.capacity_quota);
  ownerEdit.contract_end_date = o.contract_end_date || '';
  ownerEdit.reason = '';
}
function resetOwnerEdit() {
  ownerEdit.id = '';
  ownerEdit.reason = '';
}
async function saveOwnerEdit() {
  if (!ownerEditValid.value || ownerEdit.saving) return
  ownerEdit.saving = true;
  try {
    const full = await getRow(OWNER_TABLE, ownerEdit.id);
    const oldQuota = num(full && full.capacity_quota);
    const note = '核定库容 ' + fmt(oldQuota) + '→' + fmt(ownerEdit.capacity_quota) + '，原因：' + ownerEdit.reason.trim();
    const summary = ((full && full.summary) || '').trim();
    const payload = {
      owner_name: (full && full.owner_name) || ownerEdit.owner_name,
      owner_code: (full && full.owner_code) || ownerEdit.owner_code,
      settle_type: full && full.settle_type,
      capacity_quota: num(ownerEdit.capacity_quota),
      owner_status: full && full.owner_status,
      contract_end_date: ownerEdit.contract_end_date || null,
      summary: summary ? summary + ' | ' + note : note
    };
    await putRow(OWNER_TABLE, ownerEdit.id, payload);
    ElMessage.success('合同库容已更新');
    ownerEdit.visible = false;
    const keepId = ownerId.value;
    await reloadOwners();
    ownerId.value = keepId;
  } catch (e) {
    ElMessage.error('核定失败：' + (e.message || '请稍后重试'));
  } finally {
    ownerEdit.saving = false;
  }
}

function openOwnerForm(o) {
  ownerForm.visible = true;
  ownerForm.id = String(o.owner_id);
  ownerForm.name = o.owner_name;
  ownerForm.code = o.owner_code;
  ownerForm.path = '/app/' + appId + '/dynamic/' + OWNER_TABLE + '/form';
}
function closeOwnerForm() {
  ownerForm.visible = false;
}
function openLocForm(row) {
  locForm.visible = true;
  locForm.id = String(row.location_id);
  locForm.name = row.location_name;
  locForm.code = row.location_code;
  locForm.warehouse = row.warehouse_name || '';
  locForm.path = '/app/' + appId + '/dynamic/' + LOC_TABLE + '/form';
}
function closeLocForm() {
  locForm.visible = false;
}

async function onStatusChange(row, value) {
  if (String(value) === String(row.occupy_status)) return
  if (value === IDLE) {
    try {
      await ElMessageBox.confirm(
        '把库位 ' + row.location_code + ' 从「' + (row.occupy_status_label || '—') + '」释放为「空闲」？',
        '释放确认',
        { type: 'warning', confirmButtonText: '释放', cancelButtonText: '取消' }
      );
    } catch (e) {
      return
    }
  }
  const fromLabel = row.occupy_status_label || labelOf(dicts.occupy, row.occupy_status);
  savingIds[row.location_id] = true;
  try {
    await putRow(LOC_TABLE, row.location_id, {
      location_code: row.location_code,
      location_name: row.location_name,
      storage_attr: row.storage_attr,
      location_capacity: row.location_capacity,
      occupy_status: value,
      location_status: row.location_status
    });
    row.occupy_status = value;
    row.occupy_status_label = labelOf(dicts.occupy, value) || value;
    pushTrace(row, fromLabel, row.occupy_status_label, '行内状态回写');
    ElMessage.success('已写回 ' + row.location_code + ' · ' + row.occupy_status_label);
    await reloadWarehouses(false);
    await reloadLocations(true);
  } catch (e) {
    ElMessage.error('写回失败：' + (e.message || '请稍后重试'));
    await reloadLocations(true);
  } finally {
    delete savingIds[row.location_id];
  }
}

function onLocSelect(rows) {
  selectedLocs.value = rows || [];
}
function openRelease(source, owner) {
  if (!currentWh.value) {
    ElMessage.warning('请先选择库房');
    return
  }
  const locked = locations.value.filter((row) => (row.occupy_status_label || '') !== '空闲');
  let rows = locked;
  if (source === 'selection') {
    rows = selectedLocs.value.filter((row) => (row.occupy_status_label || '') !== '空闲');
  }
  if (!rows.length) {
    ElMessage.warning('当前库房没有可释放的已锁定库位');
    return
  }
  release.visible = true;
  release.loading = false;
  release.warehouse_name = currentWh.value.warehouse_name;
  release.rows = rows;
  release.reason = '';
  release.checkMap = {};
  rows.forEach((row) => {
    release.checkMap[row.location_id] = source === 'selection' ? true : false;
  });
}
async function doRelease() {
  const ids = releaseIds.value.slice();
  if (!ids.length) return
  if (String(release.reason || '').trim().length < 4) {
    ElMessage.warning('请填写变更原因（至少 4 字）');
    return
  }
  release.loading = true;
  let ok = 0;
  const failed = [];
  for (let i = 0; i < ids.length; i += 1) {
    const row = locations.value.find((r) => String(r.location_id) === String(ids[i]));
    if (!row) continue
    try {
      await putRow(LOC_TABLE, row.location_id, {
        location_code: row.location_code,
        location_name: row.location_name,
        storage_attr: row.storage_attr,
        location_capacity: row.location_capacity,
        occupy_status: IDLE,
        location_status: row.location_status
      });
      pushTrace(row, row.occupy_status_label, '空闲', release.reason.trim());
      ok += 1;
    } catch (e) {
      failed.push(row.location_code);
    }
  }
  release.loading = false;
  if (failed.length) {
    ElMessage.error('释放 ' + ok + ' 条，失败 ' + failed.length + ' 条：' + failed.join('、'));
  } else {
    ElMessage.success('已释放 ' + ok + ' 条库位');
    release.visible = false;
  }
  await reloadWarehouses(false);
  await reloadLocations(true);
  await loadZoneStat();
}
function pushTrace(row, from, to, reason) {
  traces.value.unshift({
    time: nowStamp(),
    operator: operator.value,
    code: row.location_code,
    from: from || '—',
    to: to || '—',
    reason: reason || '—'
  });
  if (traces.value.length > 50) traces.value = traces.value.slice(0, 50);
}
function openTraces() {
  trace.visible = true;
}
function clearTraces() {
  traces.value = [];
}

async function focusFirstDiff() {
  if (!diffRows.value.length) {
    ElMessage.info('当前库房没有差异行');
    return
  }
  const first = diffRows.value[0];
  const idx = locations.value.findIndex((r) => String(r.location_id) === String(first.location_id));
  locPage.value = Math.max(1, Math.floor(idx / locSize) + 1);
  highlightId.value = String(first.location_id);
  await nextTick();
  await nextTick();
  const el = locBody.value && locBody.value.querySelector('.is-diff-hit');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
  setTimeout(() => {
    highlightId.value = '';
  }, 2200);
}

onMounted(() => {
  loadDicts();
  reloadOwners(true);
});
onBeforeUnmount(() => {
  clearTimeout(ownerTimer);
  clearTimeout(whTimer);
  clearTimeout(locTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[29] || (_cache[29] = createElementVNode("h1", { class: "jic-head__title" }, "档案与库容集成", -1)),
        _cache[30] || (_cache[30] = createElementVNode("p", { class: "jic-head__sub" }, " 货主 → 库房 → 库位逐级浏览：核定合同库容与到期日，按仓型看库房剩余可分配， 在库位表里筛容量与存放属性并就地回写占用状态；顶部校验条定位差异行。 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(currentOwner.value ? currentOwner.value.owner_name : '未选中货主'), 1),
          createElementVNode("span", _hoisted_6, toDisplayString(currentWh.value ? currentWh.value.warehouse_name : '未选中库房'), 1),
          createElementVNode("span", _hoisted_7, toDisplayString(owners.value.length) + " 货主 / " + toDisplayString(warehouses.value.length) + " 库房", 1)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, toDisplayString(operator.value), 1),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: ownerLoading.value || whLoading.value || locLoading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"]),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Tickets),
          onClick: openTraces
        }, {
          default: withCtx(() => [
            _cache[32] || (_cache[32] = createTextVNode(" 变更记录", -1)),
            (traces.value.length)
              ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(traces.value.length), 1))
              : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("section", {
      class: normalizeClass(["jic-verify", 'is-' + verifyTone.value])
    }, [
      _cache[34] || (_cache[34] = createElementVNode("span", { class: "jic-verify__label" }, "合同库容", -1)),
      createElementVNode("b", _hoisted_11, toDisplayString(fmt(ownerQuota.value)), 1),
      _cache[35] || (_cache[35] = createElementVNode("span", { class: "jic-verify__unit" }, "m³", -1)),
      _cache[36] || (_cache[36] = createElementVNode("i", { class: "jic-verify__sep" }, null, -1)),
      _cache[37] || (_cache[37] = createElementVNode("span", { class: "jic-verify__label" }, "当前库房已锁定", -1)),
      createElementVNode("b", _hoisted_12, toDisplayString(fmt(lockedCapacity.value)), 1),
      _cache[38] || (_cache[38] = createElementVNode("span", { class: "jic-verify__unit" }, "m³", -1)),
      createElementVNode("span", _hoisted_13, [
        createElementVNode("i", {
          style: normalizeStyle({ width: lockPercent.value + '%' })
        }, null, 4)
      ]),
      _cache[39] || (_cache[39] = createElementVNode("i", { class: "jic-verify__sep" }, null, -1)),
      _cache[40] || (_cache[40] = createElementVNode("span", { class: "jic-verify__label" }, "参照差值", -1)),
      createElementVNode("b", {
        class: normalizeClass(["jic-verify__num", { 'is-bad': refDiff.value < 0 }])
      }, toDisplayString(fmt(refDiff.value)), 3),
      _cache[41] || (_cache[41] = createElementVNode("span", { class: "jic-verify__unit" }, "m³", -1)),
      createElementVNode("button", {
        class: normalizeClass(["jic-verify__diff", { 'is-bad': diffRows.value.length > 0 }]),
        type: "button",
        onClick: focusFirstDiff
      }, [
        _cache[33] || (_cache[33] = createTextVNode(" 差异行 ", -1)),
        createElementVNode("b", null, toDisplayString(diffRows.value.length), 1)
      ], 2),
      _cache[42] || (_cache[42] = createElementVNode("span", { class: "jic-verify__note" }, "口径：当前库房参照（货主↔库位无关联字段，不作货主归属结论）", -1))
    ], 2),
    createElementVNode("section", _hoisted_14, [
      createElementVNode("aside", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            _cache[43] || (_cache[43] = createElementVNode("span", { class: "jic-col__title" }, "① 货主", -1)),
            createElementVNode("span", _hoisted_18, "共 " + toDisplayString(owners.value.length) + " 条", 1)
          ]),
          createVNode(_component_el_input, {
            modelValue: ownerKeyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((ownerKeyword).value = $event)),
            size: "small",
            placeholder: "货主名称 / 编码",
            clearable: "",
            "prefix-icon": unref(Search),
            onInput: onOwnerSearch,
            onClear: _cache[1] || (_cache[1] = $event => (reloadOwners())),
            onKeyup: _cache[2] || (_cache[2] = withKeys($event => (reloadOwners()), ["enter"]))
          }, null, 8, ["modelValue", "prefix-icon"]),
          createElementVNode("div", _hoisted_19, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(ownerStatusOptions.value, (opt) => {
              return (openBlock(), createElementBlock("button", {
                key: 'os' + opt.value,
                type: "button",
                class: normalizeClass(["jic-seg__btn", { 'is-on': ownerStatus.value === opt.value }]),
                onClick: $event => (pickOwnerStatus(opt.value))
              }, toDisplayString(opt.label), 11, _hoisted_20))
            }), 128))
          ]),
          _cache[44] || (_cache[44] = createElementVNode("p", { class: "jic-col__hint" }, "选中货主后核定库容 / 变更分配", -1))
        ]),
        createElementVNode("div", {
          ref_key: "ownerBody",
          ref: ownerBody,
          class: "jic-col__body",
          tabindex: "0",
          onKeydown: onOwnerKey
        }, [
          (ownerLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: 'os' + i
                  })
                }), 64))
              ]))
            : (ownerError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  createElementVNode("span", _hoisted_23, toDisplayString(ownerError.value), 1),
                  _cache[46] || (_cache[46] = createElementVNode("span", { class: "jic-state__sub" }, "本栏加载失败，不影响库房与库位", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: reloadOwners
                  }, {
                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!pagedOwners.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[48] || (_cache[48] = createElementVNode("span", { class: "jic-state__main" }, "没有匹配的货主", -1)),
                    _cache[49] || (_cache[49] = createElementVNode("span", { class: "jic-state__sub" }, "换个关键字，或清空客户状态筛选", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      plain: "",
                      onClick: clearOwnerFilter
                    }, {
                      default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                        createTextVNode("清空筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedOwners.value, (o) => {
                      return (openBlock(), createElementBlock("div", {
                        key: o.owner_id,
                        class: normalizeClass(["jic-card", { 'is-active': isOwnerActive(o) }]),
                        role: "button",
                        tabindex: "0",
                        "aria-selected": isOwnerActive(o) ? 'true' : 'false',
                        onClick: $event => (selectOwner(o)),
                        onKeydown: withKeys(withModifiers($event => (selectOwner(o)), ["prevent"]), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("b", {
                            class: "jic-card__name",
                            title: o.owner_name
                          }, toDisplayString(o.owner_name), 9, _hoisted_28),
                          createElementVNode("span", {
                            class: normalizeClass(["jic-tag", 'is-' + ownerTone(o)])
                          }, toDisplayString(o.owner_status_label || '—'), 3)
                        ]),
                        createElementVNode("div", _hoisted_29, toDisplayString(o.owner_code), 1),
                        createElementVNode("div", _hoisted_30, [
                          createElementVNode("span", null, [
                            _cache[50] || (_cache[50] = createTextVNode("合同库容 ", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(o.capacity_quota)), 1),
                            _cache[51] || (_cache[51] = createTextVNode(" m³", -1))
                          ])
                        ]),
                        createElementVNode("div", _hoisted_31, [
                          createElementVNode("span", {
                            class: normalizeClass(["jic-exp", 'is-' + expTone(o)])
                          }, [
                            createTextVNode(" 到期 " + toDisplayString(o.contract_end_date || '—'), 1),
                            (expText(o))
                              ? (openBlock(), createElementBlock("i", _hoisted_32, " · " + toDisplayString(expText(o)), 1))
                              : createCommentVNode("", true)
                          ], 2)
                        ]),
                        createElementVNode("div", _hoisted_33, [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            onClick: withModifiers($event => (openOwnerEdit(o)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                              createTextVNode("核定库容", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            onClick: _cache[3] || (_cache[3] = withModifiers($event => (openRelease('owner')), ["stop"]))
                          }, {
                            default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                              createTextVNode("变更分配", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: withModifiers($event => (openOwnerForm(o)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                              createTextVNode("档案", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 42, _hoisted_26))
                    }), 128))
                  ]))
        ], 544),
        createElementVNode("div", _hoisted_34, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": ownerSize,
            total: owners.value.length,
            "current-page": ownerPage.value,
            onCurrentChange: onOwnerPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("aside", _hoisted_35, [
        createElementVNode("div", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            _cache[55] || (_cache[55] = createElementVNode("span", { class: "jic-col__title" }, "② 库房", -1)),
            createElementVNode("span", _hoisted_38, "共 " + toDisplayString(warehouses.value.length) + " 条", 1)
          ]),
          createVNode(_component_el_input, {
            modelValue: whKeyword.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((whKeyword).value = $event)),
            size: "small",
            placeholder: "库房名称 / 编码",
            clearable: "",
            "prefix-icon": unref(Search),
            onInput: onWhSearch,
            onClear: _cache[5] || (_cache[5] = $event => (reloadWarehouses())),
            onKeyup: _cache[6] || (_cache[6] = withKeys($event => (reloadWarehouses()), ["enter"]))
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_select, {
            modelValue: whType.value,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((whType).value = $event)),
            size: "small",
            class: "jic-field",
            placeholder: "全部仓型",
            onChange: _cache[8] || (_cache[8] = $event => (reloadWarehouses()))
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部仓型",
                value: ""
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList(whTypeOptions.value, (d) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: 'wt' + d.value,
                  label: d.label,
                  value: d.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[56] || (_cache[56] = createElementVNode("p", { class: "jic-col__hint" }, "全部库房 · 货主↔库房无关联字段", -1))
        ]),
        createElementVNode("div", {
          ref_key: "whBody",
          ref: whBody,
          class: "jic-col__body",
          tabindex: "0",
          onKeydown: onWhKey
        }, [
          (whLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_39, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: 'ws' + i
                  })
                }), 64))
              ]))
            : (whError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createElementVNode("span", _hoisted_41, toDisplayString(whError.value), 1),
                  _cache[58] || (_cache[58] = createElementVNode("span", { class: "jic-state__sub" }, "本栏加载失败，货主选中保持不变", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: reloadWarehouses
                  }, {
                    default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!pagedWarehouses.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_42, [
                    _cache[60] || (_cache[60] = createElementVNode("span", { class: "jic-state__main" }, "没有匹配的库房", -1)),
                    _cache[61] || (_cache[61] = createElementVNode("span", { class: "jic-state__sub" }, "换仓型或清空关键字再试", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      plain: "",
                      onClick: clearWhFilter
                    }, {
                      default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                        createTextVNode("清空筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_43, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedWarehouses.value, (w) => {
                      return (openBlock(), createElementBlock("div", {
                        key: w.warehouse_id,
                        class: normalizeClass(["jic-card", { 'is-active': isWhActive(w), 'is-off': w.warehouse_status_label !== '启用' }]),
                        role: "button",
                        tabindex: "0",
                        "aria-selected": isWhActive(w) ? 'true' : 'false',
                        onClick: $event => (selectWarehouse(w)),
                        onKeydown: withKeys(withModifiers($event => (selectWarehouse(w)), ["prevent"]), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_45, [
                          createElementVNode("b", {
                            class: "jic-card__name",
                            title: w.warehouse_name
                          }, toDisplayString(w.warehouse_name), 9, _hoisted_46),
                          createElementVNode("span", _hoisted_47, toDisplayString(w.warehouse_type_label || '未分型'), 1)
                        ]),
                        createElementVNode("div", _hoisted_48, toDisplayString(w.warehouse_code) + " · " + toDisplayString(w.warehouse_status_label || '—'), 1),
                        createElementVNode("div", _hoisted_49, [
                          createElementVNode("span", null, [
                            _cache[62] || (_cache[62] = createTextVNode("可用 ", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(w.usable_capacity)), 1)
                          ]),
                          createElementVNode("span", null, [
                            _cache[63] || (_cache[63] = createTextVNode("已锁定 ", -1)),
                            createElementVNode("b", null, toDisplayString(fmt(w.locked_capacity)), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_50, [
                          _cache[64] || (_cache[64] = createElementVNode("span", { class: "jic-free__label" }, "剩余可分配", -1)),
                          createElementVNode("span", {
                            class: normalizeClass(["jic-free__num", { 'is-bad': num(w.free_capacity) < 0 }])
                          }, toDisplayString(fmt(w.free_capacity)) + " m³", 3)
                        ]),
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: freePercent(w) + '%' })
                          }, null, 4)
                        ])
                      ], 42, _hoisted_44))
                    }), 128))
                  ]))
        ], 544),
        createElementVNode("div", _hoisted_52, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": whSize,
            total: warehouses.value.length,
            "current-page": whPage.value,
            onCurrentChange: onWhPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("main", _hoisted_53, [
        createElementVNode("div", _hoisted_54, [
          createElementVNode("div", _hoisted_55, [
            _cache[65] || (_cache[65] = createElementVNode("span", { class: "jic-col__title" }, "③ 库位", -1)),
            createElementVNode("span", _hoisted_56, toDisplayString(currentWh.value ? currentWh.value.warehouse_name : '未选库房') + " · 共 " + toDisplayString(locations.value.length) + " 条 ", 1)
          ]),
          createElementVNode("div", _hoisted_57, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(zoneChips.value, (z) => {
              return (openBlock(), createElementBlock("span", {
                key: 'z' + z.zone,
                class: normalizeClass(["jic-zone", 'is-' + z.tone])
              }, toDisplayString(z.zone || '未分区') + " " + toDisplayString(z.count), 3))
            }), 128)),
            (!zoneChips.value.length)
              ? (openBlock(), createElementBlock("span", _hoisted_58, "暂无库区维度"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_59, [
            createVNode(_component_el_input, {
              modelValue: locKeyword.value,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((locKeyword).value = $event)),
              size: "small",
              placeholder: "库位编码 / 名称 / 库区",
              clearable: "",
              "prefix-icon": unref(Search),
              class: "jic-field jic-field--kw",
              onInput: onLocSearch,
              onClear: _cache[10] || (_cache[10] = $event => (reloadLocations())),
              onKeyup: _cache[11] || (_cache[11] = withKeys($event => (reloadLocations()), ["enter"]))
            }, null, 8, ["modelValue", "prefix-icon"]),
            createVNode(_component_el_select, {
              modelValue: locAttr.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((locAttr).value = $event)),
              size: "small",
              class: "jic-field",
              placeholder: "目标存放属性",
              onChange: _cache[13] || (_cache[13] = $event => (reloadLocations()))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部属性",
                  value: ""
                }),
                (openBlock(true), createElementBlock(Fragment, null, renderList(attrOptions.value, (d) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: 'at' + d.value,
                    label: d.label,
                    value: d.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: locOccupy.value,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((locOccupy).value = $event)),
              size: "small",
              class: "jic-field",
              placeholder: "占用状态",
              onChange: _cache[15] || (_cache[15] = $event => (reloadLocations()))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部状态",
                  value: ""
                }),
                (openBlock(true), createElementBlock(Fragment, null, renderList(occupyOptions.value, (d) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: 'oc' + d.value,
                    label: d.label,
                    value: d.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("p", _hoisted_60, [
            createTextVNode(" 锁定＝占用或预留 · 已选 " + toDisplayString(selectedLocs.value.length) + " 条 ", 1),
            (selectedLocs.value.length)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  link: "",
                  type: "primary",
                  size: "small",
                  onClick: _cache[16] || (_cache[16] = $event => (openRelease('selection')))
                }, {
                  default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                    createTextVNode(" 释放选中 ", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "locBody",
          ref: locBody,
          class: "jic-col__body jic-col__body--table"
        }, [
          (locLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_61, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                  return createElementVNode("span", {
                    key: 'ls' + i
                  })
                }), 64))
              ]))
            : (locError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_62, [
                  createElementVNode("span", _hoisted_63, toDisplayString(locError.value), 1),
                  _cache[68] || (_cache[68] = createElementVNode("span", { class: "jic-state__sub" }, "库位加载失败，库房与货主选中保持不变", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: reloadLocations
                  }, {
                    default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!locations.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_64, [
                    _cache[70] || (_cache[70] = createElementVNode("span", { class: "jic-state__main" }, "该库房下还没有库位", -1)),
                    _cache[71] || (_cache[71] = createElementVNode("span", { class: "jic-state__sub" }, "换一间库房，或到库位列表补充档案", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      plain: "",
                      onClick: reloadLocations
                    }, {
                      default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: pagedLocations.value,
                    size: "small",
                    border: "",
                    "row-key": "location_id",
                    "row-class-name": rowClass,
                    onSelectionChange: onLocSelect
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        type: "selection",
                        width: "40",
                        selectable: rowSelectable
                      }),
                      createVNode(_component_el_table_column, {
                        label: "库位编码",
                        "min-width": "112"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            onClick: $event => (openLocForm(row))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.location_code), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "名称 / 库位状态",
                        "min-width": "132"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("div", {
                            class: "jic-cell__main",
                            title: row.location_name
                          }, toDisplayString(row.location_name), 9, _hoisted_65),
                          createElementVNode("div", {
                            class: normalizeClass(["jic-cell__sub", 'is-' + locStatusTone(row)])
                          }, toDisplayString(row.location_status_label || '—'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "库区",
                        width: "72"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.storage_zone || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "存放属性",
                        width: "86"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["jic-attr", { 'is-warn': locAttr.value && row.storage_attr !== locAttr.value }])
                          }, toDisplayString(row.storage_attr_label || '—'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "容量(m³)",
                        width: "84",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmt(row.location_capacity)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "占用状态",
                        width: "118"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_select, {
                            "model-value": row.occupy_status,
                            size: "small",
                            disabled: !canEditStatus(row),
                            class: normalizeClass('jic-status is-' + occupyTone(row)),
                            onChange: (v) => onStatusChange(row, v)
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(occupyOptions.value, (d) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: 'so' + d.value,
                                  label: d.label,
                                  value: d.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["model-value", "disabled", "class", "onChange"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ], 512),
        createElementVNode("div", _hoisted_66, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": locSize,
            total: locations.value.length,
            "current-page": locPage.value,
            onCurrentChange: onLocPage
          }, null, 8, ["total", "current-page"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: ownerEdit.visible,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((ownerEdit.visible) = $event)),
      title: "核定合同库容",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "jic-dialog",
      onClosed: resetOwnerEdit
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[20] || (_cache[20] = $event => (ownerEdit.visible = false))
        }, {
          default: withCtx(() => [...(_cache[76] || (_cache[76] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: ownerEdit.saving,
          disabled: !ownerEditValid.value,
          onClick: saveOwnerEdit
        }, {
          default: withCtx(() => [...(_cache[77] || (_cache[77] = [
            createTextVNode(" 保存核定 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_67, [
          createElementVNode("div", _hoisted_68, [
            _cache[72] || (_cache[72] = createElementVNode("label", null, "货主", -1)),
            createElementVNode("span", _hoisted_69, toDisplayString(ownerEdit.owner_name) + "（" + toDisplayString(ownerEdit.owner_code) + "）", 1)
          ]),
          createElementVNode("div", _hoisted_70, [
            _cache[73] || (_cache[73] = createElementVNode("label", null, [
              createTextVNode("合同库容上限 m³ "),
              createElementVNode("i", null, "*")
            ], -1)),
            createVNode(_component_el_input_number, {
              modelValue: ownerEdit.capacity_quota,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((ownerEdit.capacity_quota) = $event)),
              min: 1,
              step: 100,
              precision: 0,
              style: {"width":"100%"}
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_71, [
            _cache[74] || (_cache[74] = createElementVNode("label", null, "合同到期日", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: ownerEdit.contract_end_date,
              "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((ownerEdit.contract_end_date) = $event)),
              type: "date",
              "value-format": "YYYY-MM-DD",
              placeholder: "选择日期",
              style: {"width":"100%"}
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_72, [
            _cache[75] || (_cache[75] = createElementVNode("label", null, [
              createTextVNode("变更说明 "),
              createElementVNode("i", null, "*")
            ], -1)),
            createVNode(_component_el_input, {
              modelValue: ownerEdit.reason,
              "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((ownerEdit.reason) = $event)),
              type: "textarea",
              rows: 3,
              maxlength: "200",
              "show-word-limit": "",
              placeholder: "如：续签扩容、按季核定、退租下调"
            }, null, 8, ["modelValue"])
          ]),
          (ownerEditWarn.value)
            ? (openBlock(), createElementBlock("p", _hoisted_73, toDisplayString(ownerEditWarn.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: ownerForm.visible,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((ownerForm.visible) = $event)),
      title: '货主档案 · ' + (ownerForm.name || ''),
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "jic-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "jic-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "货主编码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(ownerForm.code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属子系统" }, {
              default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                createTextVNode("基础数据", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[79] || (_cache[79] = createElementVNode("p", { class: "jic-dialog__hint" }, "只读查看货主档案；合同库容与到期日请用「核定库容」模态修改。", -1)),
        (ownerForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: ownerForm.path,
              mode: "view",
              id: ownerForm.id,
              onSuccess: closeOwnerForm,
              onSwitchMode: closeOwnerForm
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: locForm.visible,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((locForm.visible) = $event)),
      title: '库位档案 · ' + (locForm.name || ''),
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "jic-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "jic-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "库位编码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(locForm.code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属库房" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(locForm.warehouse), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[80] || (_cache[80] = createElementVNode("p", { class: "jic-dialog__hint" }, "只读查看库位档案；占用状态请在库位表行内切换。", -1)),
        (locForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: locForm.path,
              mode: "view",
              id: locForm.id,
              onSuccess: closeLocForm,
              onSwitchMode: closeLocForm
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_drawer, {
      modelValue: release.visible,
      "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((release.visible) = $event)),
      title: "变更分配 · 批量释放库位",
      size: 560,
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[25] || (_cache[25] = $event => (release.visible = false))
        }, {
          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: release.loading,
          disabled: !releaseIds.value.length || release.reason.trim().length < 4,
          onClick: doRelease
        }, {
          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
            createTextVNode(" 确认释放 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_74, [
          createElementVNode("p", _hoisted_75, " 范围：" + toDisplayString(release.warehouse_name) + " 当前已锁定库位（货主↔库位无关联字段，按当前库房释放；原因与前后状态写入本页变更记录） ", 1),
          createElementVNode("div", _hoisted_76, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(release.rows, (row) => {
              return (openBlock(), createElementBlock("div", {
                key: 'rl' + row.location_id,
                class: "jic-drawer__item"
              }, [
                createVNode(_component_el_checkbox, {
                  modelValue: release.checkMap[row.location_id],
                  "onUpdate:modelValue": $event => ((release.checkMap[row.location_id]) = $event)
                }, {
                  default: withCtx(() => [
                    createElementVNode("b", null, toDisplayString(row.location_code), 1),
                    createElementVNode("span", _hoisted_77, toDisplayString(row.storage_zone || '—') + " · " + toDisplayString(fmt(row.location_capacity)) + " m³ · " + toDisplayString(row.occupy_status_label), 1)
                  ]),
                  _: 2
                }, 1032, ["modelValue", "onUpdate:modelValue"])
              ]))
            }), 128)),
            (!release.rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_78, [...(_cache[81] || (_cache[81] = [
                  createElementVNode("span", { class: "jic-state__main" }, "当前库房没有已锁定库位", -1)
                ]))]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_79, [
            _cache[82] || (_cache[82] = createElementVNode("label", null, [
              createTextVNode("变更原因 "),
              createElementVNode("i", null, "*")
            ], -1)),
            createVNode(_component_el_input, {
              modelValue: release.reason,
              "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((release.reason) = $event)),
              type: "textarea",
              rows: 3,
              maxlength: "200",
              "show-word-limit": "",
              placeholder: "如：合同到期退租、库容下调、转给新货主"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("p", _hoisted_80, "已选 " + toDisplayString(releaseIds.value.length) + " 条", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: trace.visible,
      "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((trace.visible) = $event)),
      title: "变更记录（本次会话）",
      size: 520,
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: !traces.value.length,
          onClick: clearTraces
        }, {
          default: withCtx(() => [...(_cache[87] || (_cache[87] = [
            createTextVNode("清空记录", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          onClick: _cache[27] || (_cache[27] = $event => (trace.visible = false))
        }, {
          default: withCtx(() => [...(_cache[88] || (_cache[88] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_81, [
          _cache[86] || (_cache[86] = createElementVNode("p", { class: "jic-drawer__hint" }, "只记录本次会话内的行内状态回写与批量释放；刷新页面后清空（无变更留痕表）。", -1)),
          (!traces.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_82, [...(_cache[85] || (_cache[85] = [
                createElementVNode("span", { class: "jic-state__main" }, "本次会话还没有变更", -1),
                createElementVNode("span", { class: "jic-state__sub" }, "在库位表切换占用状态，或做一次批量释放", -1)
              ]))]))
            : (openBlock(), createBlock(_component_el_table, {
                key: 1,
                data: traces.value,
                size: "small",
                border: "",
                "max-height": "520"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "time",
                    label: "时间",
                    width: "146"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "operator",
                    label: "操作人",
                    width: "88"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "code",
                    label: "库位",
                    width: "112"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "状态",
                    width: "132"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.from) + " → " + toDisplayString(row.to), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "reason",
                    label: "原因",
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  })
                ]),
                _: 1
              }, 8, ["data"]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-55d9b896"]]);

export { Page, Page as default };
