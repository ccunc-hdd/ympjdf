const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, createElementVNode, normalizeClass, withDirectives, toDisplayString, createBlock, Fragment, renderList, vShow, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { class: "lc-form-tab-layout is-horizontal" };
const _hoisted_5 = { class: "lc-form-tab-nav" };
const _hoisted_6 = { class: "lc-form-tab-content" };
const _hoisted_7 = { class: "lc-tab-pane" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { class: "lc-tab-pane" };
const _hoisted_16 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const metadataStore = useMetadataStore();

const props = __props;

const route = useRoute();
const router = useRouter();
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('387759908566732800');
const tableName = ref('lc_work_task_ympjdf');
const appId = ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};


// === 选项卡状态 ===
const activeTabName = ref("detail");

const task_typeOptions = ref([]);
const task_priorityOptions = ref([]);
const task_statusOptions = ref([]);

const form = reactive({
  task_no: undefined,
  task_type: undefined,
  task_priority: undefined,
  receive_user: undefined,
  plan_finish_time: undefined,
  actual_finish_time: undefined,
  task_status: undefined,
  work_records: undefined,
  inbound_rel: undefined,
  outbound_rel: undefined,
});

const rules = computed(() => {
  const r = {};
  r.task_no = [{ required: true, message: '请输入任务单号', trigger: 'blur' }];
  r.task_type = [{ required: true, message: '请输入任务类型', trigger: 'blur' }];
  r.task_priority = [{ required: true, message: '请输入优先级', trigger: 'blur' }];
  r.plan_finish_time = [{ required: true, message: '请输入计划完成时间', trigger: 'blur' }];
  r.task_status = [{ required: true, message: '请输入任务状态', trigger: 'blur' }];
  return r;
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  metadataStore.getCategoryTree('lc_work_task_ympjdf_task_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      task_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      task_typeOptions.value = data || [];
    }
  });
  task_priorityOptions.value = [{"id":"高","label":"高","name":"高"},{"id":"中","label":"中","name":"中"},{"id":"低","label":"低","name":"低"}];
  metadataStore.getCategoryTree('lc_work_task_ympjdf_task_status', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      task_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      task_statusOptions.value = data || [];
    }
  });
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form,
          rules: rules.value,
          ref_key: "formRef",
          ref: formRef,
          "label-width": "160px",
          class: "lc-table-form",
          disabled: isReadOnly.value
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'detail' }]),
                  onClick: _cache[0] || (_cache[0] = $event => (activeTabName.value = 'detail'))
                }, "内容详情", 2),
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'work_records' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (activeTabName.value = 'work_records'))
                }, [...(_cache[13] || (_cache[13] = [
                  createElementVNode("span", null, "作业记录", -1)
                ]))], 2)
              ]),
              createElementVNode("div", _hoisted_6, [
                withDirectives(createElementVNode("div", _hoisted_7, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "任务单号",
                            prop: "task_no"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.task_no), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.task_no,
                                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.task_no) = $event)),
                                    placeholder: "请输入任务单号"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "任务类型",
                            prop: "task_type"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(getLabel(task_typeOptions.value, form.task_type)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.task_type,
                                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.task_type) = $event)),
                                    placeholder: "请选择任务类型",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(task_typeOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "优先级",
                            prop: "task_priority"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(getLabel(task_priorityOptions.value, form.task_priority)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.task_priority,
                                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.task_priority) = $event)),
                                    placeholder: "请选择优先级",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(task_priorityOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "领取人",
                            prop: "receive_user"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.receive_user), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.receive_user,
                                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.receive_user) = $event)),
                                    placeholder: "请输入领取人"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划完成时间",
                            prop: "plan_finish_time"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.plan_finish_time), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.plan_finish_time,
                                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.plan_finish_time) = $event)),
                                    type: "datetime",
                                    "value-format": "YYYY-MM-DD HH:mm:ss",
                                    placeholder: "选择日期时间",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "实际完成时间",
                            prop: "actual_finish_time"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.actual_finish_time), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.actual_finish_time,
                                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.actual_finish_time) = $event)),
                                    type: "datetime",
                                    "value-format": "YYYY-MM-DD HH:mm:ss",
                                    placeholder: "选择日期时间",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "任务状态",
                            prop: "task_status"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(task_statusOptions.value, form.task_status)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.task_status,
                                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.task_status) = $event)),
                                    placeholder: "请选择任务状态",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(task_statusOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "关联入库单",
                            prop: "inbound_rel"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.inbound_rel,
                                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.inbound_rel) = $event)),
                                "table-name": "lc_work_task_ympjdf",
                                "column-name": "inbound_rel",
                                "dialog-type": "select",
                                "show-type": "title",
                                placeholder: "请选择关联入库单",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "关联出库单",
                            prop: "outbound_rel"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.outbound_rel,
                                "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.outbound_rel) = $event)),
                                "table-name": "lc_work_task_ympjdf",
                                "column-name": "outbound_rel",
                                "dialog-type": "select",
                                "show-type": "title",
                                placeholder: "请选择关联出库单",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'detail']
                ]),
                withDirectives(createElementVNode("div", _hoisted_15, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "作业记录",
                            prop: "work_records"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.work_records,
                                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.work_records) = $event)),
                                "table-name": "lc_work_task_ympjdf",
                                "column-name": "work_records",
                                "dialog-type": "insert",
                                "show-type": "table",
                                placeholder: "请选择作业记录",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'work_records']
                ])
              ])
            ])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_16, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4a39b0a4"]]);

export { Page, Page as default };
