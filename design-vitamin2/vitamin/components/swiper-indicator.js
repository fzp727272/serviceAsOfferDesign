(() => {
  class VitaminSwiperIndicator extends HTMLElement {
    static observedAttributes = ['progress', 'size', 'aria-label', 'theme', 'total', 'current', 'type'];

    connectedCallback() {
      this.style.display = 'contents';
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    get theme() { return this.getAttribute('theme') || 'Dark'; }
    set theme(value) { this.setAttribute('theme', value); }
    get type() { return this.getAttribute('type') || 'bar'; }
    set type(value) { this.setAttribute('type', value); }
    get total() { return Number(this.getAttribute('total') ?? 4); }
    set total(value) { this.setAttribute('total', value); }
    get current() { return Number(this.getAttribute('current') ?? 1); }
    set current(value) { this.setAttribute('current', value); }

    update() {
      const type = this.getAttribute('type') || 'bar';
      const theme = this.getAttribute('theme') || 'Dark';
      const total = Number(this.getAttribute('total') ?? 4);
      const current = Number(this.getAttribute('current') ?? 1);
      if (!['bar', 'indicator'].includes(type) || !['Dark', 'Light'].includes(theme) ||
          !Number.isInteger(total) || total < 1 || !Number.isInteger(current) || current < 1 || current > total) {
        throw new TypeError('Invalid swiper indicator type, theme, total or current');
      }
      let root = this.querySelector('.vitamin-swiper-indicator');
      if (!root) {
        root = document.createElement('div');
        root.className = 'vitamin-swiper-indicator';
        this.replaceChildren(root);
      }
      root.dataset.type = type;
      root.dataset.theme = theme;
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', this.getAttribute('aria-label') || `${current} / ${total}`);
      if (type === 'indicator') {
        root.textContent = `${current} / ${total}`;
        root.style.width = '';
        return;
      }
      let active = root.querySelector('.vitamin-swiper-indicator__active');
      if (!active) {
        active = document.createElement('span');
        active.className = 'vitamin-swiper-indicator__active';
        root.replaceChildren(active);
      }
      const size = Number(this.getAttribute('size'));
      root.style.width = Number.isFinite(size) && size > 0 ? `${size}px` : '';
      if (this.hasAttribute('progress')) {
        const progress = Number(this.getAttribute('progress'));
        if (!Number.isFinite(progress)) throw new TypeError('Invalid swiper indicator progress');
        active.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        active.style.left = '0%';
      } else {
        active.style.width = `${100 / total}%`;
        active.style.left = `${(current - 1) * 100 / total}%`;
      }
      active.style.right = 'auto';
    }
  }
  if (!customElements.get('vitamin-swiper-indicator')) customElements.define('vitamin-swiper-indicator', VitaminSwiperIndicator);
})();
