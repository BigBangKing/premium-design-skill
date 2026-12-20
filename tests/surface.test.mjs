import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import "../skills/premium-ui-design/assets/surface.js";

const { make, contrast } = globalThis.PremiumUI;
const script = fileURLToPath(new URL("../skills/premium-ui-design/scripts/surface.mjs", import.meta.url));
const cli = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });

test("WCAG reference contrasts and symmetry", () => {
  assert.equal(contrast("#ffffff", "#000000"), 21);
  assert.equal(contrast("#ffffff", "#ffffff"), 1);
  assert.ok(Math.abs(contrast("#767676", "#ffffff") - 4.5422) < .0001);
  assert.ok(contrast("#777777", "#ffffff") < 4.5);
  assert.equal(contrast("#0088cc", "#667755"), contrast("#667755", "#0088cc"));
});

test("readable ink on 4,096 colors and every gray, with and without a gradient", () => {
  const values = Array.from({length: 16}, (_, i) => i.toString(16).repeat(2));
  const colors = Array.from({length: 256}, (_, i) => "#" + i.toString(16).padStart(2, "0").repeat(3));
  for (const r of values) for (const g of values) for (const b of values) colors.push("#" + r + g + b);
  for (const color of colors) for (const gradient of [true, false]) {
    const { stops, ratio, ink } = make({color, gradient});
    assert.equal(stops[1], color);
    assert.ok(ratio >= 4.5, color);
    assert.equal(ratio, Math.min(...stops.map(stop => contrast(ink, stop))));
    for (const start of [1, 3, 5]) {
      const [top, mid, bottom] = stops.map(s => parseInt(s.slice(start, start + 2), 16));
      assert.ok(top >= mid && mid >= bottom);
    }
  }
});

test("shape, layers, themes and independent controls", () => {
  const css = make({radius: 39, color: "#245cdd"}).css;
  for (const rule of ["border-radius: 39px", "inset", "linear-gradient", ":active", ":focus-visible",
    ":disabled", "prefers-reduced-motion", "forced-colors", "hover: hover"]) assert.ok(css.includes(rule), rule);
  assert.doesNotMatch(make({edge:false}).css, /inset/);
  assert.doesNotMatch(make({contact:false}).css, /0 3px 4px/);
  assert.doesNotMatch(make({ambient:false}).css, /0 14px/);
  assert.doesNotMatch(make({gradient:false}).css, /linear-gradient/);
  assert.notEqual(make({theme:"light"}).css, make({theme:"dark"}).css);
});

test("CLI and live preview share output", () => {
  const options = { color: "#008ac0", radius: 0, theme: "light" };
  const result = cli("--json","--color",options.color,"--radius","0","--theme","light");
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), make(options));
  assert.equal(cli().stdout.trim(), make().css);
  assert.doesNotMatch(cli("--flat").stdout, /gradient|inset/);
  assert.match(cli("--help").stdout, /Usage/);
});

test("invalid input fails without emitting CSS", () => {
  for (const args of [["--radius", "-1"], ["--radius","1000"], ["--radius", "17.2"],
    ["--theme","other"], ["--color", "#eee"], ["--color","#abcdef}body{"], ["--unknown"]]) {
    const result = cli(...args);
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout, "");
  }
});
