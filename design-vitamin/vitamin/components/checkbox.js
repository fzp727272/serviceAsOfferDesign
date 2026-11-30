(() => {
  class VitaminCheckbox extends HTMLElement {
    static observedAttributes = ['size', 'text', 'checked', 'disabled', 'indeterminate', 'name', 'value', 'layout', 'theme', 'type'];

    connectedCallback() {
      if (!this._initialized) {
        this._content = Array.from(this.childNodes);
        this._input = this._content.find((node) => node.nodeType === Node.ELEMENT_NODE && node.matches('input[type="checkbox"]'));
        this._labelText = this._content.find((node) => node.nodeType === Node.ELEMENT_NODE && node.classList.contains('vitamin-checkbox__label'));
        this._initialized = true;
      }
      this.render();
      this.closest('vitamin-checkbox-group')?.syncMembers?.();
    }

    attributeChangedCallback(name, _oldValue, newValue) {
      if (!this._initialized) return;
      const stateProperties = { checked: 'checked', disabled: 'disabled', indeterminate: 'indeterminate' };
      if (stateProperties[name] && this._input) {
        this._input[stateProperties[name]] = newValue !== null;
        this.closest('vitamin-checkbox-group')?.updateLimit();
        return;
      }
      this.render();
      this.closest('vitamin-checkbox-group')?.updateLimit();
    }

    render() {
      const restoreFocus = this._input && document.activeElement === this._input;
      this.style.display = 'contents';
      const label = document.createElement('label');
      const size = this.getAttribute('size') || (this.classList.contains('vitamin-checkbox--14') ? '14' : 'l');
      const layout = this.getAttribute('layout') || 'horizontal';
      const theme = this.getAttribute('theme') || 'default';
      const type = this.getAttribute('type') || 'checkbox';
      if (!['horizontal', 'vertical'].includes(layout) || !['default', 'surface', 'line', 'displayBlue', 'displayGray'].includes(theme) ||
          !['12', '14', 'l', 'm', 's'].includes(size) || !['checkbox', 'checkAll'].includes(type)) {
        throw new TypeError('Invalid checkbox layout, theme, size or type');
      }
      label.className = `vitamin-checkbox${size === '14' ? ' vitamin-checkbox--14' : ''}`;
      label.dataset.layout = layout;
      label.dataset.theme = theme;
      label.dataset.size = size;
      label.dataset.type = type;
      const input = this._input || document.createElement('input');
      if (!this._changeListenerAttached) {
        input.addEventListener('change', (event) => {
          event.stopPropagation();
          this.dispatchEvent(new CustomEvent('change', {
            bubbles: true, detail: { value: input.value, isChecked: input.checked },
          }));
        });
        this._changeListenerAttached = true;
      }
      input.className = 'vitamin-checkbox__control';
      input.type = 'checkbox';
      for (const name of ['name', 'value']) {
        if (this.hasAttribute(name)) input.setAttribute(name, this.getAttribute(name));
        else if (name === 'value') input.value = '';
        else input.removeAttribute(name);
      }
      if (!this._label) {
        if (this.hasAttribute('checked')) input.checked = true;
        if (this.hasAttribute('disabled')) input.disabled = true;
        if (this.hasAttribute('indeterminate') || input.getAttribute('data-indeterminate') === 'true') input.indeterminate = true;
      }
      const text = this.getAttribute('text');
      const labelSlot = this._content?.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === 'label') || [];
      const textNode = this._labelText || document.createElement('span');
      textNode.className = 'vitamin-checkbox__label';
      if (text !== null) textNode.textContent = text;
      else if (labelSlot.length) textNode.replaceChildren(...labelSlot);
      else if (!this._labelText && this._content) textNode.textContent = this._content
        .filter((node) => node.nodeType === Node.TEXT_NODE && !labelSlot.includes(node))
        .map((node) => node.textContent).join('').trim();
      label.append(input, textNode);
      this._input = input;
      this._labelText = textNode;
      this._label = label;
      this.replaceChildren(label);
      if (restoreFocus && !input.disabled) input.focus({ preventScroll: true });
    }
  }

  for (const [property, fallback] of Object.entries({
    size: 'l', value: '', name: '', layout: 'horizontal', theme: 'default', type: 'checkbox', text: '',
  })) {
    Object.defineProperty(VitaminCheckbox.prototype, property, {
      get() { return this.getAttribute(property) ?? fallback; },
      set(value) { this.setAttribute(property, value); },
    });
  }
  for (const property of ['checked', 'disabled', 'indeterminate']) {
    Object.defineProperty(VitaminCheckbox.prototype, property, {
      get() { return this.hasAttribute(property); },
      set(value) { this.toggleAttribute(property, Boolean(value)); },
    });
  }
  if (!customElements.get('vitamin-checkbox')) customElements.define('vitamin-checkbox', VitaminCheckbox);
})();
