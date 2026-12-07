const { openBlock, createElementBlock, createElementVNode, createTextVNode, createStaticVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "site-foot" };


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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

// 返回首页：兼容 /portal、/app/{appKey}/portal、/portal/site/{siteCode} 等门户形态
const goHome = () => {
  const path = window.location.pathname;
  const match = path.match(/^(.*\/portal\/site\/[^/]+)/) || path.match(/^(.*\/portal)/);
  const target = match ? match[1] : '/portal';
  if (path === target || path === target + '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return
  }
  window.location.href = target;
};

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("footer", _hoisted_1, [
    createElementVNode("div", { class: "foot-wrap foot-grid" }, [
      createElementVNode("div", { class: "foot-col" }, [
        createElementVNode("a", {
          class: "foot-brand",
          href: "javascript:;",
          onClick: goHome
        }, [...(_cache[0] || (_cache[0] = [
          createElementVNode("i", { class: "fa-solid fa-cube" }, null, -1),
          createElementVNode("b", null, "苏柏亚", -1)
        ]))]),
        _cache[1] || (_cache[1] = createElementVNode("p", { class: "foot-slogan" }, [
          createTextVNode("AI 驱动的软件生产与运营平台"),
          createElementVNode("br"),
          createTextVNode("推动企业 OPD 落地，推动社会 AI 转型")
        ], -1))
      ]),
      _cache[2] || (_cache[2] = createStaticVNode("<div class=\"foot-col addr\" data-v-e8da0268><h4 data-v-e8da0268>公司总部-北京</h4><p data-v-e8da0268> 北京市朝阳区大屯东路金泉广场 9F<br data-v-e8da0268> 电话：<a href=\"tel:01060935298\" data-v-e8da0268>010-60935298</a><br data-v-e8da0268><a href=\"tel:4006630810\" data-v-e8da0268>4006630810</a></p></div><div class=\"foot-col addr\" data-v-e8da0268><h4 data-v-e8da0268>分公司-苏州</h4><p data-v-e8da0268> 苏州工业园区唯华路 2 号<br data-v-e8da0268> 电话：<a href=\"tel:051252629027\" data-v-e8da0268>0512-52629027</a></p></div><div class=\"foot-col addr\" data-v-e8da0268><h4 data-v-e8da0268>分公司-广州</h4><p data-v-e8da0268> 广州市天河区建中路 59 号 302A<br data-v-e8da0268> 电话：<a href=\"tel:18870615623\" data-v-e8da0268>18870615623</a></p></div>", 3))
    ]),
    createElementVNode("div", { class: "foot-bottom" }, [
      _cache[3] || (_cache[3] = createElementVNode("a", {
        href: "https://beian.mps.gov.cn/",
        target: "_blank",
        rel: "noopener"
      }, "京公网安备 11011502006198号", -1)),
      _cache[4] || (_cache[4] = createElementVNode("span", null, "·", -1)),
      _cache[5] || (_cache[5] = createElementVNode("a", {
        href: "https://beian.miit.gov.cn/",
        target: "_blank",
        rel: "noopener"
      }, "京ICP备14033798号", -1)),
      _cache[6] || (_cache[6] = createElementVNode("span", null, "·", -1)),
      createElementVNode("a", {
        href: "javascript:;",
        onClick: goHome
      }, "返回首页")
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e8da0268"]]);

export { Page, Page as default };
