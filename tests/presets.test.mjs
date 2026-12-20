import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import "../skills/premium-ui-design/assets/presets.js";
import "../skills/premium-ui-design/assets/surface.js";

const { link, parse } = globalThis.StudioPreset;
const keys = ["gradient", "edge", "contact", "ambient"];
const root = "https://bigbangking.github.io/premium-design-skill/";
const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");

test("every layer combination, radius, theme and flat override round trips", () => {
  for (let bits = 1; bits < 16; bits++) {
    const settings = Object.fromEntries(keys.map((k, i) => [k, Boolean(bits & (1 << i))]));
    for (let radius = 0; radius <= 48; radius++) {
      for (const theme of ["dark", "light"]) for (const flat of [true, false]) {
        const input = { color: "#ab93ff", radius, theme, settings, flat };
        const url = new URL(link({ ...input, text: "omitted", path: "omitted" }));
        assert.ok(url.href.startsWith(root + "#v1-"));
        assert.equal(url.search, "");
        assert.doesNotMatch(url.href, /omitted/);
        assert.deepEqual(parse(url.hash), input);
      }
    }
  }
});

test("malformed or unrecognized settings cannot enter the generator", () => {
  for (const value of [null, undefined, 123, "", "#v1-zzzzzz-18-d-1111", "#v1-ffb536-99-d-1111",
    "#v1-ffb536-12-z-1111", "#v1-ffb536-12-d-0000", "#v1-ffb536-18-d-1111-extra",
    "#v1-ffb536-12-d-1111&name=test", "#v1-ffb536-01-d-1111", "#v1-ffb536-12-d-1111-flat!",
    "#v1-abcdef-12-d-1000<script>", "#v1-ffb536-18-d-1111%23", "#".repeat(5000)]) {
    assert.equal(parse(value), null);
  }
  const good = parse("#v1-ffb536-18-d-1111");
  for (const invalid of [{color:"rgb(2,3,4)"},{radius:-1},{radius:49},{theme:"red"},{flat:1},{settings:{}}]) {
    assert.throws(() => link({...good, ...invalid}));
  }
});

test("the public presets produce usable CSS and the expected finish", () => {
  const published = [...read("index.html").matchAll(/data-preset href="([^"]+)"/g)].map(x => x[1]);
  assert.deepEqual(published, ["#v1-ffb536-18-d-1111", "#v1-ab93ff-48-d-1111", "#v1-16499c-9-l-1011"]);
  for (const hash of published) {
    assert.ok(read("README.md").includes(root + hash));
    const spec = parse(hash);
    const result = PremiumUI.make({...spec, ...spec.settings});
    assert.ok(result.ratio >= 4.5);
    assert.ok(result.css.includes(spec.color));
    assert.equal(result.css.includes("inset"), spec.settings.edge);
  }
});

test("catalog slug and installation command agree with the installed skill", () => {
  const meta = JSON.parse(read("skills.sh.json"));
  assert.deepEqual(meta.groupings[0].skills, ["premium-ui-design"]);
  assert.match(read("skills/premium-ui-design/SKILL.md"), /^---\r?\nname: premium-ui-design\r?\n/);
  const cmd = "npx skills add BigBangKing/premium-design-skill --skill premium-ui-design";
  assert.ok(read("index.html").includes(cmd));
  assert.ok(read("README.md").includes(cmd));
});

test("offline studio loads only bundled scripts, with no network requests in its code", () => {
  const dir = "skills/premium-ui-design/assets/";
  const files = [...read(dir+"studio.html").matchAll(/<script defer src="([^"]+)"/g)].map(x => x[1]);
  assert.deepEqual(files, ["surface.js", "presets.js", "studio.js"]);
  for (const f of files) assert.doesNotMatch(read(dir+f), /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/);
});
