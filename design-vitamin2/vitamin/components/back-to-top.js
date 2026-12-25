(() => {
  const assetUrl = new URL('./icons/back-to-top.svg', document.currentScript.src).href;

  class VitaminBackToTop extends HTMLElement {
    static observedAttributes = ['label', 'aria-label', 'show', 'position', 'z-index', 'bottom', 'right'];

    connectedCallback() {
      if (this._button) return;
      const source = Array.from(this.childNodes);
      this.replaceChildren();

      const button = document.createElement('button');
      button.className = 'vitamin-back-to-top';
      button.type = 'button';
      button.setAttribute('aria-label', this.getAttribute('label') || this.getAttribute('aria-label') || '返回顶部');

      const image = source.find((node) => node.nodeType === Node.ELEMENT_NODE && node.matches('img')) || document.createElement('img');
      if (!image.hasAttribute('src')) image.src = assetUrl;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      button.append(image, ...source.filter((node) => node !== image));
      button.addEventListener('click', () => window.scrollTo({
        top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      }));
      this._button = button;
      this.append(button);
      this.update();
    }

    attributeChangedCallback() {
      if (this._button) this.update();
    }

    get show() { return this.getAttribute('show') !== 'false'; }
    set show(value) { this.setAttribute('show', String(Boolean(value))); }
    get zIndex() { return Number(this.getAttribute('z-index') ?? 999); }
    set zIndex(value) { this.setAttribute('z-index', value); }
    get position() { return this.getAttribute('position') || 'fixed'; }
    set position(value) { this.setAttribute('position', value); }
    get bottom() { return this.getAttribute('bottom') || '70px'; }
    set bottom(value) { this.setAttribute('bottom', value); }
    get right() { return this.getAttribute('right') || '8px'; }
    set right(value) { this.setAttribute('right', value); }

    update() {
      const button = this._button;
      const position = this.getAttribute('position') || 'fixed';
      if (!['fixed', 'absolute'].includes(position)) throw new TypeError('Invalid back-to-top position');
      const zIndex = this.getAttribute('z-index') ?? '999';
      if (!/^-?\d+$/.test(zIndex)) throw new TypeError('Invalid back-to-top z-index');
      button.setAttribute('aria-label', this.getAttribute('label') || this.getAttribute('aria-label') || '返回顶部');
      button.hidden = this.getAttribute('show') === 'false';
      button.style.position = position;
      button.style.zIndex = zIndex;
      button.style.bottom = this.getAttribute('bottom') || '70px';
      button.style.right = this.getAttribute('right') || '8px';
    }
  }

  if (!customElements.get('vitamin-back-to-top')) customElements.define('vitamin-back-to-top', VitaminBackToTop);
})();
