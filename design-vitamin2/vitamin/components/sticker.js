(() => {
  const scriptURL = document.currentScript.src;
  const arrows = {
    'small-en': 'irregular-sticker-arrow.svg',
    'small-zh': 'irregular-sticker-arrow-small-zh.svg',
    'large-en': 'irregular-sticker-arrow-large-en.svg',
    'large-zh': 'irregular-sticker-arrow-large-zh.svg',
  };
  class VitaminSticker extends HTMLElement {
    static observedAttributes = ['type', 'size', 'language', 'color', 'text'];

    connectedCallback() {
      if (!this._initialized) {
        const oldLabel = this.querySelector('.vitamin-irregular-sticker__label');
        const slotted = Array.from(this.children).filter((child) => child.getAttribute('slot') === 'label');
        this._content = slotted.length ? slotted : oldLabel ? Array.from(oldLabel.childNodes) : Array.from(this.childNodes);
        this._initialized = true;
      }
      this.render();
    }

    attributeChangedCallback() { if (this.isConnected && this._initialized) this.render(); }

    get type() { return this.getAttribute('type') || (this.hasAttribute('color') ? 'regular' : 'irregular'); }
    set type(value) { this.setAttribute('type', value); }
    get size() { return this.getAttribute('size') || (this.type === 'irregular' ? 'small' : 'large'); }
    set size(value) { this.setAttribute('size', value); }
    get color() { return this.getAttribute('color') || (this.type === 'product' ? 'brand' : 'blue'); }
    set color(value) { this.setAttribute('color', value); }

    render() {
      const { type, size, color } = this;
      const language = this.getAttribute('language') || 'en';
      if (!['irregular', 'regular', 'product'].includes(type) || !['small', 'large'].includes(size) ||
          !['en', 'zh'].includes(language) || (type === 'regular' && !['gold', 'red', 'blue', 'gray'].includes(color)) ||
          (type === 'product' && (color !== 'brand' || size !== 'large'))) {
        throw new TypeError('Unsupported sticker type or variant');
      }
      this.style.display = 'contents';
      const root = document.createElement('span');
      const label = document.createElement('span');
      if (this.hasAttribute('text')) label.textContent = this.getAttribute('text');
      else if (this._content.length) label.append(...this._content);
      else label.textContent = 'Sticker';
      if (type === 'irregular') {
        root.className = 'vitamin-irregular-sticker';
        root.classList.toggle('vitamin-irregular-sticker--large', size === 'large');
        root.classList.toggle('vitamin-irregular-sticker--chinese-small', size === 'small' && language === 'zh');
        root.classList.toggle('vitamin-irregular-sticker--chinese-large', size === 'large' && language === 'zh');
        label.className = 'vitamin-irregular-sticker__label';
        const tail = document.createElement('span');
        tail.className = 'vitamin-irregular-sticker__tail';
        const arrow = document.createElement('img');
        arrow.alt = '';
        arrow.src = new URL(`icons/${arrows[`${size}-${language}`]}`, scriptURL).href;
        tail.append(arrow);
        root.append(label, tail);
      } else {
        root.className = type === 'regular'
          ? `vitamin-regular-sticker vitamin-regular-sticker--${color}${size === 'small' ? ' vitamin-regular-sticker--small' : ''}`
          : 'vitamin-product-sticker';
        root.append(label);
      }
      this.replaceChildren(root);
    }
  }
  if (!customElements.get('vitamin-sticker')) customElements.define('vitamin-sticker', VitaminSticker);
})();
