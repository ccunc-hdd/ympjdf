const { ref, reactive, shallowRef, computed, watch, nextTick, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createVNode, withCtx, Fragment, renderList, createBlock, unref, withKeys, createTextVNode, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};
const X6Lib = window.X6;

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "krc",
  "data-page-archetype": "A15"
};
const _hoisted_2 = { class: "krc-head" };
const _hoisted_3 = { class: "krc-head__intro" };
const _hoisted_4 = { class: "krc-chips" };
const _hoisted_5 = ["title"];
const _hoisted_6 = {
  key: 0,
  class: "krc-chip is-mute"
};
const _hoisted_7 = { class: "krc-chip is-mute" };
const _hoisted_8 = { class: "krc-head__ops" };
const _hoisted_9 = { class: "krc-body" };
const _hoisted_10 = { class: "krc-pool" };
const _hoisted_11 = { class: "krc-pane__head" };
const _hoisted_12 = { class: "krc-pane__count" };
const _hoisted_13 = { class: "krc-pool__filter" };
const _hoisted_14 = { class: "krc-pool__body" };
const _hoisted_15 = {
  key: 0,
  class: "krc-skel"
};
const _hoisted_16 = {
  key: 1,
  class: "krc-state is-error"
};
const _hoisted_17 = { class: "krc-state__sub" };
const _hoisted_18 = {
  key: 2,
  class: "krc-state"
};
const _hoisted_19 = {
  key: 3,
  class: "krc-pool__cards"
};
const _hoisted_20 = ["title", "onMousedown", "onClick"];
const _hoisted_21 = { class: "krc-loc__top" };
const _hoisted_22 = { class: "krc-loc__code" };
const _hoisted_23 = { class: "krc-loc__meta" };
const _hoisted_24 = { class: "krc-loc__foot" };
const _hoisted_25 = {
  key: 0,
  class: "krc-loc__tag"
};
const _hoisted_26 = {
  key: 1,
  class: "krc-loc__tag is-warn"
};
const _hoisted_27 = { class: "krc-pane__foot" };
const _hoisted_28 = { class: "krc-stage" };
const _hoisted_29 = { class: "krc-toolbar" };
const _hoisted_30 = {
  key: 1,
  class: "krc-canvas__mask"
};
const _hoisted_31 = {
  key: 2,
  class: "krc-canvas__mask is-error"
};
const _hoisted_32 = {
  key: 3,
  class: "krc-canvas__empty"
};
const _hoisted_33 = { class: "krc-props" };
const _hoisted_34 = { class: "krc-pane__head" };
const _hoisted_35 = { class: "krc-pane__count" };
const _hoisted_36 = { class: "krc-props__body" };
const _hoisted_37 = {
  key: 0,
  class: "krc-form"
};
const _hoisted_38 = { class: "krc-form__title" };
const _hoisted_39 = { class: "krc-form__row" };
const _hoisted_40 = { class: "krc-form__row" };
const _hoisted_41 = { class: "krc-form__row" };
const _hoisted_42 = { class: "krc-form__row" };
const _hoisted_43 = { class: "krc-form__ops" };
const _hoisted_44 = {
  key: 1,
  class: "krc-form"
};
const _hoisted_45 = { class: "krc-form__title" };
const _hoisted_46 = { class: "krc-form__row" };
const _hoisted_47 = { class: "krc-form__ops" };
const _hoisted_48 = {
  key: 2,
  class: "krc-summary"
};
const _hoisted_49 = { class: "krc-summary__row" };
const _hoisted_50 = { class: "krc-summary__row" };
const _hoisted_51 = { class: "krc-summary__row" };
const _hoisted_52 = { class: "krc-summary__row" };
const _hoisted_53 = { class: "krc-gauge__head" };
const _hoisted_54 = { class: "krc-gauge__bar" };
const _hoisted_55 = { class: "krc-gauge__foot" };
const _hoisted_56 = {
  key: 0,
  class: "krc-gauge__over"
};
const _hoisted_57 = { class: "krc-block" };
const _hoisted_58 = { class: "krc-act" };
const _hoisted_59 = { class: "krc-act__row" };
const _hoisted_60 = { class: "krc-act__ops" };
const _hoisted_61 = { class: "krc-block" };
const _hoisted_62 = {
  key: 0,
  class: "krc-block__empty"
};
const _hoisted_63 = {
  key: 1,
  class: "krc-table"
};
const _hoisted_64 = ["onClick"];
const _hoisted_65 = ["title"];
const _hoisted_66 = {
  key: 2,
  class: "krc-block__pager"
};
const _hoisted_67 = { class: "krc-block" };
const _hoisted_68 = {
  key: 0,
  class: "krc-block__empty"
};
const _hoisted_69 = {
  key: 1,
  class: "krc-table"
};
const _hoisted_70 = ["onClick"];
const _hoisted_71 = { class: "krc-status__item" };
const _hoisted_72 = { class: "krc-status__item" };
const _hoisted_73 = { class: "krc-status__item" };
const _hoisted_74 = { class: "krc-status__item" };
const _hoisted_75 = { class: "krc-status__gauge" };
const _hoisted_76 = { class: "krc-status__bar" };
const _hoisted_77 = { class: "krc-status__cap" };
const _hoisted_78 = {
  key: 0,
  class: "krc-status__alert"
};
const _hoisted_79 = {
  key: 1,
  class: "krc-status__warn"
};
const _hoisted_80 = {
  key: 2,
  class: "krc-status__ok"
};
const _hoisted_81 = { class: "krc-dialog__hint" };
const TABLE = 'lc_capacity_alloc_ympjdf';
const LOC_TABLE = 'lc_location_ympjdf';
const STATUS_EFFECTIVE = '387759914984017920';
const STATUS_CHANGED = '387759915009183744';
const STATUS_STOPPED = '387759915042738176';
const poolSize = 12;
const locSize = 6;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Back, Check, Delete, FullScreen, Refresh, Right, ZoomIn, ZoomOut  } = window.ElementPlusIconsVue || {};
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
  orders: '/api/lc/data-service/kh_kuorong_cz_orders',
  locations: '/api/lc/data-service/kh_kuorong_cz_locations',
  detail: '/api/lc/data-service/kh_kuorong_cz_detail',
  allocLocs: '/api/lc/data-service/kh_kuorong_cz_alloc_locs',
  zoneStat: '/api/lc/data-service/kh_kuorong_cz_zone_stat'
};
const FALLBACK = {
  alloc: {
    '387759914942074880': '待生效',
    '387759914984017920': '已生效',
    '387759915009183744': '已变更',
    '387759915042738176': '已终止'
  },
  attr: {
    '387647723047882752': '常温',
    '387647723102408704': '冷藏',
    '387647723156934656': '冷冻',
    '387647723207266304': '危化'
  }
};
const LANE = { x0: 20, gap: 210, width: 196, y0: 20, height: 470, top: 44 };

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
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
function pad(x) { return String(x).padStart(2, '0') }
function nowStamp() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function statusLabel(id, fallback) {
  return FALLBACK.alloc[String(id || '')] || fallback || '—'
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const d = res.data;
  const rows = Array.isArray(d) ? d : (d && Array.isArray(d.rows) ? d.rows : []);
  const total = d && d.total !== undefined ? Number(d.total) : rows.length;
  return { rows: rows, total: total }
}
function mainPayload(extra) {
  const base = {
    alloc_no: detail.alloc_no,
    alloc_capacity: capacityLimit.value,
    effect_date: detail.effect_date,
    alloc_status: detail.status_id,
    owner_rel: detail.owner_id ? [String(detail.owner_id)] : [],
    location_rel: relIds.value.map(String)
  };
  return Object.assign(base, extra || {})
}
async function saveData(id, body) {
  const res = await request({ url: '/lowCode/data/' + TABLE + '/' + id, method: 'put', data: body });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '写库失败')
  return res
}
async function bindLocations(id, relateIds) {
  const res = await request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: TABLE, mainId: id, fieldName: 'location_rel',
      relateTable: LOC_TABLE, relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系写入失败')
  return res
}
async function unbindLocations(id, relateIds) {
  const res = await request({
    url: '/lowCode/data/relations/unbind',
    method: 'post',
    data: {
      mainTable: TABLE, mainId: id, fieldName: 'location_rel',
      relateTable: LOC_TABLE, relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系解除失败')
  return res
}

const appId = currentAppId();
const orders = ref([]);
const statusOptions = Object.keys(FALLBACK.alloc).map((k) => ({ value: k, label: FALLBACK.alloc[k] }));
const attrOptions = Object.keys(FALLBACK.attr).map((k) => ({ value: k, label: FALLBACK.attr[k] }));
const allocId = ref('');
const orderStatus = ref('');
const orderKeyword = ref('');

const detail = reactive({
  id: '', alloc_no: '', owner_name: '', owner_id: '', status_id: '', status_name: '', alloc_capacity: 0,
  change_desc: '', graph_json: '', effect_date: '', expire_date: '', rel_cnt: 0, rel_capacity: 0
});
const relationCount = ref(0);
const relIds = ref([]);
const saveTime = ref('');

const poolRows = ref([]);
const poolTotal = ref(0);
const poolPage = ref(1);
const poolZone = ref('');
const poolAttr = ref('');
const poolKeyword = ref('');

const zoneRows = ref([]);

const nodes = ref([]);
const selectedIds = ref([]);
const edit = reactive({ capacity: 0, attrId: '' });
const batchAttr = ref('');
const locPage = ref(1);
const change = reactive({ capacity: 0, desc: '' });
const saving = ref(false);
const changing = ref(false);
const terminating = ref(false);
const dirty = ref(false);
const load = reactive({ orders: false, detail: false, pool: false, zone: false });
const err = reactive({ orders: '', detail: '', pool: '', zone: '' });

const canvasWrap = ref(null);
const canvasEl = ref(null);
const graph = shallowRef(null);
const dnd = shallowRef(null);
const canUndo = ref(false);
const canRedo = ref(false);
const marquee = ref(null);
const savedFlash = ref(false);

const dlg = reactive({ visible: false, title: '', path: '', id: '', mode: 'view', code: '' });

let snapshots = [];
let snapIndex = -1;
let rendering = false;
let ro = null;
let seqDetail = 0;
let suppressClick = false;

const currentAlloc = computed(() =>
  orders.value.find((o) => String(o.id) === String(allocId.value)) || null);
const capacityLimit = computed(() => num(detail.alloc_capacity));
const totalCapacity = computed(() => nodes.value.reduce((s, n) => s + num(n.capacity), 0));
const overflow = computed(() => Math.max(0, totalCapacity.value - capacityLimit.value));
const overLimit = computed(() => capacityLimit.value > 0 && overflow.value > 0);
const gaugeWidth = computed(() => {
  if (capacityLimit.value <= 0) return '0%'
  return Math.min(100, Math.round((totalCapacity.value / capacityLimit.value) * 100)) + '%'
});
const fillRateText = computed(() => {
  if (capacityLimit.value <= 0) return '上限未设置，占用率 —'
  const rate = Math.round((totalCapacity.value / capacityLimit.value) * 1000) / 10;
  return '占用率 ' + rate + '%'
});
const statusTone = computed(() => {
  const id = String(detail.status_id || '');
  if (id === STATUS_EFFECTIVE) return 'ok'
  if (id === STATUS_CHANGED) return 'blue'
  if (id === STATUS_STOPPED) return 'bad'
  return 'warn'
});
const canSave = computed(() => !!detail.id && !!graph.value && !saving.value && !overLimit.value);
const pendingAdd = computed(() => {
  const cur = new Set(relIds.value.map(String));
  return nodes.value.filter((n) => !cur.has(String(n.locationId))).length
});
const pendingRemove = computed(() => {
  const cur = new Set(nodes.value.map((n) => String(n.locationId)));
  return relIds.value.filter((id) => !cur.has(String(id))).length
});
const selOne = computed(() => {
  if (selectedIds.value.length !== 1) return null
  return nodes.value.find((n) => n.id === selectedIds.value[0]) || null
});
const pagedNodes = computed(() => {
  const start = (locPage.value - 1) * locSize;
  return nodes.value.slice(start, start + locSize)
});

watch(selectedIds, () => {
  if (selOne.value) {
    edit.capacity = num(selOne.value.capacity);
    edit.attrId = selOne.value.attrId || '';
  }
  batchAttr.value = '';
});

/* ---------- X6 画布 ---------- */
async function resolveX6() {
  for (let i = 0; i < 60; i += 1) {
    const lib = window.__HC_X6__ || window.X6;
    if (lib && lib.Graph) return lib
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return X6Lib
}
function laneX(index) { return LANE.x0 + index * LANE.gap }
function zoneIndex(zone) {
  const list = ['A区', 'B区', 'C区', 'D区'];
  const i = list.indexOf(String(zone || ''));
  return i < 0 ? 0 : i
}
function zoneList() {
  const set = []
  ;['A区', 'B区', 'C区', 'D区'].forEach((z) => set.push(z));
  zoneRows.value.forEach((z) => { if (z.zone && set.indexOf(z.zone) < 0) set.push(z.zone); });
  return set
}
function nodeSize(capacity) {
  const cap = Math.max(1, num(capacity));
  return { width: Math.round(84 + cap * 0.62), height: Math.round(40 + cap * 0.2) }
}
function fillByAttr(attrId) {
  if (attrId === '387647723102408704') return '#E7F7F0'
  if (attrId === '387647723156934656') return '#EAF0FB'
  if (attrId === '387647723207266304') return '#FFF3E6'
  return '#EAF3FF'
}
function strokeByAttr(attrId) {
  if (attrId === '387647723102408704') return '#2E9E5B'
  if (attrId === '387647723156934656') return '#7FB6E8'
  if (attrId === '387647723207266304') return '#D98A1F'
  return '#1B5FA8'
}
function labelOf(d) {
  return String(d.code || '库位') + '\n' + fmt(d.capacity) + ' m³'
}
function applyLook(node) {
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  const size = nodeSize(d.capacity);
  const now = node.size();
  if (now.width !== size.width || now.height !== size.height) node.resize(size.width, size.height);
  const over = overNodeIds.value.indexOf(node.id) >= 0;
  const selected = selectedIds.value.indexOf(node.id) >= 0;
  node.attr('body/fill', fillByAttr(d.attrId));
  node.attr('body/stroke', over ? '#C24B4B' : (selected ? '#0B2A52' : strokeByAttr(d.attrId)));
  node.attr('body/strokeWidth', over ? 2.4 : (selected ? 3 : 1.4));
  node.attr('label/text', labelOf(d));
  node.attr('label/fill', over ? '#C24B4B' : '#06122A');
}
const overNodeIds = computed(() => {
  const limit = capacityLimit.value;
  if (limit <= 0) return []
  const list = nodes.value.slice().sort((a, b) => a.seq - b.seq);
  const out = [];
  let acc = 0;
  list.forEach((n) => {
    acc += num(n.capacity);
    if (acc > limit) out.push(n.id);
  });
  return out
});
function refreshLooks() {
  if (!graph.value) return
  graph.value.getNodes().forEach((n) => applyLook(n));
}
function drawLanes() {
  if (!graph.value) return
  console.info('[krc] drawLanes zones=' + zoneList().join(','));
  zoneList().forEach((zone, i) => {
    const x = laneX(i);
    graph.value.addNode({
      id: 'lane-' + i,
      shape: 'rect',
      x: x,
      y: LANE.y0,
      width: LANE.width,
      height: LANE.height,
      zIndex: 0,
      movable: false,
      selectable: false,
      attrs: {
        body: {
          fill: '#F7FAFF', stroke: '#DCE7F5', strokeWidth: 1, strokeDasharray: '5 4',
          rx: 10, ry: 10
        },
        label: {
          text: zone, refX: 12, refY: 16, textAnchor: 'start',
          fontSize: 13, fontWeight: 600, fill: '#5B6B82'
        }
      },
      data: { kind: 'lane', zone: zone }
    });
  });
}
function createLocationNode(loc, x, y) {
  const size = nodeSize(loc.location_capacity);
  return graph.value.createNode({
    shape: 'rect',
    x: x,
    y: y,
    width: size.width,
    height: size.height,
    attrs: {
      body: {
        fill: fillByAttr(loc.attr_id), stroke: strokeByAttr(loc.attr_id), strokeWidth: 1.4,
        rx: 8, ry: 8
      },
      label: {
        text: loc.location_code + '\n' + fmt(loc.location_capacity) + ' m³',
        fontSize: 12, fontWeight: 600, fill: '#06122A'
      }
    },
    data: {
      kind: 'location',
      locationId: String(loc.id),
      code: loc.location_code,
      name: loc.location_name || '',
      zone: loc.storage_zone || '',
      attrId: loc.attr_id || '',
      attrName: loc.attr_name || '',
      capacity: num(loc.location_capacity),
      locationCapacity: num(loc.location_capacity),
      seq: nextSeq()
    }
  })
}
function nextSeq() {
  const max = nodes.value.reduce((m, n) => Math.max(m, n.seq), 0);
  return max + 1
}
function findNode(id) {
  const g = graph.value;
  if (!g) return null
  if (typeof g.getCellById === 'function') {
    const cell = g.getCellById(id);
    return cell && cell.isNode && cell.isNode() ? cell : null
  }
  if (typeof g.getNodeById === 'function') return g.getNodeById(id)
  return g.getNodes().find((n) => n.id === id) || null
}
function syncNodes() {
  if (!graph.value) return
  const list = graph.value.getNodes()
    .filter((n) => (n.getData() || {}).kind === 'location')
    .map((n) => {
      const d = n.getData() || {};
      return {
        id: n.id,
        locationId: String(d.locationId),
        code: d.code,
        name: d.name,
        zone: d.zone,
        attrId: d.attrId,
        attrName: d.attrName,
        capacity: num(d.capacity),
        locationCapacity: num(d.locationCapacity || d.capacity),
        seq: num(d.seq)
      }
    })
    .sort((a, b) => a.seq - b.seq);
  list.forEach((n) => { n.saved = relIds.value.map(String).indexOf(String(n.locationId)) >= 0; });
  nodes.value = list;
  selectedIds.value = selectedIds.value.filter((id) => list.some((n) => n.id === id));
  if ((locPage.value - 1) * locSize >= list.length) locPage.value = 1;
}
function snapshotCells() {
  if (!graph.value) return []
  return graph.value.toJSON().cells.filter((c) => (c.data || {}).kind !== 'lane')
}
function snapshotNow() {
  return JSON.stringify({ cells: snapshotCells() })
}
function pushSnapshot() {
  if (rendering) return
  const text = snapshotNow();
  if (snapIndex >= 0 && snapshots[snapIndex] === text) return
  snapshots = snapshots.slice(0, snapIndex + 1);
  snapshots.push(text);
  if (snapshots.length > 40) snapshots = snapshots.slice(snapshots.length - 40);
  snapIndex = snapshots.length - 1;
  syncHist();
  markDirty();
}
function syncHist() {
  canUndo.value = snapIndex > 0;
  canRedo.value = snapIndex >= 0 && snapIndex < snapshots.length - 1;
}
function markDirty() {
  if (rendering) return
  dirty.value = true;
}
function renderCells(cells, fit) {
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
  }
  graph.value.getNodes().forEach((n) => {
    const d = n.getData() || {};
    if (d.kind !== 'location') return
    d.capacity = num(d.capacity) || 1;
    d.locationCapacity = num(d.locationCapacity) || d.capacity;
    d.seq = num(d.seq) || nextSeq();
    n.setData(d);
  });
  rendering = false;
  syncNodes();
  refreshLooks();
  if (fit) nextTick(() => fitCanvas());
}
async function initGraph() {
  if (!canvasEl.value) return
  const X6 = await resolveX6();
  if (!X6 || !X6.Graph) {
    err.detail = '画布组件未就绪（X6 未加载），请刷新重试';
    return
  }
  const w = Math.max(520, canvasWrap.value ? canvasWrap.value.clientWidth : 900);
  const h = Math.max(420, canvasWrap.value ? canvasWrap.value.clientHeight : 600);
  graph.value = new X6.Graph({
    container: canvasEl.value,
    width: w,
    height: h,
    background: { color: '#FBFDFF' },
    grid: { visible: true, type: 'dot', size: 14, args: { color: '#DCE7F5', thickness: 1 } },
    panning: { enabled: true, eventTypes: ['rightMouseDown'] },
    mousewheel: { enabled: true, modifiers: ['ctrl', 'meta'], minScale: 0.4, maxScale: 2.2 },
    interacting: { nodeMovable: true, edgeMovable: false },
    connecting: { enabled: false }
  });
  dnd.value = new X6.Dnd({ target: graph.value, scaled: false });
  graph.value.on('node:added', onNodeAdded);
  graph.value.on('node:moved', () => {
    if (rendering) return
    pushSnapshot();
    syncNodes();
  });
  graph.value.on('node:removed', () => {
    if (rendering) return
    pushSnapshot();
    syncNodes();
  });
  graph.value.on('node:click', onNodeClick);
  graph.value.on('node:dblclick', ({ node }) => openLocationFormOf(node));
  graph.value.on('blank:click', () => clearSelection());
  if (typeof ResizeObserver !== 'undefined' && canvasWrap.value) {
    ro = new ResizeObserver(() => {
      if (!graph.value || !canvasWrap.value) return
      graph.value.resize(Math.max(520, canvasWrap.value.clientWidth), Math.max(420, canvasWrap.value.clientHeight));
    });
    ro.observe(canvasWrap.value);
  }
  drawLanes();
  window.__KRC_DBG__ = () => ({ ids: graph.value.getNodes().map((n) => n.id), zones: zoneList() });
  snapshots = [snapshotNow()];
  snapIndex = 0;
  syncHist();
}
function onNodeAdded({ node }) {
  if (rendering) return
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  if (graph.value.getNodes().some((n) => n.id !== node.id &&
    String((n.getData() || {}).locationId) === String(d.locationId))) {
    graph.value.removeNode(node);
    ElMessage.warning('该库位已在画布中，不能重复加入');
    return
  }
  const zones = zoneList();
  const size = node.size();
  const local = node.position();
  let idx = zones.indexOf(String(d.zone || ''));
  if (idx < 0) idx = 0;
  node.setData(d);
  const minX = laneX(idx) + 8;
  const maxX = laneX(idx) + LANE.width - size.width - 8;
  const x = Math.max(minX, Math.min(Math.max(minX, maxX), local.x));
  const minY = LANE.y0 + LANE.top;
  const maxY = LANE.y0 + LANE.height - size.height - 8;
  const y = Math.max(minY, Math.min(Math.max(minY, maxY), local.y));
  node.position(x, y);
  syncNodes();
  refreshLooks();
  selectNode(node.id);
  pushSnapshot();
  ElMessage.success('已放入 ' + d.zone + '：' + d.code);
}
function startDrag(loc, e) {
  if (!graph.value || !dnd.value) return
  if (e && e.button !== 0) return
  if (e && e.target && e.target.closest && e.target.closest('.el-button, button')) return
  if (isOnCanvas(loc.id) || attrBlocked(loc)) return
  e.preventDefault();
  suppressClick = true;
  window.setTimeout(() => { suppressClick = false; }, 400);
  const node = createLocationNode(loc, 0, 0);
  dnd.value.start(node, e);
}
function addByClick(loc) {
  if (!graph.value) return
  if (isOnCanvas(loc.id)) { ElMessage.warning('该库位已在画布中'); return }
  if (attrBlocked(loc)) { ElMessage.warning('存放属性与当前筛选档不符，不能加入'); return }
  const idx = zoneIndex(loc.storage_zone);
  const inZone = graph.value.getNodes().filter((n) => {
    const d = n.getData() || {};
    return d.kind === 'location' && d.zone === (loc.storage_zone || 'A区')
  }).length;
  const x = laneX(idx) + 10;
  const y = LANE.y0 + LANE.top + (inZone % 6) * 62;
  graph.value.addNode(createLocationNode(loc, x, y));
}
function onNodeClick({ node, e }) {
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  const additive = !!(e && (e.ctrlKey || e.metaKey || e.shiftKey));
  if (additive) {
    const set = selectedIds.value.slice();
    const i = set.indexOf(node.id);
    if (i >= 0) set.splice(i, 1);
    else set.push(node.id);
    selectedIds.value = set;
  } else {
    selectedIds.value = [node.id];
  }
  refreshLooks();
}
function openLocationFormOf(node) {
  const d = node.getData() || {};
  if (d.kind !== 'location') return
  openForm(d.locationId, d.code, LOC_TABLE);
}
function selectNode(id) {
  if (!graph.value) return
  selectedIds.value = [id];
  refreshLooks();
}
function clearSelection() {
  selectedIds.value = [];
  batchAttr.value = '';
  refreshLooks();
}
function removeNode(id) {
  if (!graph.value) return
  const node = findNode(id);
  if (!node) return
  graph.value.removeNode(node);
  syncNodes();
  refreshLooks();
  pushSnapshot();
}
function removeSelected() {
  if (!selectedIds.value.length) return
  const ids = selectedIds.value.slice();
  ids.forEach((id) => {
    const n = findNode(id);
    if (n) graph.value.removeNode(n);
  });
  selectedIds.value = [];
  syncNodes();
  refreshLooks();
  pushSnapshot();
}
function clearCanvas() {
  if (!graph.value || !nodes.value.length) return
  ElMessageBox.confirm('清空画布会移除全部库位块（库位档案不动），保存后才写库。', '清空画布', {
    type: 'warning', confirmButtonText: '清空', cancelButtonText: '取消'
  }).then(() => {
    graph.value.getNodes().forEach((n) => {
      if ((n.getData() || {}).kind === 'location') graph.value.removeNode(n);
    });
    selectedIds.value = [];
    syncNodes();
    pushSnapshot();
    ElMessage.success('画布已清空，可点「保存分配」写入空画布');
  }).catch(() => {});
}
function undo() {
  if (snapIndex <= 0) return
  snapIndex -= 1;
  restoreSnapshot();
}
function redo() {
  if (snapIndex >= snapshots.length - 1) return
  snapIndex += 1;
  restoreSnapshot();
}
function restoreSnapshot() {
  const text = snapshots[snapIndex] || '{"cells":[]}';
  let cells = [];
  try { cells = JSON.parse(text).cells || []; } catch (e) { cells = []; }
  rendering = true;
  renderCells(cells, false);
  rendering = false;
  syncNodes();
  refreshLooks();
  syncHist();
  dirty.value = true;
  ElMessage.info('已回退到第 ' + (snapIndex + 1) + ' 步');
}
function fitCanvas() {
  if (graph.value) graph.value.zoomToFit({ padding: 30, maxScale: 1.05 });
}
function zoomIn() {
  if (graph.value) graph.value.zoom(0.1);
}
function zoomOut() {
  if (graph.value) graph.value.zoom(-0.1);
}
function locateOnCanvas(loc) {
  const hit = nodes.value.find((n) => String(n.locationId) === String(loc.id));
  if (!hit) { ElMessage.info('该库位还没加入画布'); return }
  selectedIds.value = [hit.id];
  refreshLooks();
}
function onPoolCardClick(loc) {
  if (suppressClick) return
  locateOnCanvas(loc);
}

/* ---------- 框选 ---------- */
function onCanvasMouseDown(e) {
  if (e.button !== 0) return
  if (e.target && e.target.closest && e.target.closest('.x6-node')) return
  const wrap = canvasWrap.value;
  if (!wrap) return
  const rect = wrap.getBoundingClientRect();
  marquee.value = { x: e.clientX - rect.left, y: e.clientY - rect.top, w: 0, h: 0, sx: e.clientX, sy: e.clientY };
  window.addEventListener('mousemove', onMarqueeMove);
  window.addEventListener('mouseup', onMarqueeUp);
}
function onMarqueeMove(ev) {
  if (!marquee.value) return
  marquee.value.w = ev.clientX - marquee.value.sx;
  marquee.value.h = ev.clientY - marquee.value.sy;
  if (marquee.value.w < 0) {
    marquee.value.x = ev.clientX - (canvasWrap.value ? canvasWrap.value.getBoundingClientRect().left : 0);
    marquee.value.w = -marquee.value.w;
  }
  if (marquee.value.h < 0) {
    marquee.value.y = ev.clientY - (canvasWrap.value ? canvasWrap.value.getBoundingClientRect().top : 0);
    marquee.value.h = -marquee.value.h;
  }
}
function onMarqueeUp(ev) {
  window.removeEventListener('mousemove', onMarqueeMove);
  window.removeEventListener('mouseup', onMarqueeUp);
  const box = marquee.value;
  marquee.value = null;
  if (!box || !graph.value) return
  if (Math.abs(box.w) < 5 && Math.abs(box.h) < 5) {
    clearSelection();
    return
  }
  const a = graph.value.clientToLocal(box.sx, box.sy);
  const b = graph.value.clientToLocal(ev.clientX, ev.clientY);
  const left = Math.min(a.x, b.x);
  const right = Math.max(a.x, b.x);
  const top = Math.min(a.y, b.y);
  const bottom = Math.max(a.y, b.y);
  const hits = graph.value.getNodes().filter((n) => {
    if ((n.getData() || {}).kind !== 'location') return false
    const bb = n.getBBox();
    return bb.x + bb.width >= left && bb.x <= right && bb.y + bb.height >= top && bb.y <= bottom
  }).map((n) => n.id);
  selectedIds.value = hits;
  refreshLooks();
  if (!hits.length) ElMessage.info('框选范围内没有库位块');
}

/* ---------- 属性编辑 ---------- */
function applySingle() {
  if (!selOne.value) return
  const node = findNode(selOne.value.id);
  if (!node) return
  const d = node.getData() || {};
  d.capacity = Math.max(1, num(edit.capacity));
  d.attrId = edit.attrId || '';
  d.attrName = FALLBACK.attr[d.attrId] || '未设置';
  node.setData(d);
  syncNodes();
  refreshLooks();
  pushSnapshot();
  ElMessage.success('已更新 ' + d.code + ' 的分配容量与属性');
}
function applyBatch() {
  if (!batchAttr.value) return
  selectedIds.value.forEach((id) => {
    const node = findNode(id);
    if (!node) return
    const d = node.getData() || {};
    d.attrId = batchAttr.value;
    d.attrName = FALLBACK.attr[batchAttr.value] || '未设置';
    node.setData(d);
  });
  syncNodes();
  refreshLooks();
  pushSnapshot();
  ElMessage.success('已批量更新 ' + selectedIds.value.length + ' 块的存放属性');
}
function removeOne() {
  if (!selOne.value) return
  removeNode(selOne.value.id);
  selectedIds.value = [];
}

/* ---------- 池与筛选 ---------- */
function isOnCanvas(id) {
  return nodes.value.some((n) => String(n.locationId) === String(id))
}
function attrBlocked(loc) {
  return !!poolAttr.value && String(loc.attr_id || '') !== String(poolAttr.value)
}
function poolCardClass(loc) {
  return {
    'is-added': isOnCanvas(loc.id),
    'is-blocked': attrBlocked(loc)
  }
}
function poolTitle(loc) {
  if (isOnCanvas(loc.id)) return '已在画布中：' + loc.location_code
  if (attrBlocked(loc)) return '存放属性与筛选档不符：' + (loc.attr_name || '未设置')
  return '拖入画布或点「加入分配」：' + loc.location_code
}
function clearPoolFilter() {
  poolZone.value = '';
  poolAttr.value = '';
  poolKeyword.value = '';
  reloadPool();
}
function pickZone(zone) {
  poolZone.value = zone;
  poolPage.value = 1;
  reloadPool();
  ElMessage.info('左池已筛选库区：' + zone);
}
function onPoolPage(p) {
  poolPage.value = p;
  reloadPool();
}
function onLocPage(p) {
  locPage.value = p;
}
async function reloadPool() {
  load.pool = true;
  err.pool = '';
  try {
    const res = await callService(API.locations, {
      zone: poolZone.value, attrId: poolAttr.value, kw: poolKeyword.value,
      page: poolPage.value, perPage: poolSize
    });
    poolRows.value = res.rows.map((r) => ({
      id: String(r.id), location_code: r.location_code, location_name: r.location_name,
      storage_zone: r.storage_zone, attr_id: String(r.attr_id || ''),
      attr_name: r.attr_name, location_capacity: num(r.location_capacity)
    }));
    poolTotal.value = res.total;
  } catch (e) {
    err.pool = e.message || '库位池读取失败';
    poolRows.value = [];
  } finally {
    load.pool = false;
  }
}

/* ---------- 单据 ---------- */
async function reloadOrders() {
  load.orders = true;
  err.orders = '';
  try {
    const res = await callService(API.orders, {
      statusId: orderStatus.value, kw: orderKeyword.value, page: 1, perPage: 200
    });
    orders.value = res.rows.map((r) => ({
      id: String(r.id), alloc_no: r.alloc_no, owner_name: r.owner_name,
      status_id: String(r.status_id || ''), status_name: r.status_name,
      alloc_capacity: num(r.alloc_capacity), loc_cnt: num(r.loc_cnt),
      used_capacity: num(r.used_capacity), fill_rate: num(r.fill_rate)
    }));
    if (!orders.value.length) {
      allocId.value = '';
      return
    }
    if (!orders.value.some((o) => String(o.id) === String(allocId.value))) {
      allocId.value = String(orders.value[0].id);
    }
  } catch (e) {
    err.orders = e.message || '分配单读取失败';
    ElMessage.error(err.orders);
  } finally {
    load.orders = false;
  }
}
async function reloadDetail() {
  if (!allocId.value) return
  const seq = ++seqDetail;
  load.detail = true;
  err.detail = '';
  try {
    const res = await callService(API.detail, { allocId: allocId.value });
    if (seq !== seqDetail) return
    const row = res.rows[0];
    if (!row) {
      err.detail = '该分配单不存在或已删除';
      return
    }
    detail.id = String(row.id);
    detail.alloc_no = row.alloc_no || '';
    detail.owner_name = row.owner_name || '';
    detail.owner_id = String(row.owner_id || '');
    detail.status_id = String(row.status_id || '');
    detail.status_name = row.status_name || statusLabel(row.status_id);
    detail.alloc_capacity = num(row.alloc_capacity);
    detail.change_desc = row.change_desc || '';
    detail.graph_json = row.graph_json || '';
    detail.effect_date = row.effect_date || '';
    detail.expire_date = row.expire_date || '';
    detail.rel_cnt = num(row.rel_cnt);
    detail.rel_capacity = num(row.rel_capacity);
    relationCount.value = num(row.rel_cnt);
    change.capacity = num(row.alloc_capacity);
    change.desc = '';
    await loadRelations(seq);
    if (seq !== seqDetail) return
    renderFromDetail(true);
  } catch (e) {
    if (seq !== seqDetail) return
    err.detail = e.message || '分配单读取失败';
  } finally {
    if (seq === seqDetail) load.detail = false;
  }
}
async function loadRelations(seq) {
  const res = await callService(API.allocLocs, { allocId: allocId.value });
  if (seq !== undefined && seq !== seqDetail) return
  relRows.value = res.rows;
  relIds.value = res.rows.map((r) => String(r.id));
  relationCount.value = res.rows.length;
  syncNodes();
}
function parseGraph(text) {
  if (!text) return { cells: [], meta: {} }
  try {
    const obj = JSON.parse(text);
    if (obj && Array.isArray(obj.cells)) return { cells: obj.cells, meta: obj.meta || {} }
    return { cells: [], meta: {} }
  } catch (e) {
    ElMessage.warning('图形数据损坏，已按空画布处理，可清空重排');
    return { cells: [], meta: {} }
  }
}
const relRows = ref([]);
function buildCellsFromRelations() {
  const cells = [];
  relIds.value.forEach((id, i) => {
    const loc = nodes.value.find((n) => String(n.locationId) === String(id));
    if (loc) { cells.push(null); return }
    const row = relRows.value.find((r) => String(r.id) === String(id));
    if (!row) return
    cells.push(makeCell(row, i));
  });
  return cells.filter(Boolean)
}
function makeCell(row, index) {
  const idx = zoneIndex(row.storage_zone);
  const size = nodeSize(row.location_capacity);
  const inZone = index % 6;
  return {
    id: 'loc-' + row.id,
    shape: 'rect',
    x: laneX(idx) + 10,
    y: LANE.y0 + LANE.top + inZone * 62,
    width: size.width,
    height: size.height,
    attrs: {
      body: {
        fill: fillByAttr(row.attr_id), stroke: strokeByAttr(row.attr_id), strokeWidth: 1.4,
        rx: 8, ry: 8
      },
      label: {
        text: row.location_code + '\n' + fmt(row.location_capacity) + ' m³',
        fontSize: 12, fontWeight: 600, fill: '#06122A'
      }
    },
    data: {
      kind: 'location',
      locationId: String(row.id),
      code: row.location_code,
      name: row.location_name || '',
      zone: row.storage_zone || 'A区',
      attrId: String(row.attr_id || ''),
      attrName: row.attr_name || '',
      capacity: num(row.location_capacity),
      locationCapacity: num(row.location_capacity),
      seq: index + 1
    }
  }
}
async function renderFromDetail(fit) {
  const graph = parseGraph(detail.graph_json);
  let cells = graph.cells;
  if (!cells.length) {
    if (!relRows.value.length) {
      const res = await callService(API.allocLocs, { allocId: allocId.value });
      relRows.value = res.rows;
    }
    cells = buildCellsFromRelations();
  }
  await nextTick();
  renderCells(cells, fit);
  dirty.value = false;
  saveTime.value = graph.meta && graph.meta.savedAt ? graph.meta.savedAt : (cells.length ? '来自关系表（未存图）' : '');
  snapshots = [snapshotNow()];
  snapIndex = 0;
  syncHist();
  selectedIds.value = [];
}
async function reloadZones() {
  load.zone = true;
  err.zone = '';
  try {
    const res = await callService(API.zoneStat, { allocId: allocId.value });
    zoneRows.value = res.rows.map((r) => ({
      zone: r.zone, loc_cnt: num(r.loc_cnt), idle_cnt: num(r.idle_cnt),
      idle_capacity: num(r.idle_capacity), mine_cnt: num(r.mine_cnt),
      mine_capacity: num(r.mine_capacity)
    }));
  } catch (e) {
    err.zone = e.message || '库区维度读取失败';
    zoneRows.value = [];
  } finally {
    load.zone = false;
  }
}
async function switchAlloc(id) {
  if (String(id) === String(allocId.value)) return
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('当前画布有未保存改动，切换分配单将丢弃这些改动。', '切换分配单', {
        type: 'warning', confirmButtonText: '切换', cancelButtonText: '取消'
      });
    } catch (e) {
      return
    }
  }
  allocId.value = String(id);
  writeUrl();
  locPage.value = 1;
  await Promise.all([reloadDetail(), reloadZones()]);
  await reloadPool();
}
function writeUrl() {
  try {
    const url = new URL(window.location.href);
    if (allocId.value) url.searchParams.set('allocId', allocId.value);
    else url.searchParams.delete('allocId');
    window.history.replaceState(null, '', url.toString());
  } catch (e) { /* 宿主不支持 history 时忽略 */ }
}
async function refreshAll() {
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('画布有未保存改动，刷新会重新读取库位关系并覆盖画布。', '刷新', {
        type: 'warning', confirmButtonText: '刷新', cancelButtonText: '取消'
      });
    } catch (e) {
      return
    }
  }
  await reloadOrders();
  if (!allocId.value) return
  await Promise.all([reloadDetail(), reloadZones(), reloadPool()]);
}

/* ---------- 保存 ---------- */
function normalizedCells(cells) {
  return cells.map((c) => ({
    id: c.id,
    x: Math.round(num(c.position ? c.position.x : c.x) * 100) / 100,
    y: Math.round(num(c.position ? c.position.y : c.y) * 100) / 100,
    w: Math.round(num(c.size ? c.size.width : c.width) * 100) / 100,
    h: Math.round(num(c.size ? c.size.height : c.height) * 100) / 100,
    loc: String((c.data || {}).locationId || '')
  })).sort((a, b) => (a.loc < b.loc ? -1 : a.loc > b.loc ? 1 : 0))
}
async function saveAlloc() {
  if (!graph.value || !detail.id) return
  if (saving.value) return
  if (overLimit.value) {
    ElMessage.error('已分合计超出上限 ' + fmt(overflow.value) + ' m³，不能保存');
    return
  }
  const blocks = nodes.value.length;
  try {
    await ElMessageBox.confirm(
      '将保存 ' + blocks + ' 个库位块、已分 ' + fmt(totalCapacity.value) + ' / 上限 ' +
      fmt(capacityLimit.value) + ' m³；关系按画布全量对齐（新增 ' + pendingAdd.value +
      ' / 解除 ' + pendingRemove.value + '），并把分配状态置「已生效」。',
      '保存分配', { type: 'info', confirmButtonText: '保存', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  saving.value = true;
  const target = Array.from(new Set(nodes.value.map((n) => String(n.locationId))));
  try {
    const fresh = await callService(API.allocLocs, { allocId: allocId.value });
    const cur = Array.from(new Set(fresh.rows.map((r) => String(r.id))));
    const curSet = new Set(cur);
    const tarSet = new Set(target);
    const added = target.filter((id) => !curSet.has(id));
    const removed = cur.filter((id) => !tarSet.has(id));
    if (added.length) await bindLocations(detail.id, added);
    if (removed.length) await unbindLocations(detail.id, removed);
    const cells = snapshotCells();
    const at = nowStamp();
    const payloadGraph = JSON.stringify({
      cells: cells,
      meta: {
        allocId: String(detail.id),
        allocNo: detail.alloc_no,
        savedAt: at,
        allocCapacity: capacityLimit.value,
        totalCapacity: totalCapacity.value,
        edgeCount: 0
      }
    });
    relIds.value = target;
    await saveData(detail.id, mainPayload({
      alloc_status: STATUS_EFFECTIVE,
      location_rel: target,
      graph_json: payloadGraph
    }));
    saveTime.value = at;
    dirty.value = false;
    savedFlash.value = true;
    window.setTimeout(() => { savedFlash.value = false; }, 1200);
    detail.status_id = STATUS_EFFECTIVE;
    detail.status_name = statusLabel(STATUS_EFFECTIVE);
    relationCount.value = target.length;
    await reloadOrders();
    await reloadZones();
    await verifyReadback(cells);
    if (!added.length && !removed.length) {
      ElMessage.success('关系已与画布一致（0 增 0 减），画布与状态已保存');
    } else {
      ElMessage.success('已保存：关系 +' + added.length + ' / -' + removed.length + '，共 ' + target.length + ' 条');
    }
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '未知错误'));
    await reloadDetail().catch(() => {});
    await reloadZones().catch(() => {});
  } finally {
    saving.value = false;
  }
}
async function verifyReadback(submitted) {
  try {
    const res = await callService(API.detail, { allocId: allocId.value });
    const row = res.rows[0];
    if (!row) return
    const back = parseGraph(row.graph_json).cells;
    const a = JSON.stringify(normalizedCells(submitted));
    const b = JSON.stringify(normalizedCells(back));
    if (a !== b) {
      ElMessage.warning('已保存，但回读与画布不一致，请点「刷新」核对');
    }
  } catch (e) {
    ElMessage.warning('已保存，回读校验失败，请刷新核对');
  }
}

/* ---------- 变更 / 终止 ---------- */
async function submitChange() {
  if (!detail.id || changing.value) return
  const next = Math.max(1, num(change.capacity));
  const before = capacityLimit.value;
  if (next === before && !change.desc.trim()) {
    ElMessage.warning('上限没变且没写说明，无需提交变更');
    return
  }
  try {
    await ElMessageBox.confirm(
      '把分配上限由 ' + fmt(before) + ' 改为 ' + fmt(next) + ' m³（已分 ' + fmt(totalCapacity.value) +
      ' m³），单据状态置「已变更」并写变更说明。', '提交变更',
      { type: 'warning', confirmButtonText: '提交', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  changing.value = true;
  try {
    const desc = '变更：上限 ' + fmt(before) + '→' + fmt(next) + ' m³，已分 ' +
      fmt(totalCapacity.value) + '→' + fmt(totalCapacity.value) + ' m³；说明：' +
      (change.desc.trim() || '按货主申请调整库容上限');
    await saveData(detail.id, mainPayload({
      alloc_capacity: next,
      alloc_status: STATUS_CHANGED,
      change_desc: (detail.change_desc ? detail.change_desc + '；' : '') + desc
    }));
    ElMessage.success('已提交变更：上限 ' + fmt(before) + '→' + fmt(next) + ' m³');
    change.desc = '';
    await reloadOrders();
    await reloadDetail();
    await reloadZones();
    writeUrl();
  } catch (e) {
    ElMessage.error('变更失败：' + (e.message || '未知错误'));
  } finally {
    changing.value = false;
  }
}
async function terminateAlloc() {
  if (!detail.id || terminating.value) return
  try {
    await ElMessageBox.confirm(
      '终止后该单置「已终止」、释放全部 ' + relationCount.value + ' 条库位关系并清空画布，不可撤销。',
      '终止分配', { type: 'error', confirmButtonText: '终止', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  terminating.value = true;
  const target = Array.from(new Set(relIds.value.map(String)));
  try {
    if (target.length) await unbindLocations(detail.id, target);
    const at = nowStamp();
    relIds.value = [];
    await saveData(detail.id, mainPayload({
      alloc_status: STATUS_STOPPED,
      location_rel: [],
      graph_json: JSON.stringify({
        cells: [], meta: { allocId: String(detail.id), savedAt: at, terminated: true, edgeCount: 0 }
      })
    }));
    detail.status_id = STATUS_STOPPED;
    detail.status_name = statusLabel(STATUS_STOPPED);
    relIds.value = [];
    relationCount.value = 0;
    saveTime.value = at;
    if (graph.value) {
      graph.value.getNodes().forEach((n) => {
        if ((n.getData() || {}).kind === 'location') graph.value.removeNode(n);
      });
    }
    selectedIds.value = [];
    syncNodes();
    dirty.value = false;
    snapshots = [snapshotNow()];
    snapIndex = 0;
    syncHist();
    ElMessage.success('已终止分配并释放全部库位关系');
    await reloadOrders();
    await reloadDetail();
    await reloadZones();
  } catch (e) {
    ElMessage.error('终止失败：' + (e.message || '未知错误'));
  } finally {
    terminating.value = false;
  }
}

/* ---------- 模态 ---------- */
function openForm(id, code, table) {
  dlg.title = table === LOC_TABLE ? '库位档案（只读）' : '库容分配单（只读）';
  dlg.path = (appId ? '/app/' + appId : '') + '/dynamic/' + table + '/form';
  dlg.id = String(id);
  dlg.code = code || '';
  dlg.mode = 'view';
  dlg.visible = true;
}
function openLocationForm() {
  if (!selOne.value) return
  openForm(selOne.value.locationId, selOne.value.code, LOC_TABLE);
}
function openAllocForm() {
  if (!detail.id) return
  openForm(detail.id, detail.alloc_no, TABLE);
}
function onDlgClose() {
  dlg.visible = false;
}
function onSwitchMode(mode, id) {
  dlg.mode = mode || 'view';
  if (id) dlg.id = String(id);
}

/* ---------- 生命周期 ---------- */
function isTyping(e) {
  const tag = (e.target && e.target.tagName) || '';
  return /INPUT|TEXTAREA|SELECT/.test(tag) || !!(e.target && e.target.isContentEditable)
}
function onKeydown(e) {
  if (isTyping(e)) return
  const key = String(e.key || '').toLowerCase();
  if ((e.ctrlKey || e.metaKey) && key === 'z') {
    e.preventDefault();
    if (e.shiftKey) redo(); else undo();
  } else if ((e.ctrlKey || e.metaKey) && key === 'y') {
    e.preventDefault();
    redo();
  } else if (e.key === 'Delete' && selectedIds.value.length) {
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

watch([zoneRows, capacityLimit], () => {
  nextTick(() => refreshLooks());
});

onMounted(async () => {
  await waitForAuth();
  await nextTick();
  await initGraph();
  const wanted = new URLSearchParams(window.location.search).get('allocId') || '';
  await reloadOrders();
  if (wanted && orders.value.some((o) => String(o.id) === String(wanted))) {
    allocId.value = String(wanted);
  }
  if (!allocId.value && orders.value.length) allocId.value = String(orders.value[0].id);
  if (allocId.value) {
    writeUrl();
    await Promise.all([reloadDetail(), reloadZones()]);
    await reloadPool();
  }
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('beforeunload', onBeforeUnload);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('beforeunload', onBeforeUnload);
  window.removeEventListener('mousemove', onMarqueeMove);
  window.removeEventListener('mouseup', onMarqueeUp);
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
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[11] || (_cache[11] = createElementVNode("h1", { class: "krc-head__title" }, "库容分配编排", -1)),
        _cache[12] || (_cache[12] = createElementVNode("p", { class: "krc-head__sub" }, " 按分配单把空闲库位块摆进库区画布：左池拖入或「加入分配」，右栏改块属性， 状态区实时校验已分合计与上限；保存按全量目标集合对齐库位关系并把画布写入 graph_json。 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", {
            class: "krc-chip",
            title: currentAlloc.value ? currentAlloc.value.alloc_no : '未选分配单'
          }, toDisplayString(currentAlloc.value ? currentAlloc.value.alloc_no : '未选分配单'), 9, _hoisted_5),
          (currentAlloc.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(currentAlloc.value.owner_name || '未关联货主'), 1))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["krc-chip", 'is-' + statusTone.value])
          }, toDisplayString(detail.status_name || '—'), 3),
          createElementVNode("span", {
            class: normalizeClass(["krc-chip", dirty.value ? 'is-warn' : 'is-ok'])
          }, toDisplayString(dirty.value ? '有未保存改动' : '已保存'), 3),
          createElementVNode("span", _hoisted_7, "上限 " + toDisplayString(fmt(capacityLimit.value)) + " m³ · 已分 " + toDisplayString(fmt(totalCapacity.value)) + " m³", 1)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createVNode(_component_el_select, {
          "model-value": allocId.value,
          class: "krc-field krc-field--alloc",
          size: "small",
          filterable: "",
          placeholder: "选择分配单",
          loading: load.orders,
          onChange: switchAlloc
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (o) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: o.id,
                value: String(o.id),
                label: o.alloc_no + ' · ' + (o.owner_name || '未关联') + ' · ' + o.status_name
              }, null, 8, ["value", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["model-value", "loading"]),
        createVNode(_component_el_select, {
          modelValue: orderStatus.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((orderStatus).value = $event)),
          class: "krc-field",
          size: "small",
          placeholder: "全部状态",
          onChange: reloadOrders
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(statusOptions), (s) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: s.value,
                label: s.label,
                value: s.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_input, {
          modelValue: orderKeyword.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((orderKeyword).value = $event)),
          class: "krc-field",
          size: "small",
          clearable: "",
          placeholder: "单号 / 货主",
          onKeyup: withKeys(reloadOrders, ["enter"]),
          onClear: reloadOrders
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: load.orders,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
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
          onClick: saveAlloc
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode(" 保存分配 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          link: "",
          onClick: openAllocForm
        }, {
          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
            createTextVNode("单据档案", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createElementVNode("aside", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "krc-pane__title" }, "空闲库位池", -1)),
          createElementVNode("span", _hoisted_12, toDisplayString(poolTotal.value) + " 个可分配", 1)
        ]),
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_select, {
            modelValue: poolZone.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((poolZone).value = $event)),
            size: "small",
            placeholder: "全部库区",
            onChange: reloadPool
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部库区",
                value: ""
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList(zoneRows.value, (z) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: z.zone,
                  label: z.zone,
                  value: z.zone
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: poolAttr.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((poolAttr).value = $event)),
            size: "small",
            placeholder: "全部属性",
            onChange: reloadPool
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部属性",
                value: ""
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(attrOptions), (a) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: a.value,
                  label: a.label,
                  value: a.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: poolKeyword.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((poolKeyword).value = $event)),
            size: "small",
            clearable: "",
            placeholder: "库位编码",
            onKeyup: withKeys(reloadPool, ["enter"]),
            onClear: reloadPool
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          (load.pool)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                  return createElementVNode("span", {
                    key: 'sk' + i
                  })
                }), 64))
              ]))
            : (err.pool)
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  _cache[18] || (_cache[18] = createElementVNode("span", { class: "krc-state__main" }, "库位池读取失败", -1)),
                  createElementVNode("span", _hoisted_17, toDisplayString(err.pool), 1),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: reloadPool
                  }, {
                    default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!poolRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[20] || (_cache[20] = createElementVNode("span", { class: "krc-state__main" }, "当前筛选下没有空闲库位", -1)),
                    _cache[21] || (_cache[21] = createElementVNode("span", { class: "krc-state__sub" }, "清掉库区/属性/关键字筛选再试", -1)),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: clearPoolFilter
                    }, {
                      default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_19, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(poolRows.value, (loc) => {
                      return (openBlock(), createElementBlock("div", {
                        key: loc.id,
                        class: normalizeClass(["krc-loc", poolCardClass(loc)]),
                        title: poolTitle(loc),
                        onMousedown: $event => (startDrag(loc, $event)),
                        onClick: $event => (onPoolCardClick(loc))
                      }, [
                        createElementVNode("div", _hoisted_21, [
                          createElementVNode("b", _hoisted_22, toDisplayString(loc.location_code), 1),
                          _cache[22] || (_cache[22] = createElementVNode("i", { class: "krc-loc__dot" }, null, -1))
                        ]),
                        createElementVNode("div", _hoisted_23, toDisplayString(loc.storage_zone || '未分区') + " · " + toDisplayString(loc.attr_name || '未设置') + " · " + toDisplayString(fmt(loc.location_capacity)) + " m³ ", 1),
                        createElementVNode("div", _hoisted_24, [
                          (isOnCanvas(loc.id))
                            ? (openBlock(), createElementBlock("span", _hoisted_25, "已加入"))
                            : (attrBlocked(loc))
                              ? (openBlock(), createElementBlock("span", _hoisted_26, "属性不符"))
                              : (openBlock(), createBlock(_component_el_button, {
                                  key: 2,
                                  link: "",
                                  type: "primary",
                                  size: "small",
                                  onClick: withModifiers($event => (addByClick(loc)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                                    createTextVNode("加入分配", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])),
                          _cache[24] || (_cache[24] = createElementVNode("span", { class: "krc-loc__hint" }, "按住拖入画布", -1))
                        ])
                      ], 42, _hoisted_20))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_27, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": poolSize,
            total: poolTotal.value,
            "current-page": poolPage.value,
            onCurrentChange: onPoolPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("main", _hoisted_28, [
        createElementVNode("div", _hoisted_29, [
          createVNode(_component_el_button_group, null, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(Back),
                disabled: !canUndo.value,
                title: "撤销 Ctrl+Z",
                onClick: undo
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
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
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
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
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("放大", -1)
                ]))]),
                _: 1
              }, 8, ["icon"]),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(ZoomOut),
                onClick: zoomOut
              }, {
                default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                  createTextVNode("缩小", -1)
                ]))]),
                _: 1
              }, 8, ["icon"]),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(FullScreen),
                onClick: fitCanvas
              }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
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
            disabled: !selectedIds.value.length,
            onClick: removeSelected
          }, {
            default: withCtx(() => [...(_cache[30] || (_cache[30] = [
              createTextVNode(" 删除选中 ", -1)
            ]))]),
            _: 1
          }, 8, ["icon", "disabled"]),
          createVNode(_component_el_button, {
            size: "small",
            onClick: clearCanvas
          }, {
            default: withCtx(() => [...(_cache[31] || (_cache[31] = [
              createTextVNode("清空", -1)
            ]))]),
            _: 1
          }),
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "krc-toolbar__hint" }, "拖入建块 · 框选多选 · 本页不含连线（分配语义走库位关系）", -1))
        ]),
        createElementVNode("div", {
          ref_key: "canvasWrap",
          ref: canvasWrap,
          class: "krc-canvas",
          onMousedown: onCanvasMouseDown
        }, [
          createElementVNode("div", {
            ref_key: "canvasEl",
            ref: canvasEl,
            class: "krc-canvas__stage"
          }, null, 512),
          (marquee.value)
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "krc-marquee",
                style: normalizeStyle({ left: marquee.value.x + 'px', top: marquee.value.y + 'px', width: marquee.value.w + 'px', height: marquee.value.h + 'px' })
              }, null, 4))
            : createCommentVNode("", true),
          (load.detail)
            ? (openBlock(), createElementBlock("div", _hoisted_30, "正在读取分配单与画布…"))
            : (err.detail)
              ? (openBlock(), createElementBlock("div", _hoisted_31, [
                  createElementVNode("span", null, toDisplayString(err.detail), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadDetail
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!nodes.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[34] || (_cache[34] = [
                    createElementVNode("span", { class: "krc-canvas__emptyIcon" }, "＋", -1),
                    createElementVNode("b", null, "从左池拖入库位块", -1),
                    createElementVNode("span", null, "投放按库区泳道吸附；块面积随分配容量变化，合计受单据上限约束", -1)
                  ]))]))
                : createCommentVNode("", true)
        ], 544)
      ]),
      createElementVNode("aside", _hoisted_33, [
        createElementVNode("div", _hoisted_34, [
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "krc-pane__title" }, "属性与校验", -1)),
          createElementVNode("span", _hoisted_35, toDisplayString(selectedIds.value.length ? '已选 ' + selectedIds.value.length : '未选中'), 1)
        ]),
        createElementVNode("div", _hoisted_36, [
          (selOne.value)
            ? (openBlock(), createElementBlock("div", _hoisted_37, [
                createElementVNode("div", _hoisted_38, [
                  createTextVNode(toDisplayString(selOne.value.code) + " ", 1),
                  createElementVNode("span", {
                    class: normalizeClass(["krc-tag", { 'is-warn': selOne.value.attrId === '' }])
                  }, toDisplayString(selOne.value.attrName || '未设置'), 3)
                ]),
                createElementVNode("div", _hoisted_39, [
                  _cache[36] || (_cache[36] = createElementVNode("label", null, "库区", -1)),
                  createElementVNode("span", null, toDisplayString(selOne.value.zone || '未分区'), 1)
                ]),
                createElementVNode("div", _hoisted_40, [
                  _cache[37] || (_cache[37] = createElementVNode("label", null, "库位容量", -1)),
                  createElementVNode("span", null, toDisplayString(fmt(selOne.value.locationCapacity)) + " m³", 1)
                ]),
                createElementVNode("div", _hoisted_41, [
                  _cache[38] || (_cache[38] = createElementVNode("label", null, "存放属性", -1)),
                  createVNode(_component_el_select, {
                    modelValue: edit.attrId,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((edit.attrId) = $event)),
                    size: "small",
                    placeholder: "选择属性"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(attrOptions), (a) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: a.value,
                          label: a.label,
                          value: a.value
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_42, [
                  _cache[39] || (_cache[39] = createElementVNode("label", null, "分配容量", -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: edit.capacity,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((edit.capacity) = $event)),
                    min: 1,
                    max: 9999,
                    step: 5,
                    size: "small",
                    "controls-position": "right"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_43, [
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: applySingle
                  }, {
                    default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                      createTextVNode("应用修改", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: removeOne
                  }, {
                    default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                      createTextVNode("移出", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    link: "",
                    onClick: openLocationForm
                  }, {
                    default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                      createTextVNode("查看库位档案", -1)
                    ]))]),
                    _: 1
                  })
                ]),
                _cache[43] || (_cache[43] = createElementVNode("p", { class: "krc-form__hint" }, "只改画布内分配口径（存进 graph_json），不改库位档案容量与占用状态。", -1))
              ]))
            : (selectedIds.value.length > 1)
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  createElementVNode("div", _hoisted_45, "批量修改（" + toDisplayString(selectedIds.value.length) + " 块）", 1),
                  createElementVNode("div", _hoisted_46, [
                    _cache[44] || (_cache[44] = createElementVNode("label", null, "存放属性", -1)),
                    createVNode(_component_el_select, {
                      modelValue: batchAttr.value,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((batchAttr).value = $event)),
                      size: "small",
                      placeholder: "选择属性"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(attrOptions), (a) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: a.value,
                            label: a.label,
                            value: a.value
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      disabled: !batchAttr.value,
                      onClick: applyBatch
                    }, {
                      default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                        createTextVNode("批量应用", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: clearSelection
                    }, {
                      default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                        createTextVNode("取消选择", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _cache[47] || (_cache[47] = createElementVNode("p", { class: "krc-form__hint" }, "多选不可改单块分配容量；取消勾选或按 Esc 清空选区。", -1))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_48, [
                  createElementVNode("div", _hoisted_49, [
                    _cache[48] || (_cache[48] = createElementVNode("span", null, "分配单号", -1)),
                    createElementVNode("b", null, toDisplayString(detail.alloc_no || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_50, [
                    _cache[49] || (_cache[49] = createElementVNode("span", null, "货主", -1)),
                    createElementVNode("b", null, toDisplayString(detail.owner_name || '未关联'), 1)
                  ]),
                  createElementVNode("div", _hoisted_51, [
                    _cache[50] || (_cache[50] = createElementVNode("span", null, "生效 / 失效", -1)),
                    createElementVNode("b", null, toDisplayString(detail.effect_date || '—') + " → " + toDisplayString(detail.expire_date || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_52, [
                    _cache[51] || (_cache[51] = createElementVNode("span", null, "已存库位关系", -1)),
                    createElementVNode("b", null, toDisplayString(relationCount.value) + " 条", 1)
                  ]),
                  _cache[52] || (_cache[52] = createElementVNode("p", { class: "krc-summary__hint" }, "点画布中的库位块可改分配容量与属性；空白处拖框可多选。", -1))
                ])),
          createElementVNode("div", {
            class: normalizeClass(["krc-gauge", { 'is-over': overLimit.value }])
          }, [
            createElementVNode("div", _hoisted_53, [
              _cache[53] || (_cache[53] = createElementVNode("span", null, "已分 / 上限", -1)),
              createElementVNode("b", null, toDisplayString(fmt(totalCapacity.value)) + " / " + toDisplayString(fmt(capacityLimit.value)) + " m³", 1)
            ]),
            createElementVNode("div", _hoisted_54, [
              createElementVNode("span", {
                style: normalizeStyle({ width: gaugeWidth.value })
              }, null, 4)
            ]),
            createElementVNode("div", _hoisted_55, [
              createElementVNode("span", null, toDisplayString(fillRateText.value), 1),
              (overLimit.value)
                ? (openBlock(), createElementBlock("b", _hoisted_56, "超出 " + toDisplayString(fmt(overflow.value)) + " m³", 1))
                : createCommentVNode("", true)
            ])
          ], 2),
          createElementVNode("div", _hoisted_57, [
            _cache[57] || (_cache[57] = createElementVNode("div", { class: "krc-block__head" }, [
              createTextVNode("单据动作 "),
              createElementVNode("span", null, "写 M18")
            ], -1)),
            createElementVNode("div", _hoisted_58, [
              createElementVNode("div", _hoisted_59, [
                _cache[54] || (_cache[54] = createElementVNode("label", null, "新库容上限", -1)),
                createVNode(_component_el_input_number, {
                  modelValue: change.capacity,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((change.capacity) = $event)),
                  min: 1,
                  max: 99999,
                  step: 10,
                  size: "small",
                  "controls-position": "right"
                }, null, 8, ["modelValue"])
              ]),
              createVNode(_component_el_input, {
                modelValue: change.desc,
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((change.desc) = $event)),
                size: "small",
                type: "textarea",
                rows: 2,
                maxlength: "120",
                placeholder: "变更说明（写 change_desc）"
              }, null, 8, ["modelValue"]),
              createElementVNode("div", _hoisted_60, [
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  loading: changing.value,
                  disabled: !detail.id,
                  onClick: submitChange
                }, {
                  default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                    createTextVNode("提交变更", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "danger",
                  plain: "",
                  loading: terminating.value,
                  disabled: !detail.id,
                  onClick: terminateAlloc
                }, {
                  default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                    createTextVNode("终止分配", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ])
          ]),
          createElementVNode("div", _hoisted_61, [
            createElementVNode("div", { class: "krc-block__head" }, [
              _cache[58] || (_cache[58] = createTextVNode("已分库位 ", -1)),
              createElementVNode("span", null, "画布同源 · 每页 " + toDisplayString(locSize) + " 条")
            ]),
            (!nodes.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_62, "还没有分配库位：从左池拖块或点「加入分配」"))
              : (openBlock(), createElementBlock("table", _hoisted_63, [
                  _cache[60] || (_cache[60] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "库位"),
                      createElementVNode("th", null, "库区"),
                      createElementVNode("th", null, "容量"),
                      createElementVNode("th", null, "关系"),
                      createElementVNode("th")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedNodes.value, (n) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: n.id,
                        class: normalizeClass({ 'is-active': selectedIds.value.indexOf(n.id) >= 0 }),
                        onClick: $event => (selectNode(n.id))
                      }, [
                        createElementVNode("td", {
                          title: n.code
                        }, toDisplayString(n.code), 9, _hoisted_65),
                        createElementVNode("td", null, toDisplayString(n.zone || '—'), 1),
                        createElementVNode("td", null, toDisplayString(fmt(n.capacity)), 1),
                        createElementVNode("td", null, [
                          createElementVNode("span", {
                            class: normalizeClass(["krc-tag", n.saved ? 'is-ok' : 'is-warn'])
                          }, toDisplayString(n.saved ? '已存' : '待存'), 3)
                        ]),
                        createElementVNode("td", null, [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "danger",
                            size: "small",
                            onClick: withModifiers($event => (removeNode(n.id)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                              createTextVNode("移出", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 10, _hoisted_64))
                    }), 128))
                  ])
                ])),
            (nodes.value.length > locSize)
              ? (openBlock(), createElementBlock("div", _hoisted_66, [
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "prev, pager, next",
                    "page-size": locSize,
                    total: nodes.value.length,
                    "current-page": locPage.value,
                    onCurrentChange: onLocPage
                  }, null, 8, ["total", "current-page"])
                ]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_67, [
            _cache[63] || (_cache[63] = createElementVNode("div", { class: "krc-block__head" }, [
              createTextVNode("库区维度 "),
              createElementVNode("span", null, "空闲 / 本单已分")
            ], -1)),
            (err.zone)
              ? (openBlock(), createElementBlock("div", _hoisted_68, [
                  createTextVNode(toDisplayString(err.zone) + " ", 1),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: reloadZones
                  }, {
                    default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("table", _hoisted_69, [
                  _cache[62] || (_cache[62] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "库区"),
                      createElementVNode("th", null, "空闲"),
                      createElementVNode("th", null, "空闲容量"),
                      createElementVNode("th", null, "本单")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(zoneRows.value, (z) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: z.zone,
                        onClick: $event => (pickZone(z.zone))
                      }, [
                        createElementVNode("td", null, toDisplayString(z.zone), 1),
                        createElementVNode("td", null, toDisplayString(z.idle_cnt), 1),
                        createElementVNode("td", null, toDisplayString(fmt(z.idle_capacity)), 1),
                        createElementVNode("td", null, toDisplayString(z.mine_cnt), 1)
                      ], 8, _hoisted_70))
                    }), 128))
                  ])
                ]))
          ])
        ])
      ])
    ]),
    createElementVNode("footer", {
      class: normalizeClass(["krc-status", { 'is-ok': savedFlash.value || (!dirty.value && !overLimit.value) }])
    }, [
      createElementVNode("span", _hoisted_71, [
        _cache[64] || (_cache[64] = createTextVNode("节点 ", -1)),
        createElementVNode("b", null, toDisplayString(nodes.value.length), 1)
      ]),
      _cache[70] || (_cache[70] = createElementVNode("span", { class: "krc-status__item" }, [
        createTextVNode("连线 "),
        createElementVNode("b", null, "0")
      ], -1)),
      createElementVNode("span", _hoisted_72, [
        _cache[65] || (_cache[65] = createTextVNode("已存关系 ", -1)),
        createElementVNode("b", null, toDisplayString(relationCount.value), 1),
        _cache[66] || (_cache[66] = createTextVNode(" 条", -1))
      ]),
      createElementVNode("span", _hoisted_73, [
        _cache[67] || (_cache[67] = createTextVNode("待保存 ", -1)),
        createElementVNode("b", null, "+" + toDisplayString(pendingAdd.value), 1),
        _cache[68] || (_cache[68] = createTextVNode(" / ", -1)),
        createElementVNode("b", null, "-" + toDisplayString(pendingRemove.value), 1)
      ]),
      createElementVNode("span", _hoisted_74, [
        _cache[69] || (_cache[69] = createTextVNode("保存时间 ", -1)),
        createElementVNode("b", null, toDisplayString(saveTime.value || '未保存'), 1)
      ]),
      createElementVNode("div", _hoisted_75, [
        createElementVNode("div", _hoisted_76, [
          createElementVNode("span", {
            style: normalizeStyle({ width: gaugeWidth.value })
          }, null, 4)
        ]),
        createElementVNode("span", _hoisted_77, "上限 " + toDisplayString(fmt(capacityLimit.value)) + " m³ · 已分 " + toDisplayString(fmt(totalCapacity.value)) + " m³", 1)
      ]),
      (overLimit.value)
        ? (openBlock(), createElementBlock("span", _hoisted_78, "超出 " + toDisplayString(fmt(overflow.value)) + " m³，保存已禁用", 1))
        : (dirty.value)
          ? (openBlock(), createElementBlock("span", _hoisted_79, "有未保存改动"))
          : (openBlock(), createElementBlock("span", _hoisted_80, "画布已与库位关系一致"))
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: dlg.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((dlg.visible) = $event)),
      title: dlg.title,
      width: "80%",
      top: "5vh",
      "destroy-on-close": "",
      "append-to-body": "",
      class: "krc-dialog",
      onClose: onDlgClose
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_81, "只读查看生成页 · " + toDisplayString(dlg.code), 1),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-10b1529c"]]);

export { Page, Page as default };
