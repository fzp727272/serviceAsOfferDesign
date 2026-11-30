(() => {
  class VitaminToast extends HTMLElement {
    static observedAttributes = ['z-index'];

    connectedCallback() {
      if (!this._mask) {
        this._mask = document.createElement('div');
        this._mask.className = 'vitamin-toast-mask';
        this._mask.hidden = true;
        this._body = document.createElement('div');
        this._body.className = 'vitamin-toast';
        this._body.setAttribute('role', 'status');
        this._body.setAttribute('aria-live', 'polite');
        this._mask.append(this._body);
        this.replaceChildren(this._mask);
      }
      this.updateZIndex();
    }

    disconnectedCallback() { this.finish(); }
    attributeChangedCallback() { if (this._mask) this.updateZIndex(); }

    updateZIndex() {
      const value = this.getAttribute('z-index') ?? '1000';
      if (!/^-?\d+$/.test(value)) throw new TypeError('Invalid toast z-index');
      this._mask.style.zIndex = value;
    }

    get zIndex() { return Number(this.getAttribute('z-index') ?? 1000); }
    set zIndex(value) { this.setAttribute('z-index', value); }

    show(options) {
      if (!this.isConnected || !this._mask) throw new Error('Toast must be connected before show');
      if (!options || typeof options !== 'object' || Array.isArray(options) ||
          (options.title !== undefined && typeof options.title !== 'string') ||
          (options.icon !== undefined && typeof options.icon !== 'string')) {
        throw new TypeError('Toast expects an options object with optional string title and icon');
      }
      const { title: message = '', icon: iconName } = options;
      this.finish();
      const children = [];
      if (iconName) {
        const icon = document.createElement('vitamin-icon');
        icon.setAttribute('name', iconName);
        children.push(icon);
      }
      const title = document.createElement('div');
      title.textContent = message;
      children.push(title);
      this._body.replaceChildren(...children);
      this._mask.hidden = false;
      return new Promise((resolve) => {
        this._resolve = () => resolve({ title: message });
        this._timer = setTimeout(() => this.finish(), 1500);
      });
    }

    finish() {
      clearTimeout(this._timer);
      if (this._mask) this._mask.hidden = true;
      if (this._resolve) {
        const resolve = this._resolve;
        this._resolve = null;
        resolve();
      }
    }
  }
  if (!customElements.get('vitamin-toast')) customElements.define('vitamin-toast', VitaminToast);
})();
