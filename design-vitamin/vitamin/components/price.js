(() => {
  const sizes = {
    extralhuge: [36, 48], extralLarge: [16, 24], large: [14, 18],
    medium: [12, 16], small: [10, 12],
  };
  const groupSizes = {
    l: ['extralLarge', 'large'], m: ['medium', 'medium'], s: ['small', 'small'],
  };

  function numberAttribute(element, name, fallback) {
    const raw = element.getAttribute(name);
    if (raw === null) return fallback;
    if (!raw.trim() || !Number.isFinite(Number(raw)) || Math.abs(Number(raw)) >= 1e21) {
      throw new TypeError(`${name} must be a finite number with magnitude below 1e21`);
    }
    return Number(raw);
  }

  class VitaminPrice extends HTMLElement {
    static observedAttributes = ['size', 'level', 'color', 'unit', 'price', 'fixed'];

    connectedCallback() {
      if (!this._parts) {
        this.classList.add('vitamin-price');
        const unit = document.createElement('span');
        const integer = document.createElement('span');
        const decimal = document.createElement('span');
        unit.className = 'vitamin-price__unit';
        integer.className = 'vitamin-price__integer';
        decimal.className = 'vitamin-price__decimal';
        this.replaceChildren(unit, integer, decimal);
        this._parts = { unit, integer, decimal };
      }
      this.update();
    }

    attributeChangedCallback() { if (this.isConnected && this._parts) this.update(); }

    update() {
      const size = this.getAttribute('size') || 'extralLarge';
      const level = this.getAttribute('level') || 'first';
      const color = this.getAttribute('color') || 'default';
      const fixed = numberAttribute(this, 'fixed', 2);
      const price = numberAttribute(this, 'price', 299.9);
      if (!sizes[size] || !['first', 'secondary', 'tertiary'].includes(level) ||
          !['default', 'primary', 'gray', 'white', 'opacity'].includes(color) ||
          ![0, 1, 2].includes(fixed)) throw new TypeError('Invalid price size, level, color or fixed');
      const [integer, fraction] = Math.abs(price).toFixed(2).split('.');
      let decimals = fraction;
      if (fixed < 2) decimals = decimals.replace(/0$/, '');
      if (fixed < 1) decimals = decimals.replace(/0$/, '');
      this._parts.unit.textContent = `${price < 0 ? '- ' : ''}${this.getAttribute('unit') ?? '¥'}`;
      this._parts.integer.textContent = integer;
      this._parts.decimal.textContent = decimals ? `.${decimals}` : '';
      this.dataset.level = level;
      this.dataset.color = color;
      this.style.setProperty('--price-size', `${sizes[size][0]}px`);
      this.style.setProperty('--price-integer-size', `${sizes[size][1]}px`);
    }
  }

  class VitaminPriceGroup extends HTMLElement {
    static observedAttributes = ['direction', 'size', 'theme', 'unit', 'discounted-price', 'original-price', 'discount', 'discount-unit', 'fixed'];

    connectedCallback() {
      if (!this._parts) {
        this.classList.add('vitamin-price-group');
        const suffix = Array.from(this.children).filter((child) => child.getAttribute('slot') === 'suffix');
        const current = document.createElement('div');
        current.className = 'vitamin-price-group__current';
        const discounted = document.createElement('vitamin-price');
        current.append(discounted, ...suffix);
        const originalRow = document.createElement('div');
        originalRow.className = 'vitamin-price-group__original';
        const original = document.createElement('vitamin-price');
        const discount = document.createElement('span');
        discount.className = 'vitamin-price-group__discount';
        originalRow.append(original, discount);
        this.replaceChildren(current, originalRow);
        this._parts = { discounted, original, discount };
      }
      this.update();
    }

    attributeChangedCallback() { if (this.isConnected && this._parts) this.update(); }

    update() {
      const direction = this.getAttribute('direction') || 'horizontal';
      const size = this.getAttribute('size') || 'l';
      const theme = this.getAttribute('theme') || 'dark';
      const fixed = numberAttribute(this, 'fixed', 1);
      const discountedPrice = numberAttribute(this, 'discounted-price', 0);
      const originalPrice = numberAttribute(this, 'original-price', 0);
      if (!groupSizes[size] || !['horizontal', 'vertical', 'vertical-reverse'].includes(direction) ||
          !['dark', 'light'].includes(theme) || ![0, 1, 2].includes(fixed)) {
        throw new TypeError('Invalid price group direction, size, theme or fixed');
      }
      this.dataset.direction = direction;
      this.dataset.size = size;
      const { discounted, original, discount } = this._parts;
      for (const [element, price, priceSize, color, level] of [
        [discounted, discountedPrice, groupSizes[size][0], theme === 'dark' ? 'default' : 'white', 'first'],
        [original, originalPrice, groupSizes[size][1], theme === 'dark' ? 'gray' : 'opacity', 'tertiary'],
      ]) {
        element.setAttribute('size', priceSize);
        element.setAttribute('color', color);
        element.setAttribute('level', level);
        element.setAttribute('unit', this.getAttribute('unit') ?? '¥');
        element.setAttribute('fixed', String(fixed));
        element.setAttribute('price', String(price));
      }
      const value = this.getAttribute('discount') || '';
      discount.hidden = !value;
      discount.textContent = value ? `${value}${this.getAttribute('discount-unit') ?? '折'}` : '';
    }
  }

  for (const [component, properties] of [
    [VitaminPrice, { size: ['size', 'extralLarge'], level: ['level', 'first'], color: ['color', 'default'], unit: ['unit', '¥'] }],
    [VitaminPriceGroup, { direction: ['direction', 'horizontal'], size: ['size', 'l'], theme: ['theme', 'dark'],
      unit: ['unit', '¥'], discount: ['discount', ''], discountUnit: ['discount-unit', '折'] }],
  ]) {
    for (const [property, [attribute, fallback]] of Object.entries(properties)) {
      Object.defineProperty(component.prototype, property, {
        get() { return this.getAttribute(attribute) ?? fallback; },
        set(value) { this.setAttribute(attribute, value); },
      });
    }
  }
  for (const [component, properties] of [
    [VitaminPrice, { price: ['price', 299.9], fixed: ['fixed', 2] }],
    [VitaminPriceGroup, { discountedPrice: ['discounted-price', 0], originalPrice: ['original-price', 0], fixed: ['fixed', 1] }],
  ]) {
    for (const [property, [attribute, fallback]] of Object.entries(properties)) {
      Object.defineProperty(component.prototype, property, {
        get() { return numberAttribute(this, attribute, fallback); },
        set(value) { this.setAttribute(attribute, value); },
      });
    }
  }
  if (!customElements.get('vitamin-price')) customElements.define('vitamin-price', VitaminPrice);
  if (!customElements.get('vitamin-price-group')) customElements.define('vitamin-price-group', VitaminPriceGroup);
})();
