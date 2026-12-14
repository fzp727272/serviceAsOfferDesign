const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function element(tag) {
  return {
    tag, children: [], attributes: {}, textContent: "",
    setAttribute(name, value) { this.attributes[name] = value; },
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
  };
}

const context = {
  document: { createElement: element },
  benefitBookingUrl: id => `booking?benefit=${id}`,
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../benefit-list.js"), "utf8"), context);
const entries = [["inspection", { title: "新车安全检查", equipment: "自行车" }]];
const preview = element("div");
context.renderBenefitRows(preview, entries, { preview: true });
const row = preview.children[0];
assert.equal(row.tag, "article");
assert.deepEqual(row.children.map(child => child.tag), ["div", "vitamin-link"]);
assert.deepEqual(row.children[0].children.map(child => child.tag), ["vitamin-tag", "strong"]);
assert.equal(row.children[0].children[0].attributes.text, "装备权益");
assert.equal(row.children[0].children[1].textContent, "新车安全检查");
assert.equal(row.children[1].attributes.text, "去预约");
assert.equal(row.children[1].attributes.href, "booking?benefit=inspection");
assert.equal(row.children[1].attributes.label, "预约自行车的新车安全检查");
assert.equal(row.children[1].children.length, 0);

const equipmentPreview = element("div");
context.renderBenefitRows(equipmentPreview, entries, { preview: true, includeExpiry: true, showTag: false });
assert.deepEqual(equipmentPreview.children[0].children[0].children.map(child => child.tag), ["div"]);
assert.equal(equipmentPreview.children[0].children[0].children[0].children[0].textContent, "新车安全检查");
assert.equal(equipmentPreview.children[0].children[0].children[0].children[1].textContent, "有效期至 2026.12.30");

const full = element("div");
context.renderBenefitRows(full, entries);
assert.equal(full.children[0].tag, "article");
assert.equal(full.children[0].children[0].children[1].textContent, "有效期至 2026.12.30");
assert.equal(full.children[0].children[1].attributes.href, "booking?benefit=inspection");
console.log("Benefit preview and equipment-list checks passed.");
