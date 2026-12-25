(() => {
  class VitaminTabs extends HTMLElement {
    static get observedAttributes() {
      return ['selected-index', 'aria-label', 'type', 'scrollable', 'default-active-key', 'position'];
    }

    constructor() {
      super();
      this._items = null;
      this._activeKey = '';
      this.enableFirstScroll = true;
      this.enableAnimation = true;
      this._click = this.handleClick.bind(this);
      this._key = this.handleKey.bind(this);
    }

    set items(items) {
      if (!Array.isArray(items) || items.some((item) =>
        !item || typeof item.key !== 'string' || typeof item.name !== 'string') ||
        new Set(items.map((item) => item.key)).size !== items.length) {
        throw new TypeError('items must have unique string keys and string names');
      }
      this._items = items.map((item) => ({ ...item }));
      if (this.isConnected) this.renderItems();
    }

    get items() {
      return this._items === null ? null : this._items.map((item) => ({ ...item }));
    }

    get type() { return this.getAttribute('type') || 'underline'; }
    set type(value) { this.setAttribute('type', value); }
    get scrollable() { return this.hasAttribute('scrollable'); }
    set scrollable(value) { this.toggleAttribute('scrollable', Boolean(value)); }
    get defaultActiveKey() { return this.getAttribute('default-active-key') || ''; }
    set defaultActiveKey(value) { this.setAttribute('default-active-key', value); }
    get position() { return this.getAttribute('position') || 'relative'; }
    set position(value) { this.setAttribute('position', value); }

    connectedCallback() {
      this.style.display = 'contents';
      let list = this.querySelector('.vitamin-tabs');
      if (!list) {
        list = document.createElement('div');
        list.className = 'vitamin-tabs';
        Array.from(this.children).filter((child) =>
          child.getAttribute('slot') === 'item' || child.matches("[role='tab']"),
        ).forEach((item) => {
          if (item.getAttribute('slot') === 'item') item.setAttribute('role', 'tab');
          item.removeAttribute('slot');
          list.append(item);
        });
        this.replaceChildren(list);
      }
      if (!this._initialListLabelRecorded) {
        this._initialListLabel = list.getAttribute('aria-label');
        this._initialListLabelRecorded = true;
      }
      list.setAttribute('role', 'tablist');
      list.addEventListener('click', this._click);
      list.addEventListener('keydown', this._key);
      if (this._items !== null) this.renderItems();
      else this.update();
    }

    disconnectedCallback() {
      const list = this.querySelector('.vitamin-tabs');
      if (list) {
        list.removeEventListener('click', this._click);
        list.removeEventListener('keydown', this._key);
      }
    }

    attributeChangedCallback(name) {
      if (!this.isConnected || !this._initialListLabelRecorded) return;
      if (name === 'default-active-key' && this._items !== null) {
        this.selectKey(this.getAttribute(name) || this._items[0]?.key, this.enableFirstScroll);
      } else {
        if (name === 'selected-index' && this._items !== null) {
          const item = this._items[Number(this.getAttribute(name) || 0)];
          if (item) this._activeKey = item.key;
        }
        this.update();
      }
    }

    renderItems() {
      const list = this.querySelector('.vitamin-tabs');
      if (!list) return;
      const focusedTab = list.contains(document.activeElement) ? document.activeElement.closest('[role="tab"]') : null;
      const focusedKey = focusedTab?.dataset.key;
      list.replaceChildren(...this._items.map((item) => {
        const tab = document.createElement('div');
        tab.setAttribute('role', 'tab');
        tab.dataset.key = item.key;
        if (item.disabled) tab.setAttribute('aria-disabled', 'true');
        const text = document.createElement('span');
        text.textContent = item.name;
        tab.append(text);
        const count = Number(item.badge);
        if (Number.isFinite(count) && count > 0) {
          const badge = document.createElement('span');
          badge.className = 'vitamin-tabs__badge';
          badge.dataset.color = item.badgeType || 'negative';
          badge.textContent = count > 99 ? '99+' : String(count);
          tab.append(badge);
        }
        return tab;
      }));
      const key = this._items.find(item => item.key === this.defaultActiveKey && !item.disabled)?.key ??
        this._items.find(item => !item.disabled)?.key;
      this._activeKey = null;
      this.selectKey(key, this.enableFirstScroll);
      this.update();
      if (focusedTab && document.activeElement === document.body) {
        const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
        const target = tabs.find(tab => tab.dataset.key === focusedKey && !this.isDisabled(tab)) ||
          tabs.find(tab => tab.getAttribute('aria-selected') === 'true');
        target?.focus({ preventScroll: true });
      }
    }

    selectKey(key, emit = true) {
      if (this._items === null || key === undefined || key === this._activeKey) return;
      const index = this._items.findIndex((item) => item.key === key);
      if (index < 0 || this._items[index].disabled) return;
      this._activeKey = key;
      this.setAttribute('selected-index', String(index));
      if (this.hasAttribute('scrollable')) {
        const tab = this.querySelectorAll('[role="tab"]')[index];
        if (tab && tab.scrollIntoView) tab.scrollIntoView({
          block: 'nearest', inline: 'nearest',
          behavior: this.enableAnimation && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto',
        });
      }
      if (emit) {
        const item = this._items[index];
        const badge = Number(item.badge);
        const badgeText = Number.isFinite(badge) && badge > 0 ? (badge > 99 ? '99+' : String(badge)) : '';
        this.dispatchEvent(new CustomEvent('onChange', {
          bubbles: true, detail: { index, data: { ...item, badgeText } },
        }));
      }
    }

    handleClick(event) {
      const tabs = Array.from(this.querySelectorAll('[role="tab"]'));
      const index = tabs.findIndex((tab) => tab === event.target || tab.contains(event.target));
      if (index < 0 || this.isDisabled(tabs[index])) return;
      if (this._items !== null) this.selectKey(this._items[index].key);
      else this.setAttribute('selected-index', String(index));
    }

    handleKey(event) {
      if (['Enter', ' ', 'Spacebar'].includes(event.key)) {
        const tab = event.target.closest?.('[role="tab"]');
        if (!tab || !Array.from(this.querySelectorAll('[role="tab"]')).includes(tab)) return;
        event.preventDefault();
        tab.click();
        return;
      }
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tabs = Array.from(this.querySelectorAll('[role="tab"]')).filter((tab) => !this.isDisabled(tab));
      if (!tabs.length) return;
      const current = tabs.indexOf(event.target);
      if (current < 0) return;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
        (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    }

    isDisabled(tab) { return tab.disabled || tab.getAttribute('aria-disabled') === 'true'; }

    update() {
      const list = this.querySelector('.vitamin-tabs');
      if (!list) return;
      const label = this.getAttribute('aria-label') ?? this._initialListLabel;
      if (label === null) list.removeAttribute('aria-label');
      else list.setAttribute('aria-label', label);
      const type = this.getAttribute('type') || 'underline';
      list.dataset.type = type;
      list.classList.toggle('vitamin-tabs--scrollable', this.hasAttribute('scrollable'));
      list.style.position = this.getAttribute('position') || 'relative';
      const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      let selected = Number(this.getAttribute('selected-index') || 0);
      if (!tabs[selected] || this.isDisabled(tabs[selected])) selected = tabs.findIndex(tab => !this.isDisabled(tab));
      if (this._items !== null) this._activeKey = this._items[selected]?.key ?? null;
      tabs.forEach((tab, index) => {
        tab.classList.add('vitamin-tabs__item');
        tab.setAttribute('aria-selected', String(index === selected));
        tab.tabIndex = index === selected ? 0 : -1;
      });
    }
  }

  if (!customElements.get('vitamin-tabs')) customElements.define('vitamin-tabs', VitaminTabs);
})();
