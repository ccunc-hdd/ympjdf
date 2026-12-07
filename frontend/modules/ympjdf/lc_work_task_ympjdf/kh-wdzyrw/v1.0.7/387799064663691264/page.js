const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, createVNode, withCtx, createCommentVNode, createTextVNode, Fragment, renderList, normalizeClass, withKeys, createBlock, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdzyrw",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "wdzyrw-head" };
const _hoisted_3 = { class: "wdzyrw-head__main" };
const _hoisted_4 = { class: "wdzyrw-head__line" };
const _hoisted_5 = { class: "wdzyrw-head__user" };
const _hoisted_6 = {
  class: "wdzyrw-kpi",
  role: "group",
  "aria-label": "作业任务指标"
};
const _hoisted_7 = { class: "wkpi wkpi--main" };
const _hoisted_8 = { class: "wkpi__num" };
const _hoisted_9 = { class: "wkpi" };
const _hoisted_10 = { class: "wkpi__num is-pending" };
const _hoisted_11 = { class: "wkpi" };
const _hoisted_12 = { class: "wkpi__num is-doing" };
const _hoisted_13 = { class: "wkpi" };
const _hoisted_14 = { class: "wkpi__num is-done" };
const _hoisted_15 = { class: "wkpi wkpi--plain" };
const _hoisted_16 = { class: "wkpi__num" };
const _hoisted_17 = { class: "wkpi wkpi--plain" };
const _hoisted_18 = { class: "wkpi__num" };
const _hoisted_19 = { class: "wdzyrw-head__ops" };
const _hoisted_20 = { class: "wdzyrw-head__stat" };
const _hoisted_21 = {
  key: 0,
  class: "wdzyrw-head__hint"
};
const _hoisted_22 = {
  key: 0,
  class: "wdzyrw-staterr",
  role: "alert"
};
const _hoisted_23 = { class: "wdzyrw-body" };
const _hoisted_24 = {
  class: "wdzyrw-left",
  "aria-label": "作业任务列表"
};
const _hoisted_25 = { class: "wdzyrw-left__head" };
const _hoisted_26 = { class: "wdzyrw-left__row" };
const _hoisted_27 = { class: "wdzyrw-left__count" };
const _hoisted_28 = {
  class: "wdzyrw-seg",
  role: "group",
  "aria-label": "任务类型"
};
const _hoisted_29 = ["aria-pressed", "onClick"];
const _hoisted_30 = { key: 0 };
const _hoisted_31 = { class: "wdzyrw-left__filter" };
const _hoisted_32 = {
  key: 0,
  class: "wdzyrw-state is-error",
  role: "alert"
};
const _hoisted_33 = {
  key: 1,
  class: "wdzyrw-skel",
  "aria-busy": "true"
};
const _hoisted_34 = {
  key: 2,
  class: "wdzyrw-state is-empty"
};
const _hoisted_35 = ["aria-selected", "onClick"];
const _hoisted_36 = { class: "wtask__top" };
const _hoisted_37 = { class: "wtask__no" };
const _hoisted_38 = { class: "wtask__mid" };
const _hoisted_39 = { class: "wtask__type" };
const _hoisted_40 = { class: "wtask__user" };
const _hoisted_41 = { class: "wtask__bot" };
const _hoisted_42 = { class: "wtask__time" };
const _hoisted_43 = { class: "wtask__sum" };
const _hoisted_44 = { class: "wdzyrw-left__pager" };
const _hoisted_45 = {
  class: "wdzyrw-right",
  "aria-label": "作业记录"
};
const _hoisted_46 = { class: "wdzyrw-right__head" };
const _hoisted_47 = {
  key: 0,
  class: "wdzyrw-sum"
};
const _hoisted_48 = { class: "wdzyrw-sum__no" };
const _hoisted_49 = { class: "wdzyrw-sum__cell" };
const _hoisted_50 = { class: "wdzyrw-sum__cell" };
const _hoisted_51 = { class: "wdzyrw-sum__cell" };
const _hoisted_52 = { class: "wdzyrw-sum__cell" };
const _hoisted_53 = {
  key: 1,
  class: "wdzyrw-sum is-idle"
};
const _hoisted_54 = { class: "wdzyrw-right__ops" };
const _hoisted_55 = { class: "wdzyrw-right__body" };
const _hoisted_56 = {
  key: 0,
  class: "wdzyrw-state is-error",
  role: "alert"
};
const _hoisted_57 = {
  key: 1,
  class: "wdzyrw-skel is-table",
  "aria-busy": "true"
};
const _hoisted_58 = {
  key: 2,
  class: "wdzyrw-state is-empty"
};
const _hoisted_59 = {
  key: 3,
  class: "wdzyrw-state is-empty"
};
const _hoisted_60 = {
  key: 0,
  class: "wdzyrw-draft"
};
const _hoisted_61 = {
  key: 1,
  class: "wdzyrw-nocell"
};
const _hoisted_62 = {
  key: 0,
  class: "wdzyrw-exbadge"
};
const _hoisted_63 = {
  key: 0,
  class: "wdzyrw-mute"
};
const _hoisted_64 = {
  key: 1,
  class: "wdzyrw-celltext"
};
const _hoisted_65 = { class: "wdzyrw-total__cell" };
const _hoisted_66 = { class: "wdzyrw-total__cell" };
const _hoisted_67 = { class: "is-green" };
const _hoisted_68 = { class: "wdzyrw-total__cell" };
const _hoisted_69 = { class: "wdzyrw-total__cell" };
const _hoisted_70 = { class: "is-red" };
const _hoisted_71 = {
  key: 0,
  class: "wdzyrw-total__hint"
};
const _hoisted_72 = {
  key: 1,
  class: "wdzyrw-total__diff"
};
const _hoisted_73 = { class: "wdzyrw-foot" };
const _hoisted_74 = {
  key: 0,
  class: "wdzyrw-foot__hint"
};
const _hoisted_75 = {
  key: 1,
  class: "wdzyrw-foot__hint"
};
const _hoisted_76 = { class: "wdzyrw-foot__ops" };
const TABLE_TASK = 'lc_work_task_ympjdf';
const TABLE_RECORD = 'lc_work_record_ympjdf';
const RELATE_FIELD = 'work_records';
const PER_PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { Refresh, RefreshLeft, Search, WarningFilled, Warning, CircleCheck,
  Clock, DocumentAdd, DocumentRemove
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
  tasks: '/api/lc/data-service/kh_wdzyrw_tasks',
  records: '/api/lc/data-service/kh_wdzyrw_records',
  stat: '/api/lc/data-service/kh_wdzyrw_stat',
  complete: '/api/lc/data-service/kh_wdzyrw_complete',
  returnTask: '/api/lc/data-service/kh_wdzyrw_return'
};
const TYPE_OPTIONS = [
  { value: '', label: '全部' },
  { value: '上架', label: '上架' },
  { value: '移库', label: '移库' },
  { value: '拣货', label: '拣货' },
  { value: '盘点', label: '盘点' }
];
const STATUS_OPTIONS = [
  { value: '', label: '全部状态' },
  { value: '待领取', label: '待领取' },
  { value: '作业中', label: '作业中' },
  { value: '已完成', label: '已完成' },
  { value: '已退回', label: '已退回' }
];
const TONES = { 待领取: 'mute', 作业中: 'blue', 已完成: 'green', 已退回: 'grey' };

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
const operatorName = operator.name;
const operatorId = operator.id;

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function fmt(v) {
  const n = Number(v);
  if (isNaN(n)) return '0'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  return data && Array.isArray(data.rows) ? data.rows : []
}
function totalOf(data, rows) {
  return data && data.total !== undefined ? Number(data.total) : rows.length
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  const rows = rowsOf(res.data);
  return { data: res.data, rows: rows, total: totalOf(res.data, rows) }
}
function tone(name) {
  return TONES[name] || 'mute'
}
function stamp() {
  const d = new Date();
  const p = function (n) { return (n < 10 ? '0' : '') + n };
  return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds())
}
function nowText() {
  const d = new Date();
  const p = function (n) { return (n < 10 ? '0' : '') + n };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function parseTime(text) {
  if (!text) return null
  const m = String(text).replace('T', ' ').match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  if (!m) return null
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0)
}
function serverNow() {
  return stat.stat_time || nowText()
}
function stampFrom(text) {
  const digits = String(text || '').replace(/[^0-9]/g, '');
  if (digits.length >= 14) return digits.slice(0, 14)
  if (digits.length === 12) return digits + '00'
  return stamp()
}
function minutesBetween(a, b) {
  const x = parseTime(a);
  const y = parseTime(b);
  if (!x || !y) return null
  const diff = Math.round((y.getTime() - x.getTime()) / 60000);
  return diff >= 0 ? diff : null
}

const stat = reactive({ task_cnt: 0, pending_cnt: 0, doing_cnt: 0, done_cnt: 0, returned_cnt: 0, record_cnt: 0, finish_sum: 0, stat_time: '' });
const typeCounts = reactive({});
const statError = ref('');
const refreshing = ref(false);
const mine = ref(false);
const restoredHint = ref('');

const filters = reactive({ type: '', status: '', keyword: '' });
const page = ref(1);
const tasks = ref([]);
const taskTotal = ref(0);
const leftLoading = ref(false);
const leftError = ref('');
const selectedTask = ref(null);
const leftListEl = ref(null);

const rows = ref([]);
const summary = reactive({ task_no: '', task_type_name: '', task_priority: '', receive_user: '', plan_finish_time: '', status_name: '', record_cnt: 0, finish_sum: 0, cost_sum: 0, exception_cnt: 0 });
const rightLoading = ref(false);
const rightError = ref('');
const drafts = reactive({});
const newDraft = ref(null);
const saving = ref(false);
const savingId = ref('');
const finishing = ref(false);
const exSaving = ref(false);
const detail = reactive({ visible: false, row: {} });
const exDialog = reactive({ visible: false, recordId: '', text: '' });
const currentRow = ref(null);

let taskSeq = 0;
let recordSeq = 0;
let statSeq = 0;
let disposed = false;

const hasFilter = computed(function () {
  return !!(filters.type || filters.status || filters.keyword || mine.value)
});

const tableData = computed(function () {
  if (newDraft.value) return [newDraft.value].concat(rows.value)
  return rows.value
});

function rowKey(row) {
  return row && row.__new ? '__new' : (row && row.record_id ? row.record_id : '')
}
function rowClass(args) {
  const row = args && args.row;
  if (!row) return ''
  const classes = [];
  if (row.__new) classes.push('is-new');
  if (hasException(row)) classes.push('is-exception');
  if (currentRow.value && !row.__new && currentRow.value.record_id === row.record_id) classes.push('is-current');
  return classes.join(' ')
}
function hasException(row) {
  if (!row || row.__new) return false
  const t = drafts[row.record_id];
  const text = t ? t.exception_desc : row.exception_desc;
  return !!(text && String(text).trim())
}

function editOf(row) {
  if (row && row.__new) {
    if (!newDraft.value) newDraft.value = row;
    return row
  }
  const id = row && row.record_id;
  if (!id) return row || {}
  if (!drafts[id]) {
    drafts[id] = {
      record_no: row.record_no || '',
      receive_time: row.receive_time || '',
      finish_qty: row.finish_qty === undefined || row.finish_qty === null ? null : Number(row.finish_qty),
      cost_minutes: row.cost_minutes === undefined || row.cost_minutes === null || row.cost_minutes === '' ? null : Number(row.cost_minutes),
      finish_time: row.finish_time || '',
      exception_desc: row.exception_desc || '',
      dirty: false
    };
  }
  return drafts[id]
}
function isDirty(row) {
  if (!row || row.__new) return false
  const d = drafts[row.record_id];
  return !!(d && d.dirty)
}
const draftDirty = computed(function () {
  return rows.value.some(function (r) { return isDirty(r) })
});

const totals = computed(function () {
  let cnt = 0;
  let finish = 0;
  let cost = 0;
  let ex = 0;
  rows.value.forEach(function (r) {
    const d = drafts[r.record_id];
    const qty = d ? d.finish_qty : r.finish_qty;
    const cm = d ? d.cost_minutes : r.cost_minutes;
    const exText = d ? d.exception_desc : r.exception_desc;
    cnt += 1;
    finish += num(qty);
    cost += num(cm);
    if (exText && String(exText).trim()) ex += 1;
  });
  if (newDraft.value) {
    cnt += 1;
    finish += num(newDraft.value.finish_qty);
    cost += num(newDraft.value.cost_minutes);
    if (newDraft.value.exception_desc && String(newDraft.value.exception_desc).trim()) ex += 1;
  }
  return { cnt: cnt, finish: finish, cost: cost, exception: ex }
});
const sumDiff = computed(function () {
  if (draftDirty.value || newDraft.value) return 0
  return num(totals.value.finish) - num(summary.finish_sum)
});

const canFinish = computed(function () {
  if (!selectedTask.value) return false
  if (summary.status_name === '已完成') return false
  return num(totals.value.cnt) > 0 && !draftDirty.value && !newDraft.value
});
const canReturn = computed(function () {
  if (!selectedTask.value) return false
  if (summary.status_name === '已退回') return false
  return num(totals.value.cnt) > 0
});
const finishHint = computed(function () {
  if (!selectedTask.value) return '先选一个作业任务'
  if (summary.status_name === '已完成') return '该任务已完成'
  if (num(totals.value.cnt) === 0) return '记录 0 条，先记一笔才能交回'
  if (newDraft.value || draftDirty.value) return '有未保存的修改，先保存再交回'
  return ''
});

async function loadStat() {
  const seq = ++statSeq;
  try {
    const res = await callService(API.stat, { type: filters.type, mine: mine.value ? '1' : '', userName: operatorName });
    if (seq !== statSeq || disposed) return
    statError.value = '';
    let statRow = null;
    Object.keys(typeCounts).forEach(function (k) { delete typeCounts[k]; });
    res.rows.forEach(function (r) {
      if (r.kind === 'stat') statRow = r;
      if (r.kind === 'type' && r.type_key) typeCounts[r.type_key] = num(r.cnt);
    });
    if (statRow) {
      stat.task_cnt = num(statRow.task_cnt);
      stat.pending_cnt = num(statRow.pending_cnt);
      stat.doing_cnt = num(statRow.doing_cnt);
      stat.done_cnt = num(statRow.done_cnt);
      stat.returned_cnt = num(statRow.returned_cnt);
      stat.record_cnt = num(statRow.record_cnt);
      stat.finish_sum = num(statRow.finish_sum);
      stat.stat_time = statRow.stat_time || '';
    }
  } catch (e) {
    if (seq === statSeq && !disposed) statError.value = e.message || '统计加载失败';
  }
}

async function loadTasks(keepTaskId) {
  const seq = ++taskSeq;
  leftLoading.value = true;
  try {
    const res = await callService(API.tasks, {
      type: filters.type,
      status: filters.status,
      keyword: filters.keyword,
      mine: mine.value ? '1' : '',
      userName: operatorName,
      page: page.value,
      perPage: PER_PAGE
    });
    if (seq !== taskSeq || disposed) return
    leftError.value = '';
    tasks.value = res.rows;
    taskTotal.value = res.total;
    const wantId = keepTaskId || (selectedTask.value ? selectedTask.value.id : '');
    let next = null;
    if (wantId) {
      next = res.rows.filter(function (r) { return r.id === wantId })[0] || null;
    }
    if (!next && res.rows.length) next = res.rows[0];
    if (!next) {
      selectedTask.value = null;
      clearRecords();
      writeUrl();
    } else if (!selectedTask.value || selectedTask.value.id !== next.id) {
      selectTask(next, true);
    } else {
      selectedTask.value = next;
      writeUrl();
    }
  } catch (e) {
    if (seq === taskSeq && !disposed) {
      leftError.value = e.message || '任务卡加载失败';
      tasks.value = [];
      taskTotal.value = 0;
    }
  } finally {
    if (seq === taskSeq) leftLoading.value = false;
  }
}

function clearRecords() {
  rows.value = [];
  Object.keys(drafts).forEach(function (k) { delete drafts[k]; });
  newDraft.value = null;
  currentRow.value = null;
  summary.task_no = '';
  summary.task_type_name = '';
  summary.task_priority = '';
  summary.receive_user = '';
  summary.plan_finish_time = '';
  summary.status_name = '';
  summary.record_cnt = 0;
  summary.finish_sum = 0;
  summary.cost_sum = 0;
  summary.exception_cnt = 0;
}

function fillSummary(src) {
  if (!src) return
  summary.task_no = src.task_no || '';
  summary.task_type_name = src.task_type_name || '';
  summary.task_priority = src.task_priority || '';
  summary.receive_user = src.receive_user || '';
  summary.plan_finish_time = src.plan_finish_time || '';
  summary.status_name = src.status_name || '';
  summary.record_cnt = num(src.record_cnt);
  summary.finish_sum = num(src.finish_sum);
  summary.cost_sum = num(src.cost_sum);
  summary.exception_cnt = num(src.exception_cnt);
}

async function loadRecords(taskId) {
  const seq = ++recordSeq;
  if (!taskId) {
    clearRecords();
    return
  }
  rightLoading.value = true;
  clearRecords();
  try {
    const res = await callService(API.records, { taskId: String(taskId) });
    if (seq !== recordSeq || disposed) return
    rightError.value = '';
    let sum = null;
    const list = [];
    res.rows.forEach(function (r) {
      if (r.kind === 'summary') sum = r;
      else list.push(r);
    });
    if (!sum && selectedTask.value) {
      sum = {
        task_no: selectedTask.value.task_no,
        task_type_name: selectedTask.value.task_type_name,
        task_priority: selectedTask.value.task_priority,
        receive_user: selectedTask.value.receive_user,
        plan_finish_time: selectedTask.value.plan_finish_time,
        status_name: selectedTask.value.status_name,
        record_cnt: selectedTask.value.record_cnt,
        finish_sum: selectedTask.value.finish_sum,
        cost_sum: 0,
        exception_cnt: selectedTask.value.exception_cnt
      };
    }
    fillSummary(sum);
    rows.value = list.map(function (r) {
      return {
        record_id: String(r.record_id),
        record_no: r.record_no,
        receive_time: r.receive_time || '',
        finish_qty: r.finish_qty === null || r.finish_qty === undefined ? 0 : Number(r.finish_qty),
        cost_minutes: r.cost_minutes === null || r.cost_minutes === undefined || r.cost_minutes === '' ? null : Number(r.cost_minutes),
        finish_time: r.finish_time || '',
        exception_desc: r.exception_desc || '',
        task_id: r.task_id,
        task_no: r.task_no
      }
    });
    rows.value.forEach(function (r) { editOf(r); });
    if (rows.value.length) currentRow.value = rows.value[0];
  } catch (e) {
    if (seq === recordSeq && !disposed) rightError.value = e.message || '作业记录加载失败';
  } finally {
    if (seq === recordSeq) rightLoading.value = false;
  }
}

function selectTask(row, silent) {
  selectedTask.value = row;
  writeUrl();
  loadRecords(row.id);
  if (!silent) {
    nextTick(function () {
      const el = leftListEl.value;
      if (!el) return
      const active = el.querySelector('.wtask.is-active');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
    });
  }
}

async function pickTask(row) {
  if (!row) return
  if ((newDraft.value || draftDirty.value) && selectedTask.value && selectedTask.value.id !== row.id) {
    try {
      await ElMessageBox.confirm('当前任务有未保存的作业记录草稿，切换后将丢弃，是否继续？', '草稿将丢弃', {
        confirmButtonText: '丢弃并切换', cancelButtonText: '留在本任务', type: 'warning'
      });
    } catch (e) {
      return
    }
    newDraft.value = null;
    Object.keys(drafts).forEach(function (k) { delete drafts[k]; });
  }
  if (selectedTask.value && selectedTask.value.id === row.id) return
  restoredHint.value = '';
  selectTask(row);
}

function onLeftKeydown(ev) {
  if (!tasks.value.length) return
  const idx = selectedTask.value ? tasks.value.findIndex(function (r) { return r.id === selectedTask.value.id }) : -1;
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault();
    const next = ev.key === 'ArrowDown' ? Math.min(idx + 1, tasks.value.length - 1) : Math.max(idx - 1, 0);
    if (tasks.value[next] && next !== idx) pickTask(tasks.value[next]);
  }
}

function markDirty(row) {
  if (!row) return
  if (row.__new) return
  const d = drafts[row.record_id];
  if (d) {
    d.dirty = true;
    d.finish_time = row.finish_time || '';
  }
}

function validateDraft(d) {
  if (d.finish_qty === null || d.finish_qty === undefined || d.finish_qty === '') return { ok: false, msg: '完成数量必填' }
  if (num(d.finish_qty) < 0) return { ok: false, msg: '完成数量不能为负' }
  if (!d.receive_time) return { ok: false, msg: '领取时间必填' }
  return { ok: true, msg: '' }
}

async function saveRow(row) {
  if (!row || row.__new || savingId.value) return
  const d = drafts[row.record_id];
  if (!d) return
  const v = validateDraft(d);
  if (!v.ok) {
    ElMessage.warning(v.msg);
    return
  }
  let cost = d.cost_minutes;
  if (cost === null || cost === undefined || cost === '') {
    const guess = minutesBetween(d.receive_time, d.finish_time || nowText());
    if (guess !== null) cost = guess;
  }
  savingId.value = row.record_id;
  try {
    const payload = {
      record_no: row.record_no,
      receive_time: d.receive_time,
      finish_qty: num(d.finish_qty),
      cost_minutes: cost === null || cost === undefined || cost === '' ? null : num(cost),
      finish_time: d.finish_time || row.finish_time || null,
      exception_desc: d.exception_desc || ''
    };
    const res = await request({ url: '/lowCode/data/' + TABLE_RECORD + '/' + row.record_id, method: 'put', data: payload });
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '保存失败')
    ElMessage.success('已保存 ' + row.record_no);
    await reloadAfterWrite();
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '未知错误'));
  } finally {
    savingId.value = '';
  }
}

function startNewRow() {
  if (!selectedTask.value || newDraft.value) return
  String(selectedTask.value.task_no || 'TASK').replace(/[^A-Za-z0-9-]/g, '');
  newDraft.value = {
    __new: true,
    record_no: '',
    receive_time: serverNow(),
    finish_qty: null,
    cost_minutes: null,
    finish_time: '',
    exception_desc: '',
    task_id: selectedTask.value.id,
    task_no: selectedTask.value.task_no
  };
  nextTick(function () {
    const el = document.querySelector('.wdzyrw-table .is-new input');
    if (el && el.focus) el.focus();
  });
}
function cancelNewRow() {
  newDraft.value = null;
}

async function saveNewRow() {
  if (!newDraft.value || saving.value) return
  const d = newDraft.value;
  const v = validateDraft(d);
  if (!v.ok) {
    ElMessage.warning(v.msg);
    return
  }
  if (!selectedTask.value) return
  let cost = d.cost_minutes;
  if (cost === null || cost === undefined || cost === '') {
    const guess = minutesBetween(d.receive_time, serverNow());
    if (guess !== null) cost = guess;
  }
  const taskNo = String(selectedTask.value.task_no || 'TASK').replace(/[^A-Za-z0-9-]/g, '');
  const recordNo = ('WR-' + taskNo + '-' + stampFrom(serverNow())).slice(0, 50);
  saving.value = true;
  try {
    const res = await request({
      url: '/lowCode/data/' + TABLE_RECORD,
      method: 'post',
      data: {
        record_no: recordNo,
        receive_time: d.receive_time,
        finish_qty: num(d.finish_qty),
        cost_minutes: cost === null || cost === undefined || cost === '' ? null : num(cost),
        finish_time: serverNow(),
        exception_desc: d.exception_desc || ''
      }
    });
    if (!res || res.code !== 200 || !res.data) throw new Error((res && res.msg) || '新增记录失败')
    const rid = String(res.data);
    const bind = await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: TABLE_TASK,
        mainId: selectedTask.value.id,
        fieldName: RELATE_FIELD,
        relateTable: TABLE_RECORD,
        relateIds: [rid]
      }
    });
    if (!bind || bind.code !== 200) throw new Error((bind && bind.msg) || '关系绑定失败')
    newDraft.value = null;
    ElMessage.success('已记一笔并绑定到 ' + selectedTask.value.task_no);
    await reloadAfterWrite();
  } catch (e) {
    ElMessage.error('记一笔失败：' + (e.message || '未知错误'));
  } finally {
    saving.value = false;
  }
}

function onRowClick(row) {
  if (!row || row.__new) return
  currentRow.value = row;
}

function openDetail(row) {
  if (!row || row.__new) return
  detail.row = row;
  detail.visible = true;
}

function openException(row) {
  if (!selectedTask.value) return
  if (!rows.value.length) {
    ElMessage.warning('该任务还没有作业记录，先记一笔');
    return
  }
  const target = row && !row.__new ? row : (currentRow.value || rows.value[0]);
  exDialog.recordId = target ? target.record_id : '';
  exDialog.text = target ? (drafts[target.record_id] ? drafts[target.record_id].exception_desc : target.exception_desc) || '' : '';
  exDialog.visible = true;
}

async function confirmException() {
  if (exSaving.value) return
  const text = String(exDialog.text || '').trim();
  if (!text) {
    ElMessage.warning('异常说明必填');
    return
  }
  const target = rows.value.filter(function (r) { return r.record_id === exDialog.recordId })[0];
  if (!target) {
    ElMessage.warning('请选择一条记录');
    return
  }
  exSaving.value = true;
  try {
    const d = drafts[target.record_id] || {};
    const put = await request({
      url: '/lowCode/data/' + TABLE_RECORD + '/' + target.record_id,
      method: 'put',
      data: {
        record_no: target.record_no,
        receive_time: d.receive_time || target.receive_time,
        finish_qty: num(d.finish_qty === null || d.finish_qty === undefined ? target.finish_qty : d.finish_qty),
        cost_minutes: d.cost_minutes === null || d.cost_minutes === undefined ? num(target.cost_minutes) : num(d.cost_minutes),
        finish_time: d.finish_time || target.finish_time || null,
        exception_desc: text
      }
    });
    if (!put || put.code !== 200) throw new Error((put && put.msg) || '异常说明写入失败')
    const res = await request({ url: API.returnTask, method: 'post', data: { taskId: selectedTask.value.id, reason: text } });
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '退回失败')
    if (num(res.data) === 0) {
      ElMessage.warning('退回被拦截：状态已变或无异常记录，已重取');
    } else {
      ElMessage.success('已报异常并退回，等待重新派工');
    }
    exDialog.visible = false;
    await reloadAfterWrite();
  } catch (e) {
    ElMessage.error('报异常失败：' + (e.message || '未知错误'));
  } finally {
    exSaving.value = false;
  }
}

async function askComplete() {
  if (!selectedTask.value || !canFinish.value || finishing.value) return
  const taskNo = summary.task_no || selectedTask.value.task_no;
  try {
    await ElMessageBox.confirm(
      '任务 ' + taskNo + '：' + totals.value.cnt + ' 笔记录、完成合计 ' + fmt(totals.value.finish) + '。交回后转「已完成」且记录不可再改，确认交回？',
      '完成任务确认',
      { confirmButtonText: '确认交回', cancelButtonText: '再看看', type: 'warning' }
    );
  } catch (e) {
    return
  }
  finishing.value = true;
  try {
    const res = await request({ url: API.complete, method: 'post', data: { taskId: selectedTask.value.id, userId: operatorId } });
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '交回失败')
    if (num(res.data) === 0) {
      ElMessage.warning('交回被拦截：记录为 0 或状态已变，已重取');
    } else {
      ElMessage.success('已交回，任务转已完成');
    }
    await reloadAfterWrite();
  } catch (e) {
    ElMessage.error('交回失败：' + (e.message || '未知错误'));
  } finally {
    finishing.value = false;
  }
}

async function reloadAfterWrite() {
  const keepId = selectedTask.value ? selectedTask.value.id : '';
  await Promise.all([loadTasks(keepId), loadStat()]);
  if (selectedTask.value) await loadRecords(selectedTask.value.id);
}

async function reloadAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadStat(), loadTasks(selectedTask.value ? selectedTask.value.id : '')]);
    if (selectedTask.value) await loadRecords(selectedTask.value.id);
  } finally {
    refreshing.value = false;
  }
}

function pickType(value) {
  if (filters.type === value) return
  filters.type = value;
  onFilterChange();
}

function onFilterChange() {
  restoredHint.value = '';
  page.value = 1;
  if (newDraft.value) newDraft.value = null;
  Object.keys(drafts).forEach(function (k) { delete drafts[k]; });
  loadStat();
  loadTasks('');
}

function turnPage(p) {
  page.value = p;
  loadTasks(selectedTask.value ? selectedTask.value.id : '');
}

function clearFilters() {
  filters.type = '';
  filters.status = '';
  filters.keyword = '';
  mine.value = false;
  onFilterChange();
}

function writeUrl() {
  try {
    const q = new URLSearchParams();
    if (filters.type) q.set('type', filters.type);
    if (filters.status) q.set('status', filters.status);
    if (page.value > 1) q.set('page', String(page.value));
    if (selectedTask.value) q.set('task', selectedTask.value.id);
    const qs = q.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  } catch (e) { /* 地址栏不可写时忽略 */ }
}

function restoreFromUrl() {
  try {
    const q = new URLSearchParams(location.search);
    filters.type = q.get('type') || '';
    filters.status = q.get('status') || '';
    page.value = Math.max(1, num(q.get('page') || '1'));
    return q.get('task') || ''
  } catch (e) {
    return ''
  }
}

onMounted(function () {
  const wantTask = restoreFromUrl();
  loadStat();
  loadTasks(wantTask).then(function () {
    if (wantTask && (!selectedTask.value || selectedTask.value.id !== wantTask)) {
      restoredHint.value = '原任务不在第 1 页，已回到首条';
    }
  });
});
onBeforeUnmount(function () {
  disposed = true;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[12] || (_cache[12] = createElementVNode("h2", { class: "wdzyrw-head__title" }, "我的作业任务", -1)),
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wdzyrw-head__badge" }, "A3 主从工作台 · 2 栏", -1)),
          createElementVNode("span", _hoisted_5, "登录人 " + toDisplayString(unref(operatorName)), 1)
        ]),
        _cache[20] || (_cache[20] = createElementVNode("p", { class: "wdzyrw-head__sub" }, "左选作业任务、右看该任务的作业记录；行内填完成数量与耗时即落库，合计随填即变；记录 0 条不能交回，异常必填才可退回。", -1)),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("div", _hoisted_7, [
            createElementVNode("span", _hoisted_8, toDisplayString(fmt(stat.task_cnt)), 1),
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "wkpi__label" }, "作业任务", -1))
          ]),
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", _hoisted_10, toDisplayString(fmt(stat.pending_cnt)), 1),
            _cache[15] || (_cache[15] = createElementVNode("span", { class: "wkpi__label" }, "待领取", -1))
          ]),
          createElementVNode("div", _hoisted_11, [
            createElementVNode("span", _hoisted_12, toDisplayString(fmt(stat.doing_cnt)), 1),
            _cache[16] || (_cache[16] = createElementVNode("span", { class: "wkpi__label" }, "作业中", -1))
          ]),
          createElementVNode("div", _hoisted_13, [
            createElementVNode("span", _hoisted_14, toDisplayString(fmt(stat.done_cnt)), 1),
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "wkpi__label" }, "已完成", -1))
          ]),
          createElementVNode("div", _hoisted_15, [
            createElementVNode("span", _hoisted_16, toDisplayString(fmt(stat.record_cnt)), 1),
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "wkpi__label" }, "作业记录", -1))
          ]),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("span", _hoisted_18, toDisplayString(fmt(stat.finish_sum)), 1),
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "wkpi__label" }, "完成合计", -1))
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_19, [
        createElementVNode("span", _hoisted_20, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Clock))
            ]),
            _: 1
          }),
          createElementVNode("span", null, "数据截至 " + toDisplayString(stat.stat_time || '—'), 1)
        ]),
        (restoredHint.value)
          ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(restoredHint.value), 1))
          : createCommentVNode("", true),
        createVNode(_component_el_switch, {
          modelValue: mine.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((mine).value = $event)),
          size: "small",
          "active-text": "只看我的",
          onChange: onFilterChange
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          class: "wdzyrw-clear",
          size: "small",
          text: "",
          icon: unref(RefreshLeft),
          disabled: !hasFilter.value,
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode(" 清除筛选 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          class: "wdzyrw-refresh",
          size: "small",
          type: "primary",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    (statError.value)
      ? (openBlock(), createElementBlock("div", _hoisted_22, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(WarningFilled))
            ]),
            _: 1
          }),
          createElementVNode("span", null, "统计加载失败：" + toDisplayString(statError.value), 1),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            type: "primary",
            onClick: loadStat
          }, {
            default: withCtx(() => [...(_cache[23] || (_cache[23] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_23, [
      createElementVNode("aside", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "wdzyrw-left__title" }, "① 作业任务", -1)),
            createElementVNode("span", _hoisted_27, "共 " + toDisplayString(taskTotal.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_28, [
            (openBlock(), createElementBlock(Fragment, null, renderList(TYPE_OPTIONS, (opt) => {
              return createElementVNode("button", {
                key: 'ty' + opt.value,
                type: "button",
                class: normalizeClass(["wdzyrw-seg__btn", { 'is-on': filters.type === opt.value }]),
                "aria-pressed": filters.type === opt.value ? 'true' : 'false',
                onClick: $event => (pickType(opt.value))
              }, [
                createTextVNode(toDisplayString(opt.label), 1),
                (opt.value && typeCounts[opt.value] !== undefined)
                  ? (openBlock(), createElementBlock("em", _hoisted_30, toDisplayString(typeCounts[opt.value]), 1))
                  : createCommentVNode("", true)
              ], 10, _hoisted_29)
            }), 64))
          ]),
          createElementVNode("div", _hoisted_31, [
            createVNode(_component_el_select, {
              modelValue: filters.status,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.status) = $event)),
              size: "small",
              class: "wdzyrw-status",
              placeholder: "全部状态",
              onChange: onFilterChange
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_OPTIONS, (s) => {
                  return createVNode(_component_el_option, {
                    key: 'st' + s.value,
                    label: s.label,
                    value: s.value
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: filters.keyword,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
              size: "small",
              class: "wdzyrw-kw",
              placeholder: "任务号 / 领取人",
              clearable: "",
              "prefix-icon": unref(Search),
              onKeyup: withKeys(onFilterChange, ["enter"]),
              onClear: onFilterChange
            }, null, 8, ["modelValue", "prefix-icon"])
          ])
        ]),
        createElementVNode("div", {
          ref_key: "leftListEl",
          ref: leftListEl,
          class: "wdzyrw-left__list",
          tabindex: "0",
          onKeydown: onLeftKeydown
        }, [
          (leftError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(WarningFilled))
                  ]),
                  _: 1
                }),
                _cache[26] || (_cache[26] = createElementVNode("b", null, "任务卡加载失败", -1)),
                createElementVNode("span", null, toDisplayString(leftError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  text: "",
                  type: "primary",
                  onClick: _cache[3] || (_cache[3] = $event => (loadTasks()))
                }, {
                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (leftLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("span", {
                      key: 'sk' + n,
                      class: "wdzyrw-skel__card"
                    })
                  }), 64)),
                  _cache[27] || (_cache[27] = createElementVNode("em", { class: "wdzyrw-skel__note" }, "加载中…", -1))
                ]))
              : (!tasks.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DocumentRemove))
                      ]),
                      _: 1
                    }),
                    _cache[29] || (_cache[29] = createElementVNode("b", null, "该筛选下没有作业任务", -1)),
                    createElementVNode("span", null, "当前类型 " + toDisplayString(filters.type || '全部') + " · 状态 " + toDisplayString(filters.status || '全部'), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      text: "",
                      type: "primary",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(tasks.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["wtask", { 'is-active': selectedTask.value && selectedTask.value.id === row.id, 'is-overdue': Number(row.overdue_flag) === 1 }]),
                      "aria-selected": selectedTask.value && selectedTask.value.id === row.id ? 'true' : 'false',
                      onClick: $event => (pickTask(row))
                    }, [
                      _cache[30] || (_cache[30] = createElementVNode("span", {
                        class: "wtask__bar",
                        "aria-hidden": "true"
                      }, null, -1)),
                      createElementVNode("span", _hoisted_36, [
                        createElementVNode("span", _hoisted_37, toDisplayString(row.task_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["wtask__tag", 'is-' + tone(row.status_name)])
                        }, toDisplayString(row.status_name || '—'), 3)
                      ]),
                      createElementVNode("span", _hoisted_38, [
                        createElementVNode("span", _hoisted_39, toDisplayString(row.task_type_name), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["wtask__prio", 'prio-' + (row.task_priority || '')])
                        }, toDisplayString(row.task_priority || '未定'), 3),
                        createElementVNode("span", _hoisted_40, toDisplayString(row.receive_user || '未领取'), 1)
                      ]),
                      createElementVNode("span", _hoisted_41, [
                        createElementVNode("span", _hoisted_42, toDisplayString(row.plan_finish_time || '—'), 1),
                        createElementVNode("span", _hoisted_43, [
                          createTextVNode(toDisplayString(row.record_cnt) + " 笔 / 完成 ", 1),
                          createElementVNode("b", null, toDisplayString(fmt(row.finish_sum)), 1)
                        ])
                      ])
                    ], 10, _hoisted_35))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_44, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((page).value = $event)),
            "page-size": PER_PAGE,
            total: taskTotal.value,
            layout: "prev, pager, next",
            "pager-count": 5,
            background: "",
            small: "",
            disabled: leftLoading.value,
            onCurrentChange: turnPage
          }, null, 8, ["current-page", "total", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          (summary.task_no)
            ? (openBlock(), createElementBlock("div", _hoisted_47, [
                createElementVNode("span", _hoisted_48, toDisplayString(summary.task_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["wdzyrw-sum__tag", 'is-' + tone(summary.status_name)])
                }, toDisplayString(summary.status_name || '—'), 3),
                createElementVNode("span", _hoisted_49, [
                  _cache[31] || (_cache[31] = createTextVNode("类型 ", -1)),
                  createElementVNode("b", null, toDisplayString(summary.task_type_name || '—'), 1)
                ]),
                createElementVNode("span", _hoisted_50, [
                  _cache[32] || (_cache[32] = createTextVNode("优先级 ", -1)),
                  createElementVNode("b", null, toDisplayString(summary.task_priority || '—'), 1)
                ]),
                createElementVNode("span", _hoisted_51, [
                  _cache[33] || (_cache[33] = createTextVNode("领取人 ", -1)),
                  createElementVNode("b", null, toDisplayString(summary.receive_user || '未领取'), 1)
                ]),
                createElementVNode("span", _hoisted_52, [
                  _cache[34] || (_cache[34] = createTextVNode("计划完成 ", -1)),
                  createElementVNode("b", null, toDisplayString(summary.plan_finish_time || '—'), 1)
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_53, "点左侧任一任务卡看它的作业记录")),
          createElementVNode("div", _hoisted_54, [
            createVNode(_component_el_button, {
              class: "wdzyrw-addrow",
              size: "small",
              icon: unref(DocumentAdd),
              disabled: !selectedTask.value || newDraft.value !== null,
              onClick: startNewRow
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode(" 记一笔 ", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_55, [
          (rightError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_56, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(WarningFilled))
                  ]),
                  _: 1
                }),
                _cache[37] || (_cache[37] = createElementVNode("b", null, "作业记录加载失败", -1)),
                createElementVNode("span", null, toDisplayString(rightError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  text: "",
                  type: "primary",
                  onClick: _cache[5] || (_cache[5] = $event => (loadRecords(selectedTask.value && selectedTask.value.id)))
                }, {
                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (rightLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                    return createElementVNode("span", {
                      key: 'rk' + n,
                      class: "wdzyrw-skel__row"
                    })
                  }), 64)),
                  _cache[38] || (_cache[38] = createElementVNode("em", { class: "wdzyrw-skel__note" }, "加载中…", -1))
                ]))
              : (!selectedTask.value)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DocumentRemove))
                      ]),
                      _: 1
                    }),
                    _cache[39] || (_cache[39] = createElementVNode("b", null, "还没选任务", -1)),
                    _cache[40] || (_cache[40] = createElementVNode("span", null, "先在左侧点一张任务卡", -1))
                  ]))
                : (!rows.value.length && newDraft.value === null)
                  ? (openBlock(), createElementBlock("div", _hoisted_59, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(DocumentRemove))
                        ]),
                        _: 1
                      }),
                      _cache[42] || (_cache[42] = createElementVNode("b", null, "该任务还没有作业记录", -1)),
                      _cache[43] || (_cache[43] = createElementVNode("span", null, "记一笔后可交回任务", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        onClick: startNewRow
                      }, {
                        default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                          createTextVNode("记一笔", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createBlock(_component_el_table, {
                      key: 4,
                      class: "wdzyrw-table",
                      data: tableData.value,
                      "row-key": rowKey,
                      size: "small",
                      border: "",
                      "row-class-name": rowClass,
                      onRowClick: onRowClick
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "记录号",
                          width: "140"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.__new)
                              ? (openBlock(), createElementBlock("span", _hoisted_60, "新记录（保存后生成）"))
                              : (openBlock(), createElementBlock("span", _hoisted_61, [
                                  createVNode(_component_el_button, {
                                    class: "wdzyrw-link",
                                    text: "",
                                    size: "small",
                                    title: row.record_no,
                                    onClick: withModifiers($event => (openDetail(row)), ["stop"])
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.record_no), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["title", "onClick"]),
                                  (hasException(row))
                                    ? (openBlock(), createElementBlock("span", _hoisted_62, "异常"))
                                    : createCommentVNode("", true)
                                ]))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "领取时间",
                          width: "138"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_date_picker, {
                              modelValue: editOf(row).receive_time,
                              "onUpdate:modelValue": $event => ((editOf(row).receive_time) = $event),
                              type: "datetime",
                              size: "small",
                              format: "YYYY-MM-DD HH:mm",
                              "value-format": "YYYY-MM-DD HH:mm",
                              clearable: false,
                              class: "wdzyrw-cellinput",
                              onChange: $event => (markDirty(row))
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "完成数量",
                          width: "84"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_input_number, {
                              modelValue: editOf(row).finish_qty,
                              "onUpdate:modelValue": $event => ((editOf(row).finish_qty) = $event),
                              size: "small",
                              min: 0,
                              precision: 0,
                              controls: false,
                              class: "wdzyrw-cellinput is-num",
                              onChange: $event => (markDirty(row))
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "耗时（分钟）",
                          width: "96"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_input_number, {
                              modelValue: editOf(row).cost_minutes,
                              "onUpdate:modelValue": $event => ((editOf(row).cost_minutes) = $event),
                              size: "small",
                              min: 0,
                              precision: 0,
                              controls: false,
                              placeholder: '自动',
                              class: "wdzyrw-cellinput is-num",
                              onChange: $event => (markDirty(row))
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "完成时间",
                          width: "128"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.__new)
                              ? (openBlock(), createElementBlock("span", _hoisted_63, "保存时按当前时刻"))
                              : (openBlock(), createElementBlock("span", _hoisted_64, toDisplayString(row.finish_time || '—'), 1))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "异常说明",
                          "min-width": "170"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_input, {
                              modelValue: editOf(row).exception_desc,
                              "onUpdate:modelValue": $event => ((editOf(row).exception_desc) = $event),
                              size: "small",
                              maxlength: "200",
                              placeholder: "无异常可留空",
                              class: "wdzyrw-cellinput",
                              onChange: $event => (markDirty(row))
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "104",
                          fixed: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.__new)
                              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    type: "primary",
                                    loading: saving.value,
                                    onClick: withModifiers(saveNewRow, ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                      createTextVNode("保存", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["loading"]),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    text: "",
                                    disabled: saving.value,
                                    onClick: withModifiers(cancelNewRow, ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                      createTextVNode("取消", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled"])
                                ], 64))
                              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    type: "primary",
                                    link: "",
                                    disabled: !isDirty(row) || savingId.value === row.record_id,
                                    onClick: withModifiers($event => (saveRow(row)), ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                      createTextVNode(" 保存 ", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled", "onClick"]),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    link: "",
                                    disabled: row.__new,
                                    onClick: withModifiers($event => (openException(row)), ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                                      createTextVNode("报异常", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled", "onClick"])
                                ], 64))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]))
        ]),
        createElementVNode("div", {
          class: normalizeClass(["wdzyrw-total", { 'is-dirty': draftDirty.value }])
        }, [
          createElementVNode("span", _hoisted_65, [
            _cache[48] || (_cache[48] = createTextVNode("记录 ", -1)),
            createElementVNode("b", null, toDisplayString(totals.value.cnt), 1),
            _cache[49] || (_cache[49] = createTextVNode(" 笔", -1))
          ]),
          createElementVNode("span", _hoisted_66, [
            _cache[50] || (_cache[50] = createTextVNode("完成合计 ", -1)),
            createElementVNode("b", _hoisted_67, toDisplayString(fmt(totals.value.finish)), 1)
          ]),
          createElementVNode("span", _hoisted_68, [
            _cache[51] || (_cache[51] = createTextVNode("耗时合计 ", -1)),
            createElementVNode("b", null, toDisplayString(fmt(totals.value.cost)), 1),
            _cache[52] || (_cache[52] = createTextVNode(" 分钟", -1))
          ]),
          createElementVNode("span", _hoisted_69, [
            _cache[53] || (_cache[53] = createTextVNode("异常 ", -1)),
            createElementVNode("b", _hoisted_70, toDisplayString(totals.value.exception), 1),
            _cache[54] || (_cache[54] = createTextVNode(" 笔", -1))
          ]),
          (draftDirty.value)
            ? (openBlock(), createElementBlock("span", _hoisted_71, "有未保存的修改，保存后合计以服务为准"))
            : (sumDiff.value !== 0)
              ? (openBlock(), createElementBlock("span", _hoisted_72, "与服务差额 " + toDisplayString(sumDiff.value), 1))
              : createCommentVNode("", true)
        ], 2),
        createElementVNode("div", _hoisted_73, [
          (!canFinish.value)
            ? (openBlock(), createElementBlock("span", _hoisted_74, toDisplayString(finishHint.value), 1))
            : (openBlock(), createElementBlock("span", _hoisted_75, "交回后任务转「已完成」，记录不可再改")),
          createElementVNode("div", _hoisted_76, [
            createVNode(_component_el_button, {
              size: "small",
              icon: unref(Warning),
              disabled: !canReturn.value,
              onClick: _cache[6] || (_cache[6] = $event => (openException(null)))
            }, {
              default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                createTextVNode("报异常", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"]),
            createVNode(_component_el_button, {
              class: "wdzyrw-submit",
              size: "small",
              type: "primary",
              icon: unref(CircleCheck),
              disabled: !canFinish.value,
              loading: finishing.value,
              onClick: askComplete
            }, {
              default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                createTextVNode(" 完成任务 ", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled", "loading"])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: exDialog.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((exDialog.visible) = $event)),
      title: "报异常并退回",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: exSaving.value,
          onClick: _cache[9] || (_cache[9] = $event => (exDialog.visible = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: exSaving.value,
          onClick: confirmException
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "88px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "作业任务" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  "model-value": summary.task_no || '—',
                  disabled: ""
                }, null, 8, ["model-value"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "记录号" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: exDialog.recordId,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((exDialog.recordId) = $event)),
                  placeholder: "选一条记录",
                  class: "wdzyrw-full"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (r) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: r.record_id,
                        label: r.record_no,
                        value: r.record_id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "异常说明",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: exDialog.text,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((exDialog.text) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "写清异常原因与影响（必填，≤200 字）"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((detail.visible) = $event)),
      title: "作业记录详情",
      size: "420px",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "记录号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row.record_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属任务" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row.task_no || summary.task_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "领取时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row.receive_time || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "完成数量" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fmt(detail.row.finish_qty)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "耗时（分钟）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fmt(detail.row.cost_minutes)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "完成时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row.finish_time || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "异常说明" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row.exception_desc || '无'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d5826960"]]);

export { Page, Page as default };
