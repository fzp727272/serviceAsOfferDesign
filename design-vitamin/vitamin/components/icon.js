(() => {
  const names = `add add-cart address arrow-down arrow-down-fill arrow-left arrow-left-fill arrow-right arrow-right-fill arrow-up arrow-up-down arrow-up-fill attention attention-fill bell bundle buyback-home buyback-home-fill buyback-logo buyback-logo-fill buyback-order buyback-order-fill camera camera-plus cancel cart check checkbox-Indeterminate checkbox-checked checkbox-unchecked chevron-down chevron-left chevron-right chevron-up classify classify-fill close close-circle close-fill completed copy customer-service delete-bin delivery edit equalizer error-warning error-warning-fill external-link filter filter-fill fire fire-fill free-send-fill general-sort heart heart-fill home home-fill info info-fill list-check listed map-pin me me-fill member member-fill notification notification-fill order overdue payment pending phone position qr-scan qrcode radio-checked radio-unchecked refresh rent rental scan search send-plane-top shopping-cart shopping-cart-fill single star-fill subtract success switch time time-fill totop unlisted wechat-fill wepay-fill`.split(' ');
  const originSizes = { size24: '24', size20: '20', size16: '20', size14: '16', size12: '16', size10: '16' };

  class VitaminIcon extends HTMLElement {
    static observedAttributes = ['name', 'size', 'origin-size', 'badge', 'badge-color', 'aria-label'];

    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }

    render() {
      const name = this.getAttribute('name') ?? 'home';
      const size = this.getAttribute('size') ?? 'size24';
      const sourceSize = this.getAttribute('origin-size') || originSizes[size];
      const index = names.indexOf(name);
      const sourceIndex = ['16', '20', '24'].indexOf(sourceSize);
      if (!Object.hasOwn(originSizes, size) || index < 0 || sourceIndex < 0) {
        console.warn(`vitamin-icon: unsupported name or size (${name}, ${size}, ${sourceSize})`);
        this.replaceChildren();
        return;
      }
      const glyph = document.createElement('span');
      glyph.className = 'vitamin-icon__glyph';
      glyph.style.fontSize = `${size.slice(4)}px`;
      glyph.setAttribute('aria-hidden', 'true');
      glyph.textContent = String.fromCodePoint(0xea01 + index * 3 + sourceIndex);
      const badge = this.getAttribute('badge') || '';
      const children = [glyph];
      if (badge) {
        const color = this.getAttribute('badge-color') || 'primary';
        if (!['primary', 'negative'].includes(color)) console.warn(`vitamin-icon: unsupported badge color "${color}"`);
        const marker = document.createElement('span');
        marker.className = 'vitamin-icon__badge';
        marker.dataset.color = color;
        marker.textContent = badge;
        marker.setAttribute('aria-hidden', 'true');
        children.push(marker);
      }
      if (this.hasAttribute('aria-label')) {
        this.setAttribute('role', 'img');
        this.removeAttribute('aria-hidden');
      } else {
        this.removeAttribute('role');
        this.setAttribute('aria-hidden', 'true');
      }
      this.replaceChildren(...children);
    }
  }
  for (const [property, attribute, fallback] of [
    ['name', 'name', 'home'], ['size', 'size', 'size24'], ['originSize', 'origin-size', ''],
    ['badge', 'badge', ''], ['badgeColor', 'badge-color', 'primary'],
  ]) {
    Object.defineProperty(VitaminIcon.prototype, property, {
      get() { return this.getAttribute(attribute) ?? fallback; },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  if (!customElements.get('vitamin-icon')) customElements.define('vitamin-icon', VitaminIcon);
})();
