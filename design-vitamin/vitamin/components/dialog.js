(() => {
  const defaults = {
    title: '', content: '', showCancel: true, cancelText: '取消',
    cancelColor: '#000000', confirmText: '确定', confirmColor: '#576B95',
    editable: false, placeholderText: '',
    success: undefined, fail: undefined, complete: undefined,
  };
  const callbacks = ['success', 'fail', 'complete'];
  let nextId = 0;

  class VitaminDialog extends HTMLElement {
    connectedCallback() {
      if (this._dialog) return;
      const dialog = document.createElement('dialog');
      dialog.className = 'vitamin-dialog';
      dialog.innerHTML = `
        <div class="vitamin-dialog__body">
          <h2 class="vitamin-dialog__title"></h2>
          <p class="vitamin-dialog__content"></p>
          <div class="vitamin-dialog__field"><vitamin-input label="输入内容"></vitamin-input></div>
        </div>
        <footer class="vitamin-dialog__actions">
          <vitamin-button variant="text-black" size="l" shape="squared" width-fix-mode="widthFix"></vitamin-button>
          <vitamin-button variant="text-blue" size="l" shape="squared" width-fix-mode="widthFix"></vitamin-button>
        </footer>`;
      const title = dialog.querySelector('h2');
      const content = dialog.querySelector('p');
      const field = dialog.querySelector('vitamin-input');
      const [cancel, confirm] = dialog.querySelectorAll('vitamin-button');
      const id = `vitamin-dialog-${++nextId}`;
      title.id = `${id}-title`;
      content.id = `${id}-content`;
      cancel.addEventListener('click', () => this._choose(false));
      confirm.addEventListener('click', () => this._choose(true));
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        this._choose(false);
      });
      dialog.addEventListener('close', () => {
        if (!dialog.open && this._pending) this._choose(false);
      });
      dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'Tab') return;
        const first = field.parentElement.hidden ? (cancel.hidden ? confirm : cancel).querySelector('button') : field.querySelector('input');
        const last = confirm.querySelector('button');
        if (event.target === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      });
      this._dialog = dialog;
      this._parts = { title, content, field, cancel, confirm };
      this.append(dialog);
    }

    disconnectedCallback() {
      if (this._pending) this._finish('fail', { errMsg: 'showModal:fail dialog disconnected' });
    }

    showModal(options = {}) {
      const handlers = Object.fromEntries(callbacks.filter((name) => typeof options?.[name] === 'function').map((name) => [name, options[name]]));
      if (Object.keys(handlers).length) {
        this._open(options, (kind, result) => queueMicrotask(() => {
          try {
            handlers[kind]?.(result);
          } finally {
            handlers.complete?.(result);
          }
        }));
        return;
      }
      return new Promise((resolve, reject) => {
        this._open(options, (kind, result) => (kind === 'success' ? resolve(result) : reject(result)));
      });
    }

    _open(options, settle) {
      const fail = (message) => settle('fail', { errMsg: `showModal:fail ${message}` });
      if (!options || typeof options !== 'object' || Array.isArray(options)) return fail('expected an options object');
      if (!this.isConnected || typeof this._dialog?.showModal !== 'function') return fail('native dialog unavailable');
      if (this._pending || this._dialog.open) return fail('dialog is already open');
      if (!['vitamin-button', 'vitamin-input'].every((name) => customElements.get(name))) {
        return fail('load button.js and input.js before opening the dialog');
      }
      const config = { ...defaults };
      for (const [name, fallback] of Object.entries(defaults)) {
        const value = options[name];
        if (value === undefined) continue;
        if (typeof value !== (callbacks.includes(name) ? 'function' : typeof fallback)) return fail(`invalid ${name}`);
        config[name] = value;
      }
      for (const name of ['cancelText', 'confirmText']) {
        if ([...config[name]].length > 4) return fail(`${name} exceeds 4 characters`);
      }
      for (const name of ['cancelColor', 'confirmColor']) {
        if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(config[name])) return fail(`invalid ${name}: expected a hex color`);
      }

      const { title, content, field, cancel, confirm } = this._parts;
      const body = title.parentElement;
      title.textContent = config.title;
      content.textContent = config.content;
      title.hidden = !config.title;
      content.hidden = !config.content;
      field.parentElement.hidden = !config.editable;
      body.hidden = title.hidden && content.hidden && !config.editable;
      field.setAttribute('placeholder', config.placeholderText);
      field.setAttribute('value', '');
      field.querySelector('input').value = '';
      cancel.hidden = !config.showCancel;
      cancel.setAttribute('label', config.cancelText);
      confirm.setAttribute('label', config.confirmText);
      cancel.setAttribute('aria-label', config.cancelText || defaults.cancelText);
      confirm.setAttribute('aria-label', config.confirmText || defaults.confirmText);
      cancel.setAttribute('custom-style', `color:${config.cancelColor}`);
      confirm.setAttribute('custom-style', `color:${config.confirmColor}`);

      const dialog = this._dialog;
      dialog.removeAttribute('aria-labelledby');
      dialog.removeAttribute('aria-describedby');
      dialog.removeAttribute('aria-label');
      if (config.title) dialog.setAttribute('aria-labelledby', title.id);
      else dialog.setAttribute('aria-label', '对话框');
      if (config.content) dialog.setAttribute('aria-describedby', content.id);
      this._pending = { settle, editable: config.editable };
      try {
        dialog.showModal();
      } catch (error) {
        this._finish('fail', { errMsg: `showModal:fail ${error.message}` });
      }
    }

    _choose(confirm) {
      if (!this._pending) return;
      const result = { errMsg: 'showModal:ok', confirm, cancel: !confirm };
      if (this._pending.editable) result.content = this._parts.field.querySelector('input').value;
      this._finish('success', result);
    }

    _finish(kind, result) {
      const { settle } = this._pending;
      this._pending = null;
      if (this._dialog.open) this._dialog.close();
      settle(kind, result);
    }
  }

  if (!customElements.get('vitamin-dialog')) customElements.define('vitamin-dialog', VitaminDialog);
})();
