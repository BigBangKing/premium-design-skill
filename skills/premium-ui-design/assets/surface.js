// Shared by Surface Studio and the CLI. Works on file:// without a module loader.
(() => {
  "use strict";
  const rgb = hex => hex.slice(1).match(/../g).map(x => parseInt(x, 16));
  const hex = channels => "#" + channels.map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
  const mix = (c, end, amount) => hex(rgb(c).map(x => x + (end - x) * amount));

  function luminance(color) {
    const [r, g, b] = rgb(color).map(x => {
      const v = x / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  // At zero tint, either black or white always clears 4.5 on opaque sRGB.
  function palette(color, gradient) {
    for (let step = gradient ? 12 : 0; step >= 0; step--) {
      const stops = [mix(color, 255, step * 0.026), color, mix(color, 0, step * 0.011)];
      for (const ink of ["#19160f", "#ffffff", "#000000"]) {
        const ratio = Math.min(...stops.map(stop => contrast(ink, stop)));
        if (ratio >= 4.5) return { ink, stops, ratio };
      }
    }
    throw new Error("Unable to resolve text contrast");
  }

  function make({color = "#ffb536", radius = 18, theme = "dark",
                 gradient = true, edge = true, contact = true, ambient = true} = {}) {
    if (typeof color !== "string" || !/^#[0-9a-f]{6}$/i.test(color)) throw new Error("Use a color in #RRGGBB format");
    if (!Number.isInteger(radius) || radius < 0 || radius > 999) throw new Error("Radius must be an integer from 0 to 999");
    if (!["dark", "light"].includes(theme)) throw new Error("Theme must be dark or light");
    const { ink, stops, ratio } = palette(color.toLowerCase(), gradient);
    const dark = theme === "dark";
    const face = stops[0] === stops[2] ? stops[1] :
      `linear-gradient(180deg, ${stops[0]}, ${stops[1]} 49%, ${stops[2]})`;
    const boundary = contrast(color, dark ? "#202126" : "#f5f5f5") < 3
      ? (dark ? "#c3c6cc" : "#595c61") : "transparent";
    const shadow = pressed => [
      edge && (pressed
        ? "inset 0 2px 4px rgb(0 0 0 / .32)"
        : "inset 0 1.5px 0 rgb(255 255 255 / .58)"),
      edge && !pressed && "inset 0 -2px 0 rgb(0 0 0 / .22)",
      contact && (pressed
        ? "0 1px 2px rgb(0 0 0 / .24)"
        : `0 3px 4px -1px rgb(0 0 0 / ${dark ? ".64" : ".26"})`),
      ambient && !pressed && `0 14px 24px -10px rgb(0 0 0 / ${dark ? ".78" : ".33"})`
    ].filter(Boolean).join(",\n    ") || "none";
    const css = `.premium-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .55em;
  box-sizing: border-box;
  min-height: 44px;
  padding: .75em 1.35em;
  border: 1px solid ${boundary};
  border-radius: ${radius}px;
  background: ${face};
  color: ${ink};
  box-shadow: ${shadow(false)};
  font: inherit;
  font-weight: 650;
  line-height: 1.2;
  cursor: pointer;
  touch-action: manipulation;
  transition: transform 120ms ease-out;
}
@media (hover: hover) {
  .premium-button:enabled:hover { transform: translateY(-1px); }
}
.premium-button:enabled:active {
  transform: translateY(1px);
  box-shadow: ${shadow(true)};
}
.premium-button:focus-visible {
  outline: 3px solid ${dark ? "#fff" : "#111"};
  outline-offset: 3px;
}
.premium-button:disabled {
  background: ${dark ? "#393a40" : "#e4e5e8"};
  color: ${dark ? "#c1c2c8" : "#53555b"};
  box-shadow: none;
  cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) {
  .premium-button { transition: none; }
  .premium-button:enabled:is(:active, :hover) { transform: none; }
}
@media (forced-colors: active) {
  .premium-button { border-color: ButtonText; }
  .premium-button:focus-visible { outline-color: Highlight; }
  .premium-button:disabled { border-color: GrayText; }
}`;
    return { css, ink, stops, ratio };
  }

  globalThis.PremiumUI = Object.freeze({ make, contrast });
})();
