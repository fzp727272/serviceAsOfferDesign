(() => {
  const variants = ['primary', 'secondary', 'tertiary', 'fourth', 'warn', 'fifth', 'sixth', 'text-blue', 'text-black', 'text-white', 'text-gray'];
  const sizes = ['l', 'm', 's', 'xs', 'xxs'];
  const variantAliases = { 'text-primary': 'text-blue', 'text-neutral': 'text-black', 'text-inverse': 'text-white', 'text-tertiary': 'text-gray' };

  class VitaminButton extends HTMLElement {
    static observedAttributes = ['variant', 'size', 'shape', 'disabled', 'label', 'text', 'round', 'is-hide-slot',
      'icon-start', 'icon-end', 'icon-prefix', 'icon-suffix', 'width-fix-mode', 'custom-style', 'font-size',
      'type', 'aria-label', 'name', 'value'];

    connectedCallback() {
      if (!this._initialized) {
        this._content = Array.from(this.childNodes);
        this._initialized = true;
      }
      this.render();
    }

    attributeChangedCallback() {
      if (this._initialized) this.render();
    }

    render() {
      const oldButton = this._button;
      const restoreFocus = oldButton && document.activeElement === oldButton;
      const content = this._content || (oldButton ? Array.from(oldButton.childNodes) : []);
      let variant = (this.getAttribute('variant') || this.getAttribute('data-variant') || this.className.match(/vitamin-button--variant-([a-z-]+)/)?.[1] || 'primary')
        .toLowerCase().replaceAll(' ', '-');
      variant = variantAliases[variant] || variant;
      const size = (this.getAttribute('size') || this.getAttribute('data-size') || this.className.match(/vitamin-button--size-([a-z]+)/)?.[1] || 'l').toLowerCase();
      const shape = this.hasAttribute('round') ? 'rounded' : (this.getAttribute('shape') || this.getAttribute('data-shape') || this.className.match(/vitamin-button--shape-([a-z]+)/)?.[1] || 'squared').toLowerCase();
      if (!variants.includes(variant) || !sizes.includes(size) || !['squared', 'rounded'].includes(shape)) {
        throw new RangeError(`Invalid button variant, size or shape: ${variant}, ${size}, ${shape}`);
      }
      const button = document.createElement('button');
      button.type = this.getAttribute('type') || 'button';
      button.className = `vitamin-button vitamin-button--variant-${variants.includes(variant) ? variant : 'primary'} vitamin-button--size-${sizes.includes(size) ? size : 'l'} vitamin-button--shape-${shape === 'rounded' ? 'rounded' : 'squared'}`;
      if (this.hasAttribute('disabled')) button.disabled = true;
      for (const name of ['aria-label', 'name', 'value', 'data-variant', 'data-size', 'data-shape']) {
        if (this.hasAttribute(name)) button.setAttribute(name, this.getAttribute(name));
      }
      const widthMode = this.getAttribute('width-fix-mode') || 'contentFix';
      if (!['contentFix', 'widthFix'].includes(widthMode)) throw new RangeError(`Invalid button width-fix-mode: ${widthMode}`);
      if (widthMode === 'widthFix') { button.style.width = '100%'; button.style.paddingInline = '0'; }
      if (this.hasAttribute('custom-style')) button.style.cssText += `;${this.getAttribute('custom-style')}`;

      const label = document.createElement('span');
      label.className = 'vitamin-button__label';
      label.textContent = this.getAttribute('text') ?? this.getAttribute('label') ?? '';
      if (this.hasAttribute('font-size')) label.style.fontSize = this.getAttribute('font-size');
      const fontIcon = (name, className) => {
        if (!customElements.get('vitamin-icon')) console.warn('vitamin-button: named icons require icon.js and icon.css');
        const icon = document.createElement('vitamin-icon');
        icon.className = className;
        icon.setAttribute('name', name);
        icon.setAttribute('size', ['l', 'm'].includes(size) ? 'size20' : 'size16');
        return icon;
      };

      const starts = content.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'start-icon');
      const ends = content.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'end-icon');
      const labels = content.filter((node) => !(starts.includes(node) || ends.includes(node)));
      const leadingImages = labels.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.matches('img.vitamin-button__start-icon'));
      const trailingImages = labels.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.matches('img.vitamin-button__end-icon'));
      const existingLabel = labels.find((node) => node.nodeType === Node.ELEMENT_NODE && node.matches('.vitamin-button__label'));
      const labelSlot = labels.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'label');
      if (starts.length || leadingImages.length) {
        const slotImage = starts[0]?.nodeType === Node.ELEMENT_NODE && starts[0].matches('img') ? starts[0] : null;
        const image = slotImage || leadingImages[0];
        if (starts.length && !slotImage) {
          starts[0].classList.add('vitamin-button__start-icon');
          button.append(starts[0]);
        } else {
          image.classList.add('vitamin-button__start-icon');
          button.append(image);
        }
      }
      const labelContent = labels.filter((node) => !leadingImages.includes(node) && !trailingImages.includes(node));
      if (this.hasAttribute('is-hide-slot')) {
        if (this.hasAttribute('text') || this.hasAttribute('label')) button.append(label);
      } else if (existingLabel) {
        if (this.hasAttribute('text') || this.hasAttribute('label')) existingLabel.textContent = label.textContent;
        button.append(existingLabel);
      } else if ((this.hasAttribute('text') || this.hasAttribute('label')) && !labelSlot.length) {
        button.append(label);
      } else if (labelContent.length) {
        label.replaceChildren(...labelContent);
        button.append(label);
      } else if (!content.length || !leadingImages.length && !trailingImages.length) {
        button.append(label);
      }
      if (ends.length || trailingImages.length) {
        const slotImage = ends[0]?.nodeType === Node.ELEMENT_NODE && ends[0].matches('img') ? ends[0] : null;
        const image = slotImage || trailingImages[0];
        if (ends.length && !slotImage) {
          ends[0].classList.add('vitamin-button__end-icon');
          button.append(ends[0]);
        } else {
          image.classList.add('vitamin-button__end-icon');
          button.append(image);
        }
      }
      const prefix = this.getAttribute('icon-prefix') ?? this.getAttribute('icon-start');
      const suffix = this.getAttribute('icon-suffix') ?? this.getAttribute('icon-end');
      if (!starts.length && !leadingImages.length && prefix) {
        button.prepend(fontIcon(prefix, 'vitamin-button__start-icon'));
      }
      if (!ends.length && !trailingImages.length && suffix) {
        button.append(fontIcon(suffix, 'vitamin-button__end-icon'));
      }
      this._content = content;
      this._button = button;
      this.replaceChildren(button);
      if (restoreFocus && !button.disabled) button.focus({ preventScroll: true });
    }

    get text() { return this.getAttribute('text') || ''; }
    set text(value) { this.setAttribute('text', value); }
    get round() { return this.hasAttribute('round'); }
    set round(value) { this.toggleAttribute('round', Boolean(value)); }
    get isHideSlot() { return this.hasAttribute('is-hide-slot'); }
    set isHideSlot(value) { this.toggleAttribute('is-hide-slot', Boolean(value)); }
    get iconPrefix() { return this.getAttribute('icon-prefix') || ''; }
    set iconPrefix(value) { this.setAttribute('icon-prefix', value); }
    get iconSuffix() { return this.getAttribute('icon-suffix') || ''; }
    set iconSuffix(value) { this.setAttribute('icon-suffix', value); }
    get widthFixMode() { return this.getAttribute('width-fix-mode') || 'contentFix'; }
    set widthFixMode(value) { this.setAttribute('width-fix-mode', value); }
    get customStyle() { return this.getAttribute('custom-style') || ''; }
    set customStyle(value) { this.setAttribute('custom-style', value); }
    get fontSize() { return this.getAttribute('font-size') || ''; }
    set fontSize(value) { this.setAttribute('font-size', value); }
    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }
    get variant() { return this.getAttribute('variant') || 'primary'; }
    set variant(value) { this.setAttribute('variant', value); }
    get size() { return this.getAttribute('size') || 'l'; }
    set size(value) { this.setAttribute('size', value); }
  }

  if (!customElements.get('vitamin-button')) customElements.define('vitamin-button', VitaminButton);
})();
