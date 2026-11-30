(() => {
  const base = document.currentScript.src;
  function icon(name) {
    const image = document.createElement('img');
    image.src = new URL(`icons/${name}.svg`, base).href;
    image.alt = '';
    return image;
  }

  class VitaminUpload extends HTMLElement {
    static observedAttributes = ['count', 'show-add', 'aria-label', 'interactive', 'disabled', 'multiple'];
    _files = [];
    _urls = [];
    get files() { return this._files.slice(); }

    connectedCallback() {
      this.style.display = 'contents';
      this.render();
    }

    disconnectedCallback() { this.releaseUrls(); }

    releaseUrl(preview) {
      preview.image.decode().then(
        () => URL.revokeObjectURL(preview.url),
        error => {
          console.warn('vitamin-upload: unable to decode thumbnail', error);
          URL.revokeObjectURL(preview.url);
        },
      );
    }

    releaseUrls() {
      this._urls.forEach(preview => this.releaseUrl(preview));
      this._urls = [];
    }

    attributeChangedCallback(name, oldValue, value) {
      if (name === 'interactive' && value === null) {
        this._files = [];
        this.releaseUrls();
      }
      if (oldValue !== value && this.isConnected) this.render();
    }

    changed(focusIndex) {
      this.render();
      const buttons = this.querySelectorAll('button');
      buttons[Math.min(focusIndex, buttons.length - 1)]?.focus();
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { files: this.files } }));
    }

    render() {
      const root = document.createElement('div');
      root.className = 'vitamin-upload';
      root.setAttribute('role', 'group');
      root.setAttribute('aria-label', this.getAttribute('aria-label') || '图片');
      const count = Number(this.getAttribute('count'));
      for (let i = 0; Number.isSafeInteger(count) && i < count; ++i) {
        const tile = document.createElement('div');
        tile.className = 'vitamin-upload__item vitamin-upload__item--uploaded';
        tile.setAttribute('role', 'img');
        tile.setAttribute('aria-label', `已选择的图片 ${i + 1}`);
        tile.append(icon('upload-image-placeholder'));
        root.append(tile);
      }
      const interactive = this.hasAttribute('interactive');
      const disabled = this.hasAttribute('disabled');
      this._files.forEach((file, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.disabled = disabled;
        button.className = 'vitamin-upload__item vitamin-upload__remove';
        button.setAttribute('aria-label', `移除 ${file.name}`);
        if (!this._urls[index]) {
          const image = document.createElement('img');
          image.alt = '';
          const url = URL.createObjectURL(file);
          image.src = url;
          this._urls[index] = { image, url };
        }
        const { image } = this._urls[index];
        button.append(image);
        button.onclick = () => {
          this._files.splice(index, 1);
          const [preview] = this._urls.splice(index, 1);
          this.changed(index);
          this.releaseUrl(preview);
        };
        root.append(button);
      });
      if (this.hasAttribute('show-add')) {
        const tile = document.createElement(interactive ? 'button' : 'div');
        tile.className = 'vitamin-upload__item vitamin-upload__item--add';
        tile.setAttribute('aria-label', '添加图片');
        tile.append(icon('upload-add'));
        root.append(tile);
        if (interactive) {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.hidden = true;
          input.multiple = this.hasAttribute('multiple');
          input.disabled = tile.disabled = disabled;
          tile.type = 'button';
          tile.onclick = () => input.click();
          input.onchange = event => {
            event.stopPropagation();
            const images = [...input.files].filter(file => file.type.startsWith('image/'));
            input.value = '';
            if (input.disabled || !images.length) return;
            this._files.push(...images);
            this.changed(this._files.length);
          };
          root.append(input);
        }
      }
      this.replaceChildren(root);
    }
  }
  if (!customElements.get('vitamin-upload')) customElements.define('vitamin-upload', VitaminUpload);
})();
