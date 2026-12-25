(() => {
  class VitaminIndexes extends HTMLElement {
    static observedAttributes = ['label', 'has-top'];

    get indexes() { return this._keys?.slice() ?? null; }
    set indexes(keys) {
      if (!Array.isArray(keys) || keys.some(key => typeof key !== 'string' || !key.trim()) ||
          new Set(keys).size !== keys.length) throw new TypeError('Expected unique nonempty index labels');
      this._keys = keys.slice();
      if (this.isConnected) this.update();
    }
    get hasTop() { return this.hasAttribute('has-top'); }
    set hasTop(value) { this.toggleAttribute('has-top', Boolean(value)); }

    connectedCallback() {
      this.style.display = 'contents';
      this._listeners?.abort();
      this._listeners = new AbortController();
      const options = { signal: this._listeners.signal };
      const nav = this.querySelector('.vitamin-indexes__letters');
      let pointer = null, origin = null, dragged = false;
      nav?.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        pointer = event.pointerId;
        origin = event.target.closest('a,button,span');
        dragged = false;
      }, options);
      nav?.addEventListener('click', event => {
        if (dragged && event.detail !== 0) {
          event.preventDefault(); // Touch capture may dispatch a click at the drag origin.
          dragged = false;
          return;
        }
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        this.activate(event.target, false);
      }, options);
      nav?.addEventListener('pointermove', event => {
        if (event.pointerId === pointer && event.buttons === 1) {
          const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('a,button,span');
          if (target !== origin) dragged = true;
          if (dragged) this.activate(target, true);
        }
      }, options);
      nav?.addEventListener('pointerup', () => { pointer = null; }, options);
      nav?.addEventListener('pointercancel', () => { pointer = null; dragged = false; }, options);
      this.update();
    }

    disconnectedCallback() { this._listeners?.abort(); }

    activate(node, sliding) {
      const nav = this.querySelector('.vitamin-indexes__letters');
      const item = node?.closest('a[href^="#"], button[data-top]');
      if (!item || item.parentElement !== nav) return;
      const top = item.hasAttribute('data-top');
      const content = this.querySelector('.vitamin-indexes__content');
      const target = top ? content : document.getElementById(item.getAttribute('href').slice(1));
      if (!target || !this.contains(target)) return;
      if (top) content.scrollTop = 0;
      else if (sliding) target.scrollIntoView({ block: 'nearest' });
      if (item.getAttribute('aria-current') === 'location') return;
      for (const sibling of nav.children) sibling.removeAttribute('aria-current');
      item.setAttribute('aria-current', 'location');
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: {
        current: top ? 'top' : item.textContent.trim(), index: Array.from(nav.children).indexOf(item),
      } }));
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const indexes = this.querySelector('.vitamin-indexes');
      if (indexes) indexes.setAttribute('aria-label', this.getAttribute('label') || '按首字母浏览城市');
      const nav = indexes?.querySelector('.vitamin-indexes__letters');
      if (!nav) return;
      if (this._keys && this._renderedKeys !== this._keys) {
        const groups = Array.from(indexes.querySelectorAll('.vitamin-indexes__group-title[id]'));
        nav.replaceChildren(...this._keys.map(key => {
          const group = groups.find(heading => heading.textContent.trim() === key);
          const item = document.createElement(group ? 'a' : 'span');
          if (group) item.setAttribute('href', `#${group.id}`);
          item.textContent = key;
          return item;
        }));
        this._renderedKeys = this._keys;
      }
      const top = nav.querySelector('button[data-top]');
      if (!this.hasTop) top?.remove();
      else if (!top && indexes.querySelector('.vitamin-indexes__content')) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.top = '';
        button.setAttribute('aria-label', '返回列表顶部');
        button.textContent = '↑';
        nav.prepend(button);
      }
    }
  }

  if (!customElements.get('vitamin-indexes')) customElements.define('vitamin-indexes', VitaminIndexes);
})();
