const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL, fileURLToPath } = require("node:url");

const root = path.resolve(__dirname, "..");
const page = path.join(root, "my-orders.html");
const html = fs.readFileSync(page, "utf8");

for (const match of html.matchAll(/<(?:script|link|img)\b[^>]*\b(?:src|href)="([^"]+)"/g)) {
  const url = new URL(match[1], pathToFileURL(page));
  if (url.protocol !== "file:") continue;
  const resource = fileURLToPath(url);
  assert.ok(resource.startsWith(root + path.sep), `my-orders.html: resource outside migrated directory: ${match[1]}`);
  assert.ok(fs.existsSync(resource), `my-orders.html: missing resource ${match[1]}`);
}

console.log("My orders page resources resolve locally.");
