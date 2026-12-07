(() => {
  class VitaminLoadingList extends HTMLElement {
    static observedAttributes = ['label', 'show-loading'];
    connectedCallback() {
      if (!this._root) {
        this._root = document.createElement('div');
        this._root.className = 'vitamin-loading-list';
        this._root.setAttribute('role', 'status');
        this._root.innerHTML = '<div class="vitamin-loading-list__scale"><div class="vitamin-loading-spinner"></div></div>';
        this.replaceChildren(this._root);
      }
      this.update();
    }
    attributeChangedCallback() { if (this._root) this.update(); }
    get showLoading() { return this.hasAttribute('show-loading'); }
    set showLoading(value) { this.toggleAttribute('show-loading', Boolean(value)); }
    update() {
      this._root.hidden = !this.showLoading;
      this._root.setAttribute('aria-label', this.getAttribute('label') || '正在加载');
    }
  }
  if (!customElements.get('vitamin-loading-list')) customElements.define('vitamin-loading-list', VitaminLoadingList);
})();
