(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (name) => new URL(`./icons/${name}`, scriptUrl).href;
  const types = ['basic-level-1', 'basic-level-2', 'two-lines-address', 'two-lines-basic', 'switch', 'cell0'];
  const validateTags = (tags) => {
    if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string')) {
      throw new TypeError('List tags must be an array of strings');
    }
    return tags;
  };

  class VitaminList extends HTMLElement {
    static observedAttributes = [
      'title', 'sub-text', 'perfix-icon', 'suffix-icon', 'note', 'show-chevron', 'aria-label',
      'type', 'underline', 'secondary-title', 'description', 'subtitle', 'tags', 'tag-1', 'tag-2',
      'show-title-note', 'show-note', 'photo-src', 'photo-alt', 'switch-checked', 'switch-disabled',
    ];

    connectedCallback() {
      if (!this._initialized) {
        this._content = Array.from(this.childNodes);
        this._initialized = true;
      }
      this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (oldValue === newValue || !this._initialized) return;
      if (name === 'switch-checked') this._switchValue = newValue !== 'false';
      this.render();
    }

    get tags() {
      return this.hasAttribute('tags') ? validateTags(JSON.parse(this.getAttribute('tags'))) : null;
    }

    set tags(value) {
      this.setAttribute('tags', JSON.stringify(validateTags(value)));
    }

    render() {
      const active = this.contains(document.activeElement) ? document.activeElement : null;
      const switchFocused = active?.closest('vitamin-switch');
      const type = (this.getAttribute('type') || 'basic-level-1').toLowerCase();
      const underline = (this.getAttribute('underline') || 'dark').toLowerCase();
      if (!types.includes(type) || !['light', 'dark', 'none'].includes(underline)) {
        throw new RangeError(`Unsupported list type or underline: ${type}, ${underline}`);
      }
      const slot = (name) => this._content.filter((node) =>
        node.nodeType === Node.ELEMENT_NODE && node.getAttribute('slot') === name);
      const text = (className, value, slotName) => {
        const element = document.createElement('span');
        element.className = className;
        const nodes = slotName ? slot(slotName) : [];
        if (nodes.length) element.append(...nodes);
        else element.textContent = value;
        return element;
      };
      const image = (name, className) => {
        const element = document.createElement('img');
        element.className = className;
        element.src = assetUrl(name);
        element.alt = '';
        return element;
      };
      const namedIcon = (name, size, className) => {
        if (!customElements.get('vitamin-icon')) console.warn('vitamin-list: named icons require icon.js and icon.css');
        const element = document.createElement('vitamin-icon');
        element.setAttribute('name', name);
        element.setAttribute('size', size);
        element.className = className;
        return element;
      };
      const suffix = (defaultName, size = 'size16') => {
        const nodes = slot('suffix-icon');
        if (nodes.length) return nodes;
        const name = this.getAttribute('suffix-icon') ?? defaultName;
        if (!name || (name === 'chevron-right' && this.getAttribute('show-chevron') === 'false')) return [];
        if (name === 'chevron-right') {
          return [image(size === 'size20' ? 'list-chevron-20.svg' : 'cell-chevron.svg', 'vitamin-cell__chevron')];
        }
        if (name === 'edit' && size === 'size20') return [image('list-edit.svg', 'vitamin-cell__chevron')];
        return [namedIcon(name, size, 'vitamin-cell__chevron')];
      };

      this.style.display = 'contents';
      const cell = document.createElement('div');
      cell.className = `vitamin-cell vitamin-cell--${type} vitamin-cell--underline-${underline}`;
      const label = this.getAttribute('aria-label');
      if (label) cell.setAttribute('aria-label', label);

      if (type === 'cell0') {
        cell.append(text('vitamin-cell__title', this.getAttribute('title') ?? 'List 1', 'title'));
        const photo = slot('photo');
        if (photo.length) cell.append(...photo);
        else if (this.getAttribute('photo-src')) {
          const frame = document.createElement('span');
          frame.className = 'vitamin-cell__photo';
          const img = document.createElement('img');
          img.src = this.getAttribute('photo-src');
          img.alt = this.getAttribute('photo-alt') || '';
          const overlay = img.cloneNode();
          overlay.alt = '';
          overlay.className = 'vitamin-cell__photo-overlay';
          frame.append(img, overlay);
          cell.append(frame);
        }
      } else {
        const content = document.createElement('span');
        content.className = 'vitamin-cell__content';
        const titleRow = document.createElement('span');
        titleRow.className = 'vitamin-cell__title-row';
        const titleValue = type === 'basic-level-2'
          ? this.getAttribute('secondary-title') ?? this.getAttribute('title') ?? 'List 1'
          : this.getAttribute('title') ?? 'List 1';
        if (type === 'basic-level-1') {
          const prefix = slot('prefix-icon');
          const prefixName = this.getAttribute('perfix-icon') || '';
          if (prefix.length) titleRow.append(...prefix);
          else if (prefixName === 'attention') titleRow.append(image('list-attention.svg', 'vitamin-cell__prefix'));
          else if (prefixName) titleRow.append(namedIcon(prefixName, 'size20', 'vitamin-cell__prefix'));
        }
        titleRow.append(text('vitamin-cell__title', titleValue, 'title'));
        if (type === 'basic-level-1' && this.hasAttribute('show-title-note')) {
          titleRow.append(...(slot('title-note').length ? slot('title-note') : [image('list-title-note.svg', 'vitamin-cell__prefix')]));
        }
        if (type === 'two-lines-address') {
          if (this.hasAttribute('subtitle')) titleRow.append(text('vitamin-cell__subtitle', this.getAttribute('subtitle')));
          const tags = this.tags;
          const count = Math.max(2, tags?.length || 0);
          for (let index = 0; index < count; index++) {
            const name = `tag-${index + 1}`;
            const nodes = slot(name);
            if (nodes.length) titleRow.append(...nodes);
            else {
              const label = tags ? tags[index] : this.getAttribute(name);
              if (label === undefined || label === null) continue;
              if (!customElements.get('vitamin-sticker')) console.warn('vitamin-list: tags require sticker.js and sticker.css');
              const sticker = document.createElement('vitamin-sticker');
              sticker.setAttribute('type', 'regular');
              sticker.setAttribute('color', 'blue');
              sticker.setAttribute('size', 'large');
              sticker.setAttribute('text', label);
              titleRow.append(sticker);
            }
          }
        }
        content.append(titleRow);
        if (type === 'two-lines-address' || type === 'two-lines-basic') {
          content.append(text('vitamin-cell__description', this.getAttribute('description') ?? '', 'description'));
        }
        cell.append(content);

        if (type === 'switch') {
          if (!customElements.get('vitamin-switch')) console.warn('vitamin-list: switch requires switch.js and switch.css');
          const control = document.createElement('vitamin-switch');
          control.setAttribute('size', '28');
          control.setAttribute('aria-label', label || titleRow.querySelector('.vitamin-cell__title').textContent.trim() || titleValue);
          if (this._switchValue ?? (this.getAttribute('switch-checked') !== 'false')) control.setAttribute('value', '');
          if (this.hasAttribute('switch-disabled')) control.setAttribute('disabled', '');
          control.addEventListener('change', (event) => { this._switchValue = event.detail.value; });
          cell.append(control);
        } else {
          const end = document.createElement('span');
          end.className = 'vitamin-cell__end';
          const noteNodes = slot('note');
          if ((type === 'basic-level-1' || type === 'two-lines-basic') && this.getAttribute('show-note') !== 'false' &&
              (noteNodes.length || this.hasAttribute('sub-text') || this.hasAttribute('note'))) {
            end.append(text('vitamin-cell__note', this.getAttribute('sub-text') ?? this.getAttribute('note'), 'note'));
          }
          end.append(...suffix(type === 'two-lines-address' ? 'edit' : 'chevron-right',
            type === 'two-lines-address' || type === 'two-lines-basic' ? 'size20' : 'size16'));
          cell.append(end);
        }
      }
      this._cell = cell;
      this.replaceChildren(cell);
      if (active?.isConnected && !active.matches(':disabled')) active.focus({ preventScroll: true });
      else if (switchFocused) {
        const control = cell.querySelector('vitamin-switch input:not(:disabled)');
        control?.focus({ preventScroll: true });
      }
    }
  }

  for (const [property, attribute] of Object.entries({ subText: 'sub-text', perfixIcon: 'perfix-icon', suffixIcon: 'suffix-icon' })) {
    Object.defineProperty(VitaminList.prototype, property, {
      get() { return this.getAttribute(attribute) ?? (property === 'suffixIcon' ? 'chevron-right' : ''); },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  if (!customElements.get('vitamin-list')) customElements.define('vitamin-list', VitaminList);
})();
