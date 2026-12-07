const { reactive, ref, computed, shallowRef, watch, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createVNode, withCtx, Fragment, renderList, createBlock, unref, createTextVNode, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};
const X6Lib = window.X6;

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kwc",
  "data-page-archetype": "A15"
};
const _hoisted_2 = { class: "kwc-head" };
const _hoisted_3 = { class: "kwc-head__intro" };
const _hoisted_4 = { class: "kwc-chips" };
const _hoisted_5 = { class: "kwc-chip" };
const _hoisted_6 = {
  key: 0,
  class: "kwc-chip"
};
const _hoisted_7 = { class: "kwc-chip is-mute" };
const _hoisted_8 = { class: "kwc-head__ops" };
const _hoisted_9 = { class: "kwc-body" };
const _hoisted_10 = { class: "kwc-side kwc-side--left" };
const _hoisted_11 = { class: "kwc-side__head" };
const _hoisted_12 = { class: "kwc-side__count" };
const _hoisted_13 = { class: "kwc-side__body" };
const _hoisted_14 = {
  key: 0,
  class: "kwc-skel"
};
const _hoisted_15 = {
  key: 1,
  class: "kwc-state is-error"
};
const _hoisted_16 = {
  key: 2,
  class: "kwc-state"
};
const _hoisted_17 = {
  key: 3,
  class: "kwc-cards"
};
const _hoisted_18 = ["title", "onMousedown", "onKeydown", "onClick"];
const _hoisted_19 = { class: "kwc-card__top" };
const _hoisted_20 = { class: "kwc-card__code" };
const _hoisted_21 = { class: "kwc-card__meta" };
const _hoisted_22 = { class: "kwc-side__foot" };
const _hoisted_23 = { class: "kwc-center" };
const _hoisted_24 = { class: "kwc-toolbar" };
const _hoisted_25 = {
  key: 0,
  class: "kwc-canvas__mask"
};
const _hoisted_26 = {
  key: 1,
  class: "kwc-canvas__mask is-error"
};
const _hoisted_27 = {
  key: 2,
  class: "kwc-canvas__empty"
};
const _hoisted_28 = { class: "kwc-side kwc-side--right" };
const _hoisted_29 = { class: "kwc-side__head" };
const _hoisted_30 = { class: "kwc-side__count" };
const _hoisted_31 = { class: "kwc-side__body" };
const _hoisted_32 = {
  key: 0,
  class: "kwc-form"
};
const _hoisted_33 = { class: "kwc-form__title" };
const _hoisted_34 = { class: "kwc-form__row" };
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "kwc-form__row" };
const _hoisted_37 = { class: "kwc-form__row" };
const _hoisted_38 = { class: "kwc-form__row" };
const _hoisted_39 = { class: "kwc-form__row" };
const _hoisted_40 = { class: "kwc-form__ops" };
const _hoisted_41 = {
  key: 1,
  class: "kwc-form"
};
const _hoisted_42 = { class: "kwc-form__title" };
const _hoisted_43 = { class: "kwc-form__row" };
const _hoisted_44 = { class: "kwc-form__ops" };
const _hoisted_45 = { class: "kwc-selList" };
const _hoisted_46 = { key: 0 };
const _hoisted_47 = {
  key: 2,
  class: "kwc-summary"
};
const _hoisted_48 = { class: "kwc-summary__row" };
const _hoisted_49 = { class: "kwc-summary__row" };
const _hoisted_50 = { class: "kwc-summary__row" };
const _hoisted_51 = { class: "kwc-block" };
const _hoisted_52 = { class: "kwc-table" };
const _hoisted_53 = {
  key: 0,
  class: "kwc-empty"
};
const _hoisted_54 = { class: "kwc-block" };
const _hoisted_55 = { class: "kwc-block__head" };
const _hoisted_56 = {
  key: 0,
  class: "kwc-traces"
};
const _hoisted_57 = {
  key: 1,
  class: "kwc-empty"
};
const _hoisted_58 = { class: "kwc-block" };
const _hoisted_59 = { class: "kwc-table kwc-table--list" };
const _hoisted_60 = ["onClick"];
const _hoisted_61 = ["title"];
const _hoisted_62 = { class: "kwc-foot" };
const _hoisted_63 = { class: "kwc-foot__stat" };
const _hoisted_64 = { class: "kwc-foot__stat" };
const _hoisted_65 = { class: "kwc-foot__stat" };
const _hoisted_66 = ["onKeydown"];
const _hoisted_67 = { class: "kwc-cap__label" };
const _hoisted_68 = { class: "kwc-cap__bar" };
const _hoisted_69 = { class: "kwc-cap__label" };
const _hoisted_70 = { class: "kwc-cap__gap" };
const _hoisted_71 = { class: "kwc-dialog__hint" };
const TABLE = 'lc_location_ympjdf';
const IDLE = '387647723697999872';
const OCCUPIED = '387647723744137216';
const RESERVED = '387647723786080256';
const leftSize = 12;
const listSize = 8;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Back, Check, Delete, FullScreen, Refresh, Right, ZoomIn, ZoomOut  } = window.ElementPlusIconsVue || {};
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
  warehouses: '/api/lc/data-service/jc_kuwei_cz_warehouses',
  locations: '/api/lc/data-service/jc_kuwei_cz_location_list',
  zones: '/api/lc/data-service/jc_kuwei_cz_zone_capacity'
};
const FALLBACK = {
  occupy: { [IDLE]: '空闲', [OCCUPIED]: '占用', [RESERVED]: '预留' },
  attr: {
    '387647723047882752': '常温', '387647723102408704': '冷藏',
    '387647723156934656': '冷冻', '387647723207266304': '危化'
  },
  locStatus: { '387647724239065088': '启用', '387647724293591040': '停用', '387647724343922688': '维修' }
};
const LANE = { x0: 20, gap: 238, width: 224, height: 500, y0: 24 };

const metadataStore = useMetadataStore();
const appId = currentAppId();
const dicts = reactive({ occupy: [], attr: [], locStatus: [] });

const warehouses = ref([]);
const warehouseId = ref('');
const keyword = ref('');
const currentWh = computed(() => warehouses.value.find((w) => String(w.id) === String(warehouseId.value)) || null);
const usable = computed(() => num(currentWh.value && currentWh.value.usable_capacity));

const allLocations = ref([]);
const locMap = reactive({});
const zoneRows = ref([]);
const load = reactive({ warehouses: false, locations: false, zones: false });
const err = reactive({ warehouses: '', locations: '', zones: '' });

const nodeCount = ref(0);
const edgeCount = ref(0);
const placedSeq = ref(0);
const selected = ref([]);
const edit = reactive({ capacity: 0, status: '' });
const batchStatus = ref('');
const traces = ref([]);
const loadedTraces = ref([]);
const dirty = ref(false);
const saving = ref(false);
const saveTime = ref('');
const canUndo = ref(false);
const canRedo = ref(false);

const leftPage = ref(1);
const listPage = ref(1);
const canvasWrap = ref(null);
const canvasEl = ref(null);
const graph = shallowRef(null);
const dnd = shallowRef(null);
const history = shallowRef(null);
let snapline = null;
let ro = null;
let rendering = false;
let prevWarehouse = '';

const dlg = reactive({
  visible: false, title: '', path: '', id: '', mode: 'view', code: '', zone: ''
});

const selOne = computed(() => (selected.value.length === 1 ? selected.value[0] : null));

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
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
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
    p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
function operatorName() {
  try {
    const u = window.__HC_STORES__ && window.__HC_STORES__.user;
    return (u && (u.nickName || u.name)) || '当前用户'
  } catch (e) {
    return '当前用户'
  }
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return rowsOf(res.data)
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
function loadDicts() {
  const defs = [
    ['lc_location_ympjdf_occupy_status', 'occupy', FALLBACK.occupy],
    ['lc_location_ympjdf_storage_attr', 'attr', FALLBACK.attr],
    ['lc_location_ympjdf_location_status', 'locStatus', FALLBACK.locStatus]
  ];
  defs.forEach(([type, key, fallback]) => {
    try {
      const got = metadataStore.getCategoryTree(type, appId);
      const apply = (data) => {
        const list = flattenOptions(data, []);
        dicts[key] = list.length ? list : Object.keys(fallback).map((k) => ({ value: k, label: fallback[k] }));
      };
      if (got && typeof got.then === 'function') got.then(apply).catch(() => { dicts[key] = []; });
      else apply(got);
    } catch (e) {
      dicts[key] = [];
    }
    if (!dicts[key].length) dicts[key] = Object.keys(fallback).map((k) => ({ value: k, label: fallback[k] }));
  });
}
function labelOf(list, value, fallback) {
  if (!value) return '—'
  const hit = (list || []).find((o) => String(o.value) === String(value));
  if (hit) return hit.label
  if (fallback && fallback[String(value)]) return fallback[String(value)]
  return String(value)
}
const labelOfOccupy = (v) => labelOf(dicts.occupy, v, FALLBACK.occupy);
const labelOfAttr = (v) => labelOf(dicts.attr, v, FALLBACK.attr);
const statusOptions = computed(() =>
  (dicts.occupy || []).length ? dicts.occupy : Object.keys(FALLBACK.occupy).map((k) => ({ value: k, label: FALLBACK.occupy[k] }))
);

function statusTone(value) {
  if (value === IDLE) return 'idle'
  if (value === OCCUPIED) return 'occupy'
  if (value === RESERVED) return 'reserve'
  return 'mute'
}
function strokeOf(value) {
  if (value === IDLE) return '#2E9E5B'
  if (value === OCCUPIED) return '#1B5FA8'
  if (value === RESERVED) return '#D98A1F'
  return '#5B6B82'
}
function fillOf(value) {
  if (value === IDLE) return '#EDF9F2'
  if (value === OCCUPIED) return '#EAF2FB'
  if (value === RESERVED) return '#FDF5E9'
  return '#F4F7FB'
}
function nodeWidth(cap) {
  return Math.round(150 + Math.min(999, Math.max(1, num(cap))) * 1)
}
function nodeHeight(cap) {
  return Math.round(50 + Math.min(999, Math.max(1, num(cap))) * 0.35)
}
function labelOfNode(d) {
  return (d.code || '库位') + ' · ' + fmt(num(d.capacity)) + 'm³'
}

const liveOf = (id) => {
  const o = locMap[String(id)];
  if (o) return o
  const l = allLocations.value.find((x) => String(x.id) === String(id));
  return { capacity: num(l && l.capacity), status: (l && l.status) || '' }
};
const arranged = computed(() =>
  allLocations.value.reduce((sum, l) => sum + num(liveOf(l.id).capacity), 0)
);
const gap = computed(() => num((usable.value - arranged.value).toFixed(2)));
const overCapacity = computed(() => arranged.value > usable.value + 0.001);
const capPercent = computed(() => (usable.value > 0 ? Math.max(0, Math.min(100, Math.round((arranged.value / usable.value) * 100))) : 0));
const canSave = computed(() => dirty.value && !saving.value && !overCapacity.value);

const filteredUnplaced = computed(() => {
  void placedSeq.value;
  const placed = new Set(graph.value ? graph.value.getNodes()
    .filter((n) => (n.getData() || {}).kind === 'location')
    .map((n) => String((n.getData() || {}).locationId)) : []);
  const kw = keyword.value.trim().toLowerCase();
  return allLocations.value
    .filter((l) => !placed.has(String(l.id)))
    .filter((l) => !kw || String(l.code).toLowerCase().includes(kw) || String(l.zone).toLowerCase().includes(kw))
    .sort((a, b) => String(a.zone).localeCompare(String(b.zone), 'zh') || String(a.code).localeCompare(String(b.code)))
});
const pageSlice = (list, page, size) => list.slice((page - 1) * size, page * size);
const pagedUnplaced = computed(() => {
  const max = Math.max(1, Math.ceil(filteredUnplaced.value.length / leftSize));
  if (leftPage.value > max) leftPage.value = max;
  return pageSlice(filteredUnplaced.value, leftPage.value, leftSize)
});
const sortedLocations = computed(() =>
  allLocations.value.slice().sort((a, b) =>
    String(a.zone).localeCompare(String(b.zone), 'zh') || String(a.code).localeCompare(String(b.code)))
);
const pagedList = computed(() => {
  const max = Math.max(1, Math.ceil(sortedLocations.value.length / listSize));
  if (listPage.value > max) listPage.value = max;
  return pageSlice(sortedLocations.value, listPage.value, listSize)
});

const zoneStats = computed(() => {
  if (!dirty.value && zoneRows.value.length) {
    return zoneRows.value.map((r) => ({
      zone: r.zone, count: num(r.loc_count), capacity: num(r.zone_capacity),
      idle: num(r.idle_count), occupied: num(r.occupied_count),
      reserved: Math.max(0, num(r.loc_count) - num(r.idle_count) - num(r.occupied_count))
    }))
  }
  const groups = {};
  allLocations.value.forEach((l) => {
    const z = l.zone || '未分区';
    const item = groups[z] || (groups[z] = { zone: z, count: 0, capacity: 0, idle: 0, occupied: 0, reserved: 0 });
    const live = liveOf(l.id);
    item.count += 1;
    item.capacity += num(live.capacity);
    if (live.status === IDLE) item.idle += 1;
    else if (live.status === OCCUPIED) item.occupied += 1;
    else if (live.status === RESERVED) item.reserved += 1;
  });
  return Object.keys(groups).sort((a, b) => a.localeCompare(b, 'zh')).map((k) => groups[k])
});

const recentTraces = computed(() => traces.value.slice(-4).reverse());
const valid = computed(() => {
  if (overCapacity.value) return { ok: false, msg: '已排容量超出库房可用库容 ' + fmt(-gap.value) + ' m³，保存已禁用' }
  if (!nodeCount.value && !load.locations) return { ok: true, msg: '画布为空：从左侧拖入库位块开始编排' }
  return { ok: true, msg: '已排 ' + fmt(arranged.value) + ' / 可用 ' + fmt(usable.value) + ' m³ · 差值 ' + fmt(gap.value) + ' m³' }
});

/* ---------- 画布 ---------- */
const portGroups = {
  top: { position: 'top', attrs: { circle: { r: 4, magnet: true, stroke: '#1B5FA8', strokeWidth: 1, fill: '#fff' } } },
  right: { position: 'right', attrs: { circle: { r: 4, magnet: true, stroke: '#1B5FA8', strokeWidth: 1, fill: '#fff' } } },
  bottom: { position: 'bottom', attrs: { circle: { r: 4, magnet: true, stroke: '#1B5FA8', strokeWidth: 1, fill: '#fff' } } },
  left: { position: 'left', attrs: { circle: { r: 4, magnet: true, stroke: '#1B5FA8', strokeWidth: 1, fill: '#fff' } } }
};
const PORT_ITEMS = [{ group: 'top' }, { group: 'right' }, { group: 'bottom' }, { group: 'left' }];

async function resolveX6() {
  for (let i = 0; i < 60; i += 1) {
    const lib = window.__HC_X6__ || window.X6;
    if (lib && lib.Graph) return lib
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return X6Lib
}
async function initGraph() {
  if (!canvasEl.value) return
  const X6 = await resolveX6();
  if (!X6 || !X6.Graph) {
    err.locations = '画布组件未就绪（X6 未加载），请刷新重试';
    return
  }
  const w = Math.max(420, canvasWrap.value ? canvasWrap.value.clientWidth : 900);
  const h = Math.max(420, canvasWrap.value ? canvasWrap.value.clientHeight : 600);
  graph.value = new X6.Graph({
    container: canvasEl.value,
    width: w,
    height: h,
    background: { color: '#FBFDFF' },
    grid: { visible: true, type: 'dot', size: 14, args: { color: '#DCE7F5', thickness: 1 } },
    panning: { enabled: true, eventTypes: ['rightMouseDown'] },
    mousewheel: { enabled: true, modifiers: ['ctrl', 'meta'], minScale: 0.4, maxScale: 2.2 },
    interacting: { nodeMovable: true, edgeMovable: false, vertexMovable: false, arrowheadMovable: false },
    connecting: {
      enabled: true,
      router: 'orth',
      connector: { name: 'rounded', args: { radius: 8 } },
      anchor: 'center',
      connectionPoint: 'boundary',
      allowBlank: false,
      allowLoop: false,
      allowEdge: false,
      snap: { radius: 24 },
      highlight: true,
      createEdge() {
        return graph.value.createEdge({
          shape: 'edge',
          attrs: { line: { stroke: '#1B5FA8', strokeWidth: 2, targetMarker: { name: 'block', width: 10, height: 7 } } }
        })
      }
    }
  });
  history.value = new X6.History({ enabled: true });
  graph.value.use(history.value);
  graph.value.use(new X6.Selection({ enabled: true, multiple: true, rubberband: true, showNodeSelectionBox: true, pointerEvents: 'none' }));
  snapline = new X6.Snapline({ enabled: true });
  graph.value.use(snapline);
  dnd.value = new X6.Dnd({ target: graph.value, scaled: false });

  graph.value.on('node:added', onNodeAdded);
  graph.value.on('node:moved', onGraphChange);
  graph.value.on('node:resized', onGraphChange);
  graph.value.on('edge:connected', onGraphChange);
  graph.value.on('edge:removed', onGraphChange);
  graph.value.on('cell:removed', onGraphChange);
  graph.value.on('node:click', syncSelection);
  graph.value.on('cell:click', syncSelection);
  graph.value.on('blank:click', clearSelection);
  graph.value.on('selection:changed', syncSelection);
  graph.value.on('node:dblclick', ({ node }) => {
    const d = node.getData() || {};
    if (d.kind === 'location') openForm(d);
  });
  graph.value.on('history:undo', syncAfterHistory);
  graph.value.on('history:redo', syncAfterHistory);
  graph.value.on('node:change:size', onGraphChange);

  if (typeof ResizeObserver !== 'undefined' && canvasWrap.value) {
    ro = new ResizeObserver(() => {
      if (!graph.value || !canvasWrap.value) return
      graph.value.resize(Math.max(420, canvasWrap.value.clientWidth), Math.max(420, canvasWrap.value.clientHeight));
    });
    ro.observe(canvasWrap.value);
  }
}

function zoneList() {
  const set = new Set(allLocations.value.map((l) => l.zone).filter(Boolean));
  if (!set.size) ['A区', 'B区', 'C区', 'D区'].forEach((z) => set.add(z));
  return Array.from(set).sort((a, b) => String(a).localeCompare(String(b), 'zh'))
}
function drawLanes() {
  if (!graph.value) return
  zoneList().forEach((zone, i) => {
    graph.value.addNode({
      id: 'lane-' + i,
      shape: 'rect',
      x: LANE.x0 + i * LANE.gap,
      y: LANE.y0,
      width: LANE.width,
      height: LANE.height,
      zIndex: 0,
      attrs: {
        body: { fill: '#F7FAFF', stroke: '#DCE7F5', strokeWidth: 1, strokeDasharray: '5 4', rx: 10, ry: 10 },
        label: { text: zone, refX: 12, refY: 16, textAnchor: 'start', fontSize: 13, fontWeight: 600, fill: '#5B6B82' }
      },
      movable: false,
      selectable: false,
      data: { kind: 'zone', zone: zone }
    });
  });
}
function createLocationNode(loc, x, y) {
  const w = nodeWidth(loc.capacity);
  const h = nodeHeight(loc.capacity);
  return graph.value.createNode({
    shape: 'rect',
    x: x,
    y: y,
    width: w,
    height: h,
    attrs: {
      body: { fill: fillOf(loc.status), stroke: strokeOf(loc.status), strokeWidth: 1.4, rx: 8, ry: 8 },
      label: { text: labelOfNode(loc), fontSize: 12, fontWeight: 600, fill: '#06122A' }
    },
    ports: { groups: portGroups, items: PORT_ITEMS },
    data: {
      kind: 'location', locationId: String(loc.id), code: loc.code, name: loc.name,
      zone: loc.zone, attr: loc.attr, capacity: num(loc.capacity), status: loc.status
    }
  })
}
function labelOfNodeData(d) {
  return (d.code || '库位') + ' · ' + fmt(num(d.capacity)) + 'm³'
}
function applyLook(node) {
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  const w = nodeWidth(d.capacity);
  const h = nodeHeight(d.capacity);
  const size = node.size();
  if (size.width !== w || size.height !== h) node.resize(w, h);
  node.attr('body/fill', fillOf(d.status));
  node.attr('body/stroke', overCapacity.value ? '#C24B4B' : strokeOf(d.status));
  node.attr('body/strokeWidth', overCapacity.value ? 2.2 : 1.4);
  node.attr('label/text', labelOfNodeData(d));
}
function refreshLooks() {
  if (!graph.value) return
  graph.value.getNodes().forEach((n) => applyLook(n));
}
function syncCounts() {
  if (!graph.value) return
  const nodes = graph.value.getNodes().filter((n) => (n.getData() || {}).kind === 'location');
  if (nodeCount.value !== nodes.length) placedSeq.value += 1;
  nodeCount.value = nodes.length;
  edgeCount.value = graph.value.getEdges().length;
  if (history.value) {
    canUndo.value = history.value.canUndo();
    canRedo.value = history.value.canRedo();
  }
}
function syncSelection() {
  if (!graph.value) return
  const raw = graph.value.getSelectedCells();
  const zones = raw.filter((c) => (c.getData() || {}).kind === 'zone');
  if (zones.length) graph.value.unselect(zones);
  const cells = raw.filter((c) =>
    c.isNode && c.isNode() && (c.getData() || {}).kind === 'location');
  selected.value = cells.map((c) => {
    const d = c.getData() || {};
    return {
      id: c.id, locationId: String(d.locationId), code: d.code, name: d.name,
      zone: d.zone, attr: d.attr, capacity: num(d.capacity), status: d.status
    }
  });
  if (selected.value.length === 1) {
    edit.capacity = selected.value[0].capacity;
    edit.status = selected.value[0].status;
  }
  batchStatus.value = '';
}
function markDirty() {
  if (rendering) return
  dirty.value = true;
}
function onGraphChange() {
  markDirty();
  syncCounts();
}
function syncAfterHistory() {
  syncCounts();
  syncSelection();
  dirty.value = true;
}
function onNodeAdded({ node }) {
  if (rendering) return
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  const dup = graph.value.getNodes().some((n) =>
    n.id !== node.id && String((n.getData() || {}).locationId) === String(d.locationId));
  if (dup) {
    graph.value.removeNode(node);
    ElMessage.warning('该库位已在画布中');
    return
  }
  const zones = zoneList();
  let local = node.position();
  try {
    if (dragPoint && graph.value.clientToLocal) local = graph.value.clientToLocal(dragPoint);
  } catch (e) {
    local = node.position();
  }
  const idx = Math.max(0, Math.min(zones.length - 1, Math.round((local.x - LANE.x0) / LANE.gap)));
  const size = node.size();
  const minX = LANE.x0 + idx * LANE.gap + 6;
  const maxX = LANE.x0 + idx * LANE.gap + LANE.width - size.width - 6;
  const laneX = Math.max(minX, Math.min(maxX, local.x - size.width / 2));
  const maxY = LANE.y0 + LANE.height - size.height - 8;
  const laneY = Math.max(LANE.y0 + 34, Math.min(maxY, local.y - size.height / 2));
  node.position(laneX, laneY);
  d.zone = zones[idx];
  node.setData(d);
  if (locMap[String(d.locationId)]) locMap[String(d.locationId)].zone = d.zone;
  applyLook(node);
  syncCounts();
  markDirty();
  try { graph.value.select(node); } catch (e) { /* 选区插件不可用时忽略 */ }
  syncSelection();
  ElMessage.success('已放入 ' + d.zone + '：' + d.code);
}
let suppressClick = false;
let dragPoint = null;
function onCardClick(loc) {
  if (suppressClick) return
  locateLocation(loc);
}
function startDrag(loc, e) {
  if (!graph.value || !dnd.value) return
  if (e && e.button !== 0) return
  if (e && e.preventDefault) e.preventDefault();
  suppressClick = true;
  window.setTimeout(() => { suppressClick = false; }, 500);
  dragPoint = { x: e.clientX, y: e.clientY };
  const onMove = (ev) => { dragPoint = { x: ev.clientX, y: ev.clientY }; };
  const onUp = () => {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
    window.setTimeout(() => { dragPoint = null; }, 800);
  };
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
  const node = createLocationNode(loc, 0, 0);
  dnd.value.start(node, e);
}
function renderCanvas(cells) {
  if (!graph.value) return
  rendering = true;
  graph.value.clearCells();
  drawLanes();
  if (Array.isArray(cells) && cells.length) {
    try {
      graph.value.fromJSON({ cells: cells });
    } catch (e) {
      ElMessage.warning('画布数据解析失败，已按空画布处理');
    }
    graph.value.getNodes().forEach((n) => {
      const d = n.getData() || {};
      if (d.kind !== 'location') return
      d.capacity = num(d.capacity);
      d.status = d.status || '';
      n.setData(d);
      if (locMap[String(d.locationId)]) {
        locMap[String(d.locationId)].capacity = d.capacity;
        locMap[String(d.locationId)].status = d.status;
      }
      applyLook(n);
    });
  }
  rendering = false;
  syncCounts();
  syncSelection();
  refreshLooks();
  nextTick(() => fitCanvas());
}
function fitCanvas() {
  if (graph.value) graph.value.zoomToFit({ padding: 30, maxScale: 1.1 });
}
function zoomIn() {
  if (graph.value) graph.value.zoom(0.1);
}
function zoomOut() {
  if (graph.value) graph.value.zoom(-0.1);
}
function undo() {
  if (history.value) history.value.undo();
}
function redo() {
  if (history.value) history.value.redo();
}
function removeSelected() {
  if (!graph.value || !selected.value.length) return
  const ids = new Set(selected.value.map((s) => s.id));
  graph.value.removeCells(graph.value.getNodes().filter((n) => ids.has(n.id)));
  selected.value = [];
  markDirty();
  syncCounts();
}
function clearSelection() {
  if (graph.value) graph.value.resetSelection();
  selected.value = [];
}
function clearCanvas() {
  if (!graph.value || !nodeCount.value) return
  ElMessageBox.confirm('清空画布会删除全部库位块与连线（库位档案仍在），保存后才会落库。', '清空画布', {
    type: 'warning', confirmButtonText: '清空', cancelButtonText: '取消'
  }).then(() => {
    graph.value.clearCells();
    drawLanes();
    selected.value = [];
    markDirty();
    syncCounts();
    ElMessage.success('画布已清空，点保存写入空布局');
  }).catch(() => {});
}

/* ---------- 数据 ---------- */
async function loadWarehouses() {
  load.warehouses = true;
  err.warehouses = '';
  try {
    const rows = await callService(API.warehouses, {});
    warehouses.value = rows.map((r) => ({
      id: String(r.id), warehouse_name: r.warehouse_name, warehouse_code: r.warehouse_code,
      warehouse_type: r.warehouse_type, warehouse_status: r.warehouse_status,
      usable_capacity: num(r.usable_capacity), loc_count: num(r.loc_count),
      arranged_capacity: num(r.arranged_capacity), capacity_gap: num(r.capacity_gap)
    }));
    if (!warehouseId.value && warehouses.value.length) warehouseId.value = String(warehouses.value[0].id);
    prevWarehouse = warehouseId.value;
  } catch (e) {
    err.warehouses = e.message || '库房读取失败';
    ElMessage.error(err.warehouses);
  } finally {
    load.warehouses = false;
  }
}
function parseGraph(text) {
  try {
    const obj = JSON.parse(text);
    if (obj && Array.isArray(obj.cells)) {
      loadedTraces.value = obj.meta && Array.isArray(obj.meta.traces) ? obj.meta.traces : [];
      if (obj.meta && obj.meta.savedAt) saveTime.value = obj.meta.savedAt;
      return obj.cells
    }
    return []
  } catch (e) {
    ElMessage.warning('图形数据损坏，已按空画布处理，可清空重排');
    return []
  }
}
async function loadLocations() {
  if (!warehouseId.value) return
  load.locations = true;
  err.locations = '';
  try {
    const rows = await callService(API.locations, { warehouseId: warehouseId.value });
    allLocations.value = rows.map((r) => ({
      id: String(r.id), code: r.location_code, name: r.location_name,
      zone: r.storage_zone || '', attr: r.storage_attr || '',
      capacity: num(r.location_capacity), status: r.occupy_status || '',
      locStatus: r.location_status || '', graph: r.graph_json || ''
    }));
    Object.keys(locMap).forEach((k) => delete locMap[k]);
    allLocations.value.forEach((l) => { locMap[l.id] = { capacity: l.capacity, status: l.status, zone: l.zone }; });
    saveTime.value = '';
    const withGraph = allLocations.value.find((l) => l.graph && String(l.graph).trim());
    const cells = withGraph ? parseGraph(withGraph.graph) : [];
    await nextTick();
    renderCanvas(cells);
  } catch (e) {
    err.locations = e.message || '库位读取失败';
    ElMessage.error(err.locations);
  } finally {
    load.locations = false;
  }
}
async function loadZones() {
  if (!warehouseId.value) return
  load.zones = true;
  err.zones = '';
  try {
    zoneRows.value = await callService(API.zones, { warehouseId: warehouseId.value });
  } catch (e) {
    err.zones = e.message || '库区合计读取失败';
    zoneRows.value = [];
  } finally {
    load.zones = false;
  }
}
async function switchWarehouse(id) {
  if (String(id) === String(warehouseId.value)) return
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('当前画布有未保存改动，切换库房将丢弃这些改动。', '切换库房', {
        type: 'warning', confirmButtonText: '切换', cancelButtonText: '取消'
      });
    } catch (e) {
      warehouseId.value = prevWarehouse;
      return
    }
  }
  prevWarehouse = String(id);
  warehouseId.value = String(id);
  dirty.value = false;
  saveTime.value = '';
  traces.value = [];
  selected.value = [];
  if (graph.value) {
    rendering = true;
    graph.value.clearCells();
    drawLanes();
    rendering = false;
    syncCounts();
  }
  await nextTick();
  await Promise.all([loadLocations(), loadZones()]);
}
async function reloadAll() {
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('当前画布有未保存改动，刷新将丢弃这些改动。', '刷新', {
        type: 'warning', confirmButtonText: '刷新', cancelButtonText: '取消'
      });
    } catch (e) {
      return
    }
  }
  dirty.value = false;
  saveTime.value = '';
  traces.value = [];
  loadedTraces.value = [];
  await Promise.all([loadWarehouses(), loadLocations(), loadZones()]);
}

/* ---------- 属性 / 批量 ---------- */
function pushTrace(d, field, from, to) {
  traces.value.push({
    locationId: String(d.locationId), code: d.code, field: field,
    from: String(from), to: String(to), operator: operatorName(), at: nowStamp().slice(11)
  });
  if (traces.value.length > 50) traces.value.splice(0, traces.value.length - 50);
}
function fieldLabel(field) {
  return field === 'location_capacity' ? '容量' : field === 'occupy_status' ? '占用状态' : field
}
function applyOne() {
  if (!graph.value || selected.value.length !== 1) return
  const node = graph.value.getNodeById(selected.value[0].id);
  if (!node) return
  const d = node.getData() || {};
  const cap = num(edit.capacity);
  if (cap <= 0) { ElMessage.warning('库位容量需大于 0'); return }
  const oldCap = num(d.capacity);
  const oldStatus = d.status;
  if (oldCap === cap && oldStatus === edit.status) { ElMessage.info('容量与状态没有变化'); return }
  d.capacity = cap;
  d.status = edit.status;
  node.setData(d);
  locMap[String(d.locationId)] = { capacity: cap, status: edit.status, zone: d.zone };
  if (oldCap !== cap) pushTrace(d, 'location_capacity', oldCap, cap);
  if (oldStatus !== edit.status) pushTrace(d, 'occupy_status', labelOfOccupy(oldStatus), labelOfOccupy(edit.status));
  applyLook(node);
  refreshLooks();
  markDirty();
  syncCounts();
  syncSelection();
  ElMessage.success('已应用，点「保存」写入库位表');
}
function applyBatch() {
  if (!graph.value || selected.value.length < 2 || !batchStatus.value) return
  const target = batchStatus.value;
  const nodeIds = new Set(selected.value.map((s) => s.id));
  const nodes = graph.value.getNodes().filter((n) => nodeIds.has(n.id));
  ElMessageBox.confirm(
    '将把 ' + nodes.length + ' 个库位的占用状态改为「' + labelOfOccupy(target) + '」，逐块留痕；保存后写入库位表。',
    '批量修改占用状态',
    { type: 'warning', confirmButtonText: '应用', cancelButtonText: '取消' }
  ).then(() => {
    let changed = 0;
    nodes.forEach((n) => {
      const d = n.getData() || {};
      if (d.status === target) return
      pushTrace(d, 'occupy_status', labelOfOccupy(d.status), labelOfOccupy(target));
      d.status = target;
      n.setData(d);
      locMap[String(d.locationId)] = { capacity: num(d.capacity), status: target, zone: d.zone };
      applyLook(n);
      changed += 1;
    });
    refreshLooks();
    markDirty();
    syncCounts();
    syncSelection();
    ElMessage.success('已批量应用 ' + changed + ' 块，点「保存」写入库位表');
  }).catch(() => {});
}
function locateLocation(loc) {
  if (!graph.value) return
  const node = graph.value.getNodes().find((n) =>
    String((n.getData() || {}).locationId) === String(loc.id));
  if (!node) {
    ElMessage.info('该库位还未排入画布，请从左侧拖入');
    return
  }
  graph.value.resetSelection();
  graph.value.select(node);
  syncSelection();
  try { graph.value.centerCell(node); } catch (e) { fitCanvas(); }
}
function focusOver() {
  if (!graph.value) return
  if (overCapacity.value) {
    const nodes = graph.value.getNodes().filter((n) => (n.getData() || {}).kind === 'location');
    graph.value.resetSelection();
    if (nodes.length) graph.value.select(nodes);
    syncSelection();
    fitCanvas();
    ElMessage.warning('已排容量超出 ' + fmt(-gap.value) + ' m³，已选中全部已排节点');
  } else {
    ElMessage.info('当前还能排 ' + fmt(gap.value) + ' m³');
  }
}
function onLeftPage(p) { leftPage.value = p; }
function onListPage(p) { listPage.value = p; }
function openForm(d) {
  dlg.title = '库位档案 · ' + (d.code || '库位');
  dlg.code = d.code || '';
  dlg.zone = d.zone || '';
  dlg.id = String(d.locationId);
  dlg.path = (appId ? '/app/' + appId : '') + '/dynamic/lc_location_ympjdf/form';
  dlg.mode = 'view';
  dlg.visible = true;
}
function onDlgClose() { dlg.visible = false; }
function onSwitchMode(mode, id) {
  dlg.mode = mode;
  if (id) dlg.id = String(id);
}

/* ---------- 保存 ---------- */
async function verifyReadback(cells) {
  if (!warehouseId.value) return
  try {
    const rows = await callService(API.locations, { warehouseId: warehouseId.value });
    const hit = rows.find((r) => r.graph_json && String(r.graph_json).trim());
    if (!hit) return
    const parsed = JSON.parse(hit.graph_json);
    if (JSON.stringify(parsed.cells || []) !== JSON.stringify(cells)) {
      ElMessage.warning('已保存，但回读与画布不一致，请刷新核对');
    }
  } catch (e) {
    ElMessage.warning('已保存，回读校验失败，请刷新核对');
  }
}
async function save() {
  if (!graph.value || saving.value) return
  if (overCapacity.value) { ElMessage.error('已排容量超出库房可用库容，不能保存'); return }
  if (!dirty.value) { ElMessage.info('画布没有改动'); return }
  const nodes = graph.value.getNodes().filter((n) => (n.getData() || {}).kind === 'location');
  const edges = graph.value.getEdges();
  try {
    await ElMessageBox.confirm(
      '保存 ' + nodes.length + ' 个库位块、' + edges.length + ' 条连线；已排 ' + fmt(arranged.value) +
      ' / 可用 ' + fmt(usable.value) + ' m³。将写入 graph_json，并同批写库位容量与占用状态。',
      '保存编排',
      { type: 'info', confirmButtonText: '保存', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  saving.value = true;
  const at = nowStamp();
  const cells = graph.value.toJSON().cells.filter((c) => !(c.data && c.data.kind === 'zone'));
  const mergedTraces = loadedTraces.value.concat(traces.value).slice(-50);
  const payloadGraph = JSON.stringify({
    cells: cells,
    meta: { warehouseId: warehouseId.value, savedAt: at, traces: mergedTraces }
  });
  let ok = 0;
  let fail = 0;
  for (const loc of allLocations.value) {
    const node = graph.value.getNodes().find((n) =>
      String((n.getData() || {}).locationId) === String(loc.id));
    const body = {
      location_code: loc.code,
      location_name: loc.name,
      storage_zone: loc.zone,
      storage_attr: loc.attr,
      location_status: loc.locStatus,
      location_capacity: num(loc.capacity),
      occupy_status: loc.status,
      graph_json: payloadGraph
    };
    if (node) {
      const d = node.getData() || {};
      body.location_capacity = num(d.capacity);
      body.occupy_status = d.status;
    }
    try {
      const res = await request({ url: '/lowCode/data/' + TABLE + '/' + loc.id, method: 'put', data: body });
      if (res && res.code === 200) ok += 1;
      else fail += 1;
    } catch (e) {
      fail += 1;
    }
  }
  saving.value = false;
  if (fail) {
    ElMessage.error('保存完成 ' + ok + ' 条，失败 ' + fail + ' 条，请重试');
    return
  }
  dirty.value = false;
  saveTime.value = at;
  loadedTraces.value = mergedTraces;
  traces.value = [];
  ElMessage.success('已保存 ' + ok + ' 个库位');
  await verifyReadback(cells);
  loadZones().catch(() => {});
}

/* ---------- 生命周期 ---------- */
function onKeydown(e) {
  const tag = (e.target && e.target.tagName) || '';
  if (/INPUT|TEXTAREA|SELECT/.test(tag)) return
  const key = String(e.key || '').toLowerCase();
  if ((e.ctrlKey || e.metaKey) && key === 'z') {
    e.preventDefault();
    if (e.shiftKey) redo(); else undo();
  } else if ((e.ctrlKey || e.metaKey) && key === 'y') {
    e.preventDefault();
    redo();
  } else if (e.key === 'Delete' && selected.value.length) {
    e.preventDefault();
    removeSelected();
  } else if (e.key === 'Escape') {
    clearSelection();
  }
}
function onBeforeUnload(e) {
  if (!dirty.value) return
  e.preventDefault();
  e.returnValue = '';
}
watch(keyword, () => { leftPage.value = 1; });
watch(warehouseId, () => { listPage.value = 1; });

async function waitForAuth() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const u = window.__HC_STORES__ && window.__HC_STORES__.user;
      if (u && u.token) return true
    } catch (e) { /* 宿主未注入时继续等待 */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  return false
}

onMounted(async () => {
  await waitForAuth();
  await nextTick();
  await initGraph();
  loadDicts();
  await loadWarehouses();
  if (warehouseId.value) await Promise.all([loadLocations(), loadZones()]);
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('beforeunload', onBeforeUnload);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('beforeunload', onBeforeUnload);
  if (ro) { ro.disconnect(); ro = null; }
  if (graph.value) { graph.value.dispose(); graph.value = null; }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_button_group = resolveComponent("el-button-group");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[6] || (_cache[6] = createElementVNode("h1", { class: "kwc-head__title" }, "库位容量编排", -1)),
        _cache[7] || (_cache[7] = createElementVNode("p", { class: "kwc-head__sub" }, " 按库房在画布上摆放库位块：左侧拖入未排库位，中间按库区分区编排、拖端口连线， 右侧逐块调容量与占用状态、框选批量回写；保存把画布写入 graph_json，同批写库位容量/占用状态。 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(currentWh.value ? currentWh.value.warehouse_name : '未选库房'), 1),
          (currentWh.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(currentWh.value.warehouse_code), 1))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["kwc-chip", dirty.value ? 'is-warn' : 'is-ok'])
          }, toDisplayString(dirty.value ? '有未保存改动' : '已保存'), 3),
          createElementVNode("span", _hoisted_7, toDisplayString(nodeCount.value) + " 节点 / " + toDisplayString(edgeCount.value) + " 连线", 1)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createVNode(_component_el_select, {
          "model-value": warehouseId.value,
          size: "small",
          class: "kwc-field kwc-field--wh",
          placeholder: "选择库房",
          loading: load.warehouses,
          onChange: switchWarehouse
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(warehouses.value, (w) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: w.id,
                value: String(w.id),
                label: w.warehouse_name + '（' + w.warehouse_code + '）'
              }, null, 8, ["value", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["model-value", "loading"]),
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
          size: "small",
          class: "kwc-field",
          placeholder: "库位编码 / 库区",
          clearable: ""
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: load.locations,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[8] || (_cache[8] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          icon: unref(Check),
          loading: saving.value,
          disabled: !canSave.value,
          onClick: save
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("保存", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"])
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createElementVNode("aside", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "kwc-side__title" }, "未排库位", -1)),
          createElementVNode("span", _hoisted_12, toDisplayString(filteredUnplaced.value.length) + " 个", 1)
        ]),
        _cache[14] || (_cache[14] = createElementVNode("p", { class: "kwc-side__hint" }, "按住卡片拖入画布 · 投放即归区", -1)),
        createElementVNode("div", _hoisted_13, [
          (load.locations)
            ? (openBlock(), createElementBlock("div", _hoisted_14, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                  return createElementVNode("span", {
                    key: 'sk' + i
                  })
                }), 64))
              ]))
            : (err.locations)
              ? (openBlock(), createElementBlock("div", _hoisted_15, [
                  createElementVNode("span", null, toDisplayString(err.locations), 1),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: loadLocations
                  }, {
                    default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!filteredUnplaced.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_16, [...(_cache[12] || (_cache[12] = [
                    createElementVNode("span", { class: "kwc-state__main" }, "全部库位都已排入画布", -1),
                    createElementVNode("span", { class: "kwc-state__sub" }, "可在画布中框选批量改占用，或点保存落库", -1)
                  ]))]))
                : (openBlock(), createElementBlock("div", _hoisted_17, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedUnplaced.value, (loc) => {
                      return (openBlock(), createElementBlock("div", {
                        key: loc.id,
                        class: normalizeClass(["kwc-card", 'is-' + statusTone(loc.status)]),
                        role: "button",
                        tabindex: "0",
                        title: '拖入画布：' + loc.code,
                        onMousedown: $event => (startDrag(loc, $event)),
                        onKeydown: withKeys(withModifiers($event => (locateLocation(loc)), ["prevent"]), ["enter"]),
                        onClick: $event => (onCardClick(loc))
                      }, [
                        createElementVNode("div", _hoisted_19, [
                          createElementVNode("b", _hoisted_20, toDisplayString(loc.code), 1),
                          _cache[13] || (_cache[13] = createElementVNode("i", { class: "kwc-card__dot" }, null, -1))
                        ]),
                        createElementVNode("div", _hoisted_21, toDisplayString(loc.zone || '未分区') + " · " + toDisplayString(fmt(loc.capacity)) + " m³ · " + toDisplayString(labelOfOccupy(loc.status)), 1)
                      ], 42, _hoisted_18))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": leftSize,
            total: filteredUnplaced.value.length,
            "current-page": leftPage.value,
            onCurrentChange: onLeftPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("main", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          createVNode(_component_el_button_group, null, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(Back),
                disabled: !canUndo.value,
                title: "撤销 Ctrl+Z",
                onClick: undo
              }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("撤销", -1)
                ]))]),
                _: 1
              }, 8, ["icon", "disabled"]),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(Right),
                disabled: !canRedo.value,
                title: "重做 Ctrl+Y",
                onClick: redo
              }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("重做", -1)
                ]))]),
                _: 1
              }, 8, ["icon", "disabled"])
            ]),
            _: 1
          }),
          createVNode(_component_el_button_group, null, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(ZoomIn),
                onClick: zoomIn
              }, {
                default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                  createTextVNode("放大", -1)
                ]))]),
                _: 1
              }, 8, ["icon"]),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(ZoomOut),
                onClick: zoomOut
              }, {
                default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                  createTextVNode("缩小", -1)
                ]))]),
                _: 1
              }, 8, ["icon"]),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(FullScreen),
                onClick: fitCanvas
              }, {
                default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                  createTextVNode("适应", -1)
                ]))]),
                _: 1
              }, 8, ["icon"])
            ]),
            _: 1
          }),
          createVNode(_component_el_button, {
            size: "small",
            icon: unref(Delete),
            disabled: !selected.value.length,
            onClick: removeSelected
          }, {
            default: withCtx(() => [...(_cache[20] || (_cache[20] = [
              createTextVNode("删除选中", -1)
            ]))]),
            _: 1
          }, 8, ["icon", "disabled"]),
          createVNode(_component_el_button, {
            size: "small",
            onClick: clearCanvas
          }, {
            default: withCtx(() => [...(_cache[21] || (_cache[21] = [
              createTextVNode("清空", -1)
            ]))]),
            _: 1
          }),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "kwc-toolbar__hint" }, "拖入建块 · 框选批量 · 拖端口连线 · 双击改名称", -1))
        ]),
        createElementVNode("div", {
          ref_key: "canvasWrap",
          ref: canvasWrap,
          class: "kwc-canvas"
        }, [
          createElementVNode("div", {
            ref_key: "canvasEl",
            ref: canvasEl,
            class: "kwc-canvas__stage"
          }, null, 512),
          (load.locations)
            ? (openBlock(), createElementBlock("div", _hoisted_25, "正在读取库位与画布…"))
            : (err.locations)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createElementVNode("span", null, toDisplayString(err.locations), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadLocations
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!nodeCount.value)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [...(_cache[24] || (_cache[24] = [
                    createElementVNode("span", { class: "kwc-canvas__emptyIcon" }, "＋", -1),
                    createElementVNode("b", null, "从左侧拖入库位块", -1),
                    createElementVNode("span", null, "按库区摆放后可逐块调容量、框选批量改占用", -1)
                  ]))]))
                : createCommentVNode("", true)
        ], 512)
      ]),
      createElementVNode("aside", _hoisted_28, [
        createElementVNode("div", _hoisted_29, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "kwc-side__title" }, "属性与口径", -1)),
          createElementVNode("span", _hoisted_30, toDisplayString(selected.value.length ? '已选 ' + selected.value.length : '未选中'), 1)
        ]),
        createElementVNode("div", _hoisted_31, [
          (selected.value.length === 1)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                createElementVNode("div", _hoisted_33, [
                  createTextVNode(toDisplayString(selOne.value.code) + " ", 1),
                  createElementVNode("span", {
                    class: normalizeClass(["kwc-tag", 'is-' + statusTone(selOne.value.status)])
                  }, toDisplayString(labelOfOccupy(selOne.value.status)), 3)
                ]),
                createElementVNode("div", _hoisted_34, [
                  _cache[26] || (_cache[26] = createElementVNode("label", null, "库位名称", -1)),
                  createElementVNode("span", {
                    title: selOne.value.name
                  }, toDisplayString(selOne.value.name || '—'), 9, _hoisted_35)
                ]),
                createElementVNode("div", _hoisted_36, [
                  _cache[27] || (_cache[27] = createElementVNode("label", null, "所属库区", -1)),
                  createElementVNode("span", null, toDisplayString(selOne.value.zone || '—'), 1)
                ]),
                createElementVNode("div", _hoisted_37, [
                  _cache[28] || (_cache[28] = createElementVNode("label", null, "存放属性", -1)),
                  createElementVNode("span", null, toDisplayString(labelOfAttr(selOne.value.attr)), 1)
                ]),
                createElementVNode("div", _hoisted_38, [
                  _cache[29] || (_cache[29] = createElementVNode("label", null, "库位容量", -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: edit.capacity,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((edit.capacity) = $event)),
                    min: 1,
                    max: 9999,
                    step: 5,
                    size: "small",
                    "controls-position": "right"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_39, [
                  _cache[30] || (_cache[30] = createElementVNode("label", null, "占用状态", -1)),
                  createVNode(_component_el_select, {
                    modelValue: edit.status,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((edit.status) = $event)),
                    size: "small",
                    placeholder: "选择状态"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (o) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: o.value,
                          label: o.label,
                          value: o.value
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_40, [
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: applyOne
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("应用修改", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[3] || (_cache[3] = $event => (openForm(selOne.value)))
                  }, {
                    default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                      createTextVNode("查看档案", -1)
                    ]))]),
                    _: 1
                  })
                ]),
                _cache[33] || (_cache[33] = createElementVNode("p", { class: "kwc-form__hint" }, "应用只改画布与本地口径，点「保存」才写入库位表。", -1))
              ]))
            : (selected.value.length > 1)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [
                  createElementVNode("div", _hoisted_42, "批量修改（" + toDisplayString(selected.value.length) + " 块）", 1),
                  createElementVNode("div", _hoisted_43, [
                    _cache[34] || (_cache[34] = createElementVNode("label", null, "占用状态", -1)),
                    createVNode(_component_el_select, {
                      modelValue: batchStatus.value,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((batchStatus).value = $event)),
                      size: "small",
                      placeholder: "选择状态"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (o) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: o.value,
                            label: o.label,
                            value: o.value
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_44, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      disabled: !batchStatus.value,
                      onClick: applyBatch
                    }, {
                      default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                        createTextVNode("批量应用", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: clearSelection
                    }, {
                      default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                        createTextVNode("取消选择", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  createElementVNode("div", _hoisted_45, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(selected.value.slice(0, 6), (s) => {
                      return (openBlock(), createElementBlock("span", {
                        key: s.id
                      }, toDisplayString(s.code), 1))
                    }), 128)),
                    (selected.value.length > 6)
                      ? (openBlock(), createElementBlock("span", _hoisted_46, "…"))
                      : createCommentVNode("", true)
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_47, [
                  createElementVNode("div", _hoisted_48, [
                    _cache[37] || (_cache[37] = createElementVNode("span", null, "库房可用库容", -1)),
                    createElementVNode("b", null, toDisplayString(fmt(usable.value)) + " m³", 1)
                  ]),
                  createElementVNode("div", _hoisted_49, [
                    _cache[38] || (_cache[38] = createElementVNode("span", null, "已排库位容量", -1)),
                    createElementVNode("b", null, toDisplayString(fmt(arranged.value)) + " m³", 1)
                  ]),
                  createElementVNode("div", _hoisted_50, [
                    _cache[39] || (_cache[39] = createElementVNode("span", null, "剩余可排", -1)),
                    createElementVNode("b", {
                      class: normalizeClass({ 'is-bad': gap.value < 0 })
                    }, toDisplayString(fmt(gap.value)) + " m³", 3)
                  ]),
                  _cache[40] || (_cache[40] = createElementVNode("p", { class: "kwc-summary__hint" }, "选中画布中的库位块，可改容量与占用状态；空白处拖框可多选。", -1))
                ])),
          createElementVNode("div", _hoisted_51, [
            _cache[42] || (_cache[42] = createElementVNode("div", { class: "kwc-block__head" }, [
              createTextVNode("库区合计 "),
              createElementVNode("span", null, "服务口径")
            ], -1)),
            createElementVNode("table", _hoisted_52, [
              _cache[41] || (_cache[41] = createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  createElementVNode("th", null, "库区"),
                  createElementVNode("th", null, "库位"),
                  createElementVNode("th", null, "容量"),
                  createElementVNode("th", null, "空闲/占用/预留")
                ])
              ], -1)),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(zoneStats.value, (z) => {
                  return (openBlock(), createElementBlock("tr", {
                    key: z.zone
                  }, [
                    createElementVNode("td", null, toDisplayString(z.zone), 1),
                    createElementVNode("td", null, toDisplayString(z.count), 1),
                    createElementVNode("td", null, toDisplayString(fmt(z.capacity)), 1),
                    createElementVNode("td", null, toDisplayString(z.idle) + " / " + toDisplayString(z.occupied) + " / " + toDisplayString(z.reserved), 1)
                  ]))
                }), 128))
              ])
            ]),
            (!zoneStats.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_53, "该库房暂无库位"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_54, [
            createElementVNode("div", _hoisted_55, [
              _cache[43] || (_cache[43] = createTextVNode("变更留痕 ", -1)),
              createElementVNode("span", null, "最近 " + toDisplayString(recentTraces.value.length) + " 条", 1)
            ]),
            (recentTraces.value.length)
              ? (openBlock(), createElementBlock("ul", _hoisted_56, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(recentTraces.value, (t, i) => {
                    return (openBlock(), createElementBlock("li", {
                      key: 'tr' + i
                    }, [
                      createElementVNode("b", null, toDisplayString(t.code), 1),
                      createTextVNode(" " + toDisplayString(fieldLabel(t.field)) + "：" + toDisplayString(t.from) + " → " + toDisplayString(t.to) + " ", 1),
                      createElementVNode("span", null, toDisplayString(t.operator) + " · " + toDisplayString(t.at), 1)
                    ]))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("p", _hoisted_57, "本次还没有修改；改容量/状态后逐块留痕"))
          ]),
          createElementVNode("div", _hoisted_58, [
            createElementVNode("div", { class: "kwc-block__head" }, [
              _cache[44] || (_cache[44] = createTextVNode("库位清单 ", -1)),
              createElementVNode("span", null, "每页 " + toDisplayString(listSize) + " 条")
            ]),
            createElementVNode("table", _hoisted_59, [
              _cache[45] || (_cache[45] = createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  createElementVNode("th", null, "编码"),
                  createElementVNode("th", null, "库区"),
                  createElementVNode("th", null, "容量"),
                  createElementVNode("th", null, "状态")
                ])
              ], -1)),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pagedList.value, (l) => {
                  return (openBlock(), createElementBlock("tr", {
                    key: l.id,
                    onClick: $event => (locateLocation(l))
                  }, [
                    createElementVNode("td", {
                      title: l.code
                    }, toDisplayString(l.code), 9, _hoisted_61),
                    createElementVNode("td", null, toDisplayString(l.zone), 1),
                    createElementVNode("td", null, toDisplayString(fmt(liveOf(l.id).capacity)), 1),
                    createElementVNode("td", null, [
                      createElementVNode("span", {
                        class: normalizeClass(["kwc-tag", 'is-' + statusTone(liveOf(l.id).status)])
                      }, toDisplayString(labelOfOccupy(liveOf(l.id).status)), 3)
                    ])
                  ], 8, _hoisted_60))
                }), 128))
              ])
            ]),
            createVNode(_component_el_pagination, {
              small: "",
              layout: "prev, pager, next",
              "page-size": listSize,
              total: allLocations.value.length,
              "current-page": listPage.value,
              onCurrentChange: onListPage
            }, null, 8, ["total", "current-page"])
          ])
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_62, [
      createElementVNode("span", _hoisted_63, [
        createElementVNode("b", null, toDisplayString(nodeCount.value), 1),
        _cache[46] || (_cache[46] = createTextVNode(" 节点", -1))
      ]),
      createElementVNode("span", _hoisted_64, [
        createElementVNode("b", null, toDisplayString(edgeCount.value), 1),
        _cache[47] || (_cache[47] = createTextVNode(" 连线", -1))
      ]),
      createElementVNode("span", _hoisted_65, [
        _cache[48] || (_cache[48] = createTextVNode("上次保存：", -1)),
        createElementVNode("b", null, toDisplayString(saveTime.value || '—'), 1)
      ]),
      createElementVNode("span", {
        class: normalizeClass(["kwc-foot__msg", { 'is-bad': overCapacity.value }])
      }, toDisplayString(valid.value.msg), 3),
      createElementVNode("div", {
        class: normalizeClass(["kwc-cap", { 'is-over': overCapacity.value }]),
        role: "button",
        tabindex: "0",
        title: "点击选中已排节点并适应画布",
        onClick: focusOver,
        onKeydown: withKeys(withModifiers(focusOver, ["prevent"]), ["enter"])
      }, [
        createElementVNode("span", _hoisted_67, "可用 " + toDisplayString(fmt(usable.value)), 1),
        createElementVNode("span", _hoisted_68, [
          createElementVNode("i", {
            style: normalizeStyle({ width: capPercent.value + '%' })
          }, null, 4)
        ]),
        createElementVNode("span", _hoisted_69, "已排 " + toDisplayString(fmt(arranged.value)) + " m³", 1),
        createElementVNode("span", _hoisted_70, "差值 " + toDisplayString(fmt(gap.value)) + " m³", 1)
      ], 42, _hoisted_66)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.visible,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((dlg.visible) = $event)),
      title: dlg.title,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "kwc-dialog",
      onClose: onDlgClose
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_71, "只读查看 · 记录 " + toDisplayString(dlg.id) + " · 容量与占用修改请回画布右侧属性面板", 1),
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "kwc-dialog__desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "库位编码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlg.code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属库区" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(dlg.zone), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (dlg.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: dlg.path,
              mode: dlg.mode,
              id: dlg.id,
              onSuccess: onDlgClose,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9d4dfae8"]]);

export { Page, Page as default };
