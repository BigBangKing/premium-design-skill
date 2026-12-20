import { parseArgs } from "node:util";
import "../assets/surface.js";

const usage = `Usage: node scripts/surface.mjs [options]

  --color "#ffb536"    Base color in six-digit hex
  --radius 18          Corner radius in CSS pixels, 0 to 999
  --theme dark         Surrounding surface, dark or light
  --flat               Omit the gradient, edge, and shadows
  --json               Include ink, stops, and estimated minimum text contrast
  --help               Print this guide

Output is CSS for a native button with class premium-button.
Check the rendered component against your actual background.`;

try {
  const { values } = parseArgs({ options: {
    color: { type: "string" }, theme: { type: "string" },
    radius: { type: "string", default: "18" },
    flat: { type: "boolean" }, json: { type: "boolean" }, help: { type: "boolean" }
  }});
  if (values.help) {
    console.log(usage);
  } else {
    if (!/^\d+$/.test(values.radius)) throw new Error("Use an integer radius in pixels");
    const layers = !values.flat;
    const result = globalThis.PremiumUI.make({
      color: values.color, theme: values.theme, radius: Number(values.radius),
      gradient: layers, edge: layers, contact: layers, ambient: layers
    });
    console.log(values.json ? JSON.stringify(result, null, 2) : result.css);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
