const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function element(tag) {
  return {
    tag, children: [], attributes: {}, dataset: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
  };
}

const context = { document: { createElement: element } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../service-catalog.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../components/equipment-recommendations.js"), "utf8"), context);

const bikes = element("div");
context.renderRecommendedServices(bikes, "other");
assert.deepEqual(bikes.children.map(item => item.dataset.service), ["bike-inspection", "bike-maintenance"]);
assert.equal(bikes.children[0].attributes["aria-label"], "安全检查，参考价 69.9 元起");
assert.equal(bikes.children[0].children[1].children[0].attributes.price, "69.9");
assert.equal(bikes.children[0].children[1].children[0].attributes.fixed, "1");

const racket = element("div");
context.renderRecommendedServices(racket, "racket");
assert.equal(racket.children.length, 1);
assert.equal(racket.children[0].dataset.service, "badminton-stringing");
assert.equal(racket.children[0].children[1].children[0].attributes.fixed, "0");

context.renderRecommendedServices(racket, "unknown");
assert.equal(racket.children.length, 0);
