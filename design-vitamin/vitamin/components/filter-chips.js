(() => {
  class VitaminFilterChips extends HTMLElement {
    static observedAttributes = ['data-type', 'data-status', 'data-show-arrow', 'data-show-num', 'text', 'count', 'interactive', 'disabled', 'aria-label'];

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
      const type = this.getAttribute('data-type') || 'transparent';
      const status = this.getAttribute('data-status') || 'default';
      const showArrow = this.getAttribute('data-show-arrow') || 'false';
      const showNum = this.getAttribute('data-show-num') || 'false';
      const interactive = this.hasAttribute('interactive');
      const tag = interactive ? 'button' : 'span';
      const chip = this._chip?.localName === tag ? this._chip : document.createElement(tag);
      if (interactive) {
        chip.type = 'button';
        chip.disabled = this.hasAttribute('disabled');
        chip.setAttribute('aria-pressed', String(status === 'checked'));
        chip.onclick = () => {
          if (chip.disabled) return;
          const next = chip.dataset.status === 'checked' ? 'default' : 'checked';
          this.setAttribute('data-status', next);
          this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { status: next } }));
        };
      }
      chip.className = 'vitamin-filter-chips';
      chip.dataset.type = type;
      chip.dataset.status = status;
      chip.dataset.showArrow = showArrow;
      chip.dataset.showNum = showNum;
      if (this.hasAttribute('aria-label')) chip.setAttribute('aria-label', this.getAttribute('aria-label'));
      else chip.removeAttribute('aria-label');

      let label = document.createElement('span');
      label.className = 'vitamin-filter-chips__label';
      label.textContent = this.getAttribute('text') || '筛选';
      let count = document.createElement('span');
      count.className = 'vitamin-filter-chips__count';
      count.textContent = `(${this.getAttribute('count') || '3'})`;
      const icon = document.createElement('span');
      icon.className = 'vitamin-filter-chips__icon';
      icon.setAttribute('aria-hidden', 'true');
      const oldLabel = this._children?.find((node) => node.nodeType === Node.ELEMENT_NODE && node.classList.contains('vitamin-filter-chips__label'));
      const oldCount = this._children?.find((node) => node.nodeType === Node.ELEMENT_NODE && node.classList.contains('vitamin-filter-chips__count'));
      const oldIcon = this._children?.find((node) => node.nodeType === Node.ELEMENT_NODE && node.classList.contains('vitamin-filter-chips__icon'));
      const labelSlot = this._children?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'label') || [];
      const countSlot = this._children?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'count') || [];
      const iconSlot = this._children?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'icon') || [];
      if (this.hasAttribute('text')) label.textContent = this.getAttribute('text');
      else if (labelSlot.length) label.replaceChildren(...labelSlot);
      else if (oldLabel) label = oldLabel;
      if (this.hasAttribute('count')) count.textContent = `(${this.getAttribute('count')})`;
      else if (countSlot.length) count.replaceChildren(...countSlot);
      else if (oldCount) count = oldCount;
      if (iconSlot.length) {
        icon.classList.add('vitamin-filter-chips__icon--custom');
        icon.replaceChildren(...iconSlot);
      }
      else if (oldIcon) icon.className = oldIcon.className;
      chip.replaceChildren(label, ...(showNum === 'true' ? [count] : []), icon);

      this._chip = chip;
      if (chip.parentNode !== this) this.replaceChildren(chip);
    }
  }

  if (!customElements.get('vitamin-filter-chips')) customElements.define('vitamin-filter-chips', VitaminFilterChips);
})();
