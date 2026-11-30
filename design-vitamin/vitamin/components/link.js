(() => {
  class VitaminLink extends HTMLElement {
    static observedAttributes = ['href', 'text', 'label', 'size', 'variant', 'underline', 'prefix-icon', 'suffix-icon', 'custom-class'];

    connectedCallback() {
      if (!this._content) {
        const nodes = Array.from(this.childNodes);
        const legacy = this.querySelector('a.vitamin-link');
        this._prefix = nodes.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'prefix-icon');
        this._suffix = nodes.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'suffix-icon');
        this._content = legacy
          ? Array.from(legacy.querySelector('span')?.childNodes || [])
          : nodes.filter((node) => !this._prefix.includes(node) && !this._suffix.includes(node));
        if (legacy && !this.hasAttribute('href') && legacy.hasAttribute('href')) this.setAttribute('href', legacy.getAttribute('href'));
      }
      this.render();
    }

    attributeChangedCallback() { if (this.isConnected && this._content) this.render(); }

    render() {
      const hadFocus = this.contains(document.activeElement);
      const size = this.getAttribute('size') || 'medium';
      const variant = this.getAttribute('variant') || 'primary';
      if (!['large', 'medium', 'small'].includes(size) || !['primary', 'secondary', 'tertiary', 'destructive'].includes(variant)) {
        throw new TypeError('Invalid link size or variant');
      }
      const root = document.createElement(this.hasAttribute('href') ? 'a' : 'span');
      root.className = 'vitamin-link';
      for (const name of (this.getAttribute('custom-class') || '').split(/\s+/).filter(Boolean)) root.classList.add(name);
      root.dataset.size = size;
      root.dataset.variant = variant;
      root.dataset.underline = String(this.hasAttribute('underline'));
      if (this.hasAttribute('href')) root.setAttribute('href', this.getAttribute('href'));
      if (this.hasAttribute('label')) root.setAttribute('aria-label', this.getAttribute('label'));
      const text = document.createElement('span');
      text.className = 'vitamin-link__text';
      if (this.getAttribute('text')) text.textContent = this.getAttribute('text');
      else text.append(...this._content);
      const icon = (name) => {
        if (!customElements.get('vitamin-icon')) console.warn('vitamin-link: named icons require icon.js and icon.css');
        const element = document.createElement('vitamin-icon');
        element.setAttribute('name', name);
        element.setAttribute('size', { large: 'size14', medium: 'size12', small: 'size10' }[size]);
        return element;
      };
      const prefix = this._prefix.length ? this._prefix : this.getAttribute('prefix-icon') ? [icon(this.getAttribute('prefix-icon'))] : [];
      const suffix = this._suffix.length ? this._suffix : this.getAttribute('suffix-icon') ? [icon(this.getAttribute('suffix-icon'))] : [];
      root.append(...prefix, text, ...suffix);
      this.style.display = 'contents';
      this.replaceChildren(root);
      if (hadFocus && root.matches('a[href]')) root.focus();
    }
  }
  for (const [property, attribute] of Object.entries({ text: 'text', size: 'size', variant: 'variant',
    prefixIcon: 'prefix-icon', suffixIcon: 'suffix-icon', customClass: 'custom-class' })) {
    Object.defineProperty(VitaminLink.prototype, property, {
      get() { return this.getAttribute(attribute) ?? ({ size: 'medium', variant: 'primary' }[property] || ''); },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  Object.defineProperty(VitaminLink.prototype, 'underline', {
    get() { return this.hasAttribute('underline'); },
    set(value) { this.toggleAttribute('underline', Boolean(value)); },
  });
  if (!customElements.get('vitamin-link')) customElements.define('vitamin-link', VitaminLink);
})();
