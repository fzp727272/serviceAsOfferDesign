const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class Element {
  constructor(tagName) {
    this.tagName = tagName;
    this.attributes = {};
    this.children = [];
    this.text = '';
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  set textContent(value) { this.text = value; this.children = []; }
  get textContent() { return this.text; }
  replaceChildren(...children) { this.text = ''; this.children = children; }
}

const window = {};
const document = {createElement: tagName => new Element(tagName)};
const source = fs.readFileSync(path.join(__dirname, '../components/price-display.js'), 'utf8');
vm.runInNewContext(source, {window, document});

const container = new Element('strong');
window.PrototypePrice.render(container, 69.9, {size: 'large', color: 'primary', fixed: 2});
assert.equal(container.children[0].tagName, 'vitamin-price');
assert.deepEqual(container.children[0].attributes, {price: '69.9', size: 'large', color: 'primary', fixed: '2'});

window.PrototypePrice.render(container, '6,990 燃值');
assert.equal(container.textContent, '6,990 燃值');
assert.equal(container.children.length, 0);
window.PrototypePrice.render(container, 0);
assert.equal(container.textContent, '');
assert.equal(container.children[0].attributes.price, '0');
window.PrototypePrice.render(container, '价格待确认');
assert.equal(container.textContent, '价格待确认');
assert.equal(container.children.length, 0);

for (const value of [NaN, Infinity, -Infinity, 1e21, -1e21]) {
  assert.throws(() => window.PrototypePrice.render(container, value), {name: 'RangeError'});
  assert.equal(container.textContent, '价格待确认');
}
console.log('Price display: amount, text transitions and invalid numbers passed.');
