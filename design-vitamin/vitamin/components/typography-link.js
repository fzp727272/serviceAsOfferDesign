(() => {
  const sizes = new Set([
    'l', 'large_medium', 'm', 'large_regular', 's', 'medium_medium',
    'xs', 'medium_regular', 'xxs', 'small_medium', 'xxxs', 'small_regular',
  ]);
  const colors = new Set(['primary', 'secondary']);

  class VitaminTypographyLink extends HTMLElement {
    static observedAttributes = ['size', 'color'];

    connectedCallback() {
      if (!this._root) {
        this._root = document.createElement('span');
        this._root.className = 'vitamin-typography-link';
        this._root.append(...this.childNodes);
        this.append(this._root);
        this.style.display = 'contents';
      }
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected && this._root) this.update();
    }

    get size() { return this.getAttribute('size') ?? 'large_medium'; }
    set size(value) { this.setAttribute('size', value); }
    get color() { return this.getAttribute('color') ?? 'primary'; }
    set color(value) { this.setAttribute('color', value); }

    update() {
      if (!sizes.has(this.size)) throw new TypeError(`Invalid typography link size: ${this.size}`);
      if (!colors.has(this.color)) throw new TypeError(`Invalid typography link color: ${this.color}`);
      this._root.dataset.size = this.size;
      this._root.dataset.color = this.color;
    }
  }

  if (!customElements.get('vitamin-typography-link')) {
    customElements.define('vitamin-typography-link', VitaminTypographyLink);
  }
})();
