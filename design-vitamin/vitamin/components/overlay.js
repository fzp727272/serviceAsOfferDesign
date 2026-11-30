(() => {
  let locks = 0;
  let previousOverflow = '';

  class VitaminOverlay extends HTMLElement {
    static observedAttributes = ['label', 'interactive', 'visible', 'z-index', 'position-mode',
      'no-catch-move', 'no-close-on-click-mask', 'custom-class', 'custom-style'];

    connectedCallback() {
      if (!this._initialized) {
        this._initialized = true;
        this._content = Array.from(this.childNodes);
      }
      this.style.display = 'contents';
      this.update();
    }

    disconnectedCallback() { this.unlock(); }

    attributeChangedCallback() {
      if (this.isConnected && this._initialized) this.update();
    }

    get visible() { return this.hasAttribute('visible'); }
    set visible(value) { this.toggleAttribute('visible', Boolean(value)); }
    get catchMove() { return !this.hasAttribute('no-catch-move'); }
    set catchMove(value) { this.toggleAttribute('no-catch-move', !value); }
    get closeOnClickMask() { return !this.hasAttribute('no-close-on-click-mask'); }
    set closeOnClickMask(value) { this.toggleAttribute('no-close-on-click-mask', !value); }
    get zIndex() { return this.getAttribute('z-index') ?? '1000'; }
    set zIndex(value) { this.setAttribute('z-index', String(value)); }
    get positionMode() { return this.getAttribute('position-mode') || 'fixed'; }
    set positionMode(value) { this.setAttribute('position-mode', value); }
    get customClass() { return this.getAttribute('custom-class') || ''; }
    set customClass(value) { this.setAttribute('custom-class', value); }
    get customStyle() { return this.getAttribute('custom-style') || ''; }
    set customStyle(value) { this.setAttribute('custom-style', value); }

    activate() {
      if (!this.hasAttribute('interactive')) this.setAttribute('interactive', '');
    }

    show() {
      this.activate();
      this.visible = true;
      this.dispatchEvent(new CustomEvent('show', { bubbles: true }));
    }

    hide() {
      this.activate();
      this.visible = false;
      this.dispatchEvent(new CustomEvent('hide', { bubbles: true }));
    }

    toggle() {
      const visible = !this.visible;
      if (visible) this.show(); else this.hide();
      this.dispatchEvent(new CustomEvent('toggle', { bubbles: true, detail: { visible } }));
    }

    unlock() {
      if (!this._locked) return;
      this._locked = false;
      locks -= 1;
      if (!locks) document.body.style.overflow = previousOverflow;
    }

    update() {
      const active = this.hasAttribute('interactive') || this.hasAttribute('visible') || this._runtime;
      if (!active) {
        const overlay = this.querySelector('.vitamin-overlay');
        if (overlay) overlay.setAttribute('aria-label', this.getAttribute('label') || '半透明遮罩');
        return;
      }
      if (!this._runtime) {
        this._runtime = true;
        this._mask = document.createElement('div');
        this._contentElement = document.createElement('div');
        this._contentElement.className = 'vitamin-overlay__content';
        this._contentElement.append(...this._content);
        this._mask.append(this._contentElement);
        this._mask.addEventListener('click', (event) => {
          event.stopPropagation();
          if (event.target !== this._mask) return;
          this.dispatchEvent(new CustomEvent('click', { bubbles: true }));
          if (this.closeOnClickMask) this.hide();
        });
        this.replaceChildren(this._mask);
      }
      const position = this.positionMode;
      if (!['fixed', 'absolute'].includes(position)) throw new RangeError(`Invalid overlay position: ${position}`);
      const zIndex = Number(this.zIndex);
      if (!Number.isInteger(zIndex)) throw new TypeError('Overlay z-index must be an integer');
      this._mask.className = 'vitamin-overlay vitamin-overlay--interactive';
      if (this.customClass) this._mask.classList.add(...this.customClass.split(/\s+/).filter(Boolean));
      this._mask.style.cssText = `z-index: ${zIndex}; position: ${position}; ${this.customStyle}`;
      this._mask.setAttribute('aria-label', this.getAttribute('label') || '半透明遮罩');
      this._mask.hidden = !this.visible;
      if (this.visible && this.catchMove && !this._locked) {
        if (!locks) { previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; }
        locks += 1;
        this._locked = true;
      } else if (!this.visible || !this.catchMove) this.unlock();
    }
  }

  if (!customElements.get('vitamin-overlay')) customElements.define('vitamin-overlay', VitaminOverlay);
})();
