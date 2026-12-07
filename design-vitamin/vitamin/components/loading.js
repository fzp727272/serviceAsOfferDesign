(() => {
  class VitaminLoading extends HTMLElement {
    static observedAttributes = ['label', 'show-loading'];

    connectedCallback() {
      if (!this._mask) {
        this._mask = document.createElement('div');
        this._mask.className = 'vitamin-loading-mask';
        this._mask.setAttribute('role', 'status');
        this._mask.innerHTML = '<div class="vitamin-loading"><div class="vitamin-loading-spinner"></div></div>';
        this.replaceChildren(this._mask);
      }
      this.update();
    }
    attributeChangedCallback() { if (this._mask) this.update(); }
    get showLoading() { return this.hasAttribute('show-loading'); }
    set showLoading(value) { this.toggleAttribute('show-loading', Boolean(value)); }
    update() {
      this._mask.hidden = !this.showLoading;
      this._mask.setAttribute('aria-label', this.getAttribute('label') || '正在加载');
    }
  }
  if (!customElements.get('vitamin-loading')) customElements.define('vitamin-loading', VitaminLoading);
})();
