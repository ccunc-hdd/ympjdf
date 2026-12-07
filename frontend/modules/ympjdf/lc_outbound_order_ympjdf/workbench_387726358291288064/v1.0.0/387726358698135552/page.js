const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, createBlock, Fragment, createVNode, withKeys, withCtx, createTextVNode, unref, vShow  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-info-item" };
const _hoisted_12 = { class: "wb-info-value" };
const _hoisted_13 = { class: "wb-body" };
const _hoisted_14 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_15 = { class: "wb-content" };
const _hoisted_16 = { class: "wb-tab-content" };
const _hoisted_17 = { class: "wb-list-toolbar" };
const _hoisted_18 = { class: "wb-query-row" };
const _hoisted_19 = { class: "wb-query-item" };
const _hoisted_20 = { class: "wb-query-item" };
const _hoisted_21 = { class: "wb-query-item" };
const _hoisted_22 = { class: "wb-query-item" };
const _hoisted_23 = { class: "wb-btn-row" };
const _hoisted_24 = { key: 1 };
const _hoisted_25 = { class: "wb-tab-content" };
const _hoisted_26 = { class: "wb-list-toolbar" };
const _hoisted_27 = { class: "wb-query-row" };
const _hoisted_28 = { class: "wb-query-item" };
const _hoisted_29 = { class: "wb-query-item" };
const _hoisted_30 = { class: "wb-query-item" };
const _hoisted_31 = { class: "wb-query-item" };
const _hoisted_32 = { class: "wb-btn-row" };
const _hoisted_33 = { key: 1 };
const _hoisted_34 = { class: "wb-tab-content" };
const _hoisted_35 = { class: "wb-list-toolbar" };
const _hoisted_36 = { class: "wb-query-row" };
const _hoisted_37 = { class: "wb-query-item" };
const _hoisted_38 = { class: "wb-query-item" };
const _hoisted_39 = { class: "wb-query-item" };
const _hoisted_40 = { class: "wb-btn-row" };
const _hoisted_41 = { key: 1 };
const _hoisted_42 = { class: "wb-tab-content" };
const _hoisted_43 = { class: "wb-list-toolbar" };
const _hoisted_44 = { class: "wb-query-row" };
const _hoisted_45 = { class: "wb-query-item" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-btn-row" };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_50 = { class: "wb-advanced-item" };
const _hoisted_51 = { class: "wb-advanced-item" };
const _hoisted_52 = { class: "wb-advanced-item" };
const _hoisted_53 = { class: "wb-advanced-item" };
const _hoisted_54 = { class: "wb-advanced-actions" };
const _hoisted_55 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_56 = { class: "wb-advanced-item" };
const _hoisted_57 = { class: "wb-advanced-item" };
const _hoisted_58 = { class: "wb-advanced-item" };
const _hoisted_59 = { class: "wb-advanced-item" };
const _hoisted_60 = { class: "wb-advanced-actions" };
const _hoisted_61 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_62 = { class: "wb-advanced-item" };
const _hoisted_63 = { class: "wb-advanced-item" };
const _hoisted_64 = { class: "wb-advanced-item" };
const _hoisted_65 = { class: "wb-advanced-actions" };
const _hoisted_66 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_67 = { class: "wb-advanced-item" };
const _hoisted_68 = { class: "wb-advanced-item" };
const _hoisted_69 = { class: "wb-advanced-actions" };
const workbenchName = '出库配送工作台';
const mainTableName = 'lc_outbound_order_ympjdf';
const mainModelId = '387726108868612096';
const leftTableName = "";
const rightTableName = "";

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref("lc_outbound_order_ympjdf");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
reactive({});
const subState = reactive({});
const subSelection = reactive({});
ref([]);
ref(false);
ref(0);
ref(1);
const rightRows = ref([]);
ref(false);
const rightTotal = ref(0);
ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_outbound_order_ympjdf", "outbound_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_outbound_order_ympjdf" || k === "出库单" || k === "387726108868612096") return { tableName: "lc_outbound_order_ympjdf", moduleName: "出库单", id: "387726108868612096", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_outbound_item_ympjdf" || k === "出库明细" || k === "387726109376122880") return { tableName: "lc_outbound_item_ympjdf", moduleName: "出库明细", id: "387726109376122880", oneToOne: false, listServiceCode: "api_wb_387726358291288064_list_lc_outbound_item_ympjdf", linkMode: "relation", relateFieldName: "outbound_items", fkColumnName: "" }
  if (k === "lc_delivery_order_ympjdf" || k === "配送单" || k === "387726109967519744") return { tableName: "lc_delivery_order_ympjdf", moduleName: "配送单", id: "387726109967519744", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_sign_record_ympjdf" || k === "签收记录" || k === "387726110479224832") return { tableName: "lc_sign_record_ympjdf", moduleName: "签收记录", id: "387726110479224832", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("387726108868612096", "lc_outbound_order_ympjdf"),
    loadPermForModel("387726109376122880", "lc_outbound_item_ympjdf"),
    loadPermForModel("387726109967519744", "lc_delivery_order_ympjdf"),
    loadPermForModel("387726110479224832", "lc_sign_record_ympjdf")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_outbound_order_ympjdf.pickup_type"] = parseTextOptions("送货上门,门店自提,承运配送");
  try {
    const data = await metadataStore.getCategoryTree("lc_outbound_order_ympjdf_order_status", appId.value);
    fieldOptions["lc_outbound_order_ympjdf.order_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_outbound_order_ympjdf.order_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_delivery_order_ympjdf_delivery_status", appId.value);
    fieldOptions["lc_delivery_order_ympjdf.delivery_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_delivery_order_ympjdf.delivery_status"] = [];
  }
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_sign_record_ympjdf") {

    {
      const v = form["attachment"];
      if (typeof v === 'string' && v) {
        try { form["attachment"] = JSON.parse(v); } catch (e) { form["attachment"] = []; }
      } else if (!v) {
        form["attachment"] = [];
      }
    }
  }
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_outbound_order_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_outbound_order_ympjdf"] = [];
subState["lc_outbound_item_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_outbound_item_ympjdf"] = [];
subState["lc_delivery_order_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_delivery_order_ympjdf"] = [];
subState["lc_sign_record_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_sign_record_ympjdf"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_outbound_order_ympjdf"
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  return
}

async function loadRightList() {
  {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
}

async function loadLeftDetail() {
  if (!selectedLeftId.value || !leftTableName) {
    leftDetailForm.value = {};
    return
  }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadLeftDetail();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  // no groups
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[95] || (_cache[95] = createElementVNode("span", { class: "wb-info-label" }, "货主名称：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_outbound_order_ympjdf", "owner_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[96] || (_cache[96] = createElementVNode("span", { class: "wb-info-label" }, "提货方式：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_outbound_order_ympjdf", "pickup_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[97] || (_cache[97] = createElementVNode("span", { class: "wb-info-label" }, "预计出库时间：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_outbound_order_ympjdf", "plan_out_time", "datetime", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[98] || (_cache[98] = createElementVNode("span", { class: "wb-info-label" }, "单据状态：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_outbound_order_ympjdf", "order_status", "select", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_outbound_order_ympjdf' }]),
              onClick: _cache[0] || (_cache[0] = $event => (selectNavNode('lc_outbound_order_ympjdf')))
            }, [...(_cache[99] || (_cache[99] = [
              createElementVNode("span", null, "出库单", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_outbound_item_ympjdf' }]),
              onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_outbound_item_ympjdf')))
            }, [...(_cache[100] || (_cache[100] = [
              createElementVNode("span", null, "出库明细", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_delivery_order_ympjdf' }]),
              onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_delivery_order_ympjdf')))
            }, [...(_cache[101] || (_cache[101] = [
              createElementVNode("span", null, "配送单", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_sign_record_ympjdf' }]),
              onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_sign_record_ympjdf')))
            }, [...(_cache[102] || (_cache[102] = [
              createElementVNode("span", null, "签收记录", -1)
            ]))], 2)
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_15, [
        withDirectives(createElementVNode("div", _hoisted_16, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_17, [
                  createElementVNode("div", _hoisted_18, [
                    createElementVNode("div", _hoisted_19, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outbound_order_ympjdf'].query['outbound_no'],
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((subState['lc_outbound_order_ympjdf'].query['outbound_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入出库单号",
                        onKeyup: _cache[5] || (_cache[5] = withKeys($event => (runSubQuery('lc_outbound_order_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_20, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outbound_order_ympjdf'].query['owner_name'],
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((subState['lc_outbound_order_ympjdf'].query['owner_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入货主名称",
                        onKeyup: _cache[7] || (_cache[7] = withKeys($event => (runSubQuery('lc_outbound_order_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_21, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_order_ympjdf'].query['pickup_type'],
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((subState['lc_outbound_order_ympjdf'].query['pickup_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择提货方式",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_22, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_order_ympjdf'].query['order_status'],
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((subState['lc_outbound_order_ympjdf'].query['order_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择单据状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_23, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[10] || (_cache[10] = $event => (runSubQuery('lc_outbound_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[103] || (_cache[103] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[11] || (_cache[11] = $event => (resetSubQuery('lc_outbound_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[104] || (_cache[104] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[12] || (_cache[12] = $event => (openAdvancedQuery('lc_outbound_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[105] || (_cache[105] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_outbound_order_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[13] || (_cache[13] = $event => (openEditor('sub', null, 'lc_outbound_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[106] || (_cache[106] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_order_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_outbound_order_ympjdf'),
                          onClick: _cache[14] || (_cache[14] = $event => (editSelected('lc_outbound_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[107] || (_cache[107] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_order_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_outbound_order_ympjdf'),
                          onClick: _cache[15] || (_cache[15] = $event => (removeSelected('lc_outbound_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[108] || (_cache[108] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_order_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_outbound_order_ympjdf'),
                          onClick: _cache[16] || (_cache[16] = $event => (viewSelected('lc_outbound_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[109] || (_cache[109] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_order_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[17] || (_cache[17] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[110] || (_cache[110] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_order_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[18] || (_cache[18] = $event => (exportSubList('lc_outbound_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[111] || (_cache[111] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_outbound_order_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[19] || (_cache[19] = rows => onSubSelectionChange('lc_outbound_order_ympjdf', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "出库单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outbound_order_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_outbound_order_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_outbound_order_ympjdf", "outbound_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(cellText("lc_outbound_order_ympjdf", "outbound_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "货主名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_order_ympjdf", "owner_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "提货方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_order_ympjdf", "pickup_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预计出库时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_order_ympjdf", "plan_out_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "单据状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_order_ympjdf", "order_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outbound_order_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_order_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[112] || (_cache[112] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_order_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_order_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[113] || (_cache[113] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_order_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_outbound_order_ympjdf', row.id, () => loadSubList('lc_outbound_order_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[114] || (_cache[114] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_outbound_order_ympjdf']?.loading]
                ]),
                ((subState['lc_outbound_order_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_outbound_order_ympjdf'].total,
                      "current-page": subState['lc_outbound_order_ympjdf'].page,
                      "onUpdate:currentPage": _cache[20] || (_cache[20] = $event => ((subState['lc_outbound_order_ympjdf'].page) = $event)),
                      "page-size": subState['lc_outbound_order_ympjdf'].pageSize,
                      onCurrentChange: _cache[21] || (_cache[21] = () => loadSubList('lc_outbound_order_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_outbound_order_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_25, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_26, [
                  createElementVNode("div", _hoisted_27, [
                    createElementVNode("div", _hoisted_28, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outbound_item_ympjdf'].query['sku_code'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_outbound_item_ympjdf'].query['sku_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入SKU编码",
                        onKeyup: _cache[23] || (_cache[23] = withKeys($event => (runSubQuery('lc_outbound_item_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outbound_item_ympjdf'].query['batch_no'],
                        "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((subState['lc_outbound_item_ympjdf'].query['batch_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入批次号",
                        onKeyup: _cache[25] || (_cache[25] = withKeys($event => (runSubQuery('lc_outbound_item_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_30, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_item_ympjdf'].query['short_reason'],
                        "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((subState['lc_outbound_item_ympjdf'].query['short_reason']) = $event)),
                        clearable: "",
                        placeholder: "请选择短拣原因",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_item_ympjdf'].query['item_status'],
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_outbound_item_ympjdf'].query['item_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择行状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_32, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[28] || (_cache[28] = $event => (runSubQuery('lc_outbound_item_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[115] || (_cache[115] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[29] || (_cache[29] = $event => (resetSubQuery('lc_outbound_item_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[116] || (_cache[116] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[30] || (_cache[30] = $event => (openAdvancedQuery('lc_outbound_item_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[117] || (_cache[117] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_outbound_item_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[31] || (_cache[31] = $event => (openEditor('sub', null, 'lc_outbound_item_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[118] || (_cache[118] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_item_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_outbound_item_ympjdf'),
                          onClick: _cache[32] || (_cache[32] = $event => (editSelected('lc_outbound_item_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[119] || (_cache[119] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_item_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_outbound_item_ympjdf'),
                          onClick: _cache[33] || (_cache[33] = $event => (removeSelected('lc_outbound_item_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[120] || (_cache[120] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_item_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_outbound_item_ympjdf'),
                          onClick: _cache[34] || (_cache[34] = $event => (viewSelected('lc_outbound_item_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[121] || (_cache[121] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_item_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[35] || (_cache[35] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[122] || (_cache[122] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_item_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[36] || (_cache[36] = $event => (exportSubList('lc_outbound_item_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[123] || (_cache[123] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_outbound_item_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[37] || (_cache[37] = rows => onSubSelectionChange('lc_outbound_item_ympjdf', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "SKU编码",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outbound_item_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_outbound_item_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_outbound_item_ympjdf", "sku_code", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(cellText("lc_outbound_item_ympjdf", "sku_code", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应发数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_item_ympjdf", "plan_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "批次号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_item_ympjdf", "batch_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "拣货库位",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_item_ympjdf", "pick_location", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "实拣数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_item_ympjdf", "picked_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outbound_item_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_item_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[124] || (_cache[124] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_item_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_item_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[125] || (_cache[125] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_item_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_outbound_item_ympjdf', row.id, () => loadSubList('lc_outbound_item_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[126] || (_cache[126] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_outbound_item_ympjdf']?.loading]
                ]),
                ((subState['lc_outbound_item_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_outbound_item_ympjdf'].total,
                      "current-page": subState['lc_outbound_item_ympjdf'].page,
                      "onUpdate:currentPage": _cache[38] || (_cache[38] = $event => ((subState['lc_outbound_item_ympjdf'].page) = $event)),
                      "page-size": subState['lc_outbound_item_ympjdf'].pageSize,
                      onCurrentChange: _cache[39] || (_cache[39] = () => loadSubList('lc_outbound_item_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_outbound_item_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_34, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("div", _hoisted_37, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_delivery_order_ympjdf'].query['delivery_no'],
                        "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((subState['lc_delivery_order_ympjdf'].query['delivery_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入配送单号",
                        onKeyup: _cache[41] || (_cache[41] = withKeys($event => (runSubQuery('lc_delivery_order_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_38, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_delivery_order_ympjdf'].query['vehicle_no'],
                        "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((subState['lc_delivery_order_ympjdf'].query['vehicle_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入车号",
                        onKeyup: _cache[43] || (_cache[43] = withKeys($event => (runSubQuery('lc_delivery_order_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_39, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_delivery_order_ympjdf'].query['delivery_status'],
                        "onUpdate:modelValue": _cache[44] || (_cache[44] = $event => ((subState['lc_delivery_order_ympjdf'].query['delivery_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择配送状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_40, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[45] || (_cache[45] = $event => (runSubQuery('lc_delivery_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[127] || (_cache[127] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[46] || (_cache[46] = $event => (resetSubQuery('lc_delivery_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[128] || (_cache[128] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[47] || (_cache[47] = $event => (openAdvancedQuery('lc_delivery_order_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[129] || (_cache[129] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_delivery_order_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[48] || (_cache[48] = $event => (openEditor('sub', null, 'lc_delivery_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[130] || (_cache[130] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_delivery_order_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_delivery_order_ympjdf'),
                          onClick: _cache[49] || (_cache[49] = $event => (editSelected('lc_delivery_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[131] || (_cache[131] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_delivery_order_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_delivery_order_ympjdf'),
                          onClick: _cache[50] || (_cache[50] = $event => (removeSelected('lc_delivery_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[132] || (_cache[132] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_delivery_order_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_delivery_order_ympjdf'),
                          onClick: _cache[51] || (_cache[51] = $event => (viewSelected('lc_delivery_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[133] || (_cache[133] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_delivery_order_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[52] || (_cache[52] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[134] || (_cache[134] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_delivery_order_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[53] || (_cache[53] = $event => (exportSubList('lc_delivery_order_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[135] || (_cache[135] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_delivery_order_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[54] || (_cache[54] = rows => onSubSelectionChange('lc_delivery_order_ympjdf', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "配送单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_delivery_order_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_delivery_order_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_delivery_order_ympjdf", "delivery_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(cellText("lc_delivery_order_ympjdf", "delivery_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "车号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_delivery_order_ympjdf", "vehicle_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "司机姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_delivery_order_ympjdf", "driver_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "计划到达时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_delivery_order_ympjdf", "plan_arrive_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "配送状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_delivery_order_ympjdf", "delivery_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_delivery_order_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_delivery_order_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[136] || (_cache[136] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_delivery_order_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_delivery_order_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[137] || (_cache[137] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_delivery_order_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_delivery_order_ympjdf', row.id, () => loadSubList('lc_delivery_order_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[138] || (_cache[138] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_delivery_order_ympjdf']?.loading]
                ]),
                ((subState['lc_delivery_order_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_delivery_order_ympjdf'].total,
                      "current-page": subState['lc_delivery_order_ympjdf'].page,
                      "onUpdate:currentPage": _cache[55] || (_cache[55] = $event => ((subState['lc_delivery_order_ympjdf'].page) = $event)),
                      "page-size": subState['lc_delivery_order_ympjdf'].pageSize,
                      onCurrentChange: _cache[56] || (_cache[56] = () => loadSubList('lc_delivery_order_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_delivery_order_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_42, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("div", _hoisted_44, [
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_sign_record_ympjdf'].query['sign_no'],
                        "onUpdate:modelValue": _cache[57] || (_cache[57] = $event => ((subState['lc_sign_record_ympjdf'].query['sign_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入签收单号",
                        onKeyup: _cache[58] || (_cache[58] = withKeys($event => (runSubQuery('lc_sign_record_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_sign_record_ympjdf'].query['sign_time'],
                        "onUpdate:modelValue": _cache[59] || (_cache[59] = $event => ((subState['lc_sign_record_ympjdf'].query['sign_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择签收时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[60] || (_cache[60] = $event => (runSubQuery('lc_sign_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[139] || (_cache[139] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[61] || (_cache[61] = $event => (resetSubQuery('lc_sign_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[140] || (_cache[140] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[62] || (_cache[62] = $event => (openAdvancedQuery('lc_sign_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[141] || (_cache[141] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_sign_record_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[63] || (_cache[63] = $event => (openEditor('sub', null, 'lc_sign_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[142] || (_cache[142] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sign_record_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_sign_record_ympjdf'),
                          onClick: _cache[64] || (_cache[64] = $event => (editSelected('lc_sign_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[143] || (_cache[143] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sign_record_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_sign_record_ympjdf'),
                          onClick: _cache[65] || (_cache[65] = $event => (removeSelected('lc_sign_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[144] || (_cache[144] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sign_record_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_sign_record_ympjdf'),
                          onClick: _cache[66] || (_cache[66] = $event => (viewSelected('lc_sign_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[145] || (_cache[145] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sign_record_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[67] || (_cache[67] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[146] || (_cache[146] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_sign_record_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[68] || (_cache[68] = $event => (exportSubList('lc_sign_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[147] || (_cache[147] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_sign_record_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[69] || (_cache[69] = rows => onSubSelectionChange('lc_sign_record_ympjdf', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "签收单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_sign_record_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_sign_record_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_sign_record_ympjdf", "sign_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_sign_record_ympjdf", "sign_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "签收人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sign_record_ympjdf", "sign_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "签收时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_sign_record_ympjdf", "sign_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_sign_record_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_sign_record_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[148] || (_cache[148] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sign_record_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_sign_record_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[149] || (_cache[149] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_sign_record_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_sign_record_ympjdf', row.id, () => loadSubList('lc_sign_record_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[150] || (_cache[150] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_sign_record_ympjdf']?.loading]
                ]),
                ((subState['lc_sign_record_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_sign_record_ympjdf'].total,
                      "current-page": subState['lc_sign_record_ympjdf'].page,
                      "onUpdate:currentPage": _cache[70] || (_cache[70] = $event => ((subState['lc_sign_record_ympjdf'].page) = $event)),
                      "page-size": subState['lc_sign_record_ympjdf'].pageSize,
                      onCurrentChange: _cache[71] || (_cache[71] = () => loadSubList('lc_sign_record_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_sign_record_ympjdf']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[93] || (_cache[93] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_outbound_order_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_49, [
              createElementVNode("div", _hoisted_50, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_order_ympjdf'].query['outbound_no'],
                  "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((subState['lc_outbound_order_ympjdf'].query['outbound_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入出库单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_51, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_order_ympjdf'].query['owner_name'],
                  "onUpdate:modelValue": _cache[73] || (_cache[73] = $event => ((subState['lc_outbound_order_ympjdf'].query['owner_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入货主名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_52, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_order_ympjdf'].query['pickup_type'],
                  "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((subState['lc_outbound_order_ympjdf'].query['pickup_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择提货方式",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_53, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_order_ympjdf'].query['order_status'],
                  "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_outbound_order_ympjdf'].query['order_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择单据状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_54, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[76] || (_cache[76] = $event => {runSubQuery('lc_outbound_order_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[151] || (_cache[151] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[77] || (_cache[77] = $event => (resetSubQuery('lc_outbound_order_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[152] || (_cache[152] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_outbound_item_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_55, [
              createElementVNode("div", _hoisted_56, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_item_ympjdf'].query['sku_code'],
                  "onUpdate:modelValue": _cache[78] || (_cache[78] = $event => ((subState['lc_outbound_item_ympjdf'].query['sku_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入SKU编码"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_57, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_item_ympjdf'].query['batch_no'],
                  "onUpdate:modelValue": _cache[79] || (_cache[79] = $event => ((subState['lc_outbound_item_ympjdf'].query['batch_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入批次号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_58, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_item_ympjdf'].query['short_reason'],
                  "onUpdate:modelValue": _cache[80] || (_cache[80] = $event => ((subState['lc_outbound_item_ympjdf'].query['short_reason']) = $event)),
                  clearable: "",
                  placeholder: "请选择短拣原因",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_59, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_item_ympjdf'].query['item_status'],
                  "onUpdate:modelValue": _cache[81] || (_cache[81] = $event => ((subState['lc_outbound_item_ympjdf'].query['item_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择行状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_60, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[82] || (_cache[82] = $event => {runSubQuery('lc_outbound_item_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[153] || (_cache[153] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[83] || (_cache[83] = $event => (resetSubQuery('lc_outbound_item_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[154] || (_cache[154] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_delivery_order_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_61, [
              createElementVNode("div", _hoisted_62, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_delivery_order_ympjdf'].query['delivery_no'],
                  "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((subState['lc_delivery_order_ympjdf'].query['delivery_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入配送单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_63, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_delivery_order_ympjdf'].query['vehicle_no'],
                  "onUpdate:modelValue": _cache[85] || (_cache[85] = $event => ((subState['lc_delivery_order_ympjdf'].query['vehicle_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入车号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_64, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_delivery_order_ympjdf'].query['delivery_status'],
                  "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((subState['lc_delivery_order_ympjdf'].query['delivery_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择配送状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_65, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[87] || (_cache[87] = $event => {runSubQuery('lc_delivery_order_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[155] || (_cache[155] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[88] || (_cache[88] = $event => (resetSubQuery('lc_delivery_order_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[156] || (_cache[156] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_sign_record_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_66, [
              createElementVNode("div", _hoisted_67, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_sign_record_ympjdf'].query['sign_no'],
                  "onUpdate:modelValue": _cache[89] || (_cache[89] = $event => ((subState['lc_sign_record_ympjdf'].query['sign_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入签收单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_68, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_sign_record_ympjdf'].query['sign_time'],
                  "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_sign_record_ympjdf'].query['sign_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择签收时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_69, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[91] || (_cache[91] = $event => {runSubQuery('lc_sign_record_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[157] || (_cache[157] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[92] || (_cache[92] = $event => (resetSubQuery('lc_sign_record_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[158] || (_cache[158] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[94] || (_cache[94] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b850070b"]]);

export { Page, Page as default };
