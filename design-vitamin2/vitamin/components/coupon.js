(() => {
  const attributes = ['disabled', 'tag', 'corner', 'custom-corner-img', 'coupon-value', 'coupon-value-unit',
    'usage', 'title', 'sub-title', 'sub-title-icon', 'description', 'action-text', 'action-type',
    'action-icon', 'action-disabled', 'price-info', 'detail-info'];
  const cornerLabels = {
    claimed: '已领取', expired: '已过期', tobeEffective: '待生效', used: '已使用',
    lapsed: '已失效', exchanged: '已兑换', tobeCollected: '待领取', soldOut: '已抢完',
  };
  const designCorners = new Set(['claimed', 'expired', 'tobeEffective', 'used', 'lapsed', 'exchanged']);
  class VitaminCoupon extends HTMLElement {
    static observedAttributes = attributes;
    constructor() {
      super();
      this._customerData = {};
      this._onCouponTap = null;
      this._onActionTap = null;
    }
    set customerData(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('customerData must be an object');
      this._customerData = value;
    }
    get customerData() { return this._customerData; }
    set onCouponTap(value) {
      if (value !== null && typeof value !== 'function') throw new TypeError('onCouponTap must be a function or null');
      this._onCouponTap = value;
    }
    get onCouponTap() { return this._onCouponTap; }
    set onActionTap(value) {
      if (value !== null && typeof value !== 'function') throw new TypeError('onActionTap must be a function or null');
      this._onActionTap = value;
    }
    get onActionTap() { return this._onActionTap; }
    connectedCallback() {
      for (const property of ['onCouponTap', 'onActionTap']) {
        if (Object.prototype.hasOwnProperty.call(this, property)) {
          const value = this[property];
          delete this[property];
          this[property] = value;
        }
      }
      if (!this._root) {
        this._subtitleIcon = Array.from(this.children).filter((child) => child.getAttribute('slot') === 'sub-title-icon');
        this._actionIcon = Array.from(this.children).filter((child) => child.getAttribute('slot') === 'action-icon');
        this._root = document.createElement('article');
        this._root.className = 'vitamin-coupon';
        this.replaceChildren(this._root);
      }
      this.update();
    }
    attributeChangedCallback() { if (this._root) this.update(); }
    _emit(name, callback) {
      const data = this.customerData;
      this.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: data }));
      if (callback) callback.call(this, data);
    }
    update() {
      const get = (name, fallback = '') => this.getAttribute(name) ?? fallback;
      const icon = (name, size = 'size12') => {
        if (!customElements.get('vitamin-icon')) console.warn('vitamin-coupon: named icons require icon.js and icon.css');
        const element = document.createElement('vitamin-icon');
        element.setAttribute('name', name);
        element.setAttribute('size', size);
        return element;
      };
      const corner = get('corner');
      const actionType = get('action-type', 'primary');
      if (corner && !cornerLabels[corner]) throw new TypeError('Unknown coupon corner');
      if (!['primary', 'secondery', 'secondary'].includes(actionType)) throw new TypeError('Unknown coupon action type');
      const root = this._root;
      const focusedContent = document.activeElement === root.querySelector('.vitamin-coupon__content');
      const focusedAction = document.activeElement === root.querySelector('.vitamin-coupon__action button');
      root.classList.toggle('vitamin-coupon--disabled', this.hasAttribute('disabled'));
      root.replaceChildren();
      const tag = document.createElement('span');
      tag.className = 'vitamin-coupon__tag';
      tag.textContent = get('tag');
      tag.hidden = !tag.textContent;
      const main = document.createElement('div');
      main.className = 'vitamin-coupon__main';
      main.addEventListener('click', () => this._emit('couponTap', this.onCouponTap));
      const content = document.createElement('button');
      content.type = 'button';
      content.className = 'vitamin-coupon__content';
      const header = document.createElement('span');
      header.className = 'vitamin-coupon__header';
      const price = document.createElement('span');
      price.className = 'vitamin-coupon__price';
      const unit = document.createElement('span');
      unit.className = 'vitamin-coupon__unit';
      unit.textContent = get('coupon-value-unit', '¥');
      const value = document.createElement('strong');
      value.className = 'vitamin-coupon__value';
      value.textContent = get('coupon-value', '0');
      price.append(unit, value);
      const usage = document.createElement('small');
      usage.className = 'vitamin-coupon__usage';
      usage.textContent = get('usage');
      header.append(price, usage);
      const info = document.createElement('span');
      info.className = 'vitamin-coupon__info';
      for (const [name, className] of [['title', 'title'], ['sub-title', 'subtitle'], ['description', 'description']]) {
        const row = document.createElement('span');
        row.className = `vitamin-coupon__${className}`;
        if (name === 'sub-title' && this._subtitleIcon.length) row.append(...this._subtitleIcon);
        else if (name === 'sub-title' && get('sub-title-icon')) row.append(icon(get('sub-title-icon'), 'size14'));
        row.append(document.createTextNode(get(name)));
        row.hidden = !get(name);
        info.append(row);
      }
      content.append(header, info);
      const action = document.createElement('div');
      action.className = 'vitamin-coupon__action';
      action.classList.toggle('vitamin-coupon__action--with-price', Boolean(get('price-info')));
      action.hidden = !get('action-text');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.type = actionType;
      if (this._actionIcon.length) button.append(...this._actionIcon);
      else if (get('action-icon')) button.append(icon(get('action-icon')));
      button.append(document.createTextNode(get('action-text')));
      button.disabled = this.hasAttribute('action-disabled');
      button.hidden = !get('action-text');
      action.addEventListener('click', (event) => {
        event.stopPropagation();
        if (!this.hasAttribute('action-disabled') && get('action-text')) {
          this._emit('actionTap', this.onActionTap);
        }
      });
      const priceInfo = document.createElement('small');
      priceInfo.textContent = get('price-info');
      priceInfo.hidden = !get('action-text') || !priceInfo.textContent;
      action.append(button, priceInfo);
      main.append(content, action);
      const imageUrl = get('custom-corner-img');
      if (imageUrl) {
        const image = document.createElement('img');
        image.className = 'vitamin-coupon__corner';
        image.src = imageUrl;
        image.alt = cornerLabels[corner] || '';
        main.append(image);
      } else if (corner) {
        const marker = document.createElement('span');
        marker.className = 'vitamin-coupon__corner-text';
        if (designCorners.has(corner)) {
          marker.classList.add('vitamin-coupon__corner-text--figma');
          const label = document.createElement('span');
          label.textContent = cornerLabels[corner];
          marker.append(label);
        } else {
          marker.textContent = cornerLabels[corner];
        }
        main.append(marker);
      }
      const detail = document.createElement('div');
      detail.className = 'vitamin-coupon__detail';
      detail.textContent = get('detail-info');
      detail.hidden = !detail.textContent;
      root.append(tag, main, detail);
      if (focusedContent) content.focus({ preventScroll: true });
      else if (focusedAction && !button.hidden && !button.disabled) button.focus({ preventScroll: true });
    }
  }
  for (const [property, attribute] of Object.entries({
    tag: 'tag', corner: 'corner', customCornerImg: 'custom-corner-img', couponValue: 'coupon-value',
    couponValueUnit: 'coupon-value-unit', usage: 'usage', subTitle: 'sub-title', subTitleIcon: 'sub-title-icon',
    description: 'description', actionText: 'action-text', actionType: 'action-type', actionIcon: 'action-icon',
    priceInfo: 'price-info', detailInfo: 'detail-info',
  })) {
    Object.defineProperty(VitaminCoupon.prototype, property, {
      get() {
        const defaults = { couponValue: 0, couponValueUnit: '¥', actionType: 'primary' };
        return this.getAttribute(attribute) ?? defaults[property] ?? '';
      },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  for (const [property, attribute] of Object.entries({ disabled: 'disabled', actionDisabled: 'action-disabled' })) {
    Object.defineProperty(VitaminCoupon.prototype, property, {
      get() { return this.hasAttribute(attribute); },
      set(value) { this.toggleAttribute(attribute, Boolean(value)); },
    });
  }
  if (!customElements.get('vitamin-coupon')) customElements.define('vitamin-coupon', VitaminCoupon);
})();
