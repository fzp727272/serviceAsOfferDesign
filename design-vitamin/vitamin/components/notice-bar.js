(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (path) => new URL(path, scriptUrl).href;

  class VitaminNoticeBar extends HTMLElement {
    static observedAttributes = ['text', 'label', 'icon', 'no-show-close', 'color', 'max-line'];

    connectedCallback() {
      if (!this._initialized) {
        this._initialized = true;
        this._mainNodes = Array.from(this.children).filter(node => node.getAttribute('slot') === 'main');
        this._suffixNodes = Array.from(this.children).filter(node => node.getAttribute('slot') === 'suffix');
      }
      this.style.display = 'contents';
      let notice = this.querySelector('.vitamin-notice');
      if (!notice) {
        notice = document.createElement('div');
        notice.className = 'vitamin-notice';
        notice.setAttribute('role', 'note');
        const content = document.createElement('div');
        content.className = 'vitamin-notice__content';
        const text = document.createElement('p');
        text.className = 'vitamin-notice__text';
        content.append(text);
        notice.append(content);
        this.append(notice);
      }
      let close = notice.querySelector('.vitamin-notice__close');
      if (!close || close.tagName !== 'BUTTON') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'vitamin-notice__close';
        button.setAttribute('aria-label', '关闭通知');
        const image = document.createElement('img');
        image.src = assetUrl('icons/notice-bar-close.svg');
        image.alt = '';
        button.append(image);
        if (close) close.replaceWith(button); else notice.append(button);
        close = button;
      }
      if (!this._closeHandler) {
        this._closeHandler = (event) => {
          event.stopPropagation();
          this.dispatchEvent(new CustomEvent('close', { bubbles: true }));
        };
        close.addEventListener('click', this._closeHandler);
      }
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected && this._initialized) this.update();
    }

    get icon() { return this.getAttribute('icon') ?? 'bell'; }
    set icon(value) { this.setAttribute('icon', value); }
    get showClose() { return !this.hasAttribute('no-show-close'); }
    set showClose(value) { this.toggleAttribute('no-show-close', !value); }
    get color() { return this.getAttribute('color') || 'brand'; }
    set color(value) { this.setAttribute('color', value); }
    get maxLine() { return Number(this.getAttribute('max-line') || 1); }
    set maxLine(value) { this.setAttribute('max-line', String(value)); }

    update() {
      const notice = this.querySelector('.vitamin-notice');
      if (!notice) return;
      if (!['brand', 'gray', 'warn'].includes(this.color)) throw new RangeError(`Invalid notice color: ${this.color}`);
      if (this.hasAttribute('color')) notice.dataset.color = this.color;
      else delete notice.dataset.color;
      if (!Number.isInteger(this.maxLine) || this.maxLine < 1) throw new RangeError('Notice max-line must be a positive integer');
      notice.setAttribute('aria-label', this.getAttribute('label') || '页面通知');
      const content = notice.querySelector('.vitamin-notice__content');
      const text = notice.querySelector('.vitamin-notice__text');
      if (this.hasAttribute('text')) text.textContent = this.getAttribute('text');
      else if (this._mainNodes.length) text.replaceChildren(...this._mainNodes);
      else text.textContent = '';
      text.style.webkitLineClamp = String(this.maxLine);
      notice.style.height = this.maxLine > 1 ? 'auto' : '';
      let suffix = notice.querySelector('.vitamin-notice__suffix');
      if (!suffix) {
        suffix = document.createElement('span');
        suffix.className = 'vitamin-notice__suffix';
        notice.insertBefore(suffix, notice.querySelector('.vitamin-notice__close'));
      }
      suffix.replaceChildren(...this._suffixNodes);
      let icon = content.querySelector('.vitamin-notice__bell');
      if (icon) icon.remove();
      if (this.icon) {
        if (this.icon === 'bell' && notice.dataset.color) {
          icon = document.createElement('span');
          icon.setAttribute('aria-hidden', 'true');
        } else if (this.icon === 'bell') {
          icon = document.createElement('img');
          icon.src = assetUrl('icons/notice-bar-bell.svg');
          icon.alt = '';
        } else {
          if (!customElements.get('vitamin-icon')) console.warn('vitamin-notice-bar: named icons require icon.js and icon.css');
          icon = document.createElement('vitamin-icon');
          icon.setAttribute('name', this.icon);
          icon.setAttribute('size', 'size20');
        }
        icon.className = 'vitamin-notice__bell';
        content.prepend(icon);
      }
      const close = notice.querySelector('.vitamin-notice__close');
      if (close) close.hidden = !this.showClose;
    }
  }

  if (!customElements.get('vitamin-notice-bar')) customElements.define('vitamin-notice-bar', VitaminNoticeBar);
})();
