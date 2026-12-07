const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createBlock, Fragment, createVNode, withKeys, withCtx, createTextVNode, unref  } = window.__HC_VUE__ || {};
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
const _hoisted_15 = { class: "wb-nav-group" };
const _hoisted_16 = { class: "wb-nav-caret" };
const _hoisted_17 = { class: "wb-nav-group-body" };
const _hoisted_18 = { class: "wb-nav-group" };
const _hoisted_19 = { class: "wb-nav-caret" };
const _hoisted_20 = { class: "wb-nav-group-body" };
const _hoisted_21 = { class: "wb-content" };
const _hoisted_22 = { class: "wb-tab-content" };
const _hoisted_23 = { class: "wb-list-toolbar" };
const _hoisted_24 = { class: "wb-query-row" };
const _hoisted_25 = { class: "wb-query-item" };
const _hoisted_26 = { class: "wb-query-item" };
const _hoisted_27 = { class: "wb-query-item" };
const _hoisted_28 = { class: "wb-query-item" };
const _hoisted_29 = { class: "wb-btn-row" };
const _hoisted_30 = { key: 1 };
const _hoisted_31 = { class: "wb-tab-content" };
const _hoisted_32 = { class: "wb-list-toolbar" };
const _hoisted_33 = { class: "wb-query-row" };
const _hoisted_34 = { class: "wb-query-item" };
const _hoisted_35 = { class: "wb-query-item" };
const _hoisted_36 = { class: "wb-query-item" };
const _hoisted_37 = { class: "wb-query-item" };
const _hoisted_38 = { class: "wb-btn-row" };
const _hoisted_39 = { key: 1 };
const _hoisted_40 = { class: "wb-tab-content" };
const _hoisted_41 = { class: "wb-list-toolbar" };
const _hoisted_42 = { class: "wb-query-row" };
const _hoisted_43 = { class: "wb-query-item" };
const _hoisted_44 = { class: "wb-query-item" };
const _hoisted_45 = { class: "wb-query-item" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-btn-row" };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = { class: "wb-tab-content" };
const _hoisted_50 = { class: "wb-list-toolbar" };
const _hoisted_51 = { class: "wb-query-row" };
const _hoisted_52 = { class: "wb-query-item" };
const _hoisted_53 = { class: "wb-query-item" };
const _hoisted_54 = { class: "wb-query-item" };
const _hoisted_55 = { class: "wb-query-item" };
const _hoisted_56 = { class: "wb-btn-row" };
const _hoisted_57 = { key: 1 };
const _hoisted_58 = { class: "wb-tab-content" };
const _hoisted_59 = { class: "wb-list-toolbar" };
const _hoisted_60 = { class: "wb-query-row" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-btn-row" };
const _hoisted_66 = { key: 1 };
const _hoisted_67 = { class: "wb-tab-content" };
const _hoisted_68 = { class: "wb-list-toolbar" };
const _hoisted_69 = { class: "wb-query-row" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-query-item" };
const _hoisted_72 = { class: "wb-btn-row" };
const _hoisted_73 = { key: 1 };
const _hoisted_74 = { class: "wb-tab-content" };
const _hoisted_75 = { class: "wb-list-toolbar" };
const _hoisted_76 = { class: "wb-query-row" };
const _hoisted_77 = { class: "wb-query-item" };
const _hoisted_78 = { class: "wb-query-item" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-btn-row" };
const _hoisted_81 = { key: 1 };
const _hoisted_82 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_83 = { class: "wb-advanced-item" };
const _hoisted_84 = { class: "wb-advanced-item" };
const _hoisted_85 = { class: "wb-advanced-item" };
const _hoisted_86 = { class: "wb-advanced-item" };
const _hoisted_87 = { class: "wb-advanced-actions" };
const _hoisted_88 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_89 = { class: "wb-advanced-item" };
const _hoisted_90 = { class: "wb-advanced-item" };
const _hoisted_91 = { class: "wb-advanced-item" };
const _hoisted_92 = { class: "wb-advanced-item" };
const _hoisted_93 = { class: "wb-advanced-actions" };
const _hoisted_94 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_95 = { class: "wb-advanced-item" };
const _hoisted_96 = { class: "wb-advanced-item" };
const _hoisted_97 = { class: "wb-advanced-item" };
const _hoisted_98 = { class: "wb-advanced-item" };
const _hoisted_99 = { class: "wb-advanced-item" };
const _hoisted_100 = { class: "wb-advanced-actions" };
const _hoisted_101 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_102 = { class: "wb-advanced-item" };
const _hoisted_103 = { class: "wb-advanced-item" };
const _hoisted_104 = { class: "wb-advanced-item" };
const _hoisted_105 = { class: "wb-advanced-item" };
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-actions" };
const _hoisted_108 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_109 = { class: "wb-advanced-item" };
const _hoisted_110 = { class: "wb-advanced-item" };
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-item" };
const _hoisted_114 = { class: "wb-advanced-actions" };
const _hoisted_115 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_116 = { class: "wb-advanced-item" };
const _hoisted_117 = { class: "wb-advanced-item" };
const _hoisted_118 = { class: "wb-advanced-actions" };
const _hoisted_119 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-item" };
const _hoisted_123 = { class: "wb-advanced-actions" };
const workbenchName = '客户服务端工作台';
const mainTableName = 'lc_capacity_alloc_ympjdf';
const mainModelId = '387759906578632704';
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
const activeNode = ref("lc_capacity_alloc_ympjdf");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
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
  const v = cellText("lc_capacity_alloc_ympjdf", "alloc_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_capacity_alloc_ympjdf" || k === "库容分配单" || k === "387759906578632704") return { tableName: "lc_capacity_alloc_ympjdf", moduleName: "库容分配单", id: "387759906578632704", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_inbound_apply_ympjdf" || k === "入库委托单" || k === "387759907090337792") return { tableName: "lc_inbound_apply_ympjdf", moduleName: "入库委托单", id: "387759907090337792", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_outbound_apply_ympjdf" || k === "出库申请单" || k === "387759907581071360") return { tableName: "lc_outbound_apply_ympjdf", moduleName: "出库申请单", id: "387759907581071360", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_requisition_apply_ympjdf" || k === "要货申请单" || k === "387759908075999232") return { tableName: "lc_requisition_apply_ympjdf", moduleName: "要货申请单", id: "387759908075999232", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_work_task_ympjdf" || k === "作业任务单" || k === "387759908566732800") return { tableName: "lc_work_task_ympjdf", moduleName: "作业任务单", id: "387759908566732800", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_work_record_ympjdf" || k === "作业记录" || k === "387759909581754368") return { tableName: "lc_work_record_ympjdf", moduleName: "作业记录", id: "387759909581754368", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_stock_query_log_ympjdf" || k === "库存查阅记录" || k === "387759909070049280") return { tableName: "lc_stock_query_log_ympjdf", moduleName: "库存查阅记录", id: "387759909070049280", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_capacity_alloc_ympjdf") return "cat_387760200335101952"
  if (k === "lc_capacity_alloc_ympjdf") return "cat_387760200335101952"
  if (k === "库容分配单") return "cat_387760200335101952"
  if (k === "库容分配单") return "cat_387760200335101952"
  if (k === "lc_inbound_apply_ympjdf") return "cat_387760200335101952"
  if (k === "lc_inbound_apply_ympjdf") return "cat_387760200335101952"
  if (k === "入库委托单") return "cat_387760200335101952"
  if (k === "入库委托单") return "cat_387760200335101952"
  if (k === "lc_outbound_apply_ympjdf") return "cat_387760200335101952"
  if (k === "lc_outbound_apply_ympjdf") return "cat_387760200335101952"
  if (k === "出库申请单") return "cat_387760200335101952"
  if (k === "出库申请单") return "cat_387760200335101952"
  if (k === "lc_requisition_apply_ympjdf") return "cat_387760200335101952"
  if (k === "lc_requisition_apply_ympjdf") return "cat_387760200335101952"
  if (k === "要货申请单") return "cat_387760200335101952"
  if (k === "要货申请单") return "cat_387760200335101952"
  if (k === "lc_work_task_ympjdf") return "cat_387760200339296256"
  if (k === "lc_work_task_ympjdf") return "cat_387760200339296256"
  if (k === "作业任务单") return "cat_387760200339296256"
  if (k === "作业任务单") return "cat_387760200339296256"
  if (k === "lc_work_record_ympjdf") return "cat_387760200339296256"
  if (k === "lc_work_record_ympjdf") return "cat_387760200339296256"
  if (k === "作业记录") return "cat_387760200339296256"
  if (k === "作业记录") return "cat_387760200339296256"
  if (k === "lc_stock_query_log_ympjdf") return "cat_387760200339296256"
  if (k === "lc_stock_query_log_ympjdf") return "cat_387760200339296256"
  if (k === "库存查阅记录") return "cat_387760200339296256"
  if (k === "库存查阅记录") return "cat_387760200339296256"
  return ''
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
    loadPermForModel("387759906578632704", "lc_capacity_alloc_ympjdf"),
    loadPermForModel("387759907090337792", "lc_inbound_apply_ympjdf"),
    loadPermForModel("387759907581071360", "lc_outbound_apply_ympjdf"),
    loadPermForModel("387759908075999232", "lc_requisition_apply_ympjdf"),
    loadPermForModel("387759908566732800", "lc_work_task_ympjdf"),
    loadPermForModel("387759909581754368", "lc_work_record_ympjdf"),
    loadPermForModel("387759909070049280", "lc_stock_query_log_ympjdf")
  ]);
}

async function loadAllFieldOptions() {
  try {
    const data = await metadataStore.getCategoryTree("lc_capacity_alloc_ympjdf_alloc_status", appId.value);
    fieldOptions["lc_capacity_alloc_ympjdf.alloc_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_capacity_alloc_ympjdf.alloc_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_inbound_apply_ympjdf_approve_status", appId.value);
    fieldOptions["lc_inbound_apply_ympjdf.approve_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_inbound_apply_ympjdf.approve_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_outbound_apply_ympjdf_approve_status", appId.value);
    fieldOptions["lc_outbound_apply_ympjdf.approve_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_outbound_apply_ympjdf.approve_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_requisition_apply_ympjdf_approve_status", appId.value);
    fieldOptions["lc_requisition_apply_ympjdf.approve_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_requisition_apply_ympjdf.approve_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_work_task_ympjdf_task_type", appId.value);
    fieldOptions["lc_work_task_ympjdf.task_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_work_task_ympjdf.task_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_work_task_ympjdf_task_status", appId.value);
    fieldOptions["lc_work_task_ympjdf.task_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_work_task_ympjdf.task_status"] = [];
  }
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
  // no switch/upload fields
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

subState["lc_capacity_alloc_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_capacity_alloc_ympjdf"] = [];
subState["lc_inbound_apply_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_inbound_apply_ympjdf"] = [];
subState["lc_outbound_apply_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_outbound_apply_ympjdf"] = [];
subState["lc_requisition_apply_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_requisition_apply_ympjdf"] = [];
subState["lc_work_task_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_work_task_ympjdf"] = [];
subState["lc_work_record_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_work_record_ympjdf"] = [];
subState["lc_stock_query_log_ympjdf"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_stock_query_log_ympjdf"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  const gk = groupKeyOf(next);
  if (gk) expandedGroups[gk] = true;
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
  return "lc_capacity_alloc_ympjdf"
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

function toggleGroup(key) {
  expandedGroups[key] = expandedGroups[key] === false;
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
  expandedGroups["cat_387760200335101952"] = true;
  expandedGroups["cat_387760200339296256"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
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
                _cache[175] || (_cache[175] = createElementVNode("span", { class: "wb-info-label" }, "分配库容：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_capacity", "input-number", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[176] || (_cache[176] = createElementVNode("span", { class: "wb-info-label" }, "生效日期：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_capacity_alloc_ympjdf", "effect_date", "date-picker", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[177] || (_cache[177] = createElementVNode("span", { class: "wb-info-label" }, "失效日期：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_capacity_alloc_ympjdf", "expire_date", "date-picker", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[178] || (_cache[178] = createElementVNode("span", { class: "wb-info-label" }, "分配状态：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_status", "select", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_387760200335101952'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_387760200335101952')))
              }, [
                _cache[179] || (_cache[179] = createElementVNode("span", null, "库容与申请", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_387760200335101952'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_capacity_alloc_ympjdf' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_capacity_alloc_ympjdf')))
                }, [...(_cache[180] || (_cache[180] = [
                  createElementVNode("span", null, "库容分配单", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_inbound_apply_ympjdf' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_inbound_apply_ympjdf')))
                }, [...(_cache[181] || (_cache[181] = [
                  createElementVNode("span", null, "入库委托单", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_outbound_apply_ympjdf' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_outbound_apply_ympjdf')))
                }, [...(_cache[182] || (_cache[182] = [
                  createElementVNode("span", null, "出库申请单", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_requisition_apply_ympjdf' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_requisition_apply_ympjdf')))
                }, [...(_cache[183] || (_cache[183] = [
                  createElementVNode("span", null, "要货申请单", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_387760200335101952'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_387760200339296256'] !== false }]),
                onClick: _cache[5] || (_cache[5] = $event => (toggleGroup('cat_387760200339296256')))
              }, [
                _cache[184] || (_cache[184] = createElementVNode("span", null, "任务与记录", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_387760200339296256'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_work_task_ympjdf' }]),
                  onClick: _cache[6] || (_cache[6] = $event => (selectNavNode('lc_work_task_ympjdf')))
                }, [...(_cache[185] || (_cache[185] = [
                  createElementVNode("span", null, "作业任务单", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_work_record_ympjdf' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_work_record_ympjdf')))
                }, [...(_cache[186] || (_cache[186] = [
                  createElementVNode("span", null, "作业记录", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_stock_query_log_ympjdf' }]),
                  onClick: _cache[8] || (_cache[8] = $event => (selectNavNode('lc_stock_query_log_ympjdf')))
                }, [...(_cache[187] || (_cache[187] = [
                  createElementVNode("span", null, "库存查阅记录", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_387760200339296256'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_21, [
        withDirectives(createElementVNode("div", _hoisted_22, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_23, [
                  createElementVNode("div", _hoisted_24, [
                    createElementVNode("div", _hoisted_25, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_no'],
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入分配单号",
                        onKeyup: _cache[10] || (_cache[10] = withKeys($event => (runSubQuery('lc_capacity_alloc_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_26, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_capacity'],
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_capacity']) = $event)),
                        clearable: "",
                        placeholder: "请输入分配库容",
                        onKeyup: _cache[12] || (_cache[12] = withKeys($event => (runSubQuery('lc_capacity_alloc_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_27, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_capacity_alloc_ympjdf'].query['expire_date'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['expire_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择失效日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_28, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_status'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择分配状态",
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
                  createElementVNode("div", _hoisted_29, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[15] || (_cache[15] = $event => (runSubQuery('lc_capacity_alloc_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[16] || (_cache[16] = $event => (resetSubQuery('lc_capacity_alloc_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[17] || (_cache[17] = $event => (openAdvancedQuery('lc_capacity_alloc_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[18] || (_cache[18] = $event => (openEditor('sub', null, 'lc_capacity_alloc_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_capacity_alloc_ympjdf'),
                          onClick: _cache[19] || (_cache[19] = $event => (editSelected('lc_capacity_alloc_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_capacity_alloc_ympjdf'),
                          onClick: _cache[20] || (_cache[20] = $event => (removeSelected('lc_capacity_alloc_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_capacity_alloc_ympjdf'),
                          onClick: _cache[21] || (_cache[21] = $event => (viewSelected('lc_capacity_alloc_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[22] || (_cache[22] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_capacity_alloc_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[23] || (_cache[23] = $event => (exportSubList('lc_capacity_alloc_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_capacity_alloc_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[24] || (_cache[24] = rows => onSubSelectionChange('lc_capacity_alloc_ympjdf', rows))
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
                      label: "分配单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_capacity_alloc_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_capacity_alloc_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_30, toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "分配库容",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_capacity", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生效日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_capacity_alloc_ympjdf", "effect_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "失效日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_capacity_alloc_ympjdf", "expire_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "分配状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_capacity_alloc_ympjdf", "alloc_status", "select", row)), 1)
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
                        (modelPerms['lc_capacity_alloc_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_capacity_alloc_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_capacity_alloc_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_capacity_alloc_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_capacity_alloc_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_capacity_alloc_ympjdf', row.id, () => loadSubList('lc_capacity_alloc_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[199] || (_cache[199] = [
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
                  [_directive_loading, subState['lc_capacity_alloc_ympjdf']?.loading]
                ]),
                ((subState['lc_capacity_alloc_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_capacity_alloc_ympjdf'].total,
                      "current-page": subState['lc_capacity_alloc_ympjdf'].page,
                      "onUpdate:currentPage": _cache[25] || (_cache[25] = $event => ((subState['lc_capacity_alloc_ympjdf'].page) = $event)),
                      "page-size": subState['lc_capacity_alloc_ympjdf'].pageSize,
                      onCurrentChange: _cache[26] || (_cache[26] = () => loadSubList('lc_capacity_alloc_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_capacity_alloc_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_31, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_32, [
                  createElementVNode("div", _hoisted_33, [
                    createElementVNode("div", _hoisted_34, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_inbound_apply_ympjdf'].query['apply_no'],
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_inbound_apply_ympjdf'].query['apply_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入委托单号",
                        onKeyup: _cache[28] || (_cache[28] = withKeys($event => (runSubQuery('lc_inbound_apply_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_inbound_apply_ympjdf'].query['plan_arrive_time'],
                        "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((subState['lc_inbound_apply_ympjdf'].query['plan_arrive_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择预约到货时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_36, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_inbound_apply_ympjdf'].query['approve_status'],
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_inbound_apply_ympjdf'].query['approve_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择审批状态",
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
                    createElementVNode("div", _hoisted_37, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_inbound_apply_ympjdf'].query['inbound_no'],
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_inbound_apply_ympjdf'].query['inbound_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入转单入库单号",
                        onKeyup: _cache[32] || (_cache[32] = withKeys($event => (runSubQuery('lc_inbound_apply_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_38, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[33] || (_cache[33] = $event => (runSubQuery('lc_inbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[34] || (_cache[34] = $event => (resetSubQuery('lc_inbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[35] || (_cache[35] = $event => (openAdvancedQuery('lc_inbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[36] || (_cache[36] = $event => (openEditor('sub', null, 'lc_inbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_inbound_apply_ympjdf'),
                          onClick: _cache[37] || (_cache[37] = $event => (editSelected('lc_inbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_inbound_apply_ympjdf'),
                          onClick: _cache[38] || (_cache[38] = $event => (removeSelected('lc_inbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_inbound_apply_ympjdf'),
                          onClick: _cache[39] || (_cache[39] = $event => (viewSelected('lc_inbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[40] || (_cache[40] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_inbound_apply_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[41] || (_cache[41] = $event => (exportSubList('lc_inbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_inbound_apply_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[42] || (_cache[42] = rows => onSubSelectionChange('lc_inbound_apply_ympjdf', rows))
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
                      label: "委托单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_inbound_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_inbound_apply_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "apply_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(cellText("lc_inbound_apply_ympjdf", "apply_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预约到货时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "plan_arrive_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "SKU数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "sku_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "apply_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "approve_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "转单入库单号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_inbound_apply_ympjdf", "inbound_no", "input", row)), 1)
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
                        (modelPerms['lc_inbound_apply_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_inbound_apply_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_inbound_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_inbound_apply_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_inbound_apply_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_inbound_apply_ympjdf', row.id, () => loadSubList('lc_inbound_apply_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[211] || (_cache[211] = [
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
                  [_directive_loading, subState['lc_inbound_apply_ympjdf']?.loading]
                ]),
                ((subState['lc_inbound_apply_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_inbound_apply_ympjdf'].total,
                      "current-page": subState['lc_inbound_apply_ympjdf'].page,
                      "onUpdate:currentPage": _cache[43] || (_cache[43] = $event => ((subState['lc_inbound_apply_ympjdf'].page) = $event)),
                      "page-size": subState['lc_inbound_apply_ympjdf'].pageSize,
                      onCurrentChange: _cache[44] || (_cache[44] = () => loadSubList('lc_inbound_apply_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_inbound_apply_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_40, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_41, [
                  createElementVNode("div", _hoisted_42, [
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_outbound_apply_ympjdf'].query['apply_no'],
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((subState['lc_outbound_apply_ympjdf'].query['apply_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入申请单号",
                        onKeyup: _cache[46] || (_cache[46] = withKeys($event => (runSubQuery('lc_outbound_apply_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_apply_ympjdf'].query['pickup_type'],
                        "onUpdate:modelValue": _cache[47] || (_cache[47] = $event => ((subState['lc_outbound_apply_ympjdf'].query['pickup_type']) = $event)),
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
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_outbound_apply_ympjdf'].query['plan_pick_time'],
                        "onUpdate:modelValue": _cache[48] || (_cache[48] = $event => ((subState['lc_outbound_apply_ympjdf'].query['plan_pick_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择预计提货时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_outbound_apply_ympjdf'].query['approve_status'],
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_outbound_apply_ympjdf'].query['approve_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择审批状态",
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
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[50] || (_cache[50] = $event => (runSubQuery('lc_outbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[51] || (_cache[51] = $event => (resetSubQuery('lc_outbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[52] || (_cache[52] = $event => (openAdvancedQuery('lc_outbound_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[53] || (_cache[53] = $event => (openEditor('sub', null, 'lc_outbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_outbound_apply_ympjdf'),
                          onClick: _cache[54] || (_cache[54] = $event => (editSelected('lc_outbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_outbound_apply_ympjdf'),
                          onClick: _cache[55] || (_cache[55] = $event => (removeSelected('lc_outbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_outbound_apply_ympjdf'),
                          onClick: _cache[56] || (_cache[56] = $event => (viewSelected('lc_outbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[57] || (_cache[57] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_outbound_apply_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[58] || (_cache[58] = $event => (exportSubList('lc_outbound_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_outbound_apply_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[59] || (_cache[59] = rows => onSubSelectionChange('lc_outbound_apply_ympjdf', rows))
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
                      label: "申请单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_outbound_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_outbound_apply_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_outbound_apply_ympjdf", "apply_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_outbound_apply_ympjdf", "apply_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预计提货时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_apply_ympjdf", "plan_pick_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_apply_ympjdf", "apply_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_apply_ympjdf", "approve_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "转单出库单号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_outbound_apply_ympjdf", "outbound_no", "input", row)), 1)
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
                        (modelPerms['lc_outbound_apply_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_apply_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_outbound_apply_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_outbound_apply_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_outbound_apply_ympjdf', row.id, () => loadSubList('lc_outbound_apply_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[223] || (_cache[223] = [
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
                  [_directive_loading, subState['lc_outbound_apply_ympjdf']?.loading]
                ]),
                ((subState['lc_outbound_apply_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_outbound_apply_ympjdf'].total,
                      "current-page": subState['lc_outbound_apply_ympjdf'].page,
                      "onUpdate:currentPage": _cache[60] || (_cache[60] = $event => ((subState['lc_outbound_apply_ympjdf'].page) = $event)),
                      "page-size": subState['lc_outbound_apply_ympjdf'].pageSize,
                      onCurrentChange: _cache[61] || (_cache[61] = () => loadSubList('lc_outbound_apply_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_outbound_apply_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_49, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_50, [
                  createElementVNode("div", _hoisted_51, [
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_requisition_apply_ympjdf'].query['apply_no'],
                        "onUpdate:modelValue": _cache[62] || (_cache[62] = $event => ((subState['lc_requisition_apply_ympjdf'].query['apply_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入要货单号",
                        onKeyup: _cache[63] || (_cache[63] = withKeys($event => (runSubQuery('lc_requisition_apply_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_requisition_apply_ympjdf'].query['store_name'],
                        "onUpdate:modelValue": _cache[64] || (_cache[64] = $event => ((subState['lc_requisition_apply_ympjdf'].query['store_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入门店名称",
                        onKeyup: _cache[65] || (_cache[65] = withKeys($event => (runSubQuery('lc_requisition_apply_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_requisition_apply_ympjdf'].query['require_date'],
                        "onUpdate:modelValue": _cache[66] || (_cache[66] = $event => ((subState['lc_requisition_apply_ympjdf'].query['require_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择需求日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_requisition_apply_ympjdf'].query['approve_status'],
                        "onUpdate:modelValue": _cache[67] || (_cache[67] = $event => ((subState['lc_requisition_apply_ympjdf'].query['approve_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择审批状态",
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
                  createElementVNode("div", _hoisted_56, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[68] || (_cache[68] = $event => (runSubQuery('lc_requisition_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[69] || (_cache[69] = $event => (resetSubQuery('lc_requisition_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[70] || (_cache[70] = $event => (openAdvancedQuery('lc_requisition_apply_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[71] || (_cache[71] = $event => (openEditor('sub', null, 'lc_requisition_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_requisition_apply_ympjdf'),
                          onClick: _cache[72] || (_cache[72] = $event => (editSelected('lc_requisition_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_requisition_apply_ympjdf'),
                          onClick: _cache[73] || (_cache[73] = $event => (removeSelected('lc_requisition_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_requisition_apply_ympjdf'),
                          onClick: _cache[74] || (_cache[74] = $event => (viewSelected('lc_requisition_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[75] || (_cache[75] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_requisition_apply_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[76] || (_cache[76] = $event => (exportSubList('lc_requisition_apply_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_requisition_apply_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[77] || (_cache[77] = rows => onSubSelectionChange('lc_requisition_apply_ympjdf', rows))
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
                      label: "要货单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_requisition_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_requisition_apply_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "apply_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(cellText("lc_requisition_apply_ympjdf", "apply_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "门店名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "store_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "要货数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "total_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "需求日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "require_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "apply_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_requisition_apply_ympjdf", "approve_status", "select", row)), 1)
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
                        (modelPerms['lc_requisition_apply_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_requisition_apply_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_requisition_apply_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_requisition_apply_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_requisition_apply_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_requisition_apply_ympjdf', row.id, () => loadSubList('lc_requisition_apply_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[235] || (_cache[235] = [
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
                  [_directive_loading, subState['lc_requisition_apply_ympjdf']?.loading]
                ]),
                ((subState['lc_requisition_apply_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_requisition_apply_ympjdf'].total,
                      "current-page": subState['lc_requisition_apply_ympjdf'].page,
                      "onUpdate:currentPage": _cache[78] || (_cache[78] = $event => ((subState['lc_requisition_apply_ympjdf'].page) = $event)),
                      "page-size": subState['lc_requisition_apply_ympjdf'].pageSize,
                      onCurrentChange: _cache[79] || (_cache[79] = () => loadSubList('lc_requisition_apply_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_requisition_apply_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_58, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_59, [
                  createElementVNode("div", _hoisted_60, [
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_work_task_ympjdf'].query['task_no'],
                        "onUpdate:modelValue": _cache[80] || (_cache[80] = $event => ((subState['lc_work_task_ympjdf'].query['task_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入任务单号",
                        onKeyup: _cache[81] || (_cache[81] = withKeys($event => (runSubQuery('lc_work_task_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_work_task_ympjdf'].query['task_type'],
                        "onUpdate:modelValue": _cache[82] || (_cache[82] = $event => ((subState['lc_work_task_ympjdf'].query['task_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择任务类型",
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
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_work_task_ympjdf'].query['task_priority'],
                        "onUpdate:modelValue": _cache[83] || (_cache[83] = $event => ((subState['lc_work_task_ympjdf'].query['task_priority']) = $event)),
                        clearable: "",
                        placeholder: "请选择优先级",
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
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_work_task_ympjdf'].query['receive_user'],
                        "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((subState['lc_work_task_ympjdf'].query['receive_user']) = $event)),
                        clearable: "",
                        placeholder: "请输入领取人",
                        onKeyup: _cache[85] || (_cache[85] = withKeys($event => (runSubQuery('lc_work_task_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_65, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[86] || (_cache[86] = $event => (runSubQuery('lc_work_task_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[87] || (_cache[87] = $event => (resetSubQuery('lc_work_task_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[88] || (_cache[88] = $event => (openAdvancedQuery('lc_work_task_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_work_task_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[89] || (_cache[89] = $event => (openEditor('sub', null, 'lc_work_task_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_task_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_work_task_ympjdf'),
                          onClick: _cache[90] || (_cache[90] = $event => (editSelected('lc_work_task_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_task_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_work_task_ympjdf'),
                          onClick: _cache[91] || (_cache[91] = $event => (removeSelected('lc_work_task_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_task_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_work_task_ympjdf'),
                          onClick: _cache[92] || (_cache[92] = $event => (viewSelected('lc_work_task_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_task_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[93] || (_cache[93] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_task_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[94] || (_cache[94] = $event => (exportSubList('lc_work_task_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_work_task_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[95] || (_cache[95] = rows => onSubSelectionChange('lc_work_task_ympjdf', rows))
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
                      label: "任务单号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_work_task_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_work_task_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_work_task_ympjdf", "task_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_66, toDisplayString(cellText("lc_work_task_ympjdf", "task_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "任务类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_task_ympjdf", "task_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "领取人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_task_ympjdf", "receive_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "计划完成时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_task_ympjdf", "plan_finish_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "任务状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_task_ympjdf", "task_status", "select", row)), 1)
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
                        (modelPerms['lc_work_task_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_work_task_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_work_task_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_work_task_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_work_task_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_work_task_ympjdf', row.id, () => loadSubList('lc_work_task_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[247] || (_cache[247] = [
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
                  [_directive_loading, subState['lc_work_task_ympjdf']?.loading]
                ]),
                ((subState['lc_work_task_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_work_task_ympjdf'].total,
                      "current-page": subState['lc_work_task_ympjdf'].page,
                      "onUpdate:currentPage": _cache[96] || (_cache[96] = $event => ((subState['lc_work_task_ympjdf'].page) = $event)),
                      "page-size": subState['lc_work_task_ympjdf'].pageSize,
                      onCurrentChange: _cache[97] || (_cache[97] = () => loadSubList('lc_work_task_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_work_task_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_67, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_68, [
                  createElementVNode("div", _hoisted_69, [
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_work_record_ympjdf'].query['record_no'],
                        "onUpdate:modelValue": _cache[98] || (_cache[98] = $event => ((subState['lc_work_record_ympjdf'].query['record_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入记录编号",
                        onKeyup: _cache[99] || (_cache[99] = withKeys($event => (runSubQuery('lc_work_record_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_work_record_ympjdf'].query['finish_time'],
                        "onUpdate:modelValue": _cache[100] || (_cache[100] = $event => ((subState['lc_work_record_ympjdf'].query['finish_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择完成时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_72, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[101] || (_cache[101] = $event => (runSubQuery('lc_work_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[102] || (_cache[102] = $event => (resetSubQuery('lc_work_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[103] || (_cache[103] = $event => (openAdvancedQuery('lc_work_record_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_work_record_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[104] || (_cache[104] = $event => (openEditor('sub', null, 'lc_work_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_record_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_work_record_ympjdf'),
                          onClick: _cache[105] || (_cache[105] = $event => (editSelected('lc_work_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_record_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_work_record_ympjdf'),
                          onClick: _cache[106] || (_cache[106] = $event => (removeSelected('lc_work_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_record_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_work_record_ympjdf'),
                          onClick: _cache[107] || (_cache[107] = $event => (viewSelected('lc_work_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_record_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[108] || (_cache[108] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_work_record_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[109] || (_cache[109] = $event => (exportSubList('lc_work_record_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_work_record_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[110] || (_cache[110] = rows => onSubSelectionChange('lc_work_record_ympjdf', rows))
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
                      label: "记录编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_work_record_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_work_record_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_work_record_ympjdf", "record_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_73, toDisplayString(cellText("lc_work_record_ympjdf", "record_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "领取时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_record_ympjdf", "receive_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "完成数量",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_record_ympjdf", "finish_qty", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "耗时分钟",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_work_record_ympjdf", "cost_minutes", "number", row)), 1)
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
                        (modelPerms['lc_work_record_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_work_record_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_work_record_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_work_record_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_work_record_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_work_record_ympjdf', row.id, () => loadSubList('lc_work_record_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[259] || (_cache[259] = [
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
                  [_directive_loading, subState['lc_work_record_ympjdf']?.loading]
                ]),
                ((subState['lc_work_record_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_work_record_ympjdf'].total,
                      "current-page": subState['lc_work_record_ympjdf'].page,
                      "onUpdate:currentPage": _cache[111] || (_cache[111] = $event => ((subState['lc_work_record_ympjdf'].page) = $event)),
                      "page-size": subState['lc_work_record_ympjdf'].pageSize,
                      onCurrentChange: _cache[112] || (_cache[112] = () => loadSubList('lc_work_record_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_work_record_ympjdf']
        ]),
        withDirectives(createElementVNode("div", _hoisted_74, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_75, [
                  createElementVNode("div", _hoisted_76, [
                    createElementVNode("div", _hoisted_77, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_stock_query_log_ympjdf'].query['query_no'],
                        "onUpdate:modelValue": _cache[113] || (_cache[113] = $event => ((subState['lc_stock_query_log_ympjdf'].query['query_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入查阅编号",
                        onKeyup: _cache[114] || (_cache[114] = withKeys($event => (runSubQuery('lc_stock_query_log_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_stock_query_log_ympjdf'].query['query_scope'],
                        "onUpdate:modelValue": _cache[115] || (_cache[115] = $event => ((subState['lc_stock_query_log_ympjdf'].query['query_scope']) = $event)),
                        clearable: "",
                        placeholder: "请输入查阅范围",
                        onKeyup: _cache[116] || (_cache[116] = withKeys($event => (runSubQuery('lc_stock_query_log_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_stock_query_log_ympjdf'].query['sku_code'],
                        "onUpdate:modelValue": _cache[117] || (_cache[117] = $event => ((subState['lc_stock_query_log_ympjdf'].query['sku_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入查阅SKU",
                        onKeyup: _cache[118] || (_cache[118] = withKeys($event => (runSubQuery('lc_stock_query_log_ympjdf')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_80, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[119] || (_cache[119] = $event => (runSubQuery('lc_stock_query_log_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[120] || (_cache[120] = $event => (resetSubQuery('lc_stock_query_log_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[121] || (_cache[121] = $event => (openAdvancedQuery('lc_stock_query_log_ympjdf')))
                    }, {
                      default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[122] || (_cache[122] = $event => (openEditor('sub', null, 'lc_stock_query_log_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_stock_query_log_ympjdf'),
                          onClick: _cache[123] || (_cache[123] = $event => (editSelected('lc_stock_query_log_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_stock_query_log_ympjdf'),
                          onClick: _cache[124] || (_cache[124] = $event => (removeSelected('lc_stock_query_log_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_stock_query_log_ympjdf'),
                          onClick: _cache[125] || (_cache[125] = $event => (viewSelected('lc_stock_query_log_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[126] || (_cache[126] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_stock_query_log_ympjdf']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[127] || (_cache[127] = $event => (exportSubList('lc_stock_query_log_ympjdf')))
                        }, {
                          default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_stock_query_log_ympjdf']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[128] || (_cache[128] = rows => onSubSelectionChange('lc_stock_query_log_ympjdf', rows))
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
                      label: "查阅编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_stock_query_log_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_stock_query_log_ympjdf', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "query_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(cellText("lc_stock_query_log_ympjdf", "query_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "查阅范围",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "query_scope", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "查阅SKU",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "sku_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "查阅人",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "query_user", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "查阅时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "query_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "结果条数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_stock_query_log_ympjdf", "result_count", "number", row)), 1)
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
                        (modelPerms['lc_stock_query_log_ympjdf']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_stock_query_log_ympjdf', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_stock_query_log_ympjdf']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_stock_query_log_ympjdf', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_stock_query_log_ympjdf']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_stock_query_log_ympjdf', row.id, () => loadSubList('lc_stock_query_log_ympjdf')))
                            }, {
                              default: withCtx(() => [...(_cache[271] || (_cache[271] = [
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
                  [_directive_loading, subState['lc_stock_query_log_ympjdf']?.loading]
                ]),
                ((subState['lc_stock_query_log_ympjdf']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_stock_query_log_ympjdf'].total,
                      "current-page": subState['lc_stock_query_log_ympjdf'].page,
                      "onUpdate:currentPage": _cache[129] || (_cache[129] = $event => ((subState['lc_stock_query_log_ympjdf'].page) = $event)),
                      "page-size": subState['lc_stock_query_log_ympjdf'].pageSize,
                      onCurrentChange: _cache[130] || (_cache[130] = () => loadSubList('lc_stock_query_log_ympjdf'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_stock_query_log_ympjdf']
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
      "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_capacity_alloc_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_82, [
              createElementVNode("div", _hoisted_83, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_no'],
                  "onUpdate:modelValue": _cache[131] || (_cache[131] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入分配单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_84, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_capacity'],
                  "onUpdate:modelValue": _cache[132] || (_cache[132] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_capacity']) = $event)),
                  clearable: "",
                  placeholder: "请输入分配库容"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_85, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_capacity_alloc_ympjdf'].query['expire_date'],
                  "onUpdate:modelValue": _cache[133] || (_cache[133] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['expire_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择失效日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_86, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_capacity_alloc_ympjdf'].query['alloc_status'],
                  "onUpdate:modelValue": _cache[134] || (_cache[134] = $event => ((subState['lc_capacity_alloc_ympjdf'].query['alloc_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择分配状态",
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
              createElementVNode("div", _hoisted_87, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[135] || (_cache[135] = $event => {runSubQuery('lc_capacity_alloc_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[136] || (_cache[136] = $event => (resetSubQuery('lc_capacity_alloc_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_inbound_apply_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_88, [
              createElementVNode("div", _hoisted_89, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_inbound_apply_ympjdf'].query['apply_no'],
                  "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_inbound_apply_ympjdf'].query['apply_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入委托单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_90, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_inbound_apply_ympjdf'].query['plan_arrive_time'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_inbound_apply_ympjdf'].query['plan_arrive_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择预约到货时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_91, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_inbound_apply_ympjdf'].query['approve_status'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_inbound_apply_ympjdf'].query['approve_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择审批状态",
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
              createElementVNode("div", _hoisted_92, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_inbound_apply_ympjdf'].query['inbound_no'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_inbound_apply_ympjdf'].query['inbound_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入转单入库单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_93, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[141] || (_cache[141] = $event => {runSubQuery('lc_inbound_apply_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[142] || (_cache[142] = $event => (resetSubQuery('lc_inbound_apply_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_outbound_apply_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_94, [
              createElementVNode("div", _hoisted_95, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_apply_ympjdf'].query['apply_no'],
                  "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((subState['lc_outbound_apply_ympjdf'].query['apply_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入申请单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_96, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_apply_ympjdf'].query['pickup_type'],
                  "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_outbound_apply_ympjdf'].query['pickup_type']) = $event)),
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
              createElementVNode("div", _hoisted_97, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_outbound_apply_ympjdf'].query['plan_pick_time'],
                  "onUpdate:modelValue": _cache[145] || (_cache[145] = $event => ((subState['lc_outbound_apply_ympjdf'].query['plan_pick_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择预计提货时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_outbound_apply_ympjdf'].query['approve_status'],
                  "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_outbound_apply_ympjdf'].query['approve_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择审批状态",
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
              createElementVNode("div", _hoisted_99, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_outbound_apply_ympjdf'].query['outbound_no'],
                  "onUpdate:modelValue": _cache[147] || (_cache[147] = $event => ((subState['lc_outbound_apply_ympjdf'].query['outbound_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入转单出库单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_100, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[148] || (_cache[148] = $event => {runSubQuery('lc_outbound_apply_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[149] || (_cache[149] = $event => (resetSubQuery('lc_outbound_apply_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_requisition_apply_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_101, [
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_requisition_apply_ympjdf'].query['apply_no'],
                  "onUpdate:modelValue": _cache[150] || (_cache[150] = $event => ((subState['lc_requisition_apply_ympjdf'].query['apply_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入要货单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_103, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_requisition_apply_ympjdf'].query['store_name'],
                  "onUpdate:modelValue": _cache[151] || (_cache[151] = $event => ((subState['lc_requisition_apply_ympjdf'].query['store_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入门店名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_104, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_requisition_apply_ympjdf'].query['require_date'],
                  "onUpdate:modelValue": _cache[152] || (_cache[152] = $event => ((subState['lc_requisition_apply_ympjdf'].query['require_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择需求日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_requisition_apply_ympjdf'].query['approve_status'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_requisition_apply_ympjdf'].query['approve_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择审批状态",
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
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_requisition_apply_ympjdf'].query['outbound_no'],
                  "onUpdate:modelValue": _cache[154] || (_cache[154] = $event => ((subState['lc_requisition_apply_ympjdf'].query['outbound_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入转单出库单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[155] || (_cache[155] = $event => {runSubQuery('lc_requisition_apply_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[156] || (_cache[156] = $event => (resetSubQuery('lc_requisition_apply_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_work_task_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_108, [
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_work_task_ympjdf'].query['task_no'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_work_task_ympjdf'].query['task_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入任务单号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_work_task_ympjdf'].query['task_type'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_work_task_ympjdf'].query['task_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择任务类型",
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
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_work_task_ympjdf'].query['task_priority'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_work_task_ympjdf'].query['task_priority']) = $event)),
                  clearable: "",
                  placeholder: "请选择优先级",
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
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_work_task_ympjdf'].query['receive_user'],
                  "onUpdate:modelValue": _cache[160] || (_cache[160] = $event => ((subState['lc_work_task_ympjdf'].query['receive_user']) = $event)),
                  clearable: "",
                  placeholder: "请输入领取人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_work_task_ympjdf'].query['task_status'],
                  "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_work_task_ympjdf'].query['task_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择任务状态",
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
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[162] || (_cache[162] = $event => {runSubQuery('lc_work_task_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[163] || (_cache[163] = $event => (resetSubQuery('lc_work_task_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_work_record_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_115, [
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_work_record_ympjdf'].query['record_no'],
                  "onUpdate:modelValue": _cache[164] || (_cache[164] = $event => ((subState['lc_work_record_ympjdf'].query['record_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入记录编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_work_record_ympjdf'].query['finish_time'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_work_record_ympjdf'].query['finish_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择完成时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[166] || (_cache[166] = $event => {runSubQuery('lc_work_record_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[167] || (_cache[167] = $event => (resetSubQuery('lc_work_record_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_stock_query_log_ympjdf')
          ? (openBlock(), createElementBlock("div", _hoisted_119, [
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_stock_query_log_ympjdf'].query['query_no'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_stock_query_log_ympjdf'].query['query_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入查阅编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_stock_query_log_ympjdf'].query['query_scope'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_stock_query_log_ympjdf'].query['query_scope']) = $event)),
                  clearable: "",
                  placeholder: "请输入查阅范围"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_stock_query_log_ympjdf'].query['sku_code'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_stock_query_log_ympjdf'].query['sku_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入查阅SKU"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[171] || (_cache[171] = $event => {runSubQuery('lc_stock_query_log_ympjdf'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[284] || (_cache[284] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[172] || (_cache[172] = $event => (resetSubQuery('lc_stock_query_log_ympjdf')))
                }, {
                  default: withCtx(() => [...(_cache[285] || (_cache[285] = [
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
      "onUpdate:modelValue": _cache[174] || (_cache[174] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-86dd70df"]]);

export { Page, Page as default };
