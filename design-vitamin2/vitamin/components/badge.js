(() => {
  class VitaminBadge extends HTMLElement {
    static observedAttributes = ['variant', 'type', 'color', 'count', 'text', 'label', 'aria-label'];

    connectedCallback() {
      if (!this._initialized) {
        this._children = Array.from(this.childNodes);
        this._initialized = true;
      }
      this.render();
    }

    attributeChangedCallback() {
      if (this._initialized) this.render();
    }

    render() {
      this.style.display = 'contents';
      const type = this.getAttribute('type') || (this.getAttribute('variant')?.startsWith('dot') ? 'dot' : 'count');
      const color = this.getAttribute('color') || (this.getAttribute('variant') === 'dot-red' ? 'red' : 'primary');
      if (!['primary', 'negative', 'blue', 'red'].includes(color)) throw new RangeError(`Invalid badge color: ${color}`);
      if (color === 'negative' && type !== 'dot') throw new RangeError('Negative count badge visual is not verified');
      const count = this.getAttribute('text') ?? this.getAttribute('count') ?? this._children.map(node => node.textContent).join('').trim();
      const badge = document.createElement('span');
      badge.className = 'vitamin-badge';

      if (type === 'dot') {
        badge.classList.add('vitamin-badge--dot');
        if (color === 'red' || color === 'negative') badge.classList.add('vitamin-badge--dot-red');
        badge.setAttribute('aria-hidden', 'true');
      } else {
        const numeric = Number(count.replace(/[^\d.-]/g, ''));
        const variant = this.getAttribute('variant');
        const range = ['count-1-9', 'count-10-99', 'count-over-99'].includes(variant)
          ? variant
          : numeric > 99 ? 'count-over-99' : numeric >= 10 ? 'count-10-99' : 'count-1-9';
        badge.classList.add(`vitamin-badge--${range}`);
        const label = this.getAttribute('label');
        if (label) badge.setAttribute('aria-label', label);
        else if (this.hasAttribute('aria-label')) badge.setAttribute('aria-label', this.getAttribute('aria-label'));
        if (this.hasAttribute('text') || this.hasAttribute('count')) badge.textContent = count;
        else if (this._children?.length) badge.append(...this._children);
        else badge.textContent = count;
        if (this.hasAttribute('text')) badge.style.width = 'auto';
      }

      this._badge = badge;
      this.replaceChildren(badge);
    }

    get text() { return this.getAttribute('text') || ''; }
    set text(value) { this.setAttribute('text', value); }
    get color() { return this.getAttribute('color') || 'primary'; }
    set color(value) { this.setAttribute('color', value); }
  }

  if (!customElements.get('vitamin-badge')) customElements.define('vitamin-badge', VitaminBadge);
})();
