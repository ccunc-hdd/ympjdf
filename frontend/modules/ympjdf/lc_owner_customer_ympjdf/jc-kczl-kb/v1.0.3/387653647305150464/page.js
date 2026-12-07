const { reactive, ref, computed, watch, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, Fragment, renderList, normalizeClass, createBlock, resolveDynamicComponent, createTextVNode, createCommentVNode, withDirectives, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kcb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "kcb-head" };
const _hoisted_3 = { class: "kcb-head__meta" };
const _hoisted_4 = { class: "kcb-time" };
const _hoisted_5 = { class: "kcb-kpi" };
const _hoisted_6 = { class: "kpi-cards" };
const _hoisted_7 = { class: "kpi-card__head" };
const _hoisted_8 = { class: "kpi-card__label" };
const _hoisted_9 = { class: "kpi-card__unit" };
const _hoisted_10 = { class: "kpi-card__value" };
const _hoisted_11 = { class: "kpi-card__note" };
const _hoisted_12 = { class: "kpi-card__icon" };
const _hoisted_13 = { class: "filter-bar" };
const _hoisted_14 = { class: "filter-item" };
const _hoisted_15 = { class: "filter-item" };
const _hoisted_16 = { class: "filter-tags" };
const _hoisted_17 = { class: "kcb-block" };
const _hoisted_18 = { class: "blk-head" };
const _hoisted_19 = { class: "blk-hint blk-hint--right" };
const _hoisted_20 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_21 = {
  key: 1,
  class: "rank-wrap"
};
const _hoisted_22 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_23 = { class: "kcb-matrix" };
const _hoisted_24 = { class: "blk" };
const _hoisted_25 = { class: "blk-head" };
const _hoisted_26 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_27 = {
  key: 1,
  class: "heat-wrap"
};
const _hoisted_28 = { class: "heat-zone" };
const _hoisted_29 = ["data-zone", "data-status", "onClick"];
const _hoisted_30 = { class: "heat-num" };
const _hoisted_31 = { class: "heat-cap" };
const _hoisted_32 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_33 = { class: "blk" };
const _hoisted_34 = { class: "blk-head" };
const _hoisted_35 = { class: "blk-hint" };
const _hoisted_36 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_37 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_38 = { class: "kcb-block" };
const _hoisted_39 = { class: "blk-head" };
const _hoisted_40 = { class: "blk-head__right" };
const _hoisted_41 = {
  key: 1,
  class: "blk-state"
};
const _hoisted_42 = { class: "owner-code" };
const _hoisted_43 = { class: "ratio" };
const _hoisted_44 = { class: "ratio__bar" };
const _hoisted_45 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_46 = { class: "kcb-block" };
const _hoisted_47 = { class: "blk-head" };
const _hoisted_48 = { class: "type-wrap" };
const _hoisted_49 = { class: "type-legend" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "type-name" };
const _hoisted_52 = { class: "type-meta" };
const _hoisted_53 = {
  key: 0,
  class: "blk-empty"
};
const _hoisted_54 = { class: "dialog-hint" };
const OCCUPIED = '387647723744137216';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, CircleClose, CircleCheck, Warning, Clock, TrendCharts, DataLine, Odometer, PieChart  } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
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
  metrics: '/api/lc/data-service/jc_capacity_board_metrics',
  rank: '/api/lc/data-service/jc_capacity_board_rank',
  matrix: '/api/lc/data-service/jc_capacity_board_zone_matrix',
  locations: '/api/lc/data-service/jc_capacity_board_locations',
  owners: '/api/lc/data-service/jc_capacity_board_owners'
};

const FALLBACK = {
  occupy: { '387647723697999872': '空闲', '387647723744137216': '占用', '387647723786080256': '预留' },
  attr: { '387647723047882752': '常温', '387647723102408704': '冷藏', '387647723156934656': '冷冻', '387647723207266304': '危化' },
  type: { '387647716920004608': '平库', '387647716982919168': '立体库', '387647717045833728': '冷藏库', '387647717100359680': '恒温库' },
  ownerStatus: { '387647711060561920': '启用', '387647711119282176': '停用' }
};
const TYPE_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8'];

const metadataStore = useMetadataStore();
const dicts = reactive({ occupy: [], attr: [], locStatus: [], type: [], ownerStatus: [] });
const typeColors = ref({});

const filters = reactive({ warehouseType: '', warehouseId: '' });
const metrics = reactive({ wh_count: 0, usable_capacity: 0, used_capacity: 0, loc_count: 0, occupied_count: 0 });
const metricsLoading = ref(false);
const metricsError = ref('');

const rankRows = ref([]);
const rankLoading = ref(false);
const rankError = ref('');
const allRankRows = ref([]);

const matrixRows = ref([]);
const matrixLoading = ref(false);
const matrixError = ref('');

const locations = ref([]);
const locLoading = ref(false);
const locError = ref('');
const locPage = ref(1);

const owners = ref([]);
const ownersLoading = ref(false);
const ownersError = ref('');
const ownerPage = ref(1);
const ownerSort = ref('use_rate');
const exporting = ref(false);

const selection = ref([]);
const dragging = ref(false);
const dragMoved = ref(false);
const anchorCell = ref(null);
const hoverCell = ref(null);
const dataTime = ref('');
const refreshing = ref(false);

const rankEl = ref(null);
const typeEl = ref(null);
let rankChart = null;
let typeChart = null;
let timer = null;
let seq = { metrics: 0, rank: 0, matrix: 0, locations: 0, owners: 0 };

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  try {
    const v = sessionStorage.getItem('App-Id');
    if (v) return v
  } catch (e) {
    /* sessionStorage 不可用时退回路由解析 */
  }
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
}
const appId = currentAppId();

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmt(v, digits) {
  const n = Number(v);
  if (isNaN(n)) return '—'
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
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
    const rawText = node.value;
    // 字典接口返回 { id, label, value: 中文 }：选项值必须取 id（库里存的是 id），
    // 容器节点 value 为空、名称以「分类」结尾，只递归子节点
    if (rawText === null || rawText === undefined || rawText === '' || /分类$/.test(label)) {
      if (children.length) flattenOptions(children, out);
      return
    }
    const idValue = node.id === undefined || node.id === null ? rawText : node.id;
    if (label) out.push({ value: String(idValue), label: label });
    if (children.length) flattenOptions(children, out);
  });
  return out
}
function loadDict(categoryType, key) {
  try {
    const p = metadataStore.getCategoryTree(categoryType, appId);
    if (p && typeof p.then === 'function') {
      p.then((data) => {
        dicts[key] = flattenOptions(data, []);
      }).catch(() => {
        dicts[key] = [];
      });
    } else {
      dicts[key] = flattenOptions(p, []);
    }
  } catch (e) {
    dicts[key] = [];
  }
}
function labelOf(list, value, fallbackMap) {
  if (!value) return '—'
  const hit = (list || []).find((o) => String(o.value) === String(value));
  if (hit) return hit.label
  if (fallbackMap && fallbackMap[String(value)]) return fallbackMap[String(value)]
  return String(value)
}
const labelOfType = (v) => labelOf(dicts.type, v, FALLBACK.type);
const labelOfOccupy = (v) => labelOf(dicts.occupy, v, FALLBACK.occupy);
const labelOfAttr = (v) => labelOf(dicts.attr, v, FALLBACK.attr);
const labelOfOwnerStatus = (v) => labelOf(dicts.ownerStatus, v, FALLBACK.ownerStatus);

const typeOptions = computed(() => {
  const fromDict = (dicts.type || []).length ? dicts.type : Object.keys(FALLBACK.type).map((k) => ({ value: k, label: FALLBACK.type[k] }));
  return fromDict
});
const warehouseOptions = computed(() =>
  allRankRows.value.map((r) => ({ value: String(r.id), label: r.warehouse_name + '（' + r.warehouse_code + '）' }))
);

const statusList = computed(() => {
  const fromDict = (dicts.occupy || []).length
    ? dicts.occupy.map((o) => ({ value: o.value, label: o.label, color: occupyColor(o.value) }))
    : Object.keys(FALLBACK.occupy).map((k) => ({ value: k, label: FALLBACK.occupy[k], color: occupyColor(k) }));
  return fromDict
});
function occupyColor(value) {
  if (String(value) === OCCUPIED) return '#1B5FA8'
  if (String(value) === '387647723786080256') return '#D98A1F'
  return '#2E9E5B'
}
const zoneList = computed(() => {
  const set = [];
  matrixRows.value.forEach((r) => {
    if (r.zone && set.indexOf(r.zone) < 0) set.push(r.zone);
  });
  return set.sort()
});
const heatGridStyle = computed(() => ({
  gridTemplateColumns: '92px repeat(' + Math.max(statusList.value.length, 1) + ', minmax(72px, 1fr))'
}));

function cellOf(zone, status) {
  const hit = matrixRows.value.find((r) => r.zone === zone && String(r.status) === String(status));
  return hit ? { count: num(hit.loc_count), capacity: num(hit.capacity) } : { count: 0, capacity: 0 }
}
function isSelected(zone, status) {
  return selection.value.indexOf(zone + '||' + status) >= 0
}
function cellStyle(zone, status) {
  const cell = cellOf(zone, status);
  const color = occupyColor(status);
  if (!cell.count) return { background: '#F7FAFE', borderColor: '#E3ECF7', color: '#B9C4D4' }
  const ratio = Math.min(0.85, 0.16 + cell.count / 12);
  const picked = isSelected(zone, status);
  return {
    background: hexToRgba(color, picked ? Math.min(0.55, ratio + 0.18) : ratio),
    borderColor: picked ? '#1B5FA8' : hexToRgba(color, 0.35),
    color: picked ? '#0B2A52' : '#06122A'
  }
}
function hexToRgba(hex, alpha) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(2) + ')'
}

const selSummary = computed(() => {
  let count = 0;
  let capacity = 0;
  let used = 0;
  if (!selection.value.length) {
    locations.value.forEach((l) => {
      count += 1;
      capacity += num(l.location_capacity);
      if (String(l.occupy_status) === OCCUPIED) used += num(l.location_capacity);
    });
    return { count: count, capacity: capacity, used: used }
  }
  selection.value.forEach((key) => {
    const parts = key.split('||');
    const cell = cellOf(parts[0], parts[1]);
    count += cell.count;
    capacity += cell.capacity;
    if (parts[1] === OCCUPIED) used += cell.capacity;
  });
  return { count: count, capacity: capacity, used: used }
});

const kpiCards = computed(() => {
  const selMode = selection.value.length > 0;
  const baseRate = num(metrics.usable_capacity) > 0 ? (num(metrics.used_capacity) / num(metrics.usable_capacity)) * 100 : 0;
  const selRate = selSummary.value.capacity > 0 ? (selSummary.value.used / selSummary.value.capacity) * 100 : 0;
  const usedShown = selMode ? selSummary.value.used : num(metrics.used_capacity);
  const usableShown = selMode ? selSummary.value.capacity : num(metrics.usable_capacity);
  const rate = selMode ? selRate : baseRate;
  const note = selMode ? '选区口径 · ' + selSummary.value.count + ' 个库位合计' : '全量口径 · 库位 ' + num(metrics.loc_count) + ' 个';
  return [
    {
      key: 'wh_count',
      label: '库房数',
      unit: '间',
      tone: 'blue',
      value: metricsLoading.value ? '—' : fmt(metrics.wh_count),
      note: '全部库房（含停用/维修中）',
      icon: DataLine
    },
    {
      key: 'usable_capacity',
      label: selMode ? '选区容量' : '可用库容',
      unit: 'm³',
      tone: 'cyan',
      value: metricsLoading.value ? '—' : fmt(usableShown),
      note: note,
      icon: Odometer
    },
    {
      key: 'used_capacity',
      label: '已用库容',
      unit: 'm³',
      tone: 'orange',
      value: metricsLoading.value ? '—' : fmt(usedShown),
      note: selMode ? '选区口径' : '占用库位 ' + num(metrics.occupied_count) + ' 个',
      icon: TrendCharts
    },
    {
      key: 'use_rate',
      label: '整体利用率',
      unit: '%',
      tone: 'green',
      value: metricsLoading.value ? '—' : rate.toFixed(1),
      note: selMode ? '选区占用 ÷ 选区容量' : '已用 ÷ 可用（1 位小数）',
      icon: PieChart
    }
  ]
});

const filteredLocations = computed(() => {
  if (!selection.value.length) return locations.value
  const zones = {};
  const statuses = {};
  selection.value.forEach((key) => {
    const parts = key.split('||');
    zones[parts[0]] = 1;
    statuses[parts[1]] = 1;
  });
  return locations.value.filter((l) => zones[l.storage_zone] === 1 && statuses[String(l.occupy_status)] === 1)
});
const pagedLocations = computed(() => {
  const start = (locPage.value - 1) * 8;
  return filteredLocations.value.slice(start, start + 8)
});
const filteredOwners = computed(() => {
  const list = owners.value.slice();
  if (ownerSort.value === 'capacity_quota') {
    list.sort((a, b) => num(b.capacity_quota) - num(a.capacity_quota));
  } else {
    list.sort((a, b) => num(b.use_rate) - num(a.use_rate) || num(b.capacity_quota) - num(a.capacity_quota));
  }
  return list
});
const pagedOwners = computed(() => {
  const start = (ownerPage.value - 1) * 10;
  return filteredOwners.value.slice(start, start + 10)
});
const ownerUsedAvailable = computed(() => owners.value.some((o) => num(o.used_capacity) > 0));
const hasFilter = computed(() => !!(filters.warehouseType || filters.warehouseId || selection.value.length));

const typeMix = computed(() => {
  const map = {};
  allRankRows.value.forEach((r) => {
    const key = String(r.warehouse_type || '');
    if (!map[key]) map[key] = { value: key, label: labelOfType(key), count: 0, capacity: 0 };
    map[key].count += 1;
    map[key].capacity += num(r.usable_capacity);
  });
  const list = Object.keys(map).map((k) => map[k]);
  const total = list.reduce((s, t) => s + t.capacity, 0);
  list.forEach((t, i) => {
    t.color = TYPE_COLORS[i % TYPE_COLORS.length];
    t.percent = total > 0 ? Number(((t.capacity / total) * 100).toFixed(1)) : 0;
    typeColors.value[t.value] = t.color;
  });
  return list.sort((a, b) => b.capacity - a.capacity)
});

function ratioColor(rate) {
  const v = num(rate);
  if (v > 100) return '#C24B4B'
  if (v > 80) return '#D98A1F'
  return '#1B5FA8'
}
function ratioWidth(rate) {
  return Math.max(2, Math.min(100, num(rate))) + '%'
}
function dueStyle(dateText) {
  if (!dateText) return { color: '#5B6B82' }
  const days = Math.round((new Date(String(dateText).slice(0, 10) + 'T00:00:00').getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
  if (days < 0) return { color: '#C24B4B', fontWeight: 600 }
  if (days <= 30) return { color: '#D98A1F', fontWeight: 600 }
  return { color: '#5B6B82' }
}
function statusTagStyle(status) {
  const color = occupyColor(status);
  return { color: color, background: hexToRgba(color, 0.1), borderColor: hexToRgba(color, 0.35) }
}
function ownerStatusStyle(status) {
  const color = String(status) === '387647711060561920' ? '#2E9E5B' : '#5B6B82';
  return { color: color, background: hexToRgba(color, 0.1), borderColor: hexToRgba(color, 0.35) }
}

async function loadMetrics() {
  const my = ++seq.metrics;
  metricsLoading.value = true;
  metricsError.value = '';
  try {
    const rows = await callService(API.metrics, { warehouseType: filters.warehouseType || '', warehouseId: filters.warehouseId || '' });
    if (my !== seq.metrics) return
    const row = rows[0] || {};
    metrics.wh_count = num(row.wh_count);
    metrics.usable_capacity = num(row.usable_capacity);
    metrics.used_capacity = num(row.used_capacity);
    metrics.loc_count = num(row.loc_count);
    metrics.occupied_count = num(row.occupied_count);
  } catch (e) {
    if (my === seq.metrics) metricsError.value = e.message || '取数失败';
  } finally {
    if (my === seq.metrics) metricsLoading.value = false;
  }
}
async function loadRank() {
  const my = ++seq.rank;
  rankLoading.value = true;
  rankError.value = '';
  try {
    const rows = await callService(API.rank, { warehouseType: filters.warehouseType || '' });
    if (my !== seq.rank) return
    rankRows.value = rows;
    if (!filters.warehouseType && !filters.warehouseId) allRankRows.value = rows;
    await nextTick();
    renderRank();
    renderType();
  } catch (e) {
    if (my === seq.rank) rankError.value = e.message || '取数失败';
  } finally {
    if (my === seq.rank) rankLoading.value = false;
  }
}
async function loadMatrix() {
  const my = ++seq.matrix;
  matrixLoading.value = true;
  matrixError.value = '';
  try {
    const rows = await callService(API.matrix, { warehouseType: filters.warehouseType || '', warehouseId: filters.warehouseId || '' });
    if (my !== seq.matrix) return
    matrixRows.value = rows;
  } catch (e) {
    if (my === seq.matrix) matrixError.value = e.message || '取数失败';
  } finally {
    if (my === seq.matrix) matrixLoading.value = false;
  }
}
async function loadLocations() {
  const my = ++seq.locations;
  locLoading.value = true;
  locError.value = '';
  try {
    const rows = await callService(API.locations, { warehouseType: filters.warehouseType || '', warehouseId: filters.warehouseId || '' });
    if (my !== seq.locations) return
    locations.value = rows;
  } catch (e) {
    if (my === seq.locations) locError.value = e.message || '取数失败';
  } finally {
    if (my === seq.locations) locLoading.value = false;
  }
}
async function loadOwners() {
  const my = ++seq.owners;
  ownersLoading.value = true;
  ownersError.value = '';
  try {
    const rows = await callService(API.owners, {});
    if (my !== seq.owners) return
    owners.value = rows;
  } catch (e) {
    if (my === seq.owners) ownersError.value = e.message || '取数失败';
  } finally {
    if (my === seq.owners) ownersLoading.value = false;
  }
}

async function loadAll(manual) {
  if (manual) refreshing.value = true;
  await Promise.all([loadMetrics(), loadRank(), loadMatrix(), loadLocations(), loadOwners()]);
  if (!metricsError.value && !rankError.value) {
    const now = new Date();
    dataTime.value = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
  }
  if (manual) {
    refreshing.value = false;
    if (metricsError.value || rankError.value) {
      ElMessage.warning('部分区块取数失败，可用区块已保留上次数据');
    } else {
      ElMessage.success('已刷新 · 数据截至 ' + dataTime.value);
    }
  }
  syncQuery();
}

function renderRank() {
  if (!rankEl.value) return
  if (!rankChart) rankChart = echarts.init(rankEl.value);
  const rows = rankRows.value;
  const height = Math.max(240, rows.length * 26 + 40);
  rankEl.value.style.height = height + 'px';
  rankChart.resize();
  const names = rows.map((r) => r.warehouse_name).reverse();
  const rates = rows.map((r) => num(r.use_rate)).reverse();
  const usable = rows.map((r) => num(r.usable_capacity)).reverse();
  const used = rows.map((r) => num(r.used_capacity)).reverse();
  rankChart.setOption(
    {
      grid: { left: 108, right: 46, top: 12, bottom: 24 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params) => {
          const p = params[0];
          const i = p.dataIndex;
          return p.name + '<br/>利用率 ' + rates[i].toFixed(1) + '%<br/>已用 ' + used[i] + ' m³ / 可用 ' + usable[i] + ' m³'
        }
      },
      xAxis: { type: 'value', name: '%', max: Math.max(5, Math.ceil(Math.max.apply(null, rates.concat([1])) * 1.3)), splitLine: { lineStyle: { color: '#EEF3FA' } }, axisLabel: { color: '#5B6B82', fontSize: 11 } },
      yAxis: { type: 'category', data: names, axisLabel: { color: '#06122A', fontSize: 11 }, axisTick: { show: false }, axisLine: { lineStyle: { color: '#E3ECF7' } } },
      series: [
        {
          type: 'bar',
          data: rates,
          barWidth: 12,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#7FB6E8' },
              { offset: 1, color: '#1B5FA8' }
            ])
          },
          label: { show: true, position: 'right', formatter: (p) => (Number(p.value) >= 0.5 ? Number(p.value).toFixed(1) + '%' : ''), color: '#5B6B82', fontSize: 10 }
        }
      ]
    },
    true
  );
  rankChart.off('click');
  rankChart.on('click', (params) => {
    const row = rankRows.value.slice().reverse()[params.dataIndex];
    if (row) drillWarehouse(String(row.id));
  });
}

function renderType() {
  if (!typeEl.value) return
  if (!typeChart) typeChart = echarts.init(typeEl.value);
  typeChart.setOption(
    {
      tooltip: { trigger: 'item', formatter: (p) => p.name + '<br/>可用库容 ' + p.value + ' m³（' + p.percent + '%）' },
      series: [
        {
          type: 'pie',
          radius: ['52%', '72%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#FFFFFF', borderWidth: 2 },
          label: { show: true, formatter: '{b}\n{d}%', color: '#5B6B82', fontSize: 11 },
          data: typeMix.value.map((t) => ({
            name: t.label,
            value: t.capacity,
            itemStyle: { color: t.color, opacity: filters.warehouseType && filters.warehouseType !== t.value ? 0.35 : 1 }
          }))
        }
      ]
    },
    true
  );
  typeChart.off('click');
  typeChart.on('click', (params) => {
    const hit = typeMix.value.find((t) => t.label === params.name);
    if (hit) drillType(hit.value);
  });
}

function drillType(value) {
  filters.warehouseType = filters.warehouseType === value ? '' : value;
  filters.warehouseId = '';
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function drillWarehouse(id) {
  filters.warehouseId = filters.warehouseId === id ? '' : id;
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function clearType() {
  filters.warehouseType = '';
  filters.warehouseId = '';
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function clearWarehouse() {
  filters.warehouseId = '';
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function clearFilters() {
  filters.warehouseType = '';
  filters.warehouseId = '';
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function onTypeChange() {
  filters.warehouseId = '';
  selection.value = [];
  locPage.value = 1;
  loadAll();
}
function onWarehouseChange() {
  selection.value = [];
  locPage.value = 1;
  loadAll();
}

function onHeatDown(event) {
  const cell = event.target.closest ? event.target.closest('.heat-cell') : null;
  if (!cell) return
  dragging.value = true;
  dragMoved.value = false;
  anchorCell.value = { zone: cell.dataset.zone, status: cell.dataset.status };
  hoverCell.value = { zone: cell.dataset.zone, status: cell.dataset.status };
}
function onHeatMove(event) {
  if (!dragging.value) return
  const cell = event.target.closest ? event.target.closest('.heat-cell') : null;
  if (!cell) return
  const next = { zone: cell.dataset.zone, status: cell.dataset.status };
  if (!hoverCell.value || hoverCell.value.zone !== next.zone || hoverCell.value.status !== next.status) {
    hoverCell.value = next;
    dragMoved.value = true;
  }
}
function onHeatUp() {
  if (!dragging.value) return
  const start = anchorCell.value;
  const end = hoverCell.value;
  dragging.value = false;
  if (!start || !end) return
  if (!dragMoved.value) return
  const z1 = zoneList.value.indexOf(start.zone);
  const z2 = zoneList.value.indexOf(end.zone);
  const top = Math.min(z1, z2);
  const bottom = Math.max(z1, z2);
  const s1 = statusList.value.findIndex((s) => s.value === start.status);
  const s2 = statusList.value.findIndex((s) => s.value === end.status);
  const left = Math.min(s1, s2);
  const right = Math.max(s1, s2);
  const picked = [];
  for (let z = top; z <= bottom; z += 1) {
    for (let s = left; s <= right; s += 1) {
      const zone = zoneList.value[z];
      const status = statusList.value[s];
      if (!zone || !status) continue
      if (cellOf(zone, status.value).count > 0) picked.push(zone + '||' + status.value);
    }
  }
  selection.value = picked;
  locPage.value = 1;
  anchorCell.value = null;
  hoverCell.value = null;
  syncQuery();
}
function onCellClick(zone, status) {
  if (dragging.value) return
  if (cellOf(zone, status).count === 0) return
  const key = zone + '||' + status;
  const idx = selection.value.indexOf(key);
  if (idx >= 0) selection.value.splice(idx, 1);
  else selection.value.push(key);
  locPage.value = 1;
  syncQuery();
}
function clearSelection() {
  selection.value = [];
  locPage.value = 1;
  syncQuery();
}

function toggleOwnerSort() {
  ownerSort.value = ownerSort.value === 'use_rate' ? 'capacity_quota' : 'use_rate';
  ownerPage.value = 1;
}

function syncQuery() {
  try {
    const params = new URLSearchParams();
    if (filters.warehouseType) params.set('warehouseType', filters.warehouseType);
    if (filters.warehouseId) params.set('warehouseId', filters.warehouseId);
    if (selection.value.length) params.set('cells', selection.value.join(','));
    const qs = params.toString();
    const url = location.pathname + (qs ? '?' + qs : '');
    history.replaceState(null, '', url);
  } catch (e) {
    /* 无 history 权限时忽略，不影响取数 */
  }
}
function readQuery() {
  try {
    const params = new URLSearchParams(location.search);
    filters.warehouseType = params.get('warehouseType') || '';
    filters.warehouseId = params.get('warehouseId') || '';
    const cells = params.get('cells');
    if (cells) selection.value = cells.split(',').filter(Boolean);
  } catch (e) {
    /* 解析失败按无参处理 */
  }
}

const formOpen = ref(false);
const formTitle = ref('查看');
const formMode = ref('view');
const formId = ref('');
const formTable = ref('lc_owner_customer_ympjdf');
const formPath = computed(() => {
  const path = '/dynamic/' + formTable.value + '/form';
  return appId ? '/app/' + appId + path : path
});
function openForm(table, title, id) {
  formTable.value = table;
  formTitle.value = title;
  formId.value = String(id);
  formMode.value = 'view';
  formOpen.value = true;
}
function onFormClose() {
  formOpen.value = false;
}
function onSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = String(id);
}

function onExport() {
  if (!owners.value.length) {
    ElMessage.warning('当前口径无可导出数据');
    return
  }
  ElMessageBox.confirm(
    '将按当前排序导出货主合同库容对照 ' + owners.value.length + ' 行（含合同库容、已用、占比、到期日）',
    '导出台账',
    { confirmButtonText: '导出', cancelButtonText: '取消', type: 'info' }
  )
    .then(() => {
      exporting.value = true;
      const stamp = new Date().toISOString().slice(0, 10);
      const filename = '库存与库容总览_货主合同库容对照_' + (filters.warehouseType ? labelOfType(filters.warehouseType) : '全部仓型') + '_' + stamp + '.csv';
      if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
        exporting.value = false;
        ElMessage.warning('当前环境未提供下载器');
        return
      }
      window.__HC_DOWNLOAD__({ url: API.owners, method: 'post', params: { keyword: '' }, filename: filename });
      setTimeout(() => {
        exporting.value = false;
        ElMessage.success('已提交导出：' + owners.value.length + ' 行');
      }, 300);
    })
    .catch(() => {});
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    if (selection.value.length) clearSelection();
    else if (formOpen.value) formOpen.value = false;
  }
}
function onResize() {
  if (rankChart) rankChart.resize();
  if (typeChart) typeChart.resize();
}
function onVisibleTick() {
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
  loadMetrics();
  loadRank();
}

watch(selection, () => {
  if (locPage.value > 1 && locPage.value > Math.ceil(filteredLocations.value.length / 8)) locPage.value = 1;
});

onMounted(async () => {
  readQuery();
  loadDict('lc_warehouse_ympjdf_warehouse_type', 'type');
  loadDict('lc_location_ympjdf_occupy_status', 'occupy');
  loadDict('lc_location_ympjdf_storage_attr', 'attr');
  loadDict('lc_location_ympjdf_location_status', 'locStatus');
  loadDict('lc_owner_customer_ympjdf_owner_status', 'ownerStatus');
  await loadAll();
  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKeydown);
  timer = setInterval(onVisibleTick, 60000);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  window.removeEventListener('keydown', onKeydown);
  if (timer) clearInterval(timer);
  timer = null;
  if (rankChart) rankChart.dispose();
  if (typeChart) typeChart.dispose();
  rankChart = null;
  typeChart = null;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[7] || (_cache[7] = createElementVNode("div", { class: "kcb-head__main" }, [
        createElementVNode("h2", { class: "kcb-head__title" }, "库存与库容总览看板"),
        createElementVNode("p", { class: "kcb-head__sub" }, "M01 货主 × M02 库房 × M03 库位只读汇总 · 本页不写库")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
        createVNode(_component_el_button, {
          size: "small",
          loading: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (loadAll(true)))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[6] || (_cache[6] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_5, [
      createElementVNode("div", _hoisted_6, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["kpi-card", 'kpi-card--' + card.tone])
          }, [
            createElementVNode("div", _hoisted_7, [
              createElementVNode("span", _hoisted_8, toDisplayString(card.label), 1),
              createElementVNode("span", _hoisted_9, toDisplayString(card.unit), 1)
            ]),
            createElementVNode("div", _hoisted_10, toDisplayString(card.value), 1),
            createElementVNode("div", _hoisted_11, toDisplayString(card.note), 1),
            createElementVNode("i", _hoisted_12, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
                ]),
                _: 2
              }, 1024)
            ])
          ], 2))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "filter-label" }, "仓型", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.warehouseType,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.warehouseType) = $event)),
            size: "small",
            clearable: "",
            placeholder: "全部仓型",
            style: {"width":"150px"},
            onChange: onTypeChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.value,
                  label: opt.label,
                  value: opt.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "filter-label" }, "库房", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.warehouseId,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.warehouseId) = $event)),
            size: "small",
            clearable: "",
            filterable: "",
            placeholder: "全部库房",
            style: {"width":"190px"},
            onChange: onWarehouseChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(warehouseOptions.value, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.value,
                  label: opt.label,
                  value: opt.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          disabled: !hasFilter.value,
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createElementVNode("div", _hoisted_16, [
          (selection.value.length)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 0,
                type: "primary",
                effect: "light",
                closable: "",
                size: "small",
                onClose: clearSelection
              }, {
                default: withCtx(() => [
                  createTextVNode(" 选区口径：" + toDisplayString(selection.value.length) + " 格 / " + toDisplayString(selSummary.value.count) + " 库位 ", 1)
                ]),
                _: 1
              }))
            : createCommentVNode("", true),
          (filters.warehouseType)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 1,
                type: "info",
                effect: "plain",
                closable: "",
                size: "small",
                onClose: clearType
              }, {
                default: withCtx(() => [
                  createTextVNode(" 仓型：" + toDisplayString(labelOfType(filters.warehouseType)), 1)
                ]),
                _: 1
              }))
            : createCommentVNode("", true),
          (filters.warehouseId)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 2,
                type: "info",
                effect: "plain",
                closable: "",
                size: "small",
                onClose: clearWarehouse
              }, {
                default: withCtx(() => [
                  createTextVNode(" 库房：" + toDisplayString(_ctx.labelOfWarehouse(filters.warehouseId)), 1)
                ]),
                _: 1
              }))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_17, [
      createElementVNode("div", _hoisted_18, [
        _cache[11] || (_cache[11] = createElementVNode("h3", { class: "blk-title" }, "库房利用率排行", -1)),
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "blk-hint" }, "按利用率降序 · 点行下钻该库房，再点取消", -1)),
        createElementVNode("span", _hoisted_19, "命中 " + toDisplayString(rankRows.value.length) + " 间库房", 1)
      ]),
      (rankError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_20, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(CircleClose))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "排行取数失败：" + toDisplayString(rankError.value), 1),
            createVNode(_component_el_button, {
              size: "small",
              onClick: loadRank
            }, {
              default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]))
        : withDirectives((openBlock(), createElementBlock("div", _hoisted_21, [
            createElementVNode("div", {
              ref_key: "rankEl",
              ref: rankEl,
              class: "rank-chart"
            }, null, 512),
            (!rankLoading.value && !rankRows.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_22, [
                  _cache[15] || (_cache[15] = createTextVNode(" 该筛选下暂无库房 ", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    link: "",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true)
          ])), [
            [_directive_loading, rankLoading.value]
          ])
    ]),
    createElementVNode("section", _hoisted_23, [
      createElementVNode("div", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          _cache[17] || (_cache[17] = createElementVNode("h3", { class: "blk-title" }, "库区 × 占用状态", -1)),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "blk-hint" }, "按住拖过多个格子框选 · Esc 清空", -1)),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            disabled: !selection.value.length,
            onClick: clearSelection
          }, {
            default: withCtx(() => [...(_cache[16] || (_cache[16] = [
              createTextVNode("清空选区", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ]),
        (matrixError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_26, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "矩阵取数失败：" + toDisplayString(matrixError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadMatrix
              }, {
                default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : withDirectives((openBlock(), createElementBlock("div", _hoisted_27, [
              createElementVNode("div", {
                class: normalizeClass(["heat", { 'is-dragging': dragging.value }]),
                onMousedown: withModifiers(onHeatDown, ["prevent"]),
                onMousemove: onHeatMove,
                onMouseup: onHeatUp,
                onMouseleave: onHeatUp
              }, [
                createElementVNode("div", {
                  class: "heat-grid",
                  style: normalizeStyle(heatGridStyle.value)
                }, [
                  _cache[20] || (_cache[20] = createElementVNode("div", { class: "heat-corner" }, "库区 / 状态", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(statusList.value, (st) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'h-' + st.value,
                      class: "heat-head",
                      style: normalizeStyle({ color: st.color })
                    }, toDisplayString(st.label), 5))
                  }), 128)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(zoneList.value, (zone) => {
                    return (openBlock(), createElementBlock(Fragment, { key: zone }, [
                      createElementVNode("div", _hoisted_28, toDisplayString(zone), 1),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(statusList.value, (st) => {
                        return (openBlock(), createElementBlock("div", {
                          key: zone + '|' + st.value,
                          class: normalizeClass(["heat-cell", {
                    'is-sel': isSelected(zone, st.value),
                    'is-zero': !cellOf(zone, st.value).count,
                    'is-hover': hoverCell.value && hoverCell.value.zone === zone && hoverCell.value.status === st.value,
                    'is-anchor': anchorCell.value && anchorCell.value.zone === zone && anchorCell.value.status === st.value
                  }]),
                          style: normalizeStyle(cellStyle(zone, st.value)),
                          "data-zone": zone,
                          "data-status": st.value,
                          onClick: $event => (onCellClick(zone, st.value))
                        }, [
                          createElementVNode("span", _hoisted_30, toDisplayString(cellOf(zone, st.value).count || 0), 1),
                          createElementVNode("span", _hoisted_31, toDisplayString(cellOf(zone, st.value).capacity || 0) + " m³", 1)
                        ], 14, _hoisted_29))
                      }), 128))
                    ], 64))
                  }), 128))
                ], 4),
                (!matrixLoading.value && !matrixRows.value.length)
                  ? (openBlock(), createElementBlock("p", _hoisted_32, [
                      _cache[22] || (_cache[22] = createTextVNode(" 该库房下还没有库位 ", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        link: "",
                        onClick: clearWarehouse
                      }, {
                        default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                          createTextVNode("查看全部库房", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : createCommentVNode("", true)
              ], 34)
            ])), [
              [_directive_loading, matrixLoading.value]
            ])
      ]),
      createElementVNode("div", _hoisted_33, [
        createElementVNode("div", _hoisted_34, [
          _cache[23] || (_cache[23] = createElementVNode("h3", { class: "blk-title" }, "库位清单", -1)),
          createElementVNode("span", _hoisted_35, "命中 " + toDisplayString(filteredLocations.value.length) + " 个 · 容量 " + toDisplayString(selSummary.value.capacity) + " m³", 1)
        ]),
        (locError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_36, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createElementVNode("span", null, "库位取数失败：" + toDisplayString(locError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: loadLocations
              }, {
                default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: pagedLocations.value,
                size: "small",
                height: "318",
                class: "loc-table"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "库位编码",
                    width: "106"
                  }, {
                    default: withCtx((scope) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: $event => (openForm('lc_location_ympjdf', '查看库位', scope.row.id))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(scope.row.location_code), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "location_name",
                    label: "名称",
                    "min-width": "88",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "storage_zone",
                    label: "库区",
                    width: "62"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "属性",
                    width: "66"
                  }, {
                    default: withCtx((scope) => [
                      createElementVNode("span", null, toDisplayString(labelOfAttr(scope.row.storage_attr)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "location_capacity",
                    label: "容量",
                    width: "58",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "占用状态",
                    width: "86"
                  }, {
                    default: withCtx((scope) => [
                      createElementVNode("span", {
                        class: "status-tag",
                        style: normalizeStyle(statusTagStyle(scope.row.occupy_status))
                      }, toDisplayString(labelOfOccupy(scope.row.occupy_status)), 5)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, locLoading.value]
              ]),
              (!locLoading.value && !filteredLocations.value.length)
                ? (openBlock(), createElementBlock("p", _hoisted_37, [
                    _cache[26] || (_cache[26] = createTextVNode(" 当前选区没有库位 ", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      link: "",
                      onClick: clearSelection
                    }, {
                      default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                        createTextVNode("清空选区", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true),
              createVNode(_component_el_pagination, {
                class: "blk-pager",
                "current-page": locPage.value,
                "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((locPage).value = $event)),
                "page-size": 8,
                total: filteredLocations.value.length,
                layout: "total, prev, pager, next",
                small: "",
                background: ""
              }, null, 8, ["current-page", "total"])
            ], 64))
      ])
    ]),
    createElementVNode("section", _hoisted_38, [
      createElementVNode("div", _hoisted_39, [
        _cache[28] || (_cache[28] = createElementVNode("h3", { class: "blk-title" }, "货主合同库容对照", -1)),
        _cache[29] || (_cache[29] = createElementVNode("span", { class: "blk-hint" }, "占比 >100% 标红、>80% 标橙 · 到期 ≤30 天标黄", -1)),
        createElementVNode("div", _hoisted_40, [
          createVNode(_component_el_button, {
            size: "small",
            type: "primary",
            plain: "",
            loading: exporting.value,
            onClick: onExport
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Download))
                ]),
                _: 1
              }),
              _cache[27] || (_cache[27] = createElementVNode("span", null, "导出 CSV", -1))
            ]),
            _: 1
          }, 8, ["loading"])
        ])
      ]),
      (!ownersLoading.value && !ownersError.value && !ownerUsedAvailable.value)
        ? (openBlock(), createBlock(_component_el_alert, {
            key: 0,
            class: "owner-alert",
            type: "warning",
            closable: false,
            "show-icon": "",
            title: "尚未建库容分配单：已用取 sys_lc_data_relation（货主→库位），当前无绑定关系，故已用显示 0",
            description: "M18 库容分配单落地后本列自动出数；占比 >100% 的标红规则已实现，数据出现即生效。"
          }))
        : createCommentVNode("", true),
      (ownersError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_41, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(CircleClose))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "货主取数失败：" + toDisplayString(ownersError.value), 1),
            createVNode(_component_el_button, {
              size: "small",
              onClick: loadOwners
            }, {
              default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]))
        : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: pagedOwners.value,
              size: "small",
              "max-height": "288",
              class: "owner-table"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  label: "货主",
                  "min-width": "150"
                }, {
                  default: withCtx((scope) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: $event => (openForm('lc_owner_customer_ympjdf', '查看货主档案', scope.row.id))
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(scope.row.owner_name), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    createElementVNode("span", _hoisted_42, toDisplayString(scope.row.owner_code), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "capacity_quota",
                  label: "合同库容",
                  width: "104",
                  align: "right"
                }),
                createVNode(_component_el_table_column, {
                  prop: "used_capacity",
                  label: "已用",
                  width: "86",
                  align: "right"
                }),
                createVNode(_component_el_table_column, {
                  label: "占比",
                  width: "188"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("div", _hoisted_43, [
                      createElementVNode("div", _hoisted_44, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: ratioWidth(scope.row.use_rate), background: ratioColor(scope.row.use_rate) })
                        }, null, 4)
                      ]),
                      createElementVNode("span", {
                        class: "ratio__num",
                        style: normalizeStyle({ color: ratioColor(scope.row.use_rate) })
                      }, toDisplayString(Number(scope.row.use_rate || 0).toFixed(1)) + "%", 5)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "合同到期",
                  width: "130"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", {
                      class: "due",
                      style: normalizeStyle(dueStyle(scope.row.contract_end_date))
                    }, toDisplayString(scope.row.contract_end_date || '—'), 5)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "状态",
                  width: "86"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", {
                      class: "status-tag",
                      style: normalizeStyle(ownerStatusStyle(scope.row.owner_status))
                    }, toDisplayString(labelOfOwnerStatus(scope.row.owner_status)), 5)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "排序",
                  width: "104"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      link: "",
                      size: "small",
                      onClick: toggleOwnerSort
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(ownerSort.value === 'use_rate' ? '按占比' : '按库容'), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, ownersLoading.value]
            ]),
            (!ownersLoading.value && !owners.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_45, [
                  _cache[32] || (_cache[32] = createTextVNode(" 暂无货主档案 ", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    link: "",
                    onClick: loadOwners
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true),
            createVNode(_component_el_pagination, {
              class: "blk-pager",
              "current-page": ownerPage.value,
              "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((ownerPage).value = $event)),
              "page-size": 10,
              total: owners.value.length,
              layout: "total, prev, pager, next",
              small: "",
              background: ""
            }, null, 8, ["current-page", "total"])
          ], 64))
    ]),
    createElementVNode("section", _hoisted_46, [
      createElementVNode("div", _hoisted_47, [
        _cache[34] || (_cache[34] = createElementVNode("h3", { class: "blk-title" }, "仓型构成", -1)),
        _cache[35] || (_cache[35] = createElementVNode("span", { class: "blk-hint" }, "扇形数值 = 该仓型库房可用库容合计 · 点扇形按仓型下钻", -1)),
        (filters.warehouseType)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "small",
              text: "",
              onClick: clearType
            }, {
              default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                createTextVNode("清除下钻", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      withDirectives((openBlock(), createElementBlock("div", _hoisted_48, [
        createElementVNode("div", {
          ref_key: "typeEl",
          ref: typeEl,
          class: "type-chart"
        }, null, 512),
        createElementVNode("ul", _hoisted_49, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(typeMix.value, (t) => {
            return (openBlock(), createElementBlock("li", {
              key: t.value,
              class: normalizeClass({ 'is-active': filters.warehouseType === t.value }),
              onClick: $event => (drillType(t.value))
            }, [
              createElementVNode("i", {
                class: "type-dot",
                style: normalizeStyle({ background: t.color })
              }, null, 4),
              createElementVNode("span", _hoisted_51, toDisplayString(t.label), 1),
              createElementVNode("span", _hoisted_52, toDisplayString(t.count) + " 间 · " + toDisplayString(t.capacity) + " m³ · " + toDisplayString(t.percent) + "%", 1)
            ], 10, _hoisted_50))
          }), 128))
        ])
      ])), [
        [_directive_loading, rankLoading.value]
      ]),
      (!rankLoading.value && !typeMix.value.length)
        ? (openBlock(), createElementBlock("p", _hoisted_53, "暂无仓型数据"))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "kcb-dialog",
      onClose: onFormClose
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_54, "只读查看 · " + toDisplayString(formTitle.value) + " · 记录 " + toDisplayString(formId.value), 1),
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: onFormClose,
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-40c2de8f"]]);

export { Page, Page as default };
