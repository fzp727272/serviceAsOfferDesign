(() => {
  class VitaminCheckboxGroup extends HTMLElement {
    static observedAttributes = ['max-selected'];

    constructor() {
      super();
      this._defaults = [];
      this._members = [];
      this._inputDisabled = new WeakMap();
      this._onChange = this.onChange.bind(this);
      this._observer = new MutationObserver((records) => {
        this.syncMembers();
        if (records.some((record) => record.type === 'attributes' && this._members.includes(record.target))) {
          this.updateLimit();
        }
      });
    }

    connectedCallback() {
      this.style.display = 'contents';
      this.addEventListener('change', this._onChange);
      this._observer.observe(this, { childList: true, subtree: true, attributes: true,
        attributeFilter: ['checked', 'disabled', 'type', 'value', 'layout', 'theme', 'size'] });
      this.syncMembers();
    }

    disconnectedCallback() {
      this.removeEventListener('change', this._onChange);
      this._observer.disconnect();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.updateLimit();
    }

    get defaultSelectedValues() { return this._defaults.slice(); }
    set defaultSelectedValues(values) {
      if (!Array.isArray(values) || values.some((value) => typeof value !== 'string')) {
        throw new TypeError('defaultSelectedValues must be an array of strings');
      }
      this._defaults = values.slice();
      if (this.isConnected) this.reset();
    }

    get maxSelected() {
      const value = Number(this.getAttribute('max-selected') ?? 9999);
      if (!Number.isInteger(value) || value < 0) throw new TypeError('max-selected must be a non-negative integer');
      return value;
    }
    set maxSelected(value) { this.setAttribute('max-selected', value); }
    get name() { return this.getAttribute('name') ?? 'checkboxName'; }
    set name(value) { this.setAttribute('name', value); }

    setChecked(member, checked) {
      if (typeof member._setCheckedFromGroup === 'function') member._setCheckedFromGroup(checked);
      else member.querySelector('input').checked = checked;
    }

    syncMembers() {
      const members = Array.from(this.querySelectorAll('vitamin-checkbox, vitamin-radio'))
        .filter((member) => member.closest('vitamin-checkbox-group') === this && member.querySelector('input'));
      const added = members.filter((member) => !this._members.includes(member));
      const removed = this._members.some((member) => !members.includes(member));
      if (!added.length && !removed) return;
      this._members = members;
      added.forEach((member) => {
        if (!this._inputDisabled.has(member)) {
          this._inputDisabled.set(member, member.querySelector('input').disabled && !member.hasAttribute('disabled'));
        }
        if (member.getAttribute('type') !== 'checkAll') {
          this.setChecked(member, this._defaults.includes(member.getAttribute('value') || ''));
        }
      });
      this.updateLimit();
    }

    reset() {
      this._members.forEach((member) => {
        const input = member.querySelector('input');
        if (member.getAttribute('type') !== 'checkAll') {
          this.setChecked(member, this._defaults.includes(member.getAttribute('value') || ''));
        }
      });
      this.updateLimit();
    }

    selected() {
      return this._members.filter((member) => member.getAttribute('type') !== 'checkAll' && member.querySelector('input').checked)
        .map((member) => member.getAttribute('value') || '');
    }

    updateLimit() {
      const selected = this.selected();
      const maximum = this.maxSelected;
      const ordinary = this._members.filter((member) => member.getAttribute('type') !== 'checkAll');
      ordinary.forEach((member) => {
        const input = member.querySelector('input');
        input.disabled = member.hasAttribute('disabled') || this._inputDisabled.get(member) ||
          (!input.checked && selected.length >= maximum);
      });
      const available = ordinary.filter((member) => !member.querySelector('input').disabled).length;
      this._members.filter((member) => member.getAttribute('type') === 'checkAll').forEach((member) => {
        const input = member.querySelector('input');
        input.checked = selected.length >= available;
        input.disabled = member.hasAttribute('disabled') || this._inputDisabled.get(member);
      });
    }

    onChange(event) {
      const member = event.target;
      if (!this._members.includes(member)) return;
      const input = member.querySelector('input');
      const type = member.localName === 'vitamin-radio' ? 'radio' : (member.getAttribute('type') || 'checkbox');
      if (type === 'checkAll') {
        let count = this.selected().length;
        this._members.forEach((item) => {
          if (item.localName === 'vitamin-radio' || item.getAttribute('type') === 'checkAll' ||
              item.hasAttribute('disabled') || this._inputDisabled.get(item)) return;
          const target = item.querySelector('input');
          if (!input.checked) target.checked = false;
          else if (!target.checked && count < this.maxSelected) { target.checked = true; count++; }
        });
      } else if (type === 'radio') {
        this._members.forEach((item) => {
          if (item !== member && item.getAttribute('type') !== 'checkAll' && !item.querySelector('input').disabled) {
            this.setChecked(item, false);
          }
        });
        this.setChecked(member, true);
      }
      this.updateLimit();
      this.dispatchEvent(new CustomEvent('change', {
        bubbles: true,
        detail: { name: this.name, selectedValues: this.selected() },
      }));
    }
  }
  if (!customElements.get('vitamin-checkbox-group')) customElements.define('vitamin-checkbox-group', VitaminCheckboxGroup);
})();
