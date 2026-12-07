(() => {
  const scriptURL = document.currentScript.src;
  const asset = (name) => new URL(`icons/input-${name}-24.svg`, scriptURL).href;
  let nextInputId = 0;
  class VitaminInput extends HTMLElement {
    static observedAttributes = ['label', 'placeholder', 'required', 'disabled', 'readonly', 'error-text', 'clearable', 'value', 'input-id', 'source-layout', 'suffix-icon'];

    get value() { return this.querySelector('.vitamin-input-row input')?.value ?? this.getAttribute('value') ?? ''; }
    set value(text) { this.setAttribute('value', text); }

    connectedCallback() {
      if (!this.querySelector('.vitamin-input-row')) {
        const wrapper = document.createElement('div');
        wrapper.className = 'vitamin-input-demo';
        const row = document.createElement('div');
        row.className = 'vitamin-input-row';
        const label = document.createElement('label');
        const mark = document.createElement('span');
        mark.className = 'vitamin-input-row__required';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '*';
        label.append(mark);
        const input = document.createElement('input');
        input.type = 'text';
        do {
          input.id = `vitamin-input-${++nextInputId}`;
        } while (document.getElementById(input.id));
        row.append(label, input);
        wrapper.append(row);
        this.append(wrapper);
      }
      const input = this.querySelector('.vitamin-input-row input');
      if (input && this.initialInputId === undefined) {
        this.initialInputId = input.id;
        this.initialInputValue = input.defaultValue;
      }
      this.style.display = 'contents';
      this.addEventListener('input', this.updateClear);
      this.update(this._connectedOnce ? 'connect' : undefined);
      this._connectedOnce = true;
    }

    attributeChangedCallback(name) {
      if (this.isConnected) this.update(name);
    }

    updateClear() {
      const button = this.querySelector('.vitamin-input-clear');
      if (button) button.hidden = !this.hasAttribute('clearable') || !this.value ||
        this.hasAttribute('disabled') || this.hasAttribute('readonly');
    }

    update(changedAttribute) {
      const label = this.querySelector('.vitamin-input-row label');
      const input = this.querySelector('.vitamin-input-row input');
      if (!label || !input) return;
      const row = input.closest('.vitamin-input-row');
      const suffix = this.getAttribute('suffix-icon');
      if (suffix !== null && !['info', 'lock'].includes(suffix)) {
        throw new TypeError(`Invalid input suffix-icon: ${suffix}`);
      }

      input.id = this.getAttribute('input-id') ?? this.initialInputId ?? input.id;
      label.htmlFor = input.id;

      let labelText = Array.from(label.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      if (!labelText) {
        labelText = document.createTextNode('');
        label.insertBefore(labelText, label.firstChild);
      }
      labelText.textContent = this.getAttribute('label') ?? '标题文字';

      const required = this.hasAttribute('required');
      input.required = required;
      input.setAttribute('aria-required', String(required));
      const requiredMark = label.querySelector('.vitamin-input-row__required');
      if (requiredMark) requiredMark.hidden = !required;

      input.placeholder = this.getAttribute('placeholder') ?? '请输入';
      input.disabled = this.hasAttribute('disabled');
      input.readOnly = this.hasAttribute('readonly');
      const message = this.getAttribute('error-text') || '';
      let error = this.querySelector('.vitamin-input-error');
      if (!error && message) {
        error = document.createElement('p');
        error.className = 'vitamin-input-error';
        do { error.id = `vitamin-input-error-${++nextInputId}`; } while (document.getElementById(error.id));
        row.after(error);
      }
      if (error) {
        if (this.hasAttribute('source-layout')) row.append(error);
        else if (changedAttribute === 'source-layout' && error.parentElement === row) row.after(error);
        error.hidden = !message;
        error.textContent = message;
        if (message) {
          input.setAttribute('aria-invalid', 'true');
          input.setAttribute('aria-errormessage', error.id);
        } else {
          input.removeAttribute('aria-invalid');
          input.removeAttribute('aria-errormessage');
        }
        input.setCustomValidity(message);
      }
      if ((!changedAttribute || changedAttribute === 'value') && this.hasAttribute('value')) input.value = this.getAttribute('value');
      else if (changedAttribute === 'value') input.value = this.initialInputValue ?? input.defaultValue;
      if (this.hasAttribute('clearable') && !this.querySelector('.vitamin-input-clear')) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'vitamin-input-clear';
        button.textContent = '清除';
        button.addEventListener('click', () => {
          if (button.hidden || input.disabled || input.readOnly || !input.value) return;
          input.value = '';
          input.focus();
          input.dispatchEvent(new Event('input', { bubbles: true }));
        });
        input.after(button);
      }
      const button = this.querySelector('.vitamin-input-clear');
      if (button) {
        if (this.hasAttribute('source-layout')) {
          if (!button.querySelector('img')) {
            const icon = document.createElement('img');
            icon.src = asset('delete');
            icon.alt = '';
            button.replaceChildren(icon);
          }
          button.setAttribute('aria-label', '清除');
        } else {
          if (button.querySelector('img')) button.textContent = '清除';
          button.removeAttribute('aria-label');
        }
      }
      let suffixImage = this.querySelector('.vitamin-input-row__suffix');
      if (suffix) {
        if (!suffixImage) {
          suffixImage = document.createElement('img');
          suffixImage.className = 'vitamin-input-row__suffix';
          suffixImage.alt = '';
          input.closest('.vitamin-input-row').append(suffixImage);
        }
        suffixImage.src = asset(suffix);
        suffixImage.dataset.icon = suffix;
      } else if (suffixImage) suffixImage.remove();
      this.updateClear();
    }
  }

  if (!customElements.get('vitamin-input')) customElements.define('vitamin-input', VitaminInput);
})();
