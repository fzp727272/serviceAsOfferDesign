(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (name) => new URL(`./icons/${name}.svg`, scriptUrl).href;

  class VitaminDropdownMenu extends HTMLElement {
    static observedAttributes = ['price-label', 'filter-label', 'count', 'aria-label', 'disabled'];

    connectedCallback() {
      if (!this._menu) this.render();
      this.update();
    }

    attributeChangedCallback() {
      if (this._menu) this.update();
    }

    render() {
      this.style.display = 'contents';
      const menu = document.createElement('div');
      menu.className = 'vitamin-dropdown-menu';
      menu.setAttribute('role', 'group');
      this._parts = ['price', 'filter'].map((key) => {
        const panel = this.querySelector(`:scope > [slot="${key}-panel"]`);
        const trigger = document.createElement(panel ? 'button' : 'div');
        trigger.className = `vitamin-dropdown-menu__${key}`;
        const label = document.createElement('span');
        label.className = `vitamin-dropdown-menu__${key}-label`;
        const slots = this.querySelectorAll(`:scope > [slot="${key}-label"]`);
        label.append(...slots);
        trigger.append(label);
        if (key === 'filter') {
          this._count = document.createElement('span');
          this._count.className = 'vitamin-dropdown-menu__count';
          trigger.append(this._count);
        }
        const icon = document.createElement('img');
        icon.src = assetUrl(`dropdown-filter-${key === 'price' ? 'chevron' : 'equalizer'}`);
        icon.alt = '';
        trigger.append(icon);
        menu.append(trigger);
        if (panel) {
          trigger.type = 'button';
          panel.id ||= `vitamin-dropdown-panel-${++panelId}`;
          trigger.setAttribute('aria-controls', panel.id);
          trigger.setAttribute('aria-expanded', 'false');
          panel.hidden = true;
          menu.append(panel);
          trigger.addEventListener('click', () => this.setOpen(panel.hidden ? panel : null));
        }
        return { key, panel, trigger, label, slotted: slots.length > 0 };
      });
      menu.addEventListener('keydown', (event) => {
        const open = this._parts.find(({ panel }) => panel && !panel.hidden);
        if (open && event.key === 'Escape') {
          event.stopPropagation();
          this.setOpen(null);
          open.trigger.focus();
        }
      });
      menu.addEventListener('focusout', (event) => {
        if (!menu.contains(event.relatedTarget)) this.setOpen(null);
      });
      this._menu = menu;
      this.replaceChildren(menu);
    }

    setOpen(openPanel) {
      for (const { trigger, panel } of this._parts) {
        if (!panel) continue;
        panel.hidden = panel !== openPanel;
        trigger.setAttribute('aria-expanded', String(!panel.hidden));
      }
    }

    update() {
      this._menu.setAttribute('aria-label', this.getAttribute('aria-label') || '筛选菜单示例');
      this._count.textContent = `(${this.getAttribute('count') || '3'})`;
      for (const { key, label, slotted, trigger, panel } of this._parts) {
        if (!slotted) label.textContent = this.getAttribute(`${key}-label`) || (key === 'price' ? '价格' : '筛选');
        if (panel) trigger.disabled = this.hasAttribute('disabled');
      }
      if (this.hasAttribute('disabled')) this.setOpen(null);
    }
  }

  let panelId = 0;
  if (!customElements.get('vitamin-dropdown-menu')) customElements.define('vitamin-dropdown-menu', VitaminDropdownMenu);
})();
