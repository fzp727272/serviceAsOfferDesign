const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL, fileURLToPath } = require("node:url");

const root = path.resolve(__dirname, "..");
for (const page of [
  "01-service-entry.html",
  "assets/home-alternative/01-service-entry.html",
  "02-service-detail.html",
  "my-orders.html",
]) {
  const file = path.join(root, page);
  const html = fs.readFileSync(file, "utf8");
  const documentUrl = pathToFileURL(file);
  const base = new URL(html.match(/<base\s+href="([^"]+)"/)?.[1] || ".", documentUrl);
  for (const match of html.matchAll(/<(?:script|link|img)\b[^>]*\b(?:src|href)="([^"]+)"/g)) {
    const url = new URL(match[1], base);
    if (url.protocol !== "file:") continue;
    const resource = fileURLToPath(url);
    assert.ok(resource.startsWith(root + path.sep), `${page}: resource outside migrated directory: ${match[1]}`);
    assert.ok(fs.existsSync(resource), `${page}: missing resource ${match[1]}`);
  }
}
console.log("Migrated homepage, archive, detail and orders resources resolve locally.");
