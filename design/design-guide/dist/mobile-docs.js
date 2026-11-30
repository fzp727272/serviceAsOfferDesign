(function () {
  const components = window.VITAMIN_CATALOGUE;
  const menu = document.querySelector('#component-menu');
  const content = document.querySelector('#content');
  const search = document.querySelector('#component-search');
  const trigger = document.querySelector('#menu-trigger');
  let selected;
  let sampleIndex = 0;
  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const sample = () => selected.samples[sampleIndex];
  const attribute = (value) => typeof value === 'string' ? value : `{{${JSON.stringify(value)}}}`;
  const attributes = (props) => Object.entries(props).map(([name, value]) => `${name}="${escape(attribute(value))}"`).join(' ');
  function markup(node) {
    if (typeof node === 'string') return escape(node);
    return `<${node.tag}${Object.keys(node.attrs).length ? ' ' + attributes(node.attrs) : ''}>${node.children.map(markup).join('')}</${node.tag}>`;
  }
  function usage() {
    const current = sample();
    const slots = Object.entries(current.slots).map(([name, nodes]) => name === 'default' ? nodes.map(markup).join('\n') : `<view slot="${name}">\n  ${nodes.map(markup).join('\n  ')}\n</view>`).join('\n');
    return `<${selected.name} id="demo" ${attributes(current.props)}>${slots ? '\n' + slots + '\n' : ''}</${selected.name}>`;
  }
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    if (!open) trigger.focus({ preventScroll: true });
  }
  function renderMenu() {
    const query = search.value.trim().toLowerCase();
    const filtered = components.filter((entry) => `${entry.name} ${entry.title} ${entry.group}`.toLowerCase().includes(query));
    menu.innerHTML = [...new Set(filtered.map((entry) => entry.group))].map((group) => `<section class="menu-group"><h2 class="menu-group-title">${group}</h2>${filtered.filter((entry) => entry.group === group).map((entry) => `<a class="menu-item ${entry === selected ? 'active' : ''}" href="#${entry.name}" ${entry === selected ? 'aria-current="page"' : ''}><code>${entry.name}</code><small>${entry.title.split(' ').at(-1)}</small></a>`).join('')}</section>`).join('') || '<p class="menu-empty">没有匹配的组件</p>';
  }
  function sendPreview() {
    const frame = document.querySelector('#source-preview');
    frame.dataset.state = 'loading';
    frame.style.height = `${sample().height || 300}px`;
    frame.contentWindow.postMessage({ vitaminHost: true, name: selected.name, sample: sample() }, location.origin === 'null' ? '*' : location.origin);
  }
  function updateSample() {
    document.querySelector('#usage-code').textContent = usage();
    document.querySelector('#method-code').textContent = sample().method ? `this.selectComponent('#demo').${sample().method}(${(sample().args || []).map((arg) => JSON.stringify(arg)).join(', ')});` : '';
    document.querySelector('#method-panel').hidden = !sample().method;
    document.querySelector('#event-output').textContent = '尚未触发事件';
    sendPreview();
  }
  function renderPage() {
    selected = components.find((entry) => entry.name === location.hash.slice(1)) || components[0];
    sampleIndex = 0;
    document.title = `${selected.title} | Vitamin C`;
    content.innerHTML = `<article>
      <header class="component-heading"><div><p class="component-kicker">${selected.group} · 微信小程序</p><h1>${selected.title}</h1><p class="component-description">${selected.description}</p></div></header>
      ${selected.note ? `<p class="source-note">${escape(selected.note)}</p>` : ''}
      <section class="section"><h2 class="section-title">组件展示</h2>
        <div class="sample-controls"><label for="sample-select">示例</label><select id="sample-select">${selected.samples.map((item, index) => `<option value="${index}">${escape(item.title)}</option>`).join('')}</select><button type="button" id="reset-preview">重置</button></div>
        <div class="mobile-preview"><iframe id="source-preview" title="${selected.title} 小程序移动预览" src="./preview.html?v=mobile-source-3"></iframe></div>
        <output id="event-output" class="event-output" aria-live="polite">尚未触发事件</output>
      </section>
      <section class="section"><h2 class="section-title">使用说明</h2>
        <div class="usage-panel"><div class="code-head">页面 JSON</div><pre>${escape(JSON.stringify({ usingComponents: { [selected.name]: `plugin://vitamin-c/${selected.name}` } }, null, 2))}</pre></div>
        <div class="usage-panel"><div class="code-head"><span>WXML</span><button type="button" id="copy-code" class="copy-button">复制代码</button></div><pre id="usage-code">${escape(usage())}</pre></div>
        <div class="usage-panel" id="method-panel" ${sample().method ? '' : 'hidden'}><div class="code-head">JS · 组件就绪后调用</div><pre id="method-code"></pre></div>
      </section>
      <section class="section"><h2 class="section-title">属性列表</h2><div class="props-wrap">${selected.props.length ? `<table class="props-table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>源码说明</th></tr></thead><tbody>${selected.props.map((prop) => `<tr><td><code>${prop.name}</code></td><td>${escape(prop.type)}</td><td><code>${escape(prop.defaultValue)}</code></td><td>${escape(prop.description || '未单独注释')}</td></tr>`).join('')}</tbody></table>` : '<p class="empty-properties">该组件没有公开属性。</p>'}</div></section>
    </article>`;
    renderMenu();
    document.querySelector('#sample-select').addEventListener('change', (event) => { sampleIndex = Number(event.target.value); updateSample(); });
    document.querySelector('#reset-preview').addEventListener('click', updateSample);
    document.querySelector('#copy-code').addEventListener('click', async (event) => {
      try { await navigator.clipboard.writeText(usage()); event.target.textContent = '已复制'; }
      catch { const selection = getSelection(); const range = document.createRange(); range.selectNodeContents(document.querySelector('#usage-code')); selection.removeAllRanges(); selection.addRange(range); event.target.textContent = '已选中代码'; }
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener('message', (event) => {
    if (event.source !== document.querySelector('#source-preview')?.contentWindow || !event.data.vitaminPreview) return;
    if (event.data.type === 'loaded') updateSample();
    if (event.data.type === 'ready' || event.data.type === 'error') document.querySelector('#source-preview').dataset.state = event.data.type;
    if (event.data.type === 'event') document.querySelector('#event-output').textContent = `${event.data.detail.name}: ${JSON.stringify(event.data.detail.detail)}`;
    if (event.data.type === 'error' || event.data.type === 'platform') document.querySelector('#event-output').textContent = event.data.detail;
  });
  search.addEventListener('input', renderMenu);
  trigger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  menu.addEventListener('click', () => setMenu(false));
  document.querySelector('#sidebar-scrim').addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
  window.addEventListener('hashchange', renderPage);
  document.querySelector('#component-count').textContent = `${components.length} 小程序组件`;
  renderPage();
})();