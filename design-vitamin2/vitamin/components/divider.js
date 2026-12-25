(() => {
  class VitaminDivider extends HTMLElement {
    static observedAttributes = ['direction', 'length', 'color'];

    connectedCallback() {
      this.style.display = 'contents';
      if (!this.firstElementChild?.matches('hr.vitamin-divider')) {
        const line = document.createElement('hr');
        line.className = 'vitamin-divider';
        line.setAttribute('aria-hidden', 'true');
        this.replaceChildren(line);
      }
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    get direction() { return this.getAttribute('direction') || 'horizontal'; }
    set direction(value) { this.setAttribute('direction', value); }
    get length() { return this.getAttribute('length') || '100%'; }
    set length(value) { this.setAttribute('length', value); }
    get color() { return this.getAttribute('color') || ''; }
    set color(value) { this.setAttribute('color', value); }

    update() {
      const line = this.querySelector('hr.vitamin-divider');
      if (!line) return;
      if (!['horizontal', 'vertical'].includes(this.direction)) throw new RangeError(`Invalid divider direction: ${this.direction}`);
      const length = this.length.replace(/^(\d+(?:\.\d+)?)rpx$/, (_, n) => `${Number(n) / 7.5}vw`);
      if (!CSS.supports('width', length)) throw new TypeError(`Invalid divider length: ${this.length}`);
      if (this.color && !CSS.supports('color', this.color)) throw new TypeError(`Invalid divider color: ${this.color}`);
      const vertical = this.direction === 'vertical';
      line.style.width = vertical ? '0.5px' : length;
      line.style.height = vertical ? length : '0.5px';
      line.style.backgroundColor = this.color;
    }
  }

  if (!customElements.get('vitamin-divider')) customElements.define('vitamin-divider', VitaminDivider);
})();
