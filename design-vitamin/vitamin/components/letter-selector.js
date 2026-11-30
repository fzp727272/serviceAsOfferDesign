(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (path) => new URL(path, scriptUrl).href;

  class VitaminLetterSelector extends HTMLElement {
    static observedAttributes = ['active-letter', 'label'];

    connectedCallback() {
      this.style.display = 'contents';
      this.addEventListener('click', this.select);
      this.update();
    }

    disconnectedCallback() { this.removeEventListener('click', this.select); }

    select(event) {
      const button = event.target.closest('.vitamin-letter-selector__letter button');
      if (!button || button.disabled) return;
      const current = button.textContent.trim();
      if (current === (this.getAttribute('active-letter') || 'C')) return;
      this.setAttribute('active-letter', current);
      const letters = Array.from(this.querySelectorAll('.vitamin-letter-selector__letter'));
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: {
        current, index: letters.indexOf(button.closest('.vitamin-letter-selector__letter')),
      } }));
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const selector = this.querySelector('.vitamin-letter-selector');
      if (!selector) return;
      const activeLetter = this.getAttribute('active-letter') || 'C';
      const selected = selector.querySelector('.vitamin-letter-selector__selected span');
      if (selected) selected.textContent = activeLetter;
      const selectedIcon = selector.querySelector('.vitamin-letter-selector__selected img');
      if (selectedIcon) selectedIcon.src = assetUrl('icons/letter-selector-selected.svg');

      selector.querySelectorAll('.vitamin-letter-selector__letter').forEach((letter) => {
        const active = letter.textContent.trim() === activeLetter;
        letter.classList.toggle('vitamin-letter-selector__letter--active', active);
        letter.querySelector('button')?.setAttribute('aria-pressed', String(active));
      });
      const interactive = selector.querySelector('.vitamin-letter-selector__letter button');
      selector.setAttribute('aria-label', this.getAttribute('label') ||
        `${interactive ? '字母选择器' : '字母选择器静态样例'}，当前选中 ${activeLetter}`);
    }
  }

  if (!customElements.get('vitamin-letter-selector')) customElements.define('vitamin-letter-selector', VitaminLetterSelector);
})();
