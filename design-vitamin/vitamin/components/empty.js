(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (name) => new URL(`./icons/${name}.svg`, scriptUrl).href;
  const miniIcons = new Set('order cart giftcard coupon exchange bill stores delivery collection evaluation 404'.split(' '));

  class VitaminEmpty extends HTMLElement {
    static observedAttributes = ['text', 'button-text', 'button-label', 'show-button', 'top', 'side', 'icon', 'aria-label'];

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
      const restoreButtonFocus = this._empty?.querySelector('.vitamin-empty__button') === document.activeElement;
      this.style.display = 'contents';
      const section = document.createElement('section');
      section.className = 'vitamin-empty';
      section.setAttribute('aria-label', this.getAttribute('aria-label') || '空状态');
      const cssLength = (name, fallback) => {
        const value = this.getAttribute(name) || fallback;
        const rpx = value.match(/^(-?\d+(?:\.\d+)?)rpx$/);
        const result = rpx ? `${Number(rpx[1]) / 7.5}vw` : value;
        if (!CSS.supports('padding', result)) throw new TypeError(`Invalid empty ${name}: ${value}`);
        return result;
      };
      section.style.paddingTop = cssLength('top', '10vh');
      section.style.paddingInline = cssLength('side', '120rpx');
      const content = document.createElement('div');
      content.className = 'vitamin-empty__content';
      const illustration = document.createElement('div');
      illustration.className = 'vitamin-empty__illustration';
      illustration.setAttribute('role', 'img');
      illustration.setAttribute('aria-label', '空状态插画');
      const icon = this.getAttribute('icon') ?? 'general';
      if (icon === 'general') {
        const character = document.createElement('div');
        character.className = 'vitamin-empty__character';
        for (let index = 1; index <= 35; index += 1) {
          const number = String(index).padStart(2, '0');
          const image = document.createElement('img');
          image.className = `vitamin-empty__layer vitamin-empty__layer--${number}`;
          image.src = assetUrl(`empty-general-${number}`);
          image.alt = '';
          character.append(image);
        }
        illustration.append(character);
      } else {
        if (!miniIcons.has(icon) && !/^(https?:|data:image\/|\/|\.\/|\.\.\/)/i.test(icon) && !/^[\w-][\w./%-]*\.(?:png|jpe?g|gif|webp|svg)(?:[?#].*)?$/i.test(icon)) {
          throw new RangeError(`Empty illustration is not available locally: ${icon}`);
        }
        const image = document.createElement('img');
        image.className = 'vitamin-empty__image';
        image.src = miniIcons.has(icon) ? new URL(`icons/empty-${icon}.png`, scriptUrl).href : icon;
        image.alt = '';
        illustration.append(image);
      }

      const text = document.createElement('p');
      text.className = 'vitamin-empty__text';
      text.textContent = this.getAttribute('text') ?? '';
      const textSlot = this._content?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'text') || [];
      if (textSlot.length) text.replaceChildren(...textSlot);
      text.hidden = !textSlot.length && !text.textContent;
      content.append(illustration, text);
      section.append(content);

      const buttonText = this.getAttribute('button-text') ?? this.getAttribute('button-label') ?? '';
      const actionSlot = this._content?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'action') || [];
      const showButton = this.hasAttribute('show-button')
        ? this.getAttribute('show-button') !== 'false'
        : Boolean(buttonText || actionSlot.length);
      if (showButton) {
        const button = document.createElement('button');
        button.className = 'vitamin-empty__button';
        button.type = 'button';
        button.textContent = buttonText;
        if (actionSlot.length) button.replaceChildren(...actionSlot);
        button.addEventListener('click', () => this.dispatchEvent(new CustomEvent('buttonClick', { bubbles: true })));
        section.append(button);
      }

      this._empty = section;
      this.replaceChildren(section);
      if (restoreButtonFocus) section.querySelector('.vitamin-empty__button')?.focus();
    }

    get text() { return this.getAttribute('text') || ''; }
    set text(value) { this.setAttribute('text', value); }
    get buttonText() { return this.getAttribute('button-text') || ''; }
    set buttonText(value) { this.setAttribute('button-text', value); }
    get icon() { return this.getAttribute('icon') ?? 'general'; }
    set icon(value) { this.setAttribute('icon', value); }
    get top() { return this.getAttribute('top') || '10vh'; }
    set top(value) { this.setAttribute('top', value); }
    get side() { return this.getAttribute('side') || '120rpx'; }
    set side(value) { this.setAttribute('side', value); }
  }

  if (!customElements.get('vitamin-empty')) customElements.define('vitamin-empty', VitaminEmpty);
})();
