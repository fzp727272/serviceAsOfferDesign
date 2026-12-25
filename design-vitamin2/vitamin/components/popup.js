(() => {
  const openPopups = [];
  class VitaminPopup extends HTMLElement {
    static observedAttributes = ['title', 'sub-title', 'confirm-btn-text', 'cancel-btn-text', 'show-close-btn',
      'direction', 'position-mode', 'z-index', 'custom-body-style', 'custom-side-module-style', 'custom-footer-style'];

    constructor() {
      super();
      this._onKeyDown = this.handleKeyDown.bind(this);
    }

    connectedCallback() {
      if (this._dialog) return;
      const bodyContent = [];
      const footerContent = [];
      Array.from(this.childNodes).forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'footer') footerContent.push(node);
        else bodyContent.push(node);
      });
      const dialog = document.createElement('dialog');
      dialog.className = 'vitamin-popup';
      dialog.setAttribute('aria-modal', 'true');
      const mask = document.createElement('div');
      mask.className = 'vitamin-popup-mask';
      mask.hidden = true;
      mask.addEventListener('click', (event) => {
        if (event.target === mask) this.cancel();
      });
      const preventBackdropScroll = event => { if (event.target === mask) event.preventDefault(); };
      mask.addEventListener('touchmove', preventBackdropScroll, { passive: false });
      mask.addEventListener('wheel', preventBackdropScroll, { passive: false });
      const header = document.createElement('header');
      header.className = 'vitamin-popup__header';
      const title = document.createElement('h2');
      title.className = 'vitamin-popup__title';
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'vitamin-popup__close';
      close.textContent = '×';
      close.setAttribute('aria-label', '关闭');
      close.addEventListener('click', () => this.close());
      header.append(title, close);
      const body = document.createElement('div');
      body.className = 'vitamin-popup__body';
      body.append(...bodyContent);
      const footer = document.createElement('footer');
      footer.className = 'vitamin-popup__footer';
      const actions = document.createElement('div');
      actions.className = 'vitamin-popup__actions';
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.addEventListener('click', () => this.cancel());
      const confirm = document.createElement('button');
      confirm.type = 'button';
      confirm.className = 'vitamin-popup__confirm';
      confirm.addEventListener('click', () => this.confirm());
      actions.append(cancel, confirm);
      footer.append(actions, ...footerContent);
      dialog.append(header, body, footer);
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        this.cancel();
      });
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) this.cancel();
      });
      mask.append(dialog);
      this.replaceChildren(mask);
      this._dialog = dialog;
      this._mask = mask;
      this._parts = { title, close, cancel, confirm, body, footer };
      this.update();
    }

    disconnectedCallback() { this.close(); }
    attributeChangedCallback() { if (this._dialog) this.update(); }

    update() {
      const direction = this.getAttribute('direction') || 'left';
      const positionMode = this.getAttribute('position-mode') || 'absolute';
      const zIndex = this.getAttribute('z-index') ?? '999';
      if (!['left', 'up', 'down'].includes(direction) || !['absolute', 'fixed'].includes(positionMode) ||
          !/^-?\d+$/.test(zIndex)) throw new TypeError('Invalid popup direction, position or z-index');
      const { title, close, cancel, confirm, body, footer } = this._parts;
      this._dialog.dataset.direction = direction;
      this._mask.style.position = positionMode;
      this._mask.style.zIndex = zIndex;
      this._dialog.style.cssText = this.getAttribute('custom-side-module-style') || '';
      body.style.cssText = this.getAttribute('custom-body-style') || '';
      footer.style.cssText = this.getAttribute('custom-footer-style') || '';
      title.textContent = this.getAttribute('title') || '';
      title.hidden = !title.textContent;
      this._dialog.setAttribute('aria-label', title.textContent || '弹出层');
      close.hidden = !this.hasAttribute('show-close-btn');
      cancel.textContent = this.getAttribute('cancel-btn-text') || '';
      confirm.textContent = this.getAttribute('confirm-btn-text') || '';
      cancel.hidden = !cancel.textContent;
      confirm.hidden = !confirm.textContent;
    }

    open() {
      if (this._dialog.open) return;
      this._previousFocus = document.activeElement;
      this._mask.hidden = false;
      this._dialog.show();
      openPopups.push(this);
      document.addEventListener('keydown', this._onKeyDown, true);
    }
    close() {
      if (!this._dialog?.open) return;
      this._dialog.close();
      this._mask.hidden = true;
      document.removeEventListener('keydown', this._onKeyDown, true);
      const index = openPopups.indexOf(this);
      const wasTop = index === openPopups.length - 1;
      if (index >= 0) openPopups.splice(index, 1);
      const top = openPopups[openPopups.length - 1];
      if (wasTop && this._previousFocus?.isConnected && (!top || top._dialog.contains(this._previousFocus))) {
        this._previousFocus.focus();
      }
    }
    handleKeyDown(event) {
      if (openPopups[openPopups.length - 1] !== this) return;
      // A native modal opened above this document-layer popup owns its keys.
      const modal = event.target.closest?.('dialog:modal');
      if (modal && !modal.contains(this._dialog)) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        this.cancel();
      } else if (event.key === 'Tab') {
        const focusable = Array.from(this._dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter((element) => element.getClientRects().length);
        if (!focusable.length) {
          event.preventDefault();
          this._dialog.focus();
          return;
        }
        const index = focusable.indexOf(document.activeElement);
        if ((event.shiftKey && index <= 0) || (!event.shiftKey && (index < 0 || index === focusable.length - 1))) {
          event.preventDefault();
          focusable[event.shiftKey ? focusable.length - 1 : 0].focus();
        }
      }
    }
    cancel() { this.dispatchEvent(new CustomEvent('cancel', { bubbles: true })); this.close(); }
    confirm() { this.dispatchEvent(new CustomEvent('confirm', { bubbles: true })); this.close(); }
  }
  for (const [property, attribute] of Object.entries({
    subTitle: 'sub-title', confirmBtnText: 'confirm-btn-text', cancelBtnText: 'cancel-btn-text',
    direction: 'direction', positionMode: 'position-mode', zIndex: 'z-index',
    customBodyStyle: 'custom-body-style', customSideModuleStyle: 'custom-side-module-style',
    customFooterStyle: 'custom-footer-style',
  })) {
    Object.defineProperty(VitaminPopup.prototype, property, {
      get() {
        const value = this.getAttribute(attribute) ?? ({ direction: 'left', positionMode: 'absolute', zIndex: '999' }[property] || '');
        return property === 'zIndex' ? Number(value) : value;
      },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  Object.defineProperty(VitaminPopup.prototype, 'showCloseBtn', {
    get() { return this.hasAttribute('show-close-btn'); },
    set(value) { this.toggleAttribute('show-close-btn', Boolean(value)); },
  });
  if (!customElements.get('vitamin-popup')) customElements.define('vitamin-popup', VitaminPopup);
})();
