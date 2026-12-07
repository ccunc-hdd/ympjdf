const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, unref, createVNode, withCtx, createTextVNode, normalizeClass, Fragment, renderList, withDirectives, createBlock, withModifiers, resolveDynamicComponent, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

/**!
 * Sortable 1.15.7
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}

var version = "1.15.7";

function userAgent(pattern) {
  if (typeof window !== 'undefined' && window.navigator) {
    return !! /*@__PURE__*/navigator.userAgent.match(pattern);
  }
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
var Edge = userAgent(/Edge/i);
var FireFox = userAgent(/firefox/i);
var Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i);
var IOS = userAgent(/iP(ad|od|hone)/i);
var ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i);

var captureMode = {
  capture: false,
  passive: false
};
function on(el, event, fn) {
  el.addEventListener(event, fn, !IE11OrLess && captureMode);
}
function off(el, event, fn) {
  el.removeEventListener(event, fn, !IE11OrLess && captureMode);
}
function matches( /**HTMLElement*/el, /**String*/selector) {
  if (!selector) return;
  selector[0] === '>' && (selector = selector.substring(1));
  if (el) {
    try {
      if (el.matches) {
        return el.matches(selector);
      } else if (el.msMatchesSelector) {
        return el.msMatchesSelector(selector);
      } else if (el.webkitMatchesSelector) {
        return el.webkitMatchesSelector(selector);
      }
    } catch (_) {
      return false;
    }
  }
  return false;
}
function getParentOrHost(el) {
  return el.host && el !== document && el.host.nodeType && el.host !== el ? el.host : el.parentNode;
}
function closest( /**HTMLElement*/el, /**String*/selector, /**HTMLElement*/ctx, includeCTX) {
  if (el) {
    ctx = ctx || document;
    do {
      if (selector != null && (selector[0] === '>' ? el.parentNode === ctx && matches(el, selector) : matches(el, selector)) || includeCTX && el === ctx) {
        return el;
      }
      if (el === ctx) break;
      /* jshint boss:true */
    } while (el = getParentOrHost(el));
  }
  return null;
}
var R_SPACE = /\s+/g;
function toggleClass(el, name, state) {
  if (el && name) {
    if (el.classList) {
      el.classList[state ? 'add' : 'remove'](name);
    } else {
      var className = (' ' + el.className + ' ').replace(R_SPACE, ' ').replace(' ' + name + ' ', ' ');
      el.className = (className + (state ? ' ' + name : '')).replace(R_SPACE, ' ');
    }
  }
}
function css(el, prop, val) {
  var style = el && el.style;
  if (style) {
    if (val === void 0) {
      if (document.defaultView && document.defaultView.getComputedStyle) {
        val = document.defaultView.getComputedStyle(el, '');
      } else if (el.currentStyle) {
        val = el.currentStyle;
      }
      return prop === void 0 ? val : val[prop];
    } else {
      if (!(prop in style) && prop.indexOf('webkit') === -1) {
        prop = '-webkit-' + prop;
      }
      style[prop] = val + (typeof val === 'string' ? '' : 'px');
    }
  }
}
function matrix(el, selfOnly) {
  var appliedTransforms = '';
  if (typeof el === 'string') {
    appliedTransforms = el;
  } else {
    do {
      var transform = css(el, 'transform');
      if (transform && transform !== 'none') {
        appliedTransforms = transform + ' ' + appliedTransforms;
      }
      /* jshint boss:true */
    } while (!selfOnly && (el = el.parentNode));
  }
  var matrixFn = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  /*jshint -W056 */
  return matrixFn && new matrixFn(appliedTransforms);
}
function find(ctx, tagName, iterator) {
  if (ctx) {
    var list = ctx.getElementsByTagName(tagName),
      i = 0,
      n = list.length;
    if (iterator) {
      for (; i < n; i++) {
        iterator(list[i], i);
      }
    }
    return list;
  }
  return [];
}
function getWindowScrollingElement() {
  var scrollingElement = document.scrollingElement;
  if (scrollingElement) {
    return scrollingElement;
  } else {
    return document.documentElement;
  }
}

/**
 * Returns the "bounding client rect" of given element
 * @param  {HTMLElement} el                       The element whose boundingClientRect is wanted
 * @param  {[Boolean]} relativeToContainingBlock  Whether the rect should be relative to the containing block of (including) the container
 * @param  {[Boolean]} relativeToNonStaticParent  Whether the rect should be relative to the relative parent of (including) the contaienr
 * @param  {[Boolean]} undoScale                  Whether the container's scale() should be undone
 * @param  {[HTMLElement]} container              The parent the element will be placed in
 * @return {Object}                               The boundingClientRect of el, with specified adjustments
 */
function getRect(el, relativeToContainingBlock, relativeToNonStaticParent, undoScale, container) {
  if (!el.getBoundingClientRect && el !== window) return;
  var elRect, top, left, bottom, right, height, width;
  if (el !== window && el.parentNode && el !== getWindowScrollingElement()) {
    elRect = el.getBoundingClientRect();
    top = elRect.top;
    left = elRect.left;
    bottom = elRect.bottom;
    right = elRect.right;
    height = elRect.height;
    width = elRect.width;
  } else {
    top = 0;
    left = 0;
    bottom = window.innerHeight;
    right = window.innerWidth;
    height = window.innerHeight;
    width = window.innerWidth;
  }
  if ((relativeToContainingBlock || relativeToNonStaticParent) && el !== window) {
    // Adjust for translate()
    container = container || el.parentNode;

    // solves #1123 (see: https://stackoverflow.com/a/37953806/6088312)
    // Not needed on <= IE11
    if (!IE11OrLess) {
      do {
        if (container && container.getBoundingClientRect && (css(container, 'transform') !== 'none' || relativeToNonStaticParent && css(container, 'position') !== 'static')) {
          var containerRect = container.getBoundingClientRect();

          // Set relative to edges of padding box of container
          top -= containerRect.top + parseInt(css(container, 'border-top-width'));
          left -= containerRect.left + parseInt(css(container, 'border-left-width'));
          bottom = top + elRect.height;
          right = left + elRect.width;
          break;
        }
        /* jshint boss:true */
      } while (container = container.parentNode);
    }
  }
  if (undoScale && el !== window) {
    // Adjust for scale()
    var elMatrix = matrix(container || el),
      scaleX = elMatrix && elMatrix.a,
      scaleY = elMatrix && elMatrix.d;
    if (elMatrix) {
      top /= scaleY;
      left /= scaleX;
      width /= scaleX;
      height /= scaleY;
      bottom = top + height;
      right = left + width;
    }
  }
  return {
    top: top,
    left: left,
    bottom: bottom,
    right: right,
    width: width,
    height: height
  };
}

/**
 * Checks if a side of an element is scrolled past a side of its parents
 * @param  {HTMLElement}  el           The element who's side being scrolled out of view is in question
 * @param  {String}       elSide       Side of the element in question ('top', 'left', 'right', 'bottom')
 * @param  {String}       parentSide   Side of the parent in question ('top', 'left', 'right', 'bottom')
 * @return {HTMLElement}               The parent scroll element that the el's side is scrolled past, or null if there is no such element
 */
function isScrolledPast(el, elSide, parentSide) {
  var parent = getParentAutoScrollElement(el, true),
    elSideVal = getRect(el)[elSide];

  /* jshint boss:true */
  while (parent) {
    var parentSideVal = getRect(parent)[parentSide],
      visible = void 0;
    {
      visible = elSideVal >= parentSideVal;
    }
    if (!visible) return parent;
    if (parent === getWindowScrollingElement()) break;
    parent = getParentAutoScrollElement(parent, false);
  }
  return false;
}

/**
 * Gets nth child of el, ignoring hidden children, sortable's elements (does not ignore clone if it's visible)
 * and non-draggable elements
 * @param  {HTMLElement} el       The parent element
 * @param  {Number} childNum      The index of the child
 * @param  {Object} options       Parent Sortable's options
 * @return {HTMLElement}          The child at index childNum, or null if not found
 */
function getChild(el, childNum, options, includeDragEl) {
  var currentChild = 0,
    i = 0,
    children = el.children;
  while (i < children.length) {
    if (children[i].style.display !== 'none' && children[i] !== Sortable.ghost && (includeDragEl || children[i] !== Sortable.dragged) && closest(children[i], options.draggable, el, false)) {
      if (currentChild === childNum) {
        return children[i];
      }
      currentChild++;
    }
    i++;
  }
  return null;
}

/**
 * Gets the last child in the el, ignoring ghostEl or invisible elements (clones)
 * @param  {HTMLElement} el       Parent element
 * @param  {selector} selector    Any other elements that should be ignored
 * @return {HTMLElement}          The last child, ignoring ghostEl
 */
function lastChild(el, selector) {
  var last = el.lastElementChild;
  while (last && (last === Sortable.ghost || css(last, 'display') === 'none' || selector && !matches(last, selector))) {
    last = last.previousElementSibling;
  }
  return last || null;
}

/**
 * Returns the index of an element within its parent for a selected set of
 * elements
 * @param  {HTMLElement} el
 * @param  {selector} selector
 * @return {number}
 */
function index(el, selector) {
  var index = 0;
  if (!el || !el.parentNode) {
    return -1;
  }

  /* jshint boss:true */
  while (el = el.previousElementSibling) {
    if (el.nodeName.toUpperCase() !== 'TEMPLATE' && el !== Sortable.clone && (!selector || matches(el, selector))) {
      index++;
    }
  }
  return index;
}

/**
 * Returns the scroll offset of the given element, added with all the scroll offsets of parent elements.
 * The value is returned in real pixels.
 * @param  {HTMLElement} el
 * @return {Array}             Offsets in the format of [left, top]
 */
function getRelativeScrollOffset(el) {
  var offsetLeft = 0,
    offsetTop = 0,
    winScroller = getWindowScrollingElement();
  if (el) {
    do {
      var elMatrix = matrix(el),
        scaleX = elMatrix.a,
        scaleY = elMatrix.d;
      offsetLeft += el.scrollLeft * scaleX;
      offsetTop += el.scrollTop * scaleY;
    } while (el !== winScroller && (el = el.parentNode));
  }
  return [offsetLeft, offsetTop];
}

/**
 * Returns the index of the object within the given array
 * @param  {Array} arr   Array that may or may not hold the object
 * @param  {Object} obj  An object that has a key-value pair unique to and identical to a key-value pair in the object you want to find
 * @return {Number}      The index of the object in the array, or -1
 */
function indexOfObject(arr, obj) {
  for (var i in arr) {
    if (!arr.hasOwnProperty(i)) continue;
    for (var key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] === arr[i][key]) return Number(i);
    }
  }
  return -1;
}
function getParentAutoScrollElement(el, includeSelf) {
  // skip to window
  if (!el || !el.getBoundingClientRect) return getWindowScrollingElement();
  var elem = el;
  var gotSelf = false;
  do {
    // we don't need to get elem css if it isn't even overflowing in the first place (performance)
    if (elem.clientWidth < elem.scrollWidth || elem.clientHeight < elem.scrollHeight) {
      var elemCSS = css(elem);
      if (elem.clientWidth < elem.scrollWidth && (elemCSS.overflowX == 'auto' || elemCSS.overflowX == 'scroll') || elem.clientHeight < elem.scrollHeight && (elemCSS.overflowY == 'auto' || elemCSS.overflowY == 'scroll')) {
        if (!elem.getBoundingClientRect || elem === document.body) return getWindowScrollingElement();
        if (gotSelf || includeSelf) return elem;
        gotSelf = true;
      }
    }
    /* jshint boss:true */
  } while (elem = elem.parentNode);
  return getWindowScrollingElement();
}
function extend(dst, src) {
  if (dst && src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    }
  }
  return dst;
}
function isRectEqual(rect1, rect2) {
  return Math.round(rect1.top) === Math.round(rect2.top) && Math.round(rect1.left) === Math.round(rect2.left) && Math.round(rect1.height) === Math.round(rect2.height) && Math.round(rect1.width) === Math.round(rect2.width);
}
var _throttleTimeout;
function throttle(callback, ms) {
  return function () {
    if (!_throttleTimeout) {
      var args = arguments,
        _this = this;
      if (args.length === 1) {
        callback.call(_this, args[0]);
      } else {
        callback.apply(_this, args);
      }
      _throttleTimeout = setTimeout(function () {
        _throttleTimeout = void 0;
      }, ms);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout);
  _throttleTimeout = void 0;
}
function scrollBy(el, x, y) {
  el.scrollLeft += x;
  el.scrollTop += y;
}
function clone(el) {
  var Polymer = window.Polymer;
  var $ = window.jQuery || window.Zepto;
  if (Polymer && Polymer.dom) {
    return Polymer.dom(el).cloneNode(true);
  } else if ($) {
    return $(el).clone(true)[0];
  } else {
    return el.cloneNode(true);
  }
}
function getChildContainingRectFromElement(container, options, ghostEl) {
  var rect = {};
  Array.from(container.children).forEach(function (child) {
    var _rect$left, _rect$top, _rect$right, _rect$bottom;
    if (!closest(child, options.draggable, container, false) || child.animated || child === ghostEl) return;
    var childRect = getRect(child);
    rect.left = Math.min((_rect$left = rect.left) !== null && _rect$left !== void 0 ? _rect$left : Infinity, childRect.left);
    rect.top = Math.min((_rect$top = rect.top) !== null && _rect$top !== void 0 ? _rect$top : Infinity, childRect.top);
    rect.right = Math.max((_rect$right = rect.right) !== null && _rect$right !== void 0 ? _rect$right : -Infinity, childRect.right);
    rect.bottom = Math.max((_rect$bottom = rect.bottom) !== null && _rect$bottom !== void 0 ? _rect$bottom : -Infinity, childRect.bottom);
  });
  rect.width = rect.right - rect.left;
  rect.height = rect.bottom - rect.top;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
var expando = 'Sortable' + new Date().getTime();

function AnimationStateManager() {
  var animationStates = [],
    animationCallbackId;
  return {
    captureAnimationState: function captureAnimationState() {
      animationStates = [];
      if (!this.options.animation) return;
      var children = [].slice.call(this.el.children);
      children.forEach(function (child) {
        if (css(child, 'display') === 'none' || child === Sortable.ghost) return;
        animationStates.push({
          target: child,
          rect: getRect(child)
        });
        var fromRect = _objectSpread2({}, animationStates[animationStates.length - 1].rect);

        // If animating: compensate for current animation
        if (child.thisAnimationDuration) {
          var childMatrix = matrix(child, true);
          if (childMatrix) {
            fromRect.top -= childMatrix.f;
            fromRect.left -= childMatrix.e;
          }
        }
        child.fromRect = fromRect;
      });
    },
    addAnimationState: function addAnimationState(state) {
      animationStates.push(state);
    },
    removeAnimationState: function removeAnimationState(target) {
      animationStates.splice(indexOfObject(animationStates, {
        target: target
      }), 1);
    },
    animateAll: function animateAll(callback) {
      var _this = this;
      if (!this.options.animation) {
        clearTimeout(animationCallbackId);
        if (typeof callback === 'function') callback();
        return;
      }
      var animating = false,
        animationTime = 0;
      animationStates.forEach(function (state) {
        var time = 0,
          target = state.target,
          fromRect = target.fromRect,
          toRect = getRect(target),
          prevFromRect = target.prevFromRect,
          prevToRect = target.prevToRect,
          animatingRect = state.rect,
          targetMatrix = matrix(target, true);
        if (targetMatrix) {
          // Compensate for current animation
          toRect.top -= targetMatrix.f;
          toRect.left -= targetMatrix.e;
        }
        target.toRect = toRect;
        if (target.thisAnimationDuration) {
          // Could also check if animatingRect is between fromRect and toRect
          if (isRectEqual(prevFromRect, toRect) && !isRectEqual(fromRect, toRect) &&
          // Make sure animatingRect is on line between toRect & fromRect
          (animatingRect.top - toRect.top) / (animatingRect.left - toRect.left) === (fromRect.top - toRect.top) / (fromRect.left - toRect.left)) {
            // If returning to same place as started from animation and on same axis
            time = calculateRealTime(animatingRect, prevFromRect, prevToRect, _this.options);
          }
        }

        // if fromRect != toRect: animate
        if (!isRectEqual(toRect, fromRect)) {
          target.prevFromRect = fromRect;
          target.prevToRect = toRect;
          if (!time) {
            time = _this.options.animation;
          }
          _this.animate(target, animatingRect, toRect, time);
        }
        if (time) {
          animating = true;
          animationTime = Math.max(animationTime, time);
          clearTimeout(target.animationResetTimer);
          target.animationResetTimer = setTimeout(function () {
            target.animationTime = 0;
            target.prevFromRect = null;
            target.fromRect = null;
            target.prevToRect = null;
            target.thisAnimationDuration = null;
          }, time);
          target.thisAnimationDuration = time;
        }
      });
      clearTimeout(animationCallbackId);
      if (!animating) {
        if (typeof callback === 'function') callback();
      } else {
        animationCallbackId = setTimeout(function () {
          if (typeof callback === 'function') callback();
        }, animationTime);
      }
      animationStates = [];
    },
    animate: function animate(target, currentRect, toRect, duration) {
      if (duration) {
        css(target, 'transition', '');
        css(target, 'transform', '');
        var elMatrix = matrix(this.el),
          scaleX = elMatrix && elMatrix.a,
          scaleY = elMatrix && elMatrix.d,
          translateX = (currentRect.left - toRect.left) / (scaleX || 1),
          translateY = (currentRect.top - toRect.top) / (scaleY || 1);
        target.animatingX = !!translateX;
        target.animatingY = !!translateY;
        css(target, 'transform', 'translate3d(' + translateX + 'px,' + translateY + 'px,0)');
        this.forRepaintDummy = repaint(target); // repaint

        css(target, 'transition', 'transform ' + duration + 'ms' + (this.options.easing ? ' ' + this.options.easing : ''));
        css(target, 'transform', 'translate3d(0,0,0)');
        typeof target.animated === 'number' && clearTimeout(target.animated);
        target.animated = setTimeout(function () {
          css(target, 'transition', '');
          css(target, 'transform', '');
          target.animated = false;
          target.animatingX = false;
          target.animatingY = false;
        }, duration);
      }
    }
  };
}
function repaint(target) {
  return target.offsetWidth;
}
function calculateRealTime(animatingRect, fromRect, toRect, options) {
  return Math.sqrt(Math.pow(fromRect.top - animatingRect.top, 2) + Math.pow(fromRect.left - animatingRect.left, 2)) / Math.sqrt(Math.pow(fromRect.top - toRect.top, 2) + Math.pow(fromRect.left - toRect.left, 2)) * options.animation;
}

var plugins = [];
var defaults = {
  initializeByDefault: true
};
var PluginManager = {
  mount: function mount(plugin) {
    // Set default static properties
    for (var option in defaults) {
      if (defaults.hasOwnProperty(option) && !(option in plugin)) {
        plugin[option] = defaults[option];
      }
    }
    plugins.forEach(function (p) {
      if (p.pluginName === plugin.pluginName) {
        throw "Sortable: Cannot mount plugin ".concat(plugin.pluginName, " more than once");
      }
    });
    plugins.push(plugin);
  },
  pluginEvent: function pluginEvent(eventName, sortable, evt) {
    var _this = this;
    this.eventCanceled = false;
    evt.cancel = function () {
      _this.eventCanceled = true;
    };
    var eventNameGlobal = eventName + 'Global';
    plugins.forEach(function (plugin) {
      if (!sortable[plugin.pluginName]) return;
      // Fire global events if it exists in this sortable
      if (sortable[plugin.pluginName][eventNameGlobal]) {
        sortable[plugin.pluginName][eventNameGlobal](_objectSpread2({
          sortable: sortable
        }, evt));
      }

      // Only fire plugin event if plugin is enabled in this sortable,
      // and plugin has event defined
      if (sortable.options[plugin.pluginName] && sortable[plugin.pluginName][eventName]) {
        sortable[plugin.pluginName][eventName](_objectSpread2({
          sortable: sortable
        }, evt));
      }
    });
  },
  initializePlugins: function initializePlugins(sortable, el, defaults, options) {
    plugins.forEach(function (plugin) {
      var pluginName = plugin.pluginName;
      if (!sortable.options[pluginName] && !plugin.initializeByDefault) return;
      var initialized = new plugin(sortable, el, sortable.options);
      initialized.sortable = sortable;
      initialized.options = sortable.options;
      sortable[pluginName] = initialized;

      // Add default options from plugin
      _extends(defaults, initialized.defaults);
    });
    for (var option in sortable.options) {
      if (!sortable.options.hasOwnProperty(option)) continue;
      var modified = this.modifyOption(sortable, option, sortable.options[option]);
      if (typeof modified !== 'undefined') {
        sortable.options[option] = modified;
      }
    }
  },
  getEventProperties: function getEventProperties(name, sortable) {
    var eventProperties = {};
    plugins.forEach(function (plugin) {
      if (typeof plugin.eventProperties !== 'function') return;
      _extends(eventProperties, plugin.eventProperties.call(sortable[plugin.pluginName], name));
    });
    return eventProperties;
  },
  modifyOption: function modifyOption(sortable, name, value) {
    var modifiedValue;
    plugins.forEach(function (plugin) {
      // Plugin must exist on the Sortable
      if (!sortable[plugin.pluginName]) return;

      // If static option listener exists for this option, call in the context of the Sortable's instance of this plugin
      if (plugin.optionListeners && typeof plugin.optionListeners[name] === 'function') {
        modifiedValue = plugin.optionListeners[name].call(sortable[plugin.pluginName], value);
      }
    });
    return modifiedValue;
  }
};

function dispatchEvent(_ref) {
  var sortable = _ref.sortable,
    rootEl = _ref.rootEl,
    name = _ref.name,
    targetEl = _ref.targetEl,
    cloneEl = _ref.cloneEl,
    toEl = _ref.toEl,
    fromEl = _ref.fromEl,
    oldIndex = _ref.oldIndex,
    newIndex = _ref.newIndex,
    oldDraggableIndex = _ref.oldDraggableIndex,
    newDraggableIndex = _ref.newDraggableIndex,
    originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    extraEventProperties = _ref.extraEventProperties;
  sortable = sortable || rootEl && rootEl[expando];
  if (!sortable) return;
  var evt,
    options = sortable.options,
    onName = 'on' + name.charAt(0).toUpperCase() + name.substr(1);
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent(name, {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent(name, true, true);
  }
  evt.to = toEl || rootEl;
  evt.from = fromEl || rootEl;
  evt.item = targetEl || rootEl;
  evt.clone = cloneEl;
  evt.oldIndex = oldIndex;
  evt.newIndex = newIndex;
  evt.oldDraggableIndex = oldDraggableIndex;
  evt.newDraggableIndex = newDraggableIndex;
  evt.originalEvent = originalEvent;
  evt.pullMode = putSortable ? putSortable.lastPutMode : undefined;
  var allEventProperties = _objectSpread2(_objectSpread2({}, extraEventProperties), PluginManager.getEventProperties(name, sortable));
  for (var option in allEventProperties) {
    evt[option] = allEventProperties[option];
  }
  if (rootEl) {
    rootEl.dispatchEvent(evt);
  }
  if (options[onName]) {
    options[onName].call(sortable, evt);
  }
}

var _excluded = ["evt"];
var pluginEvent = function pluginEvent(eventName, sortable) {
  var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    originalEvent = _ref.evt,
    data = _objectWithoutProperties(_ref, _excluded);
  PluginManager.pluginEvent.bind(Sortable)(eventName, sortable, _objectSpread2({
    dragEl: dragEl,
    parentEl: parentEl,
    ghostEl: ghostEl,
    rootEl: rootEl,
    nextEl: nextEl,
    lastDownEl: lastDownEl,
    cloneEl: cloneEl,
    cloneHidden: cloneHidden,
    dragStarted: moved,
    putSortable: putSortable,
    activeSortable: Sortable.active,
    originalEvent: originalEvent,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex,
    hideGhostForTarget: _hideGhostForTarget,
    unhideGhostForTarget: _unhideGhostForTarget,
    cloneNowHidden: function cloneNowHidden() {
      cloneHidden = true;
    },
    cloneNowShown: function cloneNowShown() {
      cloneHidden = false;
    },
    dispatchSortableEvent: function dispatchSortableEvent(name) {
      _dispatchEvent({
        sortable: sortable,
        name: name,
        originalEvent: originalEvent
      });
    }
  }, data));
};
function _dispatchEvent(info) {
  dispatchEvent(_objectSpread2({
    putSortable: putSortable,
    cloneEl: cloneEl,
    targetEl: dragEl,
    rootEl: rootEl,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex
  }, info));
}
var dragEl,
  parentEl,
  ghostEl,
  rootEl,
  nextEl,
  lastDownEl,
  cloneEl,
  cloneHidden,
  oldIndex,
  newIndex,
  oldDraggableIndex,
  newDraggableIndex,
  activeGroup,
  putSortable,
  awaitingDragStarted = false,
  ignoreNextClick = false,
  sortables = [],
  tapEvt,
  touchEvt,
  lastDx,
  lastDy,
  tapDistanceLeft,
  tapDistanceTop,
  moved,
  lastTarget,
  lastDirection,
  pastFirstInvertThresh = false,
  isCircumstantialInvert = false,
  targetMoveDistance,
  // For positioning ghost absolutely
  ghostRelativeParent,
  ghostRelativeParentInitialScroll = [],
  // (left, top)

  _silent = false,
  savedInputChecked = [];

/** @const */
var documentExists = typeof document !== 'undefined',
  PositionGhostAbsolutely = IOS,
  CSSFloatProperty = Edge || IE11OrLess ? 'cssFloat' : 'float',
  // This will not pass for IE9, because IE9 DnD only works on anchors
  supportDraggable = documentExists && !ChromeForAndroid && !IOS && 'draggable' in document.createElement('div'),
  supportCssPointerEvents = function () {
    if (!documentExists) return;
    // false when <= IE11
    if (IE11OrLess) {
      return false;
    }
    var el = document.createElement('x');
    el.style.cssText = 'pointer-events:auto';
    return el.style.pointerEvents === 'auto';
  }(),
  _detectDirection = function _detectDirection(el, options) {
    var elCSS = css(el),
      elWidth = parseInt(elCSS.width) - parseInt(elCSS.paddingLeft) - parseInt(elCSS.paddingRight) - parseInt(elCSS.borderLeftWidth) - parseInt(elCSS.borderRightWidth),
      child1 = getChild(el, 0, options),
      child2 = getChild(el, 1, options),
      firstChildCSS = child1 && css(child1),
      secondChildCSS = child2 && css(child2),
      firstChildWidth = firstChildCSS && parseInt(firstChildCSS.marginLeft) + parseInt(firstChildCSS.marginRight) + getRect(child1).width,
      secondChildWidth = secondChildCSS && parseInt(secondChildCSS.marginLeft) + parseInt(secondChildCSS.marginRight) + getRect(child2).width;
    if (elCSS.display === 'flex') {
      return elCSS.flexDirection === 'column' || elCSS.flexDirection === 'column-reverse' ? 'vertical' : 'horizontal';
    }
    if (elCSS.display === 'grid') {
      return elCSS.gridTemplateColumns.split(' ').length <= 1 ? 'vertical' : 'horizontal';
    }
    if (child1 && firstChildCSS["float"] && firstChildCSS["float"] !== 'none') {
      var touchingSideChild2 = firstChildCSS["float"] === 'left' ? 'left' : 'right';
      return child2 && (secondChildCSS.clear === 'both' || secondChildCSS.clear === touchingSideChild2) ? 'vertical' : 'horizontal';
    }
    return child1 && (firstChildCSS.display === 'block' || firstChildCSS.display === 'flex' || firstChildCSS.display === 'table' || firstChildCSS.display === 'grid' || firstChildWidth >= elWidth && elCSS[CSSFloatProperty] === 'none' || child2 && elCSS[CSSFloatProperty] === 'none' && firstChildWidth + secondChildWidth > elWidth) ? 'vertical' : 'horizontal';
  },
  _dragElInRowColumn = function _dragElInRowColumn(dragRect, targetRect, vertical) {
    var dragElS1Opp = vertical ? dragRect.left : dragRect.top,
      dragElS2Opp = vertical ? dragRect.right : dragRect.bottom,
      dragElOppLength = vertical ? dragRect.width : dragRect.height,
      targetS1Opp = vertical ? targetRect.left : targetRect.top,
      targetS2Opp = vertical ? targetRect.right : targetRect.bottom,
      targetOppLength = vertical ? targetRect.width : targetRect.height;
    return dragElS1Opp === targetS1Opp || dragElS2Opp === targetS2Opp || dragElS1Opp + dragElOppLength / 2 === targetS1Opp + targetOppLength / 2;
  },
  /**
   * Detects first nearest empty sortable to X and Y position using emptyInsertThreshold.
   * @param  {Number} x      X position
   * @param  {Number} y      Y position
   * @return {HTMLElement}   Element of the first found nearest Sortable
   */
  _detectNearestEmptySortable = function _detectNearestEmptySortable(x, y) {
    var ret;
    sortables.some(function (sortable) {
      var threshold = sortable[expando].options.emptyInsertThreshold;
      if (!threshold || lastChild(sortable)) return;
      var rect = getRect(sortable),
        insideHorizontally = x >= rect.left - threshold && x <= rect.right + threshold,
        insideVertically = y >= rect.top - threshold && y <= rect.bottom + threshold;
      if (insideHorizontally && insideVertically) {
        return ret = sortable;
      }
    });
    return ret;
  },
  _prepareGroup = function _prepareGroup(options) {
    function toFn(value, pull) {
      return function (to, from, dragEl, evt) {
        var sameGroup = to.options.group.name && from.options.group.name && to.options.group.name === from.options.group.name;
        if (value == null && (pull || sameGroup)) {
          // Default pull value
          // Default pull and put value if same group
          return true;
        } else if (value == null || value === false) {
          return false;
        } else if (pull && value === 'clone') {
          return value;
        } else if (typeof value === 'function') {
          return toFn(value(to, from, dragEl, evt), pull)(to, from, dragEl, evt);
        } else {
          var otherGroup = (pull ? to : from).options.group.name;
          return value === true || typeof value === 'string' && value === otherGroup || value.join && value.indexOf(otherGroup) > -1;
        }
      };
    }
    var group = {};
    var originalGroup = options.group;
    if (!originalGroup || _typeof(originalGroup) != 'object') {
      originalGroup = {
        name: originalGroup
      };
    }
    group.name = originalGroup.name;
    group.checkPull = toFn(originalGroup.pull, true);
    group.checkPut = toFn(originalGroup.put);
    group.revertClone = originalGroup.revertClone;
    options.group = group;
  },
  _hideGhostForTarget = function _hideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', 'none');
    }
  },
  _unhideGhostForTarget = function _unhideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', '');
    }
  };

// #1184 fix - Prevent click event on fallback if dragged but item not changed position
if (documentExists && !ChromeForAndroid) {
  document.addEventListener('click', function (evt) {
    if (ignoreNextClick) {
      evt.preventDefault();
      evt.stopPropagation && evt.stopPropagation();
      evt.stopImmediatePropagation && evt.stopImmediatePropagation();
      ignoreNextClick = false;
      return false;
    }
  }, true);
}
var nearestEmptyInsertDetectEvent = function nearestEmptyInsertDetectEvent(evt) {
  if (dragEl) {
    evt = evt.touches ? evt.touches[0] : evt;
    var nearest = _detectNearestEmptySortable(evt.clientX, evt.clientY);
    if (nearest) {
      // Create imitation event
      var event = {};
      for (var i in evt) {
        if (evt.hasOwnProperty(i)) {
          event[i] = evt[i];
        }
      }
      event.target = event.rootEl = nearest;
      event.preventDefault = void 0;
      event.stopPropagation = void 0;
      nearest[expando]._onDragOver(event);
    }
  }
};
var _checkOutsideTargetEl = function _checkOutsideTargetEl(evt) {
  if (dragEl) {
    dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
  }
};

/**
 * @class  Sortable
 * @param  {HTMLElement}  el
 * @param  {Object}       [options]
 */
function Sortable(el, options) {
  if (!(el && el.nodeType && el.nodeType === 1)) {
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(el));
  }
  this.el = el; // root element
  this.options = options = _extends({}, options);

  // Export instance
  el[expando] = this;
  var defaults = {
    group: null,
    sort: true,
    disabled: false,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(el.nodeName) ? '>li' : '>*',
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: false,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: true,
    direction: function direction() {
      return _detectDirection(el, this.options);
    },
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    ignore: 'a, img',
    filter: null,
    preventOnFilter: true,
    animation: 0,
    easing: null,
    setData: function setData(dataTransfer, dragEl) {
      dataTransfer.setData('Text', dragEl.textContent);
    },
    dropBubble: false,
    dragoverBubble: false,
    dataIdAttr: 'data-id',
    delay: 0,
    delayOnTouchOnly: false,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: false,
    fallbackClass: 'sortable-fallback',
    fallbackOnBody: false,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: Sortable.supportPointer !== false && 'PointerEvent' in window && (!Safari || IOS),
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, el, defaults);

  // Set default options
  for (var name in defaults) {
    !(name in options) && (options[name] = defaults[name]);
  }
  _prepareGroup(options);

  // Bind all private methods
  for (var fn in this) {
    if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
      this[fn] = this[fn].bind(this);
    }
  }

  // Setup drag mode
  this.nativeDraggable = options.forceFallback ? false : supportDraggable;
  if (this.nativeDraggable) {
    // Touch start threshold cannot be greater than the native dragstart threshold
    this.options.touchStartThreshold = 1;
  }

  // Bind events
  if (options.supportPointer) {
    on(el, 'pointerdown', this._onTapStart);
  } else {
    on(el, 'mousedown', this._onTapStart);
    on(el, 'touchstart', this._onTapStart);
  }
  if (this.nativeDraggable) {
    on(el, 'dragover', this);
    on(el, 'dragenter', this);
  }
  sortables.push(this.el);

  // Restore sorting
  options.store && options.store.get && this.sort(options.store.get(this) || []);

  // Add animation state manager
  _extends(this, AnimationStateManager());
}
Sortable.prototype = /** @lends Sortable.prototype */{
  constructor: Sortable,
  _isOutsideThisEl: function _isOutsideThisEl(target) {
    if (!this.el.contains(target) && target !== this.el) {
      lastTarget = null;
    }
  },
  _getDirection: function _getDirection(evt, target) {
    return typeof this.options.direction === 'function' ? this.options.direction.call(this, evt, target, dragEl) : this.options.direction;
  },
  _onTapStart: function _onTapStart( /** Event|TouchEvent */evt) {
    if (!evt.cancelable) return;
    var _this = this,
      el = this.el,
      options = this.options,
      preventOnFilter = options.preventOnFilter,
      type = evt.type,
      touch = evt.touches && evt.touches[0] || evt.pointerType && evt.pointerType === 'touch' && evt,
      target = (touch || evt).target,
      originalTarget = evt.target.shadowRoot && (evt.path && evt.path[0] || evt.composedPath && evt.composedPath()[0]) || target,
      filter = options.filter;
    _saveInputCheckedState(el);

    // Don't trigger start event when an element is been dragged, otherwise the evt.oldindex always wrong when set option.group.
    if (dragEl) {
      return;
    }
    if (/mousedown|pointerdown/.test(type) && evt.button !== 0 || options.disabled) {
      return; // only left button and enabled
    }

    // cancel dnd if original target is content editable
    if (originalTarget.isContentEditable) {
      return;
    }

    // Safari ignores further event handling after mousedown
    if (!this.nativeDraggable && Safari && target && target.tagName.toUpperCase() === 'SELECT') {
      return;
    }
    target = closest(target, options.draggable, el, false);
    if (target && target.animated) {
      return;
    }
    if (lastDownEl === target) {
      // Ignoring duplicate `down`
      return;
    }

    // Get the index of the dragged element within its parent
    oldIndex = index(target);
    oldDraggableIndex = index(target, options.draggable);

    // Check filter
    if (typeof filter === 'function') {
      if (filter.call(this, evt, target, this)) {
        _dispatchEvent({
          sortable: _this,
          rootEl: originalTarget,
          name: 'filter',
          targetEl: target,
          toEl: el,
          fromEl: el
        });
        pluginEvent('filter', _this, {
          evt: evt
        });
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    } else if (filter) {
      filter = filter.split(',').some(function (criteria) {
        criteria = closest(originalTarget, criteria.trim(), el, false);
        if (criteria) {
          _dispatchEvent({
            sortable: _this,
            rootEl: criteria,
            name: 'filter',
            targetEl: target,
            fromEl: el,
            toEl: el
          });
          pluginEvent('filter', _this, {
            evt: evt
          });
          return true;
        }
      });
      if (filter) {
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    }
    if (options.handle && !closest(originalTarget, options.handle, el, false)) {
      return;
    }

    // Prepare `dragstart`
    this._prepareDragStart(evt, touch, target);
  },
  _prepareDragStart: function _prepareDragStart( /** Event */evt, /** Touch */touch, /** HTMLElement */target) {
    var _this = this,
      el = _this.el,
      options = _this.options,
      ownerDocument = el.ownerDocument,
      dragStartFn;
    if (target && !dragEl && target.parentNode === el) {
      var dragRect = getRect(target);
      rootEl = el;
      dragEl = target;
      parentEl = dragEl.parentNode;
      nextEl = dragEl.nextSibling;
      lastDownEl = target;
      activeGroup = options.group;
      Sortable.dragged = dragEl;
      tapEvt = {
        target: dragEl,
        clientX: (touch || evt).clientX,
        clientY: (touch || evt).clientY
      };
      tapDistanceLeft = tapEvt.clientX - dragRect.left;
      tapDistanceTop = tapEvt.clientY - dragRect.top;
      this._lastX = (touch || evt).clientX;
      this._lastY = (touch || evt).clientY;
      dragEl.style['will-change'] = 'all';
      dragStartFn = function dragStartFn() {
        pluginEvent('delayEnded', _this, {
          evt: evt
        });
        if (Sortable.eventCanceled) {
          _this._onDrop();
          return;
        }
        // Delayed drag has been triggered
        // we can re-enable the events: touchmove/mousemove
        _this._disableDelayedDragEvents();
        if (!FireFox && _this.nativeDraggable) {
          dragEl.draggable = true;
        }

        // Bind the events: dragstart/dragend
        _this._triggerDragStart(evt, touch);

        // Drag start event
        _dispatchEvent({
          sortable: _this,
          name: 'choose',
          originalEvent: evt
        });

        // Chosen item
        toggleClass(dragEl, options.chosenClass, true);
      };

      // Disable "draggable"
      options.ignore.split(',').forEach(function (criteria) {
        find(dragEl, criteria.trim(), _disableDraggable);
      });
      on(ownerDocument, 'dragover', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'mousemove', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'touchmove', nearestEmptyInsertDetectEvent);
      if (options.supportPointer) {
        on(ownerDocument, 'pointerup', _this._onDrop);
        // Native D&D triggers pointercancel
        !this.nativeDraggable && on(ownerDocument, 'pointercancel', _this._onDrop);
      } else {
        on(ownerDocument, 'mouseup', _this._onDrop);
        on(ownerDocument, 'touchend', _this._onDrop);
        on(ownerDocument, 'touchcancel', _this._onDrop);
      }

      // Make dragEl draggable (must be before delay for FireFox)
      if (FireFox && this.nativeDraggable) {
        this.options.touchStartThreshold = 4;
        dragEl.draggable = true;
      }
      pluginEvent('delayStart', this, {
        evt: evt
      });

      // Delay is impossible for native DnD in Edge or IE
      if (options.delay && (!options.delayOnTouchOnly || touch) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        // If the user moves the pointer or let go the click or touch
        // before the delay has been reached:
        // disable the delayed drag
        if (options.supportPointer) {
          on(ownerDocument, 'pointerup', _this._disableDelayedDrag);
          on(ownerDocument, 'pointercancel', _this._disableDelayedDrag);
        } else {
          on(ownerDocument, 'mouseup', _this._disableDelayedDrag);
          on(ownerDocument, 'touchend', _this._disableDelayedDrag);
          on(ownerDocument, 'touchcancel', _this._disableDelayedDrag);
        }
        on(ownerDocument, 'mousemove', _this._delayedDragTouchMoveHandler);
        on(ownerDocument, 'touchmove', _this._delayedDragTouchMoveHandler);
        options.supportPointer && on(ownerDocument, 'pointermove', _this._delayedDragTouchMoveHandler);
        _this._dragStartTimer = setTimeout(dragStartFn, options.delay);
      } else {
        dragStartFn();
      }
    }
  },
  _delayedDragTouchMoveHandler: function _delayedDragTouchMoveHandler( /** TouchEvent|PointerEvent **/e) {
    var touch = e.touches ? e.touches[0] : e;
    if (Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1))) {
      this._disableDelayedDrag();
    }
  },
  _disableDelayedDrag: function _disableDelayedDrag() {
    dragEl && _disableDraggable(dragEl);
    clearTimeout(this._dragStartTimer);
    this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function _disableDelayedDragEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._disableDelayedDrag);
    off(ownerDocument, 'touchend', this._disableDelayedDrag);
    off(ownerDocument, 'touchcancel', this._disableDelayedDrag);
    off(ownerDocument, 'pointerup', this._disableDelayedDrag);
    off(ownerDocument, 'pointercancel', this._disableDelayedDrag);
    off(ownerDocument, 'mousemove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'touchmove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'pointermove', this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function _triggerDragStart( /** Event */evt, /** Touch */touch) {
    touch = touch || evt.pointerType == 'touch' && evt;
    if (!this.nativeDraggable || touch) {
      if (this.options.supportPointer) {
        on(document, 'pointermove', this._onTouchMove);
      } else if (touch) {
        on(document, 'touchmove', this._onTouchMove);
      } else {
        on(document, 'mousemove', this._onTouchMove);
      }
    } else {
      on(dragEl, 'dragend', this);
      on(rootEl, 'dragstart', this._onDragStart);
    }
    try {
      if (document.selection) {
        _nextTick(function () {
          document.selection.empty();
        });
      } else {
        window.getSelection().removeAllRanges();
      }
    } catch (err) {}
  },
  _dragStarted: function _dragStarted(fallback, evt) {
    awaitingDragStarted = false;
    if (rootEl && dragEl) {
      pluginEvent('dragStarted', this, {
        evt: evt
      });
      if (this.nativeDraggable) {
        on(document, 'dragover', _checkOutsideTargetEl);
      }
      var options = this.options;

      // Apply effect
      !fallback && toggleClass(dragEl, options.dragClass, false);
      toggleClass(dragEl, options.ghostClass, true);
      Sortable.active = this;
      fallback && this._appendGhost();

      // Drag start event
      _dispatchEvent({
        sortable: this,
        name: 'start',
        originalEvent: evt
      });
    } else {
      this._nulling();
    }
  },
  _emulateDragOver: function _emulateDragOver() {
    if (touchEvt) {
      this._lastX = touchEvt.clientX;
      this._lastY = touchEvt.clientY;
      _hideGhostForTarget();
      var target = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
      var parent = target;
      while (target && target.shadowRoot) {
        target = target.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
        if (target === parent) break;
        parent = target;
      }
      dragEl.parentNode[expando]._isOutsideThisEl(target);
      if (parent) {
        do {
          if (parent[expando]) {
            var inserted = void 0;
            inserted = parent[expando]._onDragOver({
              clientX: touchEvt.clientX,
              clientY: touchEvt.clientY,
              target: target,
              rootEl: parent
            });
            if (inserted && !this.options.dragoverBubble) {
              break;
            }
          }
          target = parent; // store last element
        }
        /* jshint boss:true */ while (parent = getParentOrHost(parent));
      }
      _unhideGhostForTarget();
    }
  },
  _onTouchMove: function _onTouchMove( /**TouchEvent*/evt) {
    if (tapEvt) {
      var options = this.options,
        fallbackTolerance = options.fallbackTolerance,
        fallbackOffset = options.fallbackOffset,
        touch = evt.touches ? evt.touches[0] : evt,
        ghostMatrix = ghostEl && matrix(ghostEl, true),
        scaleX = ghostEl && ghostMatrix && ghostMatrix.a,
        scaleY = ghostEl && ghostMatrix && ghostMatrix.d,
        relativeScrollOffset = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent),
        dx = (touch.clientX - tapEvt.clientX + fallbackOffset.x) / (scaleX || 1) + (relativeScrollOffset ? relativeScrollOffset[0] - ghostRelativeParentInitialScroll[0] : 0) / (scaleX || 1),
        dy = (touch.clientY - tapEvt.clientY + fallbackOffset.y) / (scaleY || 1) + (relativeScrollOffset ? relativeScrollOffset[1] - ghostRelativeParentInitialScroll[1] : 0) / (scaleY || 1);

      // only set the status to dragging, when we are actually dragging
      if (!Sortable.active && !awaitingDragStarted) {
        if (fallbackTolerance && Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) < fallbackTolerance) {
          return;
        }
        this._onDragStart(evt, true);
      }
      if (ghostEl) {
        if (ghostMatrix) {
          ghostMatrix.e += dx - (lastDx || 0);
          ghostMatrix.f += dy - (lastDy || 0);
        } else {
          ghostMatrix = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: dx,
            f: dy
          };
        }
        var cssMatrix = "matrix(".concat(ghostMatrix.a, ",").concat(ghostMatrix.b, ",").concat(ghostMatrix.c, ",").concat(ghostMatrix.d, ",").concat(ghostMatrix.e, ",").concat(ghostMatrix.f, ")");
        css(ghostEl, 'webkitTransform', cssMatrix);
        css(ghostEl, 'mozTransform', cssMatrix);
        css(ghostEl, 'msTransform', cssMatrix);
        css(ghostEl, 'transform', cssMatrix);
        lastDx = dx;
        lastDy = dy;
        touchEvt = touch;
      }
      evt.cancelable && evt.preventDefault();
    }
  },
  _appendGhost: function _appendGhost() {
    // Bug if using scale(): https://stackoverflow.com/questions/2637058
    // Not being adjusted for
    if (!ghostEl) {
      var container = this.options.fallbackOnBody ? document.body : rootEl,
        rect = getRect(dragEl, true, PositionGhostAbsolutely, true, container),
        options = this.options;

      // Position absolutely
      if (PositionGhostAbsolutely) {
        // Get relatively positioned parent
        ghostRelativeParent = container;
        while (css(ghostRelativeParent, 'position') === 'static' && css(ghostRelativeParent, 'transform') === 'none' && ghostRelativeParent !== document) {
          ghostRelativeParent = ghostRelativeParent.parentNode;
        }
        if (ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement) {
          if (ghostRelativeParent === document) ghostRelativeParent = getWindowScrollingElement();
          rect.top += ghostRelativeParent.scrollTop;
          rect.left += ghostRelativeParent.scrollLeft;
        } else {
          ghostRelativeParent = getWindowScrollingElement();
        }
        ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
      }
      ghostEl = dragEl.cloneNode(true);
      toggleClass(ghostEl, options.ghostClass, false);
      toggleClass(ghostEl, options.fallbackClass, true);
      toggleClass(ghostEl, options.dragClass, true);
      css(ghostEl, 'transition', '');
      css(ghostEl, 'transform', '');
      css(ghostEl, 'box-sizing', 'border-box');
      css(ghostEl, 'margin', 0);
      css(ghostEl, 'top', rect.top);
      css(ghostEl, 'left', rect.left);
      css(ghostEl, 'width', rect.width);
      css(ghostEl, 'height', rect.height);
      css(ghostEl, 'opacity', '0.8');
      css(ghostEl, 'position', PositionGhostAbsolutely ? 'absolute' : 'fixed');
      css(ghostEl, 'zIndex', '100000');
      css(ghostEl, 'pointerEvents', 'none');
      Sortable.ghost = ghostEl;
      container.appendChild(ghostEl);

      // Set transform-origin
      css(ghostEl, 'transform-origin', tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + '% ' + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + '%');
    }
  },
  _onDragStart: function _onDragStart( /**Event*/evt, /**boolean*/fallback) {
    var _this = this;
    var dataTransfer = evt.dataTransfer;
    var options = _this.options;
    pluginEvent('dragStart', this, {
      evt: evt
    });
    if (Sortable.eventCanceled) {
      this._onDrop();
      return;
    }
    pluginEvent('setupClone', this);
    if (!Sortable.eventCanceled) {
      cloneEl = clone(dragEl);
      cloneEl.removeAttribute("id");
      cloneEl.draggable = false;
      cloneEl.style['will-change'] = '';
      this._hideClone();
      toggleClass(cloneEl, this.options.chosenClass, false);
      Sortable.clone = cloneEl;
    }

    // #1143: IFrame support workaround
    _this.cloneId = _nextTick(function () {
      pluginEvent('clone', _this);
      if (Sortable.eventCanceled) return;
      if (!_this.options.removeCloneOnHide) {
        rootEl.insertBefore(cloneEl, dragEl);
      }
      _this._hideClone();
      _dispatchEvent({
        sortable: _this,
        name: 'clone'
      });
    });
    !fallback && toggleClass(dragEl, options.dragClass, true);

    // Set proper drop events
    if (fallback) {
      ignoreNextClick = true;
      _this._loopId = setInterval(_this._emulateDragOver, 50);
    } else {
      // Undo what was set in _prepareDragStart before drag started
      off(document, 'mouseup', _this._onDrop);
      off(document, 'touchend', _this._onDrop);
      off(document, 'touchcancel', _this._onDrop);
      if (dataTransfer) {
        dataTransfer.effectAllowed = 'move';
        options.setData && options.setData.call(_this, dataTransfer, dragEl);
      }
      on(document, 'drop', _this);

      // #1276 fix:
      css(dragEl, 'transform', 'translateZ(0)');
    }
    awaitingDragStarted = true;
    _this._dragStartId = _nextTick(_this._dragStarted.bind(_this, fallback, evt));
    on(document, 'selectstart', _this);
    moved = true;
    window.getSelection().removeAllRanges();
    if (Safari) {
      css(document.body, 'user-select', 'none');
    }
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function _onDragOver( /**Event*/evt) {
    var el = this.el,
      target = evt.target,
      dragRect,
      targetRect,
      revert,
      options = this.options,
      group = options.group,
      activeSortable = Sortable.active,
      isOwner = activeGroup === group,
      canSort = options.sort,
      fromSortable = putSortable || activeSortable,
      vertical,
      _this = this,
      completedFired = false;
    if (_silent) return;
    function dragOverEvent(name, extra) {
      pluginEvent(name, _this, _objectSpread2({
        evt: evt,
        isOwner: isOwner,
        axis: vertical ? 'vertical' : 'horizontal',
        revert: revert,
        dragRect: dragRect,
        targetRect: targetRect,
        canSort: canSort,
        fromSortable: fromSortable,
        target: target,
        completed: completed,
        onMove: function onMove(target, after) {
          return _onMove(rootEl, el, dragEl, dragRect, target, getRect(target), evt, after);
        },
        changed: changed
      }, extra));
    }

    // Capture animation state
    function capture() {
      dragOverEvent('dragOverAnimationCapture');
      _this.captureAnimationState();
      if (_this !== fromSortable) {
        fromSortable.captureAnimationState();
      }
    }

    // Return invocation when dragEl is inserted (or completed)
    function completed(insertion) {
      dragOverEvent('dragOverCompleted', {
        insertion: insertion
      });
      if (insertion) {
        // Clones must be hidden before folding animation to capture dragRectAbsolute properly
        if (isOwner) {
          activeSortable._hideClone();
        } else {
          activeSortable._showClone(_this);
        }
        if (_this !== fromSortable) {
          // Set ghost class to new sortable's ghost class
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : activeSortable.options.ghostClass, false);
          toggleClass(dragEl, options.ghostClass, true);
        }
        if (putSortable !== _this && _this !== Sortable.active) {
          putSortable = _this;
        } else if (_this === Sortable.active && putSortable) {
          putSortable = null;
        }

        // Animation
        if (fromSortable === _this) {
          _this._ignoreWhileAnimating = target;
        }
        _this.animateAll(function () {
          dragOverEvent('dragOverAnimationComplete');
          _this._ignoreWhileAnimating = null;
        });
        if (_this !== fromSortable) {
          fromSortable.animateAll();
          fromSortable._ignoreWhileAnimating = null;
        }
      }

      // Null lastTarget if it is not inside a previously swapped element
      if (target === dragEl && !dragEl.animated || target === el && !target.animated) {
        lastTarget = null;
      }

      // no bubbling and not fallback
      if (!options.dragoverBubble && !evt.rootEl && target !== document) {
        dragEl.parentNode[expando]._isOutsideThisEl(evt.target);

        // Do not detect for empty insert if already inserted
        !insertion && nearestEmptyInsertDetectEvent(evt);
      }
      !options.dragoverBubble && evt.stopPropagation && evt.stopPropagation();
      return completedFired = true;
    }

    // Call when dragEl has been inserted
    function changed() {
      newIndex = index(dragEl);
      newDraggableIndex = index(dragEl, options.draggable);
      _dispatchEvent({
        sortable: _this,
        name: 'change',
        toEl: el,
        newIndex: newIndex,
        newDraggableIndex: newDraggableIndex,
        originalEvent: evt
      });
    }
    if (evt.preventDefault !== void 0) {
      evt.cancelable && evt.preventDefault();
    }
    target = closest(target, options.draggable, el, true);
    dragOverEvent('dragOver');
    if (Sortable.eventCanceled) return completedFired;
    if (dragEl.contains(evt.target) || target.animated && target.animatingX && target.animatingY || _this._ignoreWhileAnimating === target) {
      return completed(false);
    }
    ignoreNextClick = false;
    if (activeSortable && !options.disabled && (isOwner ? canSort || (revert = parentEl !== rootEl) // Reverting item into the original list
    : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, activeSortable, dragEl, evt)) && group.checkPut(this, activeSortable, dragEl, evt))) {
      vertical = this._getDirection(evt, target) === 'vertical';
      dragRect = getRect(dragEl);
      dragOverEvent('dragOverValid');
      if (Sortable.eventCanceled) return completedFired;
      if (revert) {
        parentEl = rootEl; // actualization
        capture();
        this._hideClone();
        dragOverEvent('revert');
        if (!Sortable.eventCanceled) {
          if (nextEl) {
            rootEl.insertBefore(dragEl, nextEl);
          } else {
            rootEl.appendChild(dragEl);
          }
        }
        return completed(true);
      }
      var elLastChild = lastChild(el, options.draggable);
      if (!elLastChild || _ghostIsLast(evt, vertical, this) && !elLastChild.animated) {
        // Insert to end of list

        // If already at end of list: Do not insert
        if (elLastChild === dragEl) {
          return completed(false);
        }

        // if there is a last element, it is the target
        if (elLastChild && el === evt.target) {
          target = elLastChild;
        }
        if (target) {
          targetRect = getRect(target);
        }
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, !!target) !== false) {
          capture();
          if (elLastChild && elLastChild.nextSibling) {
            // the last draggable element is not the last node
            el.insertBefore(dragEl, elLastChild.nextSibling);
          } else {
            el.appendChild(dragEl);
          }
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (elLastChild && _ghostIsFirst(evt, vertical, this)) {
        // Insert to start of list
        var firstChild = getChild(el, 0, options, true);
        if (firstChild === dragEl) {
          return completed(false);
        }
        target = firstChild;
        targetRect = getRect(target);
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, false) !== false) {
          capture();
          el.insertBefore(dragEl, firstChild);
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (target.parentNode === el) {
        targetRect = getRect(target);
        var direction = 0,
          targetBeforeFirstSwap,
          differentLevel = dragEl.parentNode !== el,
          differentRowCol = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || dragRect, target.animated && target.toRect || targetRect, vertical),
          side1 = vertical ? 'top' : 'left',
          scrolledPastTop = isScrolledPast(target, 'top', 'top') || isScrolledPast(dragEl, 'top', 'top'),
          scrollBefore = scrolledPastTop ? scrolledPastTop.scrollTop : void 0;
        if (lastTarget !== target) {
          targetBeforeFirstSwap = targetRect[side1];
          pastFirstInvertThresh = false;
          isCircumstantialInvert = !differentRowCol && options.invertSwap || differentLevel;
        }
        direction = _getSwapDirection(evt, target, targetRect, vertical, differentRowCol ? 1 : options.swapThreshold, options.invertedSwapThreshold == null ? options.swapThreshold : options.invertedSwapThreshold, isCircumstantialInvert, lastTarget === target);
        var sibling;
        if (direction !== 0) {
          // Check if target is beside dragEl in respective direction (ignoring hidden elements)
          var dragIndex = index(dragEl);
          do {
            dragIndex -= direction;
            sibling = parentEl.children[dragIndex];
          } while (sibling && (css(sibling, 'display') === 'none' || sibling === ghostEl));
        }
        // If dragEl is already beside target: Do not insert
        if (direction === 0 || sibling === target) {
          return completed(false);
        }
        lastTarget = target;
        lastDirection = direction;
        var nextSibling = target.nextElementSibling,
          after = false;
        after = direction === 1;
        var moveVector = _onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, after);
        if (moveVector !== false) {
          if (moveVector === 1 || moveVector === -1) {
            after = moveVector === 1;
          }
          _silent = true;
          setTimeout(_unsilent, 30);
          capture();
          if (after && !nextSibling) {
            el.appendChild(dragEl);
          } else {
            target.parentNode.insertBefore(dragEl, after ? nextSibling : target);
          }

          // Undo chrome's scroll adjustment (has no effect on other browsers)
          if (scrolledPastTop) {
            scrollBy(scrolledPastTop, 0, scrollBefore - scrolledPastTop.scrollTop);
          }
          parentEl = dragEl.parentNode; // actualization

          // must be done before animation
          if (targetBeforeFirstSwap !== undefined && !isCircumstantialInvert) {
            targetMoveDistance = Math.abs(targetBeforeFirstSwap - getRect(target)[side1]);
          }
          changed();
          return completed(true);
        }
      }
      if (el.contains(dragEl)) {
        return completed(false);
      }
    }
    return false;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function _offMoveEvents() {
    off(document, 'mousemove', this._onTouchMove);
    off(document, 'touchmove', this._onTouchMove);
    off(document, 'pointermove', this._onTouchMove);
    off(document, 'dragover', nearestEmptyInsertDetectEvent);
    off(document, 'mousemove', nearestEmptyInsertDetectEvent);
    off(document, 'touchmove', nearestEmptyInsertDetectEvent);
  },
  _offUpEvents: function _offUpEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._onDrop);
    off(ownerDocument, 'touchend', this._onDrop);
    off(ownerDocument, 'pointerup', this._onDrop);
    off(ownerDocument, 'pointercancel', this._onDrop);
    off(ownerDocument, 'touchcancel', this._onDrop);
    off(document, 'selectstart', this);
  },
  _onDrop: function _onDrop( /**Event*/evt) {
    var el = this.el,
      options = this.options;

    // Get the index of the dragged element within its parent
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    pluginEvent('drop', this, {
      evt: evt
    });
    parentEl = dragEl && dragEl.parentNode;

    // Get again after plugin event
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    if (Sortable.eventCanceled) {
      this._nulling();
      return;
    }
    awaitingDragStarted = false;
    isCircumstantialInvert = false;
    pastFirstInvertThresh = false;
    clearInterval(this._loopId);
    clearTimeout(this._dragStartTimer);
    _cancelNextTick(this.cloneId);
    _cancelNextTick(this._dragStartId);

    // Unbind events
    if (this.nativeDraggable) {
      off(document, 'drop', this);
      off(el, 'dragstart', this._onDragStart);
    }
    this._offMoveEvents();
    this._offUpEvents();
    if (Safari) {
      css(document.body, 'user-select', '');
    }
    css(dragEl, 'transform', '');
    if (evt) {
      if (moved) {
        evt.cancelable && evt.preventDefault();
        !options.dropBubble && evt.stopPropagation();
      }
      ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl);
      if (rootEl === parentEl || putSortable && putSortable.lastPutMode !== 'clone') {
        // Remove clone(s)
        cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl);
      }
      if (dragEl) {
        if (this.nativeDraggable) {
          off(dragEl, 'dragend', this);
        }
        _disableDraggable(dragEl);
        dragEl.style['will-change'] = '';

        // Remove classes
        // ghostClass is added in dragStarted
        if (moved && !awaitingDragStarted) {
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, false);
        }
        toggleClass(dragEl, this.options.chosenClass, false);

        // Drag stop event
        _dispatchEvent({
          sortable: this,
          name: 'unchoose',
          toEl: parentEl,
          newIndex: null,
          newDraggableIndex: null,
          originalEvent: evt
        });
        if (rootEl !== parentEl) {
          if (newIndex >= 0) {
            // Add event
            _dispatchEvent({
              rootEl: parentEl,
              name: 'add',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });

            // Remove event
            _dispatchEvent({
              sortable: this,
              name: 'remove',
              toEl: parentEl,
              originalEvent: evt
            });

            // drag from one list and drop into another
            _dispatchEvent({
              rootEl: parentEl,
              name: 'sort',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });
            _dispatchEvent({
              sortable: this,
              name: 'sort',
              toEl: parentEl,
              originalEvent: evt
            });
          }
          putSortable && putSortable.save();
        } else {
          if (newIndex !== oldIndex) {
            if (newIndex >= 0) {
              // drag & drop within the same list
              _dispatchEvent({
                sortable: this,
                name: 'update',
                toEl: parentEl,
                originalEvent: evt
              });
              _dispatchEvent({
                sortable: this,
                name: 'sort',
                toEl: parentEl,
                originalEvent: evt
              });
            }
          }
        }
        if (Sortable.active) {
          /* jshint eqnull:true */
          if (newIndex == null || newIndex === -1) {
            newIndex = oldIndex;
            newDraggableIndex = oldDraggableIndex;
          }
          _dispatchEvent({
            sortable: this,
            name: 'end',
            toEl: parentEl,
            originalEvent: evt
          });

          // Save sorting
          this.save();
        }
      }
    }
    this._nulling();
  },
  _nulling: function _nulling() {
    pluginEvent('nulling', this);
    rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null;
    var el = this.el;
    savedInputChecked.forEach(function (checkEl) {
      if (el.contains(checkEl)) {
        checkEl.checked = true;
      }
    });
    savedInputChecked.length = lastDx = lastDy = 0;
  },
  handleEvent: function handleEvent( /**Event*/evt) {
    switch (evt.type) {
      case 'drop':
      case 'dragend':
        this._onDrop(evt);
        break;
      case 'dragenter':
      case 'dragover':
        if (dragEl) {
          this._onDragOver(evt);
          _globalDragOver(evt);
        }
        break;
      case 'selectstart':
        evt.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function toArray() {
    var order = [],
      el,
      children = this.el.children,
      i = 0,
      n = children.length,
      options = this.options;
    for (; i < n; i++) {
      el = children[i];
      if (closest(el, options.draggable, this.el, false)) {
        order.push(el.getAttribute(options.dataIdAttr) || _generateId(el));
      }
    }
    return order;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function sort(order, useAnimation) {
    var items = {},
      rootEl = this.el;
    this.toArray().forEach(function (id, i) {
      var el = rootEl.children[i];
      if (closest(el, this.options.draggable, rootEl, false)) {
        items[id] = el;
      }
    }, this);
    useAnimation && this.captureAnimationState();
    order.forEach(function (id) {
      if (items[id]) {
        rootEl.removeChild(items[id]);
        rootEl.appendChild(items[id]);
      }
    });
    useAnimation && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function save() {
    var store = this.options.store;
    store && store.set && store.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function closest$1(el, selector) {
    return closest(el, selector || this.options.draggable, this.el, false);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function option(name, value) {
    var options = this.options;
    if (value === void 0) {
      return options[name];
    } else {
      var modifiedValue = PluginManager.modifyOption(this, name, value);
      if (typeof modifiedValue !== 'undefined') {
        options[name] = modifiedValue;
      } else {
        options[name] = value;
      }
      if (name === 'group') {
        _prepareGroup(options);
      }
    }
  },
  /**
   * Destroy
   */
  destroy: function destroy() {
    pluginEvent('destroy', this);
    var el = this.el;
    el[expando] = null;
    off(el, 'mousedown', this._onTapStart);
    off(el, 'touchstart', this._onTapStart);
    off(el, 'pointerdown', this._onTapStart);
    if (this.nativeDraggable) {
      off(el, 'dragover', this);
      off(el, 'dragenter', this);
    }
    // Remove draggable attributes
    Array.prototype.forEach.call(el.querySelectorAll('[draggable]'), function (el) {
      el.removeAttribute('draggable');
    });
    this._onDrop();
    this._disableDelayedDragEvents();
    sortables.splice(sortables.indexOf(this.el), 1);
    this.el = el = null;
  },
  _hideClone: function _hideClone() {
    if (!cloneHidden) {
      pluginEvent('hideClone', this);
      if (Sortable.eventCanceled) return;
      css(cloneEl, 'display', 'none');
      if (this.options.removeCloneOnHide && cloneEl.parentNode) {
        cloneEl.parentNode.removeChild(cloneEl);
      }
      cloneHidden = true;
    }
  },
  _showClone: function _showClone(putSortable) {
    if (putSortable.lastPutMode !== 'clone') {
      this._hideClone();
      return;
    }
    if (cloneHidden) {
      pluginEvent('showClone', this);
      if (Sortable.eventCanceled) return;

      // show clone at dragEl or original position
      if (dragEl.parentNode == rootEl && !this.options.group.revertClone) {
        rootEl.insertBefore(cloneEl, dragEl);
      } else if (nextEl) {
        rootEl.insertBefore(cloneEl, nextEl);
      } else {
        rootEl.appendChild(cloneEl);
      }
      if (this.options.group.revertClone) {
        this.animate(dragEl, cloneEl);
      }
      css(cloneEl, 'display', '');
      cloneHidden = false;
    }
  }
};
function _globalDragOver( /**Event*/evt) {
  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = 'move';
  }
  evt.cancelable && evt.preventDefault();
}
function _onMove(fromEl, toEl, dragEl, dragRect, targetEl, targetRect, originalEvent, willInsertAfter) {
  var evt,
    sortable = fromEl[expando],
    onMoveFn = sortable.options.onMove,
    retVal;
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent('move', {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent('move', true, true);
  }
  evt.to = toEl;
  evt.from = fromEl;
  evt.dragged = dragEl;
  evt.draggedRect = dragRect;
  evt.related = targetEl || toEl;
  evt.relatedRect = targetRect || getRect(toEl);
  evt.willInsertAfter = willInsertAfter;
  evt.originalEvent = originalEvent;
  fromEl.dispatchEvent(evt);
  if (onMoveFn) {
    retVal = onMoveFn.call(sortable, evt, originalEvent);
  }
  return retVal;
}
function _disableDraggable(el) {
  el.draggable = false;
}
function _unsilent() {
  _silent = false;
}
function _ghostIsFirst(evt, vertical, sortable) {
  var firstElRect = getRect(getChild(sortable.el, 0, sortable.options, true));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX < childContainingRect.left - spacer || evt.clientY < firstElRect.top && evt.clientX < firstElRect.right : evt.clientY < childContainingRect.top - spacer || evt.clientY < firstElRect.bottom && evt.clientX < firstElRect.left;
}
function _ghostIsLast(evt, vertical, sortable) {
  var lastElRect = getRect(lastChild(sortable.el, sortable.options.draggable));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX > childContainingRect.right + spacer || evt.clientY > lastElRect.bottom && evt.clientX > lastElRect.left : evt.clientY > childContainingRect.bottom + spacer || evt.clientX > lastElRect.right && evt.clientY > lastElRect.top;
}
function _getSwapDirection(evt, target, targetRect, vertical, swapThreshold, invertedSwapThreshold, invertSwap, isLastTarget) {
  var mouseOnAxis = vertical ? evt.clientY : evt.clientX,
    targetLength = vertical ? targetRect.height : targetRect.width,
    targetS1 = vertical ? targetRect.top : targetRect.left,
    targetS2 = vertical ? targetRect.bottom : targetRect.right,
    invert = false;
  if (!invertSwap) {
    // Never invert or create dragEl shadow when target movemenet causes mouse to move past the end of regular swapThreshold
    if (isLastTarget && targetMoveDistance < targetLength * swapThreshold) {
      // multiplied only by swapThreshold because mouse will already be inside target by (1 - threshold) * targetLength / 2
      // check if past first invert threshold on side opposite of lastDirection
      if (!pastFirstInvertThresh && (lastDirection === 1 ? mouseOnAxis > targetS1 + targetLength * invertedSwapThreshold / 2 : mouseOnAxis < targetS2 - targetLength * invertedSwapThreshold / 2)) {
        // past first invert threshold, do not restrict inverted threshold to dragEl shadow
        pastFirstInvertThresh = true;
      }
      if (!pastFirstInvertThresh) {
        // dragEl shadow (target move distance shadow)
        if (lastDirection === 1 ? mouseOnAxis < targetS1 + targetMoveDistance // over dragEl shadow
        : mouseOnAxis > targetS2 - targetMoveDistance) {
          return -lastDirection;
        }
      } else {
        invert = true;
      }
    } else {
      // Regular
      if (mouseOnAxis > targetS1 + targetLength * (1 - swapThreshold) / 2 && mouseOnAxis < targetS2 - targetLength * (1 - swapThreshold) / 2) {
        return _getInsertDirection(target);
      }
    }
  }
  invert = invert || invertSwap;
  if (invert) {
    // Invert of regular
    if (mouseOnAxis < targetS1 + targetLength * invertedSwapThreshold / 2 || mouseOnAxis > targetS2 - targetLength * invertedSwapThreshold / 2) {
      return mouseOnAxis > targetS1 + targetLength / 2 ? 1 : -1;
    }
  }
  return 0;
}

/**
 * Gets the direction dragEl must be swapped relative to target in order to make it
 * seem that dragEl has been "inserted" into that element's position
 * @param  {HTMLElement} target       The target whose position dragEl is being inserted at
 * @return {Number}                   Direction dragEl must be swapped
 */
function _getInsertDirection(target) {
  if (index(dragEl) < index(target)) {
    return 1;
  } else {
    return -1;
  }
}

/**
 * Generate id
 * @param   {HTMLElement} el
 * @returns {String}
 * @private
 */
function _generateId(el) {
  var str = el.tagName + el.className + el.src + el.href + el.textContent,
    i = str.length,
    sum = 0;
  while (i--) {
    sum += str.charCodeAt(i);
  }
  return sum.toString(36);
}
function _saveInputCheckedState(root) {
  savedInputChecked.length = 0;
  var inputs = root.getElementsByTagName('input');
  var idx = inputs.length;
  while (idx--) {
    var el = inputs[idx];
    el.checked && savedInputChecked.push(el);
  }
}
function _nextTick(fn) {
  return setTimeout(fn, 0);
}
function _cancelNextTick(id) {
  return clearTimeout(id);
}

// Fixed #973:
if (documentExists) {
  on(document, 'touchmove', function (evt) {
    if ((Sortable.active || awaitingDragStarted) && evt.cancelable) {
      evt.preventDefault();
    }
  });
}

// Export utils
Sortable.utils = {
  on: on,
  off: off,
  css: css,
  find: find,
  is: function is(el, selector) {
    return !!closest(el, selector, el, false);
  },
  extend: extend,
  throttle: throttle,
  closest: closest,
  toggleClass: toggleClass,
  clone: clone,
  index: index,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild: getChild,
  expando: expando
};

/**
 * Get the Sortable instance of an element
 * @param  {HTMLElement} element The element
 * @return {Sortable|undefined}         The instance of Sortable
 */
Sortable.get = function (element) {
  return element[expando];
};

/**
 * Mount a plugin to Sortable
 * @param  {...SortablePlugin|SortablePlugin[]} plugins       Plugins being mounted
 */
Sortable.mount = function () {
  for (var _len = arguments.length, plugins = new Array(_len), _key = 0; _key < _len; _key++) {
    plugins[_key] = arguments[_key];
  }
  if (plugins[0].constructor === Array) plugins = plugins[0];
  plugins.forEach(function (plugin) {
    if (!plugin.prototype || !plugin.prototype.constructor) {
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(plugin));
    }
    if (plugin.utils) Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), plugin.utils);
    PluginManager.mount(plugin);
  });
};

/**
 * Create sortable instance
 * @param {HTMLElement}  el
 * @param {Object}      [options]
 */
Sortable.create = function (el, options) {
  return new Sortable(el, options);
};

// Export
Sortable.version = version;

var autoScrolls = [],
  scrollEl,
  scrollRootEl,
  scrolling = false,
  lastAutoScrollX,
  lastAutoScrollY,
  touchEvt$1,
  pointerElemChangedInterval;
function AutoScrollPlugin() {
  function AutoScroll() {
    this.defaults = {
      scroll: true,
      forceAutoScrollFallback: false,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: true
    };

    // Bind all private methods
    for (var fn in this) {
      if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
        this[fn] = this[fn].bind(this);
      }
    }
  }
  AutoScroll.prototype = {
    dragStarted: function dragStarted(_ref) {
      var originalEvent = _ref.originalEvent;
      if (this.sortable.nativeDraggable) {
        on(document, 'dragover', this._handleAutoScroll);
      } else {
        if (this.options.supportPointer) {
          on(document, 'pointermove', this._handleFallbackAutoScroll);
        } else if (originalEvent.touches) {
          on(document, 'touchmove', this._handleFallbackAutoScroll);
        } else {
          on(document, 'mousemove', this._handleFallbackAutoScroll);
        }
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref2) {
      var originalEvent = _ref2.originalEvent;
      // For when bubbling is canceled and using fallback (fallback 'touchmove' always reached)
      if (!this.options.dragOverBubble && !originalEvent.rootEl) {
        this._handleAutoScroll(originalEvent);
      }
    },
    drop: function drop() {
      if (this.sortable.nativeDraggable) {
        off(document, 'dragover', this._handleAutoScroll);
      } else {
        off(document, 'pointermove', this._handleFallbackAutoScroll);
        off(document, 'touchmove', this._handleFallbackAutoScroll);
        off(document, 'mousemove', this._handleFallbackAutoScroll);
      }
      clearPointerElemChangedInterval();
      clearAutoScrolls();
      cancelThrottle();
    },
    nulling: function nulling() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null;
      autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function _handleFallbackAutoScroll(evt) {
      this._handleAutoScroll(evt, true);
    },
    _handleAutoScroll: function _handleAutoScroll(evt, fallback) {
      var _this = this;
      var x = (evt.touches ? evt.touches[0] : evt).clientX,
        y = (evt.touches ? evt.touches[0] : evt).clientY,
        elem = document.elementFromPoint(x, y);
      touchEvt$1 = evt;

      // IE does not seem to have native autoscroll,
      // Edge's autoscroll seems too conditional,
      // MACOS Safari does not have autoscroll,
      // Firefox and Chrome are good
      if (fallback || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(evt, this.options, elem, fallback);

        // Listener for pointer element change
        var ogElemScroller = getParentAutoScrollElement(elem, true);
        if (scrolling && (!pointerElemChangedInterval || x !== lastAutoScrollX || y !== lastAutoScrollY)) {
          pointerElemChangedInterval && clearPointerElemChangedInterval();
          // Detect for pointer elem change, emulating native DnD behaviour
          pointerElemChangedInterval = setInterval(function () {
            var newElem = getParentAutoScrollElement(document.elementFromPoint(x, y), true);
            if (newElem !== ogElemScroller) {
              ogElemScroller = newElem;
              clearAutoScrolls();
            }
            autoScroll(evt, _this.options, newElem, fallback);
          }, 10);
          lastAutoScrollX = x;
          lastAutoScrollY = y;
        }
      } else {
        // if DnD is enabled (and browser has good autoscrolling), first autoscroll will already scroll, so get parent autoscroll of first autoscroll
        if (!this.options.bubbleScroll || getParentAutoScrollElement(elem, true) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(evt, this.options, getParentAutoScrollElement(elem, false), false);
      }
    }
  };
  return _extends(AutoScroll, {
    pluginName: 'scroll',
    initializeByDefault: true
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function (autoScroll) {
    clearInterval(autoScroll.pid);
  });
  autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
var autoScroll = throttle(function (evt, options, rootEl, isFallback) {
  // Bug: https://bugzilla.mozilla.org/show_bug.cgi?id=505521
  if (!options.scroll) return;
  var x = (evt.touches ? evt.touches[0] : evt).clientX,
    y = (evt.touches ? evt.touches[0] : evt).clientY,
    sens = options.scrollSensitivity,
    speed = options.scrollSpeed,
    winScroller = getWindowScrollingElement();
  var scrollThisInstance = false,
    scrollCustomFn;

  // New scroll root, set scrollEl
  if (scrollRootEl !== rootEl) {
    scrollRootEl = rootEl;
    clearAutoScrolls();
    scrollEl = options.scroll;
    scrollCustomFn = options.scrollFn;
    if (scrollEl === true) {
      scrollEl = getParentAutoScrollElement(rootEl, true);
    }
  }
  var layersOut = 0;
  var currentParent = scrollEl;
  do {
    var el = currentParent,
      rect = getRect(el),
      top = rect.top,
      bottom = rect.bottom,
      left = rect.left,
      right = rect.right,
      width = rect.width,
      height = rect.height,
      canScrollX = void 0,
      canScrollY = void 0,
      scrollWidth = el.scrollWidth,
      scrollHeight = el.scrollHeight,
      elCSS = css(el),
      scrollPosX = el.scrollLeft,
      scrollPosY = el.scrollTop;
    if (el === winScroller) {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll' || elCSS.overflowX === 'visible');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll' || elCSS.overflowY === 'visible');
    } else {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll');
    }
    var vx = canScrollX && (Math.abs(right - x) <= sens && scrollPosX + width < scrollWidth) - (Math.abs(left - x) <= sens && !!scrollPosX);
    var vy = canScrollY && (Math.abs(bottom - y) <= sens && scrollPosY + height < scrollHeight) - (Math.abs(top - y) <= sens && !!scrollPosY);
    if (!autoScrolls[layersOut]) {
      for (var i = 0; i <= layersOut; i++) {
        if (!autoScrolls[i]) {
          autoScrolls[i] = {};
        }
      }
    }
    if (autoScrolls[layersOut].vx != vx || autoScrolls[layersOut].vy != vy || autoScrolls[layersOut].el !== el) {
      autoScrolls[layersOut].el = el;
      autoScrolls[layersOut].vx = vx;
      autoScrolls[layersOut].vy = vy;
      clearInterval(autoScrolls[layersOut].pid);
      if (vx != 0 || vy != 0) {
        scrollThisInstance = true;
        /* jshint loopfunc:true */
        autoScrolls[layersOut].pid = setInterval(function () {
          // emulate drag over during autoscroll (fallback), emulating native DnD behaviour
          if (isFallback && this.layer === 0) {
            Sortable.active._onTouchMove(touchEvt$1); // To move ghost if it is positioned absolutely
          }
          var scrollOffsetY = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * speed : 0;
          var scrollOffsetX = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * speed : 0;
          if (typeof scrollCustomFn === 'function') {
            if (scrollCustomFn.call(Sortable.dragged.parentNode[expando], scrollOffsetX, scrollOffsetY, evt, touchEvt$1, autoScrolls[this.layer].el) !== 'continue') {
              return;
            }
          }
          scrollBy(autoScrolls[this.layer].el, scrollOffsetX, scrollOffsetY);
        }.bind({
          layer: layersOut
        }), 24);
      }
    }
    layersOut++;
  } while (options.bubbleScroll && currentParent !== winScroller && (currentParent = getParentAutoScrollElement(currentParent, false)));
  scrolling = scrollThisInstance; // in case another function catches scrolling as false in between when it is not
}, 30);

var drop = function drop(_ref) {
  var originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    dragEl = _ref.dragEl,
    activeSortable = _ref.activeSortable,
    dispatchSortableEvent = _ref.dispatchSortableEvent,
    hideGhostForTarget = _ref.hideGhostForTarget,
    unhideGhostForTarget = _ref.unhideGhostForTarget;
  if (!originalEvent) return;
  var toSortable = putSortable || activeSortable;
  hideGhostForTarget();
  var touch = originalEvent.changedTouches && originalEvent.changedTouches.length ? originalEvent.changedTouches[0] : originalEvent;
  var target = document.elementFromPoint(touch.clientX, touch.clientY);
  unhideGhostForTarget();
  if (toSortable && !toSortable.el.contains(target)) {
    dispatchSortableEvent('spill');
    this.onSpill({
      dragEl: dragEl,
      putSortable: putSortable
    });
  }
};
function Revert() {}
Revert.prototype = {
  startIndex: null,
  dragStart: function dragStart(_ref2) {
    var oldDraggableIndex = _ref2.oldDraggableIndex;
    this.startIndex = oldDraggableIndex;
  },
  onSpill: function onSpill(_ref3) {
    var dragEl = _ref3.dragEl,
      putSortable = _ref3.putSortable;
    this.sortable.captureAnimationState();
    if (putSortable) {
      putSortable.captureAnimationState();
    }
    var nextSibling = getChild(this.sortable.el, this.startIndex, this.options);
    if (nextSibling) {
      this.sortable.el.insertBefore(dragEl, nextSibling);
    } else {
      this.sortable.el.appendChild(dragEl);
    }
    this.sortable.animateAll();
    if (putSortable) {
      putSortable.animateAll();
    }
  },
  drop: drop
};
_extends(Revert, {
  pluginName: 'revertOnSpill'
});
function Remove() {}
Remove.prototype = {
  onSpill: function onSpill(_ref4) {
    var dragEl = _ref4.dragEl,
      putSortable = _ref4.putSortable;
    var parentSortable = putSortable || this.sortable;
    parentSortable.captureAnimationState();
    dragEl.parentNode && dragEl.parentNode.removeChild(dragEl);
    parentSortable.animateAll();
  },
  drop: drop
};
_extends(Remove, {
  pluginName: 'removeOnSpill'
});

Sortable.mount(new AutoScrollPlugin());
Sortable.mount(Remove, Revert);

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bocz",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "bocz-head" };
const _hoisted_3 = { class: "bocz-head__main" };
const _hoisted_4 = { class: "bocz-chips" };
const _hoisted_5 = { class: "chip" };
const _hoisted_6 = { class: "chip is-mute" };
const _hoisted_7 = {
  key: 0,
  class: "chip is-active"
};
const _hoisted_8 = {
  key: 1,
  class: "chip is-save"
};
const _hoisted_9 = { class: "bocz-head__ops" };
const _hoisted_10 = { class: "bocz-head__user" };
const _hoisted_11 = { class: "bocz-kpi" };
const _hoisted_12 = { class: "kpi__num" };
const _hoisted_13 = { class: "kpi kpi--plain" };
const _hoisted_14 = { class: "kpi__num" };
const _hoisted_15 = { class: "kpi kpi--plain" };
const _hoisted_16 = { class: "kpi__num" };
const _hoisted_17 = { class: "kpi kpi--plain" };
const _hoisted_18 = { class: "kpi__num" };
const _hoisted_19 = { class: "kpi kpi--plain" };
const _hoisted_20 = { class: "kpi__num" };
const _hoisted_21 = { class: "kpi__num is-short" };
const _hoisted_22 = { class: "kpi kpi--plain" };
const _hoisted_23 = { class: "kpi__num is-draft" };
const _hoisted_24 = { class: "bocz-body" };
const _hoisted_25 = { class: "bocz-left__filter" };
const _hoisted_26 = { class: "bocz-left__list" };
const _hoisted_27 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_28 = {
  key: 0,
  class: "card-skel"
};
const _hoisted_29 = {
  key: 1,
  class: "blk-state is-empty"
};
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "ocard__top" };
const _hoisted_32 = { class: "ocard__no" };
const _hoisted_33 = { class: "ocard__mid" };
const _hoisted_34 = { class: "ocard__pickup" };
const _hoisted_35 = { class: "ocard__bot" };
const _hoisted_36 = { class: "ocard__time" };
const _hoisted_37 = { class: "ocard__sum" };
const _hoisted_38 = {
  key: 0,
  class: "ocard__draftline"
};
const _hoisted_39 = { class: "bocz-left__pager" };
const _hoisted_40 = {
  key: 0,
  class: "blk-state is-empty bocz-right__empty"
};
const _hoisted_41 = { class: "ohead" };
const _hoisted_42 = { class: "ohead__main" };
const _hoisted_43 = { class: "ohead__line" };
const _hoisted_44 = { class: "ohead__no" };
const _hoisted_45 = { class: "tag is-mute" };
const _hoisted_46 = { class: "ohead__meta" };
const _hoisted_47 = { class: "ohead__ops" };
const _hoisted_48 = { class: "lane" };
const _hoisted_49 = {
  key: 0,
  class: "blk-state blk-state--slim"
};
const _hoisted_50 = {
  key: 1,
  class: "lane__skel"
};
const _hoisted_51 = {
  key: 2,
  class: "blk-state is-empty blk-state--slim"
};
const _hoisted_52 = { class: "detail" };
const _hoisted_53 = { class: "detail__head" };
const _hoisted_54 = {
  key: 0,
  class: "blk-state"
};
const _hoisted_55 = { class: "wave" };
const _hoisted_56 = { class: "wave__head" };
const _hoisted_57 = { class: "wave__hint" };
const _hoisted_58 = { class: "wave__poolhead" };
const _hoisted_59 = {
  class: "wave__cards",
  "data-wave-key": "pool"
};
const _hoisted_60 = ["data-id"];
const _hoisted_61 = { class: "wcard__sku" };
const _hoisted_62 = { class: "wcard__loc" };
const _hoisted_63 = { class: "wcard__qty" };
const _hoisted_64 = {
  key: 0,
  class: "wave__poolhint"
};
const _hoisted_65 = { class: "wave__slothead" };
const _hoisted_66 = { class: "wave__slotno" };
const _hoisted_67 = { class: "wave__lane" };
const _hoisted_68 = { class: "wave__cnt" };
const _hoisted_69 = ["data-wave-key"];
const _hoisted_70 = ["data-id"];
const _hoisted_71 = { class: "wcard__sku" };
const _hoisted_72 = { class: "wcard__loc" };
const _hoisted_73 = { class: "wcard__qty" };
const _hoisted_74 = {
  key: 0,
  class: "wave__drophint"
};
const _hoisted_75 = { class: "wave__bar" };
const _hoisted_76 = { class: "wave__stat" };
const _hoisted_77 = {
  key: 0,
  class: "wave__block"
};
const _hoisted_78 = { class: "wave__ops" };
const _hoisted_79 = {
  key: 0,
  class: "result"
};
const _hoisted_80 = {
  key: 0,
  class: "result__fail"
};
const BASE = '/api/lc/data-service/';
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, CircleCheck, CircleClose, DocumentRemove, Tickets, Loading
 } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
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
  orders: '/api/lc/data-service/ck_boci_cz_orders',
  items: '/api/lc/data-service/ck_boci_cz_items',
  draft: '/api/lc/data-service/ck_boci_cz_draft',
  summary: '/api/lc/data-service/ck_boci_cz_summary',
  lane: '/api/lc/data-service/ck_boci_cz_lane_stat',
  options: '/api/lc/data-service/ck_boci_cz_options'
};
const WRITE = {
  item: 'ck_boci_cz_item_write',
  draft: 'ck_boci_cz_draft_save',
  submit: 'ck_boci_cz_submit'
};
const WAVE_LANES = ['段1', '段2', '段3', '段4'];
const LANE_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8'];

const router = (() => {
  try {
    return useRouter()
  } catch (e) {
    return null
  }
})();

const operatorName = (() => {
  try {
    const store = window.__HC_STORES__ && window.__HC_STORES__.user;
    const info = (store && (store.userInfo || store.info)) || {};
    return info.nickName || info.userName || info.username || '当前用户'
  } catch (e) {
    return '当前用户'
  }
})();

const filters = reactive({ status: '待拣', win: '', kw: '' });
const orders = ref([]);
const orderTotal = ref(0);
const page = ref(1);
const perPage = ref(PER_PAGE);
const selected = ref(null);
const items = ref([]);
const pool = ref([]);
const waves = ref(WAVE_LANES.map((lane, i) => ({ slot: i + 1, lane: lane, items: [] })));
const laneRows = ref([]);
const kpi = reactive({
  pending_cnt: 0, plan_sum: 0, picked_sum: 0, short_rows: 0,
  draft_orders: 0, audited_cnt: 0, picking_cnt: 0
});
const dict = reactive({ orderStatus: [], itemStatus: [], shortReason: [], owner: [] });
const dataTime = ref('');
const refreshing = ref(false);
const saving = ref(false);
const submitting = ref(false);
const jumping = ref(false);
const shortFirst = ref(false);
const dirty = ref(false);
const draftTip = ref('');
const waveSavedAt = ref('');
const draftVer = ref(0);
const confirmOpen = ref(false);
const resultOpen = ref(false);
const result = ref(null);
const laneEl = ref(null);
const waveBody = ref(null);
const leftEl = ref(null);
const rightEl = ref(null);
const loading = reactive({ orders: false, items: false, lane: false });
const errors = reactive({ orders: '', items: '', lane: '' });
const seq = { orders: 0, detail: 0 };
let laneChart = null;
let resizeObserver = null;
let kwTimer = null;
let draftTimer = null;

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function totalOf(data, fallback) {
  if (data && data.total !== undefined && data.total !== null) return Number(data.total)
  return fallback
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data || {}
}
async function callWrite(key, payload) {
  const res = await request({ url: BASE + WRITE[key], method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '写库失败')
  return res.data || {}
}
function stamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function statusClass(name) {
  if (name === '拣货中') return 'st-picking'
  if (name === '已复核') return 'st-done'
  if (name === '已审核') return 'st-audited'
  if (name === '已出库') return 'st-done'
  if (name === '已作废') return 'st-block'
  return 'st-wait'
}
function itemStatusClass(row) {
  if (row.previewStatus === '短拣') return 'st-short'
  if (row.previewStatus === '已复核') return 'st-done'
  if (row.previewStatus === '已拣货') return 'st-done'
  return 'st-wait'
}

const reasonOptions = computed(() => dict.shortReason);
const orderPlanSum = computed(() => items.value.reduce((s, r) => s + num(r.plan_qty), 0));
const orderShortSum = computed(() => items.value.reduce((s, r) => s + num(r.editShort), 0));
const shortRows = computed(() => items.value.filter((r) => num(r.editShort) > 0));
const usedWaveCount = computed(() => waves.value.filter((w) => w.items.length).length);
const nextOrder = computed(() => {
  if (!selected.value) return null
  const idx = orders.value.findIndex((r) => r.id === selected.value.id);
  return idx >= 0 && idx + 1 < orders.value.length ? orders.value[idx + 1] : null
});
const blockReason = computed(() => {
  if (!items.value.length) return '该单没有明细行，无法提交'
  const miss = items.value.filter((r) => num(r.editShort) > 0 && !r.editReason);
  if (miss.length) return '有 ' + miss.length + ' 行短拣未选原因'
  const over = items.value.filter((r) => num(r.editPicked) > num(r.plan_qty));
  if (over.length) return '有 ' + over.length + ' 行实拣超过应发'
  return ''
});
const tableRows = computed(() => {
  const base = items.value.slice();
  if (shortFirst.value) {
    base.sort((a, b) => num(b.editShort) - num(a.editShort) || String(a.pick_location).localeCompare(String(b.pick_location)));
  }
  return base
});
const hasFilter = computed(() => filters.status !== '待拣' || filters.win !== '' || !!filters.kw);

async function loadOptions() {
  try {
    const data = await callService(API.options);
    const rows = rowsOf(data);
    const put = (k, list) => { dict[k] = list; };
    put('orderStatus', rows.filter((r) => r.kind === 'order_status'));
    put('itemStatus', rows.filter((r) => r.kind === 'item_status'));
    put('shortReason', rows.filter((r) => r.kind === 'short_reason'));
    put('owner', rows.filter((r) => r.kind === 'owner'));
  } catch (e) {
    dict.shortReason = [];
  }
}

async function loadSummary() {
  try {
    const data = await callService(API.summary, {
      status: filters.status, win: filters.win, kw: filters.kw
    });
    const row = rowsOf(data)[0] || {};
    kpi.pending_cnt = num(row.pending_cnt);
    kpi.plan_sum = num(row.plan_sum);
    kpi.picked_sum = num(row.picked_sum);
    kpi.short_rows = num(row.short_rows);
    kpi.draft_orders = num(row.draft_orders);
    kpi.audited_cnt = num(row.audited_cnt);
    kpi.picking_cnt = num(row.picking_cnt);
  } catch (e) {
    kpi.pending_cnt = 0;
  }
}

async function loadOrders(reset) {
  const token = ++seq.orders;
  if (reset) page.value = 1;
  loading.orders = true;
  errors.orders = '';
  try {
    const data = await callService(API.orders, {
      status: filters.status, win: filters.win, kw: filters.kw,
      page: page.value, perPage: perPage.value
    });
    if (token !== seq.orders) return
    const rows = rowsOf(data);
    orders.value = rows;
    orderTotal.value = totalOf(data, rows.length);
    dataTime.value = stamp();
    if (!rows.length) {
      selected.value = null;
      items.value = [];
      pool.value = [];
      lanesReset();
      return
    }
    const keep = selected.value ? rows.find((r) => r.id === selected.value.id) : null;
    const target = keep || rows[0];
    await selectOrder(target);
  } catch (e) {
    if (token === seq.orders) errors.orders = e.message || '加载失败';
  } finally {
    if (token === seq.orders) loading.orders = false;
  }
}

function lanesReset() {
  disposeLane();
  waves.value = WAVE_LANES.map((lane, i) => ({ slot: i + 1, lane: lane, items: [] }));
}

function decorate(item) {
  const picked = item.picked_qty === null || item.picked_qty === undefined ? num(item.plan_qty) : num(item.picked_qty);
  const short = Math.max(num(item.plan_qty) - picked, 0);
  const locked = item.item_status_name === '已复核';
  return Object.assign({}, item, {
    editPicked: picked,
    editShort: short,
    editReason: item.short_reason || '',
    locked: locked,
    previewStatus: locked ? '已复核' : (short > 0 ? '短拣' : (num(item.item_status) ? '已拣货' : '待拣货'))
  })
}

async function selectOrder(row) {
  const token = ++seq.detail;
  selected.value = row;
  items.value = [];
  pool.value = [];
  lanesReset();
  laneRows.value = [];
  draftTip.value = '';
  draftVer.value = 0;
  waveSavedAt.value = '';
  dirty.value = false;
  await loadDetail(row, token);
}

async function loadDetail(row, token) {
  if (!row) return
  const mine = token || ++seq.detail;
  loading.items = true;
  loading.lane = true;
  errors.items = '';
  errors.lane = '';
  try {
    const data = await callService(API.items, { orderId: row.id });
    if (mine !== seq.detail) return
    items.value = rowsOf(data).map(decorate);
  } catch (e) {
    if (mine === seq.detail) errors.items = e.message || '加载失败';
  } finally {
    if (mine === seq.detail) loading.items = false;
  }
  try {
    const data = await callService(API.draft, { orderId: row.id });
    if (mine === seq.detail) applyDraft(rowsOf(data)[0] || {});
  } catch (e) {
    if (mine === seq.detail) applyDraft({});
  }
  await nextTick();
  initSortables();
  await loadLane(row, mine);
}

function applyDraft(draftRow) {
  const raw = draftRow && draftRow.graph_json ? draftRow.graph_json : '';
  if (!raw) {
    lanesReset();
    pool.value = items.value.filter((r) => !r.locked).slice();
    draftTip.value = items.value.length ? '草稿为空' : '';
    return
  }
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    parsed = null;
  }
  if (!parsed || !Array.isArray(parsed.slots)) {
    lanesReset();
    pool.value = items.value.slice();
    draftTip.value = '草稿已损坏，已按空波次';
    return
  }
  const byId = {};
  items.value.forEach((r) => { byId[String(r.id)] = r; });
  const used = {};
  const nextWaves = WAVE_LANES.map((lane, i) => {
    const hit = parsed.slots.find((s) => Number(s.slot) === i + 1);
    const list = [];
    if (hit && Array.isArray(hit.items)) {
      hit.items.forEach((id) => {
        const obj = byId[String(id)];
        if (obj && !used[obj.id]) {
          used[obj.id] = 1;
          list.push(obj);
        }
      });
    }
    return { slot: i + 1, lane: (hit && hit.lane) || lane, items: list }
  });
  waves.value = nextWaves;
  pool.value = items.value.filter((r) => !used[r.id]);
  draftVer.value = num(parsed.ver);
  waveSavedAt.value = parsed.savedAt || '';
  draftTip.value = '草稿 v' + draftVer.value;
}

async function loadLane(row, token) {
  const mine = token || seq.detail;
  loading.lane = true;
  errors.lane = '';
  try {
    const data = await callService(API.lane, { orderId: (row || selected.value || {}).id });
    if (mine !== seq.detail) return
    laneRows.value = rowsOf(data);
  } catch (e) {
    if (mine === seq.detail) errors.lane = e.message || '加载失败';
  } finally {
    if (mine === seq.detail) loading.lane = false;
  }
  if (mine !== seq.detail) return
  await nextTick();
  renderLane();
}

function disposeLane() {
  if (laneChart) {
    try {
      laneChart.dispose();
    } catch (e) {
      /* 已销毁 */
    }
    laneChart = null;
  }
}
function renderLane() {
  if (!laneEl.value) return
  if (!laneRows.value.length) {
    disposeLane();
    return
  }
  if (!laneChart || laneChart.getDom() !== laneEl.value) {
    disposeLane();
    laneChart = echarts.init(laneEl.value);
  }
  const byLane = {};
  laneRows.value.forEach((r) => { byLane[r.lane] = r; });
  const lanes = WAVE_LANES.slice();
  laneChart.setOption({
    grid: { left: 54, right: 24, top: 8, bottom: 20 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: '#5B6B82' } },
    yAxis: { type: 'category', data: lanes, axisTick: { show: false }, axisLabel: { color: '#0B2A52' } },
    series: [{
      type: 'bar',
      barWidth: 14,
      data: lanes.map((lane, i) => ({
        value: byLane[lane] ? num(byLane[lane].row_cnt) : 0,
        name: lane,
        itemStyle: { color: LANE_COLORS[i % LANE_COLORS.length], borderRadius: [0, 7, 7, 0] }
      })),
      label: { show: true, position: 'right', color: '#0B2A52', formatter: '{c} 行' }
    }]
  });
  laneChart.off('click');
  laneChart.on('click', (p) => {
    const lane = p.name;
    if (lane) addLaneToWave(lane);
  });
  if (resizeObserver && laneEl.value) {
    try {
      resizeObserver.observe(laneEl.value);
    } catch (e) {
      /* 已观察 */
    }
  }
  window.setTimeout(() => {
    if (laneChart && laneEl.value) laneChart.resize();
  }, 80);
}

function onFilterChange() {
  seq.detail++;
  loadSummary();
  loadOrders(true);
}
function onKeywordInput() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => { loadSummary(); loadOrders(true); }, 300);
}
function onPageChange() {
  loadOrders(false);
}
function resetFilter() {
  filters.status = '待拣';
  filters.win = '';
  filters.kw = '';
  loadSummary();
  loadOrders(true);
}
function focusLeft() {
  if (leftEl.value) leftEl.value.scrollTop = 0;
}
function onShortFirstChange() {
  if (num(kpi.short_rows) > 0) shortFirst.value = true;
}
function toggleShortFirst() {
  if (!num(kpi.short_rows)) {
    ElMessage.info('本筛选下没有短拣行');
    return
  }
  shortFirst.value = !shortFirst.value;
}
function sortByShort() {
  shortFirst.value = true;
  ElMessage.success('已按短拣量降序置顶');
}
function addToWave(row) {
  if (row.locked) {
    ElMessage.warning('该行已复核，不能再改');
    return
  }
  const laneKey = laneOf(row.pick_location);
  let target = waves.value.find((w) => w.lane === laneKey) || waves.value[0];
  pool.value = pool.value.filter((x) => x.id !== row.id);
  waves.value.forEach((w) => { w.items = w.items.filter((x) => x.id !== row.id); });
  target.items.push(row);
  markDirty();
}
function laneOf(loc) {
  const txt = String(loc || '');
  const seg = txt.split('-').pop();
  const n = Number(seg);
  if (!n || isNaN(n)) return '段1'
  const idx = Math.min(Math.floor((n - 1) / 25) + 1, 4);
  return '段' + idx
}
function addLaneToWave(lane) {
  const rows = items.value.filter((r) => laneOf(r.pick_location) === lane && !r.locked);
  if (!rows.length) {
    ElMessage.info(lane + ' 没有可加入的行');
    return
  }
  const w = waves.value.find((x) => x.lane === lane) || waves.value[0];
  rows.forEach((r) => {
    if (!w.items.some((x) => x.id === r.id)) w.items.push(r);
    pool.value = pool.value.filter((x) => x.id !== r.id);
  });
  markDirty();
}
function fillAllWaves() {
  pool.value = items.value.filter((r) => !r.locked);
  lanesReset();
  waves.value.forEach((w) => { w.items = []; });
  items.value.filter((r) => !r.locked).forEach((r) => {
    const lane = laneOf(r.pick_location);
    const w = waves.value.find((x) => x.lane === lane) || waves.value[0];
    w.items.push(r);
    pool.value = pool.value.filter((x) => x.id !== r.id);
  });
  markDirty();
  ElMessage.success('已按库位段重排 4 个波次');
}
function clearWave(w) {
  w.items.forEach((r) => {
    if (!pool.value.some((x) => x.id === r.id)) pool.value.push(r);
  });
  w.items = [];
  markDirty();
}
function markDirty() {
  dirty.value = true;
  draftTip.value = '草稿未保存';
  if (draftTimer) clearTimeout(draftTimer);
  draftTimer = setTimeout(() => { saveDraftNow(true); }, 800);
}

let sortables = [];

function destroySortables() {
  sortables.forEach((s) => {
    try {
      s.destroy();
    } catch (e) {
      /* 已经销毁 */
    }
  });
  sortables = [];
}
function initSortables() {
  destroySortables();
  const root = waveBody.value;
  if (!root || !root.querySelectorAll) return
  const boxes = root.querySelectorAll('[data-wave-key]');
  boxes.forEach((box) => {
    const s = Sortable.create(box, {
      group: 'ckwave',
      animation: 160,
      ghostClass: 'is-ghost',
      forceFallback: true,
      fallbackClass: 'is-flying',
      onEnd: () => rebuildFromDom()
    });
    sortables.push(s);
  });
}
function rebuildFromDom() {
  const root = waveBody.value;
  if (!root) return
  const byId = {};
  items.value.forEach((r) => { byId[String(r.id)] = r; });
  root.querySelectorAll('[data-wave-key]').forEach((box) => {
    const key = box.getAttribute('data-wave-key');
    const ids = Array.prototype.slice.call(box.querySelectorAll('[data-id]')).map((n) => n.getAttribute('data-id'));
    const list = ids.map((id) => byId[id]).filter((x) => x);
    if (key === 'pool') {
      pool.value = list;
    } else {
      const slot = Number(String(key).replace('slot-', ''));
      const hit = waves.value.find((w) => w.slot === slot);
      if (hit) hit.items = list;
    }
  });
  markDirty();
}

function onPickedChange(row, val) {
  const picked = val === null || val === undefined ? 0 : Number(val);
  if (picked > num(row.plan_qty)) {
    ElMessage.error('实拣不能超过应发 ' + row.plan_qty);
    row.editPicked = num(row.plan_qty);
    row.editShort = 0;
    return
  }
  row.editPicked = picked;
  row.editShort = Math.max(num(row.plan_qty) - picked, 0);
  if (row.editShort > 0) {
    row.previewStatus = '短拣';
  } else {
    row.editReason = '';
    row.previewStatus = '已拣货';
  }
  markDirty();
}
function onReasonChange(row, val) {
  row.editReason = val;
  if (num(row.editShort) > 0 && !val) {
    ElMessage.warning('短拣行必须选原因');
  }
  markDirty();
}
function onRowClick(row) {
  if (!row || row.locked) return
}

function draftPayload() {
  return {
    ver: draftVer.value + 1,
    orderId: selected.value ? selected.value.id : '',
    outboundNo: selected.value ? selected.value.outbound_no : '',
    slots: waves.value.map((w) => ({ slot: w.slot, lane: w.lane, items: w.items.map((r) => r.id) })),
    savedAt: stamp()
  }
}
async function saveDraftNow(silent) {
  if (!selected.value) return
  saving.value = true;
  try {
    const payload = draftPayload();
    await callWrite('draft', {
      orderId: selected.value.id,
      draftJson: JSON.stringify(payload),
      draftVer: String(payload.ver)
    });
    draftVer.value = payload.ver;
    waveSavedAt.value = payload.savedAt;
    dirty.value = false;
    draftTip.value = '草稿已保存 ' + payload.savedAt;
    const hit = orders.value.find((r) => r.id === selected.value.id);
    if (hit) hit.has_draft = 1;
    if (!silent) ElMessage.success('草稿已保存');
    await loadSummary();
  } catch (e) {
    if (!silent) ElMessage.error('草稿保存失败：' + (e.message || ''));
    draftTip.value = '草稿保存失败';
  } finally {
    saving.value = false;
  }
}

function askSubmit() {
  if (blockReason.value) {
    ElMessage.warning(blockReason.value);
    return
  }
  confirmOpen.value = true;
}
async function doSubmit() {
  if (!selected.value) return
  submitting.value = true;
  const done = [];
  const failed = [];
  try {
    for (let i = 0; i < items.value.length; i++) {
      const row = items.value[i];
      if (row.locked) {
        done.push(row.id);
        continue
      }
      try {
        await callWrite('item', {
          itemId: row.id,
          pickedQty: String(row.editPicked),
          shortReason: num(row.editShort) > 0 ? row.editReason : ''
        });
        done.push(row.id);
      } catch (e) {
        failed.push({ id: row.id, no: i + 1, sku: row.sku_code, msg: e.message || '写入失败' });
        break
      }
    }
    let newStatus = '';
    if (!failed.length) {
      const payload = draftPayload();
      await callWrite('submit', {
        orderId: selected.value.id,
        draftJson: JSON.stringify(payload)
      });
      draftVer.value = payload.ver;
      waveSavedAt.value = payload.savedAt;
      dirty.value = false;
      newStatus = await readBackStatus(selected.value.outbound_no);
    }
    result.value = {
      ok: !failed.length,
      written: done.length,
      shortRows: shortRows.value.length,
      statusName: newStatus,
      idem: '已写入 ' + done.length + ' 行；同单重复提交不重复写行',
      failed: failed
    };
    confirmOpen.value = false;
    resultOpen.value = true;
    await loadSummary();
    await loadOrders(false);
    if (!failed.length) ElMessage.success('提交完成：' + done.length + ' 行');
  } catch (e) {
    result.value = {
      ok: false, written: done.length, shortRows: shortRows.value.length,
      statusName: '', idem: '提交中断', failed: [{ id: '', no: done.length + 1, sku: '—', msg: e.message || '提交失败' }]
    };
    confirmOpen.value = false;
    resultOpen.value = true;
  } finally {
    submitting.value = false;
  }
}
async function readBackStatus(outboundNo) {
  try {
    const data = await callService(API.orders, { status: '', win: '', kw: outboundNo, page: 1, perPage: 20 });
    const hit = rowsOf(data).find((r) => r.outbound_no === outboundNo);
    return hit ? hit.status_name : ''
  } catch (e) {
    return ''
  }
}

async function goNextOrder() {
  const target = nextOrder.value;
  resultOpen.value = false;
  if (target) await selectOrder(target);
}

async function probeForm() {
  try {
    const res = await request({
      url: '/api/lowcode/page/registry',
      method: 'get',
      params: { route: '/dynamic/lc_outbound_order_ympjdf/form' }
    });
    return !!(res && res.code === 200 && res.data)
  } catch (e) {
    return false
  }
}
async function openOrderForm() {
  if (!selected.value) return
  jumping.value = true;
  try {
    const ok = await probeForm();
    if (!ok) {
      ElMessage.warning('出库单表单页暂不可达');
      return
    }
    if (router) {
      await router.push({ path: '/dynamic/lc_outbound_order_ympjdf/form', query: { id: selected.value.id, mode: 'view' } });
    } else {
      ElMessage.warning('当前宿主没有路由能力');
    }
  } catch (e) {
    ElMessage.warning('出库单表单页暂不可达');
  } finally {
    jumping.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadOptions();
    await loadSummary();
    await loadOrders(false);
    ElMessage.success('已刷新');
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (laneChart) laneChart.resize();
    });
    if (laneEl.value) resizeObserver.observe(laneEl.value);
  }
  await loadOptions();
  await loadSummary();
  await loadOrders(true);
});
onBeforeUnmount(() => {
  destroySortables();
  if (resizeObserver) resizeObserver.disconnect();
  disposeLane();
  if (kwTimer) clearTimeout(kwTimer);
  if (draftTimer) clearTimeout(draftTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[11] || (_cache[11] = createElementVNode("div", { class: "bocz-head__titleline" }, [
          createElementVNode("h2", { class: "bocz-head__title" }, "拣货波次编排"),
          createElementVNode("span", { class: "bocz-head__badge" }, "A3 主从工作台 · 2 栏")
        ], -1)),
        _cache[12] || (_cache[12] = createElementVNode("p", { class: "bocz-head__sub" }, "左选待拣单 · 右排波次序位并回填实拣短拣 · 提交逐行写库", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "待拣池 " + toDisplayString(kpi.pending_cnt) + " 单", 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '—'), 1),
          (selected.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(selected.value.outbound_no), 1))
            : createCommentVNode("", true),
          (draftTip.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(draftTip.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, toDisplayString(unref(operatorName)), 1),
        createVNode(_component_el_button, {
          class: "bocz-refresh",
          type: "primary",
          size: "small",
          icon: unref(Refresh),
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["kpi", { 'is-off': !kpi.pending_cnt }]),
        onClick: focusLeft
      }, [
        createElementVNode("span", _hoisted_12, toDisplayString(kpi.pending_cnt), 1),
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "kpi__label" }, "待拣单", -1))
      ], 2),
      _cache[21] || (_cache[21] = createElementVNode("span", { class: "kpi__sep" }, "=", -1)),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", _hoisted_14, toDisplayString(kpi.audited_cnt), 1),
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "kpi__label" }, "已审核", -1))
      ]),
      _cache[22] || (_cache[22] = createElementVNode("span", { class: "kpi__plus" }, "+", -1)),
      createElementVNode("div", _hoisted_15, [
        createElementVNode("span", _hoisted_16, toDisplayString(kpi.picking_cnt), 1),
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "kpi__label" }, "拣货中", -1))
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, toDisplayString(num(kpi.plan_sum)), 1),
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "kpi__label" }, "应发合计", -1))
      ]),
      createElementVNode("div", _hoisted_19, [
        createElementVNode("span", _hoisted_20, toDisplayString(num(kpi.picked_sum)), 1),
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "kpi__label" }, "已拣合计", -1))
      ]),
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["kpi", { 'is-off': !num(kpi.short_rows) }]),
        onClick: toggleShortFirst
      }, [
        createElementVNode("span", _hoisted_21, toDisplayString(num(kpi.short_rows)), 1),
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "kpi__label" }, "短拣行", -1))
      ], 2),
      createElementVNode("div", _hoisted_22, [
        createElementVNode("span", _hoisted_23, toDisplayString(num(kpi.draft_orders)), 1),
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "kpi__label" }, "草稿覆盖", -1))
      ]),
      _cache[23] || (_cache[23] = createElementVNode("p", { class: "bocz-kpi__foot" }, "口径：待拣池 = 已审核 + 拣货中；应发/已拣取 M15 行合计，短拣行 = 应发 > 实拣的行数；草稿覆盖 = `graph_json` 非空的单数。", -1))
    ]),
    createElementVNode("div", _hoisted_24, [
      createElementVNode("aside", {
        class: "bocz-left",
        ref_key: "leftEl",
        ref: leftEl
      }, [
        createElementVNode("div", _hoisted_25, [
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "fl__label" }, "状态", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.status,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.status) = $event)),
            size: "small",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "待拣" }, {
                default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                  createTextVNode("待拣池", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "已审核" }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("已审核", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "拣货中" }, {
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                  createTextVNode("拣货中", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "fl__label" }, "计划出库窗", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: filters.win,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.win) = $event)),
            size: "small",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "" }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("全部", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "7" }, {
                default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                  createTextVNode("近 7 天", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "30" }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                  createTextVNode("近 30 天", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: filters.kw,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.kw) = $event)),
            size: "small",
            class: "fl__kw",
            placeholder: "出库单号 / 货主",
            clearable: "",
            onInput: onKeywordInput
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            class: "bocz-clear",
            text: "",
            size: "small",
            disabled: !hasFilter.value,
            onClick: resetFilter
          }, {
            default: withCtx(() => [...(_cache[30] || (_cache[30] = [
              createTextVNode("清除筛选", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ]),
        createElementVNode("div", _hoisted_26, [
          (errors.orders)
            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, "待拣单加载失败：" + toDisplayString(errors.orders), 1),
                createVNode(_component_el_button, {
                  text: "",
                  size: "small",
                  onClick: _cache[3] || (_cache[3] = $event => (loadOrders(true)))
                }, {
                  default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (loading.orders)
                  ? (openBlock(), createElementBlock("div", _hoisted_28, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                        return createElementVNode("div", {
                          key: 'sk-' + n,
                          class: "card-skel__item"
                        })
                      }), 64))
                    ]))
                  : (!orders.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_29, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(DocumentRemove))
                          ]),
                          _: 1
                        }),
                        _cache[35] || (_cache[35] = createElementVNode("span", null, "本筛选下没有待拣单", -1)),
                        createVNode(_component_el_button, {
                          text: "",
                          size: "small",
                          onClick: resetFilter
                        }, {
                          default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (row) => {
                  return (openBlock(), createElementBlock("button", {
                    key: row.id,
                    type: "button",
                    class: normalizeClass(["ocard", { 'is-active': selected.value && selected.value.id === row.id }]),
                    onClick: $event => (selectOrder(row))
                  }, [
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", _hoisted_32, toDisplayString(row.outbound_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["tag", statusClass(row.status_name)])
                      }, toDisplayString(row.status_name), 3)
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      createElementVNode("span", null, toDisplayString(row.owner_name || '未填货主'), 1),
                      createElementVNode("span", _hoisted_34, toDisplayString(row.pickup_type || '—'), 1)
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      createElementVNode("span", _hoisted_36, toDisplayString(row.plan_out_time), 1),
                      createElementVNode("span", _hoisted_37, toDisplayString(row.item_cnt) + " 行 / 应发 " + toDisplayString(num(row.plan_sum)), 1)
                    ]),
                    (row.has_draft === '1' || row.has_draft === 1)
                      ? (openBlock(), createElementBlock("div", _hoisted_38, "草稿 v 已存"))
                      : createCommentVNode("", true)
                  ], 10, _hoisted_30))
                }), 128))
              ], 64))
        ]),
        createElementVNode("div", _hoisted_39, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            total: orderTotal.value,
            layout: "prev, pager, next, total",
            small: "",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ], 512),
      createElementVNode("section", {
        class: "bocz-right",
        ref_key: "rightEl",
        ref: rightEl
      }, [
        (!selected.value)
          ? (openBlock(), createElementBlock("div", _hoisted_40, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Tickets))
                ]),
                _: 1
              }),
              _cache[36] || (_cache[36] = createElementVNode("span", null, "请先在左侧选一张待拣单", -1))
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_41, [
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("div", _hoisted_43, [
                    createElementVNode("h3", _hoisted_44, toDisplayString(selected.value.outbound_no), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["tag", statusClass(selected.value.status_name)])
                    }, toDisplayString(selected.value.status_name), 3),
                    createElementVNode("span", _hoisted_45, toDisplayString(selected.value.pickup_type || '—'), 1)
                  ]),
                  createElementVNode("p", _hoisted_46, " 货主 " + toDisplayString(selected.value.owner_name || '—') + " · 计划出库 " + toDisplayString(selected.value.plan_out_time) + " · 明细 " + toDisplayString(items.value.length) + " 行 · 应发 " + toDisplayString(num(orderPlanSum.value)) + " · 短拣 " + toDisplayString(num(orderShortSum.value)), 1)
                ]),
                createElementVNode("div", _hoisted_47, [
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    loading: jumping.value,
                    onClick: openOrderForm
                  }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("打开出库单", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode(_component_el_switch, {
                    modelValue: shortFirst.value,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((shortFirst).value = $event)),
                    size: "small",
                    "active-text": "短拣优先",
                    onChange: onShortFirstChange
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createElementVNode("div", _hoisted_48, [
                _cache[41] || (_cache[41] = createElementVNode("div", { class: "lane__head" }, [
                  createElementVNode("span", { class: "lane__title" }, "库位段分布"),
                  createElementVNode("span", { class: "lane__hint" }, "点段可把该段行一次性加入序位")
                ], -1)),
                (errors.lane)
                  ? (openBlock(), createElementBlock("div", _hoisted_49, [
                      _cache[39] || (_cache[39] = createElementVNode("span", null, "库位分布加载失败", -1)),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        onClick: loadLane
                      }, {
                        default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (loading.lane)
                    ? (openBlock(), createElementBlock("div", _hoisted_50))
                    : (!laneRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, [...(_cache[40] || (_cache[40] = [
                          createElementVNode("span", null, "本单没有可分布的明细行", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("div", {
                          key: 3,
                          ref_key: "laneEl",
                          ref: laneEl,
                          class: "lane__chart"
                        }, null, 512))
              ]),
              createElementVNode("div", _hoisted_52, [
                createElementVNode("div", _hoisted_53, [
                  _cache[43] || (_cache[43] = createElementVNode("span", { class: "detail__title" }, "拣货明细", -1)),
                  _cache[44] || (_cache[44] = createElementVNode("span", { class: "detail__hint" }, "实拣≤应发；短拣>0 必须选原因；行拖到右侧序位或点「加入波次」", -1)),
                  createVNode(_component_el_button, {
                    text: "",
                    size: "small",
                    disabled: !items.value.length,
                    onClick: sortByShort
                  }, {
                    default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                      createTextVNode("按短拣量排序", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ]),
                (errors.items)
                  ? (openBlock(), createElementBlock("div", _hoisted_54, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", null, "明细加载失败：" + toDisplayString(errors.items), 1),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        onClick: _cache[6] || (_cache[6] = $event => (loadDetail(selected.value)))
                      }, {
                        default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : withDirectives((openBlock(), createBlock(_component_el_table, {
                      key: 1,
                      data: tableRows.value,
                      size: "small",
                      class: "detail__table",
                      height: "100%",
                      "empty-text": "该单暂无明细，先到出库明细生成页补行",
                      onRowClick: onRowClick
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "#",
                          width: "42"
                        }, {
                          default: withCtx(({ $index }) => [
                            createTextVNode(toDisplayString($index + 1), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "sku_code",
                          label: "SKU",
                          "min-width": "118",
                          "show-overflow-tooltip": ""
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "batch_no",
                          label: "批次",
                          width: "96"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "pick_location",
                          label: "拣货库位",
                          width: "104"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "plan_qty",
                          label: "应发",
                          width: "64",
                          align: "right"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "实拣",
                          width: "94"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_input_number, {
                              "model-value": row.editPicked,
                              min: 0,
                              max: Number(row.plan_qty),
                              step: 1,
                              size: "small",
                              "controls-position": "right",
                              disabled: row.locked,
                              onChange: (v) => onPickedChange(row, v)
                            }, null, 8, ["model-value", "max", "disabled", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "短拣",
                          width: "62",
                          align: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass({ 'is-short': row.editShort > 0 })
                            }, toDisplayString(row.editShort), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "短拣原因",
                          width: "126"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_select, {
                              "model-value": row.editReason,
                              size: "small",
                              placeholder: "选原因",
                              disabled: row.locked || row.editShort <= 0,
                              class: normalizeClass({ 'is-need': row.editShort > 0 && !row.editReason }),
                              onChange: (v) => onReasonChange(row, v)
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(reasonOptions.value, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["model-value", "disabled", "class", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "行状态",
                          width: "86"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass(["tag", itemStatusClass(row)])
                            }, toDisplayString(row.previewStatus), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "96",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              text: "",
                              size: "small",
                              disabled: row.locked,
                              onClick: withModifiers($event => (addToWave(row)), ["stop"])
                            }, {
                              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                createTextVNode("加入波次", -1)
                              ]))]),
                              _: 1
                            }, 8, ["disabled", "onClick"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])), [
                      [_directive_loading, loading.items]
                    ])
              ]),
              createElementVNode("div", _hoisted_55, [
                createElementVNode("div", _hoisted_56, [
                  _cache[47] || (_cache[47] = createElementVNode("span", { class: "wave__title" }, "波次序位", -1)),
                  createElementVNode("span", _hoisted_57, "拖卡片分组；松手即存草稿（" + toDisplayString(waveSavedAt.value || '未保存') + "）", 1)
                ]),
                createElementVNode("div", {
                  ref_key: "waveBody",
                  ref: waveBody,
                  class: "wave__body"
                }, [
                  createElementVNode("div", {
                    class: normalizeClass(["wave__pool", { 'is-empty': !pool.value.length }])
                  }, [
                    createElementVNode("div", _hoisted_58, [
                      createElementVNode("span", null, "待排序（" + toDisplayString(pool.value.length) + "）", 1),
                      createVNode(_component_el_button, {
                        text: "",
                        size: "small",
                        disabled: !pool.value.length,
                        onClick: fillAllWaves
                      }, {
                        default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                          createTextVNode("全部按段入位", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createElementVNode("div", _hoisted_59, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(pool.value, (el) => {
                        return (openBlock(), createElementBlock("div", {
                          key: el.id,
                          class: "wcard",
                          "data-id": el.id
                        }, [
                          createElementVNode("span", _hoisted_61, toDisplayString(el.sku_code), 1),
                          createElementVNode("span", _hoisted_62, toDisplayString(el.pick_location), 1),
                          createElementVNode("span", _hoisted_63, toDisplayString(el.editPicked) + "/" + toDisplayString(el.plan_qty), 1)
                        ], 8, _hoisted_60))
                      }), 128))
                    ]),
                    (!pool.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_64, toDisplayString(usedWaveCount.value ? '待排序池已清空，行都已入位' : '草稿为空——从明细表点「加入波次」'), 1))
                      : createCommentVNode("", true)
                  ], 2),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(waves.value, (w) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'w-' + w.slot,
                      class: normalizeClass(["wave__slot", { 'is-hot': w.items.length }])
                    }, [
                      createElementVNode("div", _hoisted_65, [
                        createElementVNode("span", _hoisted_66, "波次 " + toDisplayString(w.slot), 1),
                        createElementVNode("span", _hoisted_67, toDisplayString(w.lane), 1),
                        createElementVNode("span", _hoisted_68, toDisplayString(w.items.length) + " 行", 1),
                        createVNode(_component_el_button, {
                          text: "",
                          size: "small",
                          disabled: !w.items.length,
                          onClick: withModifiers($event => (clearWave(w)), ["stop"])
                        }, {
                          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                            createTextVNode("清空", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "onClick"])
                      ]),
                      createElementVNode("div", {
                        class: "wave__cards",
                        "data-wave-key": 'slot-' + w.slot
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(w.items, (el) => {
                          return (openBlock(), createElementBlock("div", {
                            key: el.id,
                            class: "wcard is-slot",
                            "data-id": el.id
                          }, [
                            createElementVNode("span", _hoisted_71, toDisplayString(el.sku_code), 1),
                            createElementVNode("span", _hoisted_72, toDisplayString(el.pick_location), 1),
                            createElementVNode("span", _hoisted_73, toDisplayString(el.editPicked) + "/" + toDisplayString(el.plan_qty), 1)
                          ], 8, _hoisted_70))
                        }), 128))
                      ], 8, _hoisted_69),
                      (!w.items.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_74, "拖明细行到这里"))
                        : createCommentVNode("", true)
                    ], 2))
                  }), 128))
                ], 512),
                createElementVNode("div", _hoisted_75, [
                  createElementVNode("div", _hoisted_76, [
                    createElementVNode("span", null, "待提交 " + toDisplayString(items.value.length) + " 行", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["wave__dot", { 'is-on': dirty.value }])
                    }, null, 2),
                    createElementVNode("span", null, toDisplayString(dirty.value ? '草稿未保存' : '草稿已保存 ' + (waveSavedAt.value || '')), 1),
                    (blockReason.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_77, toDisplayString(blockReason.value), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_78, [
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !selected.value,
                      loading: saving.value,
                      onClick: saveDraftNow
                    }, {
                      default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                        createTextVNode("保存草稿", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !items.value.length,
                      onClick: fillAllWaves
                    }, {
                      default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                        createTextVNode("重排", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      disabled: !!blockReason.value,
                      loading: submitting.value,
                      onClick: askSubmit
                    }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode(" 提交波次 ", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ])
                ])
              ])
            ], 64))
      ], 512)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((confirmOpen).value = $event)),
      title: "提交波次确认",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "bocz-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[7] || (_cache[7] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "出库单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? selected.value.outbound_no : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提交行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(items.value.length) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "短拣行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(shortRows.value.length) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "波次分段" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(usedWaveCount.value) + " 段", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提交后状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(shortRows.value.length ? '短拣行仍需复核，整单转「拣货中」' : '全部行已拣，整单转「已复核」'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[55] || (_cache[55] = createElementVNode("p", { class: "bocz-dialog__tip" }, "提交将逐行写入 M15 实拣/短拣/原因/行状态，并写 M14 单据状态；同单重复提交不会重复写行。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: resultOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((resultOpen).value = $event)),
      title: "提交结果",
      direction: "rtl",
      size: "480px",
      class: "bocz-drawer"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[9] || (_cache[9] = $event => (resultOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          disabled: !nextOrder.value,
          onClick: goNextOrder
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("看下一张待拣单", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        (result.value)
          ? (openBlock(), createElementBlock("div", _hoisted_79, [
              createElementVNode("div", {
                class: normalizeClass(["result__head", result.value.ok ? 'is-ok' : 'is-fail'])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(result.value.ok ? unref(CircleCheck) : unref(CircleClose))))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(result.value.ok ? '提交完成' : '提交失败'), 1)
              ], 2),
              createVNode(_component_el_descriptions, {
                column: 1,
                size: "small",
                border: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "写入行数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.written) + " 行", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "短拣行数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.shortRows) + " 行", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "单据新状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.statusName || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "幂等提示" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(result.value.idem), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              (result.value.failed && result.value.failed.length)
                ? (openBlock(), createElementBlock("div", _hoisted_80, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(result.value.failed, (f) => {
                      return (openBlock(), createElementBlock("p", {
                        key: f.id
                      }, "第 " + toDisplayString(f.no) + " 行（" + toDisplayString(f.sku) + "）：" + toDisplayString(f.msg), 1))
                    }), 128))
                  ]))
                : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d828c041"]]);

export { Page, Page as default };
