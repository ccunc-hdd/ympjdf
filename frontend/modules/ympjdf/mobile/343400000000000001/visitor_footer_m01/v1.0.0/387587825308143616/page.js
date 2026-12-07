const { openBlock, createElementBlock, createStaticVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _sfc_main = {  };

const _hoisted_1 = { class: "m-footer" };

function _sfc_render(_ctx, _cache) {
  return (openBlock(), createElementBlock("footer", _hoisted_1, [...(_cache[0] || (_cache[0] = [
    createStaticVNode("<div class=\"m-footer-main\" data-v-7723f1e9><div class=\"m-footer-brand\" data-v-7723f1e9><span data-v-7723f1e9>北京苏柏亚科技有限公司</span></div><div class=\"m-footer-contact\" data-v-7723f1e9><span data-v-7723f1e9><i class=\"fa-solid fa-phone\" data-v-7723f1e9></i> 010-60935298</span><span data-v-7723f1e9><i class=\"fa-solid fa-phone\" data-v-7723f1e9></i> 4006630810</span></div></div><div class=\"m-footer-copyright\" data-v-7723f1e9>京公网安备11011502006198号·京ICP备14033798号</div>", 2)
  ]))]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-7723f1e9"]]);

export { Page, Page as default };
