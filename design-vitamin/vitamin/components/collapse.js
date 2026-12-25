(() => {
  const scriptUrl = document.currentScript.src;

  class VitaminCollapse extends HTMLElement {
    static observedAttributes = ['title', 'type', 'arrow-position', 'open'];

    connectedCallback() {
      if (!this._details) this._children = Array.from(this.childNodes);
      this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (!this.isConnected || oldValue === newValue || !this._details) return;
      if (name === 'open') {
        this._details.open = newValue !== null;
        return;
      }
      if (name === 'title') {
        if (this._title && newValue !== null) this._title.textContent = newValue;
        return;
      }
      this.render();
    }

    render() {
      this.style.display = 'contents';
      const children = this._children || (this._details ? Array.from(this._details.childNodes) : []);
      const details = document.createElement('details');
      details.className = 'vitamin-collapse';
      if ((this.getAttribute('arrow-position') || (this.classList.contains('vitamin-collapse--left') ? 'left' : 'right')) === 'left') {
        details.classList.add('vitamin-collapse--left');
      }
      details.open = this.hasAttribute('open');
      const titleText = this.getAttribute('title');
      const title = children.filter((node) => node.nodeType === Node.ELEMENT_NODE)
        .map((node) => node.matches('.vitamin-collapse__title, [slot="title"]')
          ? node : node.querySelector('.vitamin-collapse__title, [slot="title"]'))
        .find(Boolean);
      if (title) {
        title.classList.add('vitamin-collapse__title');
        if (titleText !== null) title.textContent = titleText;
      }
      for (const image of children.flatMap((node) => node.nodeType === Node.ELEMENT_NODE ? [node, ...node.querySelectorAll('img')] : [])) {
        if (!image.matches('img')) continue;
        const filename = image.getAttribute('src')?.split('/').pop();
        if (filename) image.src = new URL(`./icons/${filename}`, scriptUrl).href;
      }
      details.append(...children);
      details.addEventListener('toggle', () => {
        if (this._details !== details) return;
        if (details.open !== this.hasAttribute('open')) this.toggleAttribute('open', details.open);
        this.dispatchEvent(new Event('toggle', { bubbles: true }));
      });
      this._details = details;
      this._title = title;
      this._children = children;
      this.replaceChildren(details);
    }
  }

  if (!customElements.get('vitamin-collapse')) customElements.define('vitamin-collapse', VitaminCollapse);
})();
