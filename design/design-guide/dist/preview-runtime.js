(function () {
  const source = window.VITAMIN_SOURCE;
  const cache = new Map();
  const instances = new Map();
  const evaluations = new Map();
  const nodeKeys = new WeakMap();
  const nodeListeners = new WeakMap();
  const hostInstances = new WeakMap();
  let rootInstance;
  let queued = false;
  let initializing = false;
  const clone = (value) => value === undefined ? undefined : structuredClone(value);
  const units = (value) => String(value).replace(/(-?[\d.]+)rpx\b/g, (_, number) => `${Number(number) / 7.5}cqw`);
  const notify = (type, detail) => parent.postMessage({ vitaminPreview: true, type, detail }, location.origin === 'null' ? '*' : location.origin);
  const resolve = (base, relative) => {
    const parts = base.split('/').slice(0, -1);
    for (const part of relative.split('/')) {
      if (part === '..') parts.pop();
      else if (part !== '.') parts.push(part);
    }
    return parts.join('/').replace(/\.(ts|js|wxs)$/, '');
  };

  function query(instance) {
    let selector = '';
    let all = false;
    const callbacks = [];
    const result = {
      in(owner) { instance = owner; return result; },
      select(value) { selector = value; all = false; return result; },
      selectAll(value) { selector = value; all = true; return result; },
      boundingClientRect(callback) { callbacks.push({ callback, kind: 'rect', selector, all }); return result; },
      scrollOffset(callback) { callbacks.push({ callback, kind: 'scroll', selector }); return result; },
      node(callback) { callbacks.push({ callback, kind: 'node', selector }); return result; },
      exec(callback) {
        requestAnimationFrame(() => {
          const values = callbacks.map((item) => {
            const elements = Array.from((instance?.host?.shadowRoot || document).querySelectorAll(item.selector));
            const data = elements.map((element) => item.kind === 'rect' ? element.getBoundingClientRect().toJSON() : item.kind === 'node' ? { node: element } : { scrollTop: element.scrollTop, scrollLeft: element.scrollLeft });
            const value = item.all ? data : data[0] || null;
            item.callback?.(value);
            return value;
          });
          callback?.(values);
        });
      }
    };
    return result;
  }

  const wx = {
    getWindowInfo: () => ({ windowWidth: innerWidth, windowHeight: innerHeight, pixelRatio: 2, statusBarHeight: 0 }),
    getDeviceInfo: () => ({ platform: 'devtools', model: 'HTML preview' }),
    getMenuButtonBoundingClientRect: () => ({ top: 0, bottom: 32, height: 32, left: innerWidth - 96, width: 88, right: innerWidth - 8 }),
    createSelectorQuery: () => query(rootInstance),
    showModal: (options) => { notify('platform', 'wx.showModal 需要在微信开发者工具中验证'); options.fail?.({ errMsg: 'Browser preview' }); },
    chooseImage(options) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = () => {
        if (input.files[0]) options.success({ tempFilePaths: [URL.createObjectURL(input.files[0])] });
      };
      input.click();
    }
  };

  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const record = { exports: {}, component: null };
    cache.set(id, record);
    if (!source.modules[id]) throw new Error(`Missing module ${id}`);
    new Function('module', 'exports', 'require', 'Component', 'wx', 'getCurrentPages', 'requireMiniProgram', source.modules[id])(
      record, record.exports, (relative) => load(resolve(id, relative)).exports,
      (definition) => { record.component = definition; }, wx, () => [{ route: 'preview' }], () => ({})
    );
    return record;
  }

  function evaluate(value, scope) {
    if (typeof value !== 'string') return value;
    const expression = (code) => {
      if (!evaluations.has(code)) evaluations.set(code, new Function('scope', `with(scope){return (${code});}`));
      try { return evaluations.get(code)(scope); } catch (error) { throw new Error(`WXML {{${code}}}: ${error.message}`); }
    };
    if (/^{{[\s\S]*}}$/.test(value) && (value.match(/{{/g) || []).length === 1) return expression(value.slice(2, -2));
    return value.replace(/{{([\s\S]*?)}}/g, (_, code) => expression(code) ?? '');
  }

  function schedule() {
    if (queued || initializing || !rootInstance) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      try { draw(); } catch (error) { reportError(error); }
    });
  }

  function observers(instance, changed, first = false) {
    const definition = instance.definition;
    for (const [name, config] of Object.entries(definition.properties || {})) {
      if ((first || changed.includes(name)) && config.observer) {
        const handler = typeof config.observer === 'string' ? instance[config.observer] : config.observer;
        handler.call(instance, instance.data[name]);
      }
    }
    for (const [names, handler] of Object.entries(definition.observers || {})) {
      const keys = names.split(',').map((name) => name.trim());
      if (first || keys.some((name) => changed.includes(name))) handler.apply(instance, keys.map((name) => instance.data[name]));
    }
  }

  function makeInstance(id, props, key, parentInstance, slots) {
    let instance = instances.get(key);
    if (instance) {
      instance.slots = slots;
      const changes = {};
      for (const [name, value] of Object.entries(props)) {
        if (JSON.stringify(instance.inputProps[name]) !== JSON.stringify(value)) changes[name] = value;
      }
      Object.assign(instance.inputProps, clone(props));
      if (Object.keys(changes).length) instance.setData(changes);
      return instance;
    }
    const definition = load(id).component;
    if (!definition) throw new Error(`No Component definition for ${id}`);
    instance = { id, key, parent: parentInstance, definition, slots, inputProps: clone(props), data: {}, host: null, listeners: {}, ready: false, destroyed: false };
    for (const [name, config] of Object.entries(definition.properties || {})) {
      const defaults = config.type === Boolean ? false : config.type === Number ? 0 : config.type === String ? '' : config.type === Array ? [] : null;
      instance.data[name] = clone(Object.hasOwn(config, 'value') ? config.value : defaults);
    }
    Object.assign(instance.data, clone(definition.data || {}), clone(props));
    Object.defineProperty(instance, 'properties', { get: () => instance.data });
    instance.setData = (values, callback) => {
      if (instance.destroyed) return;
      const changed = Object.keys(values).filter((name) => JSON.stringify(instance.data[name]) !== JSON.stringify(values[name]));
      Object.assign(instance.data, values);
      if (changed.length) { observers(instance, changed); schedule(); }
      if (callback) queueMicrotask(() => { if (!instance.destroyed) callback.call(instance); });
    };
    instance.triggerEvent = (name, detail = {}) => {
      notify('event', { component: id, name, detail });
      instance.listeners[name]?.({ detail, type: name, currentTarget: { dataset: {} } });
    };
    instance.createSelectorQuery = () => query(instance);
    instance.selectComponent = (selector) => {
      if (selector.startsWith('#')) return [...instances.values()].find((candidate) => candidate.parent === instance && candidate.elementId === selector.slice(1));
      return null;
    };
    for (const [name, method] of Object.entries(definition.methods || {})) instance[name] = method.bind(instance);
    instances.set(key, instance);
    definition.lifetimes?.created?.call(instance);
    observers(instance, [], true);
    for (const [relative, relation] of Object.entries(definition.relations || {})) {
      if (relation.type !== 'ancestor') continue;
      let ancestor = parentInstance;
      while (ancestor && ancestor.id !== resolve(id, relative)) ancestor = ancestor.parent;
      if (ancestor) {
        relation.linked?.call(instance, ancestor);
        for (const [childRelative, childRelation] of Object.entries(ancestor.definition.relations || {})) {
          if (resolve(ancestor.id, childRelative) === id) childRelation.linked?.call(ancestor, instance);
        }
      }
    }
    definition.lifetimes?.attached?.call(instance);
    return instance;
  }

  const baseCSS = ':host{display:block} :host([hidden]){display:none} view,scroll-view{display:block} text{display:inline} input,button{font:inherit} input{min-width:0;box-sizing:border-box} img{max-width:100%;object-fit:contain} scroll-view{overflow:auto} [role=button]{cursor:pointer}';

  function renderInstance(instance) {
    const host = document.createElement('mp-component');
    nodeKeys.set(host, instance.key);
    hostInstances.set(host, instance);
    host.dataset.source = instance.id;
    if (instance.id === 'components/icon/index' || instance.id === 'components/badge/index') host.style.display = 'inline-block';
    const shadow = host.attachShadow({ mode: 'open' });
    instance.host = host;
    const definition = source.definitions[instance.id];
    const style = document.createElement('style');
    style.textContent = baseCSS + definition.css;
    shadow.appendChild(style);
    const scope = { ...instance.data };
    for (const [name, script] of Object.entries(definition.scripts)) {
      const module = { exports: {} };
      new Function('module', script)(module);
      scope[name] = module.exports;
    }
    renderChildren(definition.template, shadow, scope, instance, instance.key);
    return host;
  }

  function renderChildren(nodes, container, scope, owner, key) {
    let matched = false;
    nodes.forEach((node, index) => {
      if (typeof node === 'string') {
        container.appendChild(document.createTextNode(evaluate(node, scope) ?? ''));
        return;
      }
      const attributes = node.attrs;
      if (Object.hasOwn(attributes, 'wx:if')) matched = Boolean(evaluate(attributes['wx:if'], scope));
      else if (Object.hasOwn(attributes, 'wx:elif')) { if (matched) return; matched = Boolean(evaluate(attributes['wx:elif'], scope)); }
      else if (Object.hasOwn(attributes, 'wx:else')) { if (matched) return; matched = true; }
      if ((Object.hasOwn(attributes, 'wx:if') || Object.hasOwn(attributes, 'wx:elif')) && !matched) return;
      if (Object.hasOwn(attributes, 'wx:for')) {
        const entries = evaluate(attributes['wx:for'], scope) || [];
        Array.from(entries).forEach((item, itemIndex) => renderNode(node, container, { ...scope, [attributes['wx:for-item'] || 'item']: item, [attributes['wx:for-index'] || 'index']: itemIndex }, owner, `${key}/${index}/${itemIndex}`));
      } else renderNode(node, container, scope, owner, `${key}/${index}`);
    });
  }

  function renderNode(node, container, scope, owner, key) {
    const { tag, attrs, children } = node;
    if (tag === 'slot') {
      const slot = owner.slots[attrs.name || 'default'];
      if (!slot) return;
      const projection = document.createElement('mp-slot');
      nodeKeys.set(projection, key);
      projection.style.display = 'contents';
      const projectedRoot = projection.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent = baseCSS + source.definitions[slot.owner.id].css;
      projectedRoot.appendChild(style);
      const context = document.createElement('div');
      context.className = owner.externalClasses || '';
      context.style.display = 'contents';
      projectedRoot.appendChild(context);
      renderChildren(slot.nodes, context, slot.scope, slot.owner, `${key}/slot`);
      container.appendChild(projection);
      return;
    }
    if (tag === 'block') { renderChildren(children, container, scope, owner, key); return; }
    const childId = source.definitions[owner.id].children[tag] || source.publicComponents[tag];
    const values = Object.fromEntries(Object.entries(attrs).filter(([name]) => !name.startsWith('wx:') && !name.startsWith('bind') && !name.startsWith('catch')).map(([name, value]) => [name, evaluate(value, scope)]));
    let element;
    let child;
    if (childId) {
      const props = {};
      for (const [name, config] of Object.entries(load(childId).component.properties || {})) {
        if (!Object.hasOwn(values, name)) continue;
        props[name] = config.type === Number ? Number(values[name]) : config.type === Boolean ? values[name] === true || values[name] === 'true' : values[name];
      }
      const slots = {};
      for (const entry of children) {
        const name = typeof entry === 'string' ? 'default' : entry.attrs.slot || 'default';
        slots[name] ||= { nodes: [], scope, owner };
        slots[name].nodes.push(entry);
      }
      child = makeInstance(childId, props, key, owner, slots);
      child.elementId = values.id;
      child.externalClasses = values.class || '';
      element = renderInstance(child);
    } else {
      element = document.createElement(({ image: 'img', checkbox: 'input', radio: 'input' })[tag] || tag);
      if (tag === 'checkbox' || tag === 'radio') element.type = tag;
      if (tag !== 'input' && tag !== 'image') renderChildren(children, element, scope, owner, key);
    }
    for (const [name, value] of Object.entries(values)) {
      if (child && !['class', 'style', 'id', 'hidden'].includes(name)) continue;
      if (name === 'hidden' || name === 'disabled' || name === 'checked') element[name] = value === true || value === 'true';
      else if (name === 'value' && tag === 'input') element.value = value ?? '';
      else if (name === 'style') element.setAttribute(name, units(value));
      else if (name === 'class' && owner.id === 'components/typography/index') element.setAttribute(name, String(value).replace(/(^|\s)\./g, '$1'));
      else if (name !== 'slot' && value !== undefined && value !== null) element.setAttribute(name, String(value));
    }
    if (tag === 'scroll-view') {
      if (values['scroll-x'] !== undefined) element.style.overflowX = 'auto';
      if (values['scroll-y'] !== undefined) element.style.overflowY = 'auto';
    }
    const dataset = Object.fromEntries(Object.entries(values).filter(([name]) => name.startsWith('data-')).map(([name, value]) => [name.slice(5), value]));
    for (const [name, handlerValue] of Object.entries(attrs)) {
      const match = name.match(/^(bind|catch):?(.+)$/);
      if (!match) continue;
      const handler = evaluate(handlerValue, scope);
      const call = (event) => {
        if (typeof owner[handler] !== 'function') return;
        const target = event.currentTarget || element;
        const detail = event.detail && typeof event.detail === 'object' ? event.detail : { value: target.value, scrollTop: target.scrollTop };
        owner[handler]({ type: match[2], detail, currentTarget: { dataset }, target: { dataset }, touches: event.touches ? Array.from(event.touches) : [{ clientX: event.clientX, clientY: event.clientY, pageX: event.pageX, pageY: event.pageY }], changedTouches: event.changedTouches ? Array.from(event.changedTouches) : [] });
      };
      if (child && match[2] !== 'tap') child.listeners[match[2]] = call;
      else {
        const eventName = ({ tap: 'click', touchstart: 'pointerdown', touchmove: 'pointermove', touchend: 'pointerup', confirm: 'change' })[match[2]] || match[2];
        listen(element, eventName, (event) => {
          if (tag === 'label' && match[2] === 'tap') event.preventDefault();
          if (match[1] === 'catch') event.stopPropagation();
          if (match[2] === 'touchstart') event.currentTarget.setPointerCapture?.(event.pointerId);
          try { call(event); } catch (error) { reportError(error); }
        });
        if (match[2] === 'tap') {
          element.setAttribute('role', 'button');
          element.tabIndex = 0;
          listen(element, 'keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.currentTarget.click(); } });
        }
      }
    }
    nodeKeys.set(element, key);
    container.appendChild(element);
  }

  function listen(element, name, handler) {
    if (!nodeListeners.has(element)) nodeListeners.set(element, []);
    nodeListeners.get(element).push([name, handler]);
    element.addEventListener(name, handler);
  }

  function updateChildren(current, next) {
    const previous = Array.from(current.childNodes);
    const keyed = new Map(previous.filter((node) => nodeKeys.has(node)).map((node) => [nodeKeys.get(node), node]));
    const retained = new Set();
    Array.from(next.childNodes).forEach((candidate, index) => {
      const key = nodeKeys.get(candidate);
      const existing = key === undefined ? previous[index] : keyed.get(key);
      const compatible = existing && !retained.has(existing) && nodeKeys.get(existing) === key && existing.nodeType === candidate.nodeType && existing.nodeName === candidate.nodeName;
      const node = compatible ? updateNode(existing, candidate) : candidate;
      retained.add(node);
      if (current.childNodes[index] !== node) current.insertBefore(node, current.childNodes[index] || null);
    });
    for (const node of previous) if (!retained.has(node)) node.remove();
  }

  function updateNode(current, next) {
    if (current.nodeType !== Node.ELEMENT_NODE) {
      if (current.nodeValue !== next.nodeValue) current.nodeValue = next.nodeValue;
      return current;
    }
    for (const attribute of Array.from(current.attributes)) {
      if (!next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
    }
    for (const attribute of next.attributes) {
      if (current.getAttribute(attribute.name) !== attribute.value) current.setAttribute(attribute.name, attribute.value);
    }
    for (const property of ['value', 'checked', 'disabled', 'hidden']) {
      if (property in next && current[property] !== next[property]) current[property] = next[property];
    }
    for (const [name, handler] of nodeListeners.get(current) || []) current.removeEventListener(name, handler);
    nodeListeners.set(current, []);
    for (const [name, handler] of nodeListeners.get(next) || []) listen(current, name, handler);
    if (hostInstances.has(next)) {
      const instance = hostInstances.get(next);
      instance.host = current;
      hostInstances.set(current, instance);
    }
    if (next.shadowRoot) updateChildren(current.shadowRoot, next.shadowRoot);
    updateChildren(current, next);
    return current;
  }

  function draw() {
    const host = renderInstance(rootInstance);
    const next = document.createDocumentFragment();
    next.appendChild(host);
    updateChildren(document.querySelector('#preview'), next);
    for (const instance of instances.values()) {
      if (!instance.ready) {
        instance.ready = true;
        instance.definition.lifetimes?.ready?.call(instance);
        instance.definition.pageLifetimes?.show?.call(instance);
      }
    }
  }

  function reportError(error) {
    console.error(error);
    notify('error', error.message);
  }

  window.addEventListener('message', (event) => {
    if (event.source !== parent || !event.data.vitaminHost) return;
    try {
      if (event.data.method) {
        rootInstance?.[event.data.method]?.(...(event.data.args || []));
        return;
      }
      const { name, sample } = event.data;
      if (!source.publicComponents[name]) return;
      document.body.style.background = sample.background || '#fff';
      for (const instance of instances.values()) { instance.destroyed = true; instance.definition.lifetimes?.detached?.call(instance); }
      instances.clear();
      document.querySelector('#preview').replaceChildren();
      initializing = true;
      const slots = Object.fromEntries(Object.entries(sample.slots || {}).map(([slot, nodes]) => [slot, { nodes, scope: {}, owner: null }]));
      rootInstance = makeInstance(source.publicComponents[name], sample.props || {}, 'root', null, slots);
      for (const slot of Object.values(slots)) slot.owner = rootInstance;
      load('envProxy').exports.setEnv('dev');
      if (name === 'v-ui-compare') rootInstance.setData({ isDev: true });
      initializing = false;
      draw();
      if (sample.method) rootInstance[sample.method](...(sample.args || []));
      notify('ready', name);
    } catch (error) { initializing = false; reportError(error); }
  });

  const fonts = document.createElement('style');
  fonts.textContent = Object.values(source.definitions).flatMap((definition) => definition.css.match(/@font-face\s*{[^}]*}/g) || []).join('\n');
  document.head.appendChild(fonts);
  notify('loaded', null);
})();