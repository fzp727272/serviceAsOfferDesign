(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (path) => new URL(path, scriptUrl).href;
  const types = {
    'favicon-white': 'icons/logo-favicon-white.svg',
    'favicon-brand': 'icons/logo-favicon-brand.svg',
    'symbol-white': 'icons/logo-symbol-white.svg',
    'symbol-brand': 'icons/logo-symbol-brand.svg',
    'complete-white': 'icons/logo-complete-white.svg',
    'complete-brand': 'icons/logo-complete-brand.svg',
  };

  class VitaminLogo extends HTMLElement {
    static observedAttributes = ['src', 'alt', 'type', 'width'];

    connectedCallback() {
      this.style.display = 'contents';
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const src = this.getAttribute('src');
      const type = this.type;
      if (!src && !Object.prototype.hasOwnProperty.call(types, type)) {
        throw new TypeError(`Invalid logo type: ${type}`);
      }
      const width = this.width.replace(/^(\d+(?:\.\d+)?)rpx$/, (_, n) => `${Number(n) / 7.5}vw`);
      if (!CSS.supports('width', width)) throw new TypeError(`Invalid logo width: ${width}`);

      let image = this.querySelector('img.vitamin-logo');
      if (!image) {
        image = document.createElement('img');
        image.className = 'vitamin-logo';
        this.append(image);
      }
      let canvas = this.querySelector(':scope > .vitamin-logo__canvas');
      const graphic = !src && !type.startsWith('complete-');
      if (graphic) {
        if (!canvas) {
          canvas = document.createElement('span');
          image.replaceWith(canvas);
          canvas.append(image);
        }
        canvas.className = `vitamin-logo__canvas vitamin-logo__canvas--${type}`;
        canvas.style.width = width;
        image.style.removeProperty('width');
      } else {
        if (canvas) canvas.replaceWith(image);
        image.style.width = width;
      }
      image.src = assetUrl(src || types[type]);
      image.alt = this.getAttribute('alt') ?? 'Decathlon 迪卡侬';
    }

    get width() { return this.getAttribute('width') || '200px'; }
    set width(value) { this.setAttribute('width', value); }
    get type() { return this.getAttribute('type') || 'favicon-white'; }
    set type(value) { this.setAttribute('type', value); }
  }

  if (!customElements.get('vitamin-logo')) customElements.define('vitamin-logo', VitaminLogo);
})();
