// Parse only a versioned set of visual properties. No pasted CSS, text or paths.
(() => {
  "use strict";
  const base = "https://bigbangking.github.io/premium-design-skill/";
  const keys = ["gradient", "edge", "contact", "ambient"];
  const format = /^#v1-([0-9a-f]{6})-(0|[1-9]|[1-3][0-9]|4[0-8])-([dl])-([01]{4})(-flat)?$/;

  function parse(hash) {
    if (typeof hash !== "string" || hash.length > 30) return null;
    const match = format.exec(hash);
    if (!match || match[4] === "0000") return null;
    const [, color, radius, mode, flags, flat] = match;
    return {
      color: "#" + color, radius: Number(radius), theme: mode === "d" ? "dark" : "light",
      settings: Object.fromEntries(keys.map((key, i) => [key, flags[i] === "1"])),
      flat: Boolean(flat)
    };
  }

  function link({color, radius, theme, settings, flat}) {
    if (typeof color !== "string" || !/^#[0-9a-f]{6}$/i.test(color) ||
        !Number.isInteger(radius) || !["light", "dark"].includes(theme) ||
        typeof flat !== "boolean" || !keys.every(key => typeof settings?.[key] === "boolean")) {
      throw new Error("Invalid finish");
    }
    const bits = keys.map(key => Number(settings[key])).join("");
    const hash = `#v1-${color.slice(1).toLowerCase()}-${radius}-${theme === "dark" ? "d" : "l"}-${bits}${flat ? "-flat" : ""}`;
    if (!parse(hash)) throw new Error("Invalid finish");
    return base + hash;
  }

  globalThis.StudioPreset = Object.freeze({parse, link});
})();
