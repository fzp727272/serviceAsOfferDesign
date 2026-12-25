(() => {
  const scriptUrl = document.currentScript.src;
  const selectedStar = new URL('icons/rating-star-selected-24.svg', scriptUrl).href;
  const unselectedStar = new URL('icons/rating-star-unselected-24.svg', scriptUrl).href;
  class VitaminRating extends HTMLElement {
    static observedAttributes = ['rate', 'default-value', 'allow-clear', 'disabled', 'size', 'row', 'show-result', 'star-span', 'text-width'];
    constructor() {
      super();
      this._rateList = ['非常不满意', '不满意', '一般', '满意', '非常满意'];
      this._rating = 0;
    }
    connectedCallback() {
      if (!this._initialized) {
        this._initialized = true;
        this._rating = this.readValue();
      }
      this.render();
    }
    attributeChangedCallback(name) {
      if (!this._initialized || !this.isConnected) return;
      if (name === 'rate' || name === 'default-value') this._rating = this.readValue();
      this.render();
    }
    get rateList() { return this._rateList.slice(); }
    set rateList(value) {
      if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
        throw new TypeError('rateList must be an array of strings');
      }
      this._rateList = value.slice();
      this._rating = Math.min(this._rating, value.length);
      if (this.isConnected) this.render();
    }
    get defaultValue() { return Number(this.getAttribute('default-value') ?? 0); }
    set defaultValue(value) { this.setAttribute('default-value', value); }
    get allowClear() { return this.hasAttribute('allow-clear'); }
    set allowClear(value) { this.toggleAttribute('allow-clear', Boolean(value)); }
    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }
    get showResult() { return this.hasAttribute('show-result'); }
    set showResult(value) { this.toggleAttribute('show-result', Boolean(value)); }
    get size() { return this.getAttribute('size') || 'large'; }
    set size(value) { this.setAttribute('size', value); }
    get row() { return this.getAttribute('row') || 'single'; }
    set row(value) { this.setAttribute('row', value); }
    get starSpan() { return this.getAttribute('star-span') || ''; }
    set starSpan(value) { this.setAttribute('star-span', value); }
    get textWidth() { return this.getAttribute('text-width') || 'auto'; }
    set textWidth(value) { this.setAttribute('text-width', value); }
    readValue() {
      const value = Number(this.getAttribute('rate') ?? this.getAttribute('default-value') ?? 0);
      if (!Number.isInteger(value) || value < 0 || value > this._rateList.length) {
        throw new TypeError('Invalid rating value');
      }
      return value;
    }
    rate(value) {
      if (!Number.isFinite(value)) throw new TypeError('Invalid rating value');
      this._rating = Math.max(0, Math.min(this._rateList.length, Math.floor(value)));
      this.render();
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { rating: this._rating } }));
    }
    render() {
      const size = this.getAttribute('size') || 'large';
      const row = this.getAttribute('row') || 'single';
      if (!['large', 'medium'].includes(size) || !['single', 'double', 'starsOnly'].includes(row)) {
        throw new TypeError('Invalid rating size or row');
      }
      this.classList.add('vitamin-rating');
      this.dataset.size = size;
      this.dataset.row = row;
      this.dataset.rating = String(this._rating);
      this.setAttribute('role', 'group');
      if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', '评分');
      const focusedIndex = Array.from(this.querySelectorAll('button')).indexOf(document.activeElement);
      const stars = this._rateList.map((text, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'vitamin-rating__button';
        button.disabled = this.hasAttribute('disabled');
        button.setAttribute('aria-label', `${index + 1} 分：${text}`);
        button.setAttribute('aria-pressed', String(index + 1 === this._rating));
        if (this.hasAttribute('star-span')) button.style.marginLeft = this.getAttribute('star-span');
        if (this.hasAttribute('text-width')) button.style.width = this.getAttribute('text-width');
        const img = document.createElement('img');
        img.className = 'vitamin-rating__star';
        img.src = index < this._rating ? selectedStar : unselectedStar;
        img.alt = '';
        button.append(img);
        if (this.hasAttribute('show-result')) {
          const label = document.createElement('span');
          label.textContent = text;
          button.append(label);
        }
        button.addEventListener('click', () => this.rate(
          this.hasAttribute('allow-clear') && this._rating === index + 1 ? 0 : index + 1,
        ));
        return button;
      });
      if (this.hasAttribute('show-result') && this._rating > 0) {
        const result = document.createElement('span');
        result.className = 'vitamin-rating__result';
        result.textContent = this._rateList[this._rating - 1];
        stars.push(result);
      }
      this.replaceChildren(...stars);
      if (focusedIndex >= 0) this.querySelectorAll('button')[focusedIndex]?.focus();
    }
  }
  if (!customElements.get('vitamin-rating')) customElements.define('vitamin-rating', VitaminRating);

  class VitaminRatingDisplay extends HTMLElement {
    static observedAttributes = ['size'];
    connectedCallback() {
      if (!this._content) this._content = Array.from(this.childNodes);
      this.render();
    }
    attributeChangedCallback() { if (this.isConnected && this._content) this.render(); }
    render() {
      const size = this.getAttribute('size') || 'large';
      if (!['large', 'medium', 'small'].includes(size)) throw new TypeError('Invalid rating display size');
      this.classList.add('vitamin-rating-display');
      this.dataset.size = size;
      const star = document.createElement('img');
      star.src = selectedStar;
      star.alt = '';
      this.replaceChildren(star, ...this._content);
    }
  }
  if (!customElements.get('vitamin-rating-display')) customElements.define('vitamin-rating-display', VitaminRatingDisplay);
})();
