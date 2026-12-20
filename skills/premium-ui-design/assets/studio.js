(() => {
  "use strict";
  const icon = path => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const sun = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>');
  const moon = icon('<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>');
  const layers = [
    ["gradient", "Gradient", '<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="4" fill="url(#shade)"/>'],
    ["edge", "Edge highlight", '<path d="M4 19V9a5 5 0 0 1 5-5h10M8 19V10a2 2 0 0 1 2-2h9"/>'],
    ["contact", "Contact shadow", '<rect x="3" y="4" width="18" height="12" rx="4"/><path d="M6 20h12"/>'],
    ["ambient", "Ambient shadow", '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5" />']
  ];
  const swatches = [["Amber","#ffb536"],["Mint","#3dd6a0"],["Blue","#458aff"],["Iris","#ab93ff"],["Rose","#ff7288"]];
  const $ = id => document.getElementById(id);
  $("studio").innerHTML = `
    <header>
      <div class="identity">
        <svg aria-hidden="true" width="35" height="35" viewBox="0 0 36 36">
          <path d="M2 25 18 17 34 25 18 33Z" fill="#b5690e"/>
          <path d="M2 18 18 10 34 18 18 26Z" fill="#f69b1e"/>
          <path d="M2 11 18 3 34 11 18 19Z" fill="#ffd067"/>
        </svg>
        <h1>Premium UI Design</h1>
        <span class="subtitle">Surface Studio</span>
      </div>
      <div class="actions">
        <button id="theme" class="icon"></button>
        <button id="share" class="secondary" type="button" aria-label="Copy preset link" title="Copy a link with the color, radius, theme and layers">${icon('<path d="M9 15l6-6m-8 2-2 2a4.25 4.25 0 0 0 6 6l2-2m-2-10 2-2a4.25 4.25 0 0 1 6 6l-2 2"/>')}<span>Copy preset link</span></button>
        <button id="view" class="secondary" aria-label="View CSS">${icon('<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>')}<span>View CSS</span></button>
      </div>
    </header>
    <div id="feedback" role="status"></div>
    <div class="workspace">
      <section class="canvas" aria-label="Button preview">
        <div class="compare" role="group" aria-label="Compare finishes">
          <button id="flat">Flat</button><button id="layered">Layered</button>
        </div>
        <div class="center">
          <button id="download" class="premium-button" type="button">
            ${icon('<path d="M12 3v12m-5-5 5 5 5-5M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>')}
            Download CSS
          </button>
        </div>
        <div class="metrics">
          <span title="Minimum estimated text contrast across the opaque gradient"><strong>Aa</strong> <span id="contrast"></span> <span class="metric-name">text contrast</span></span>
          <span id="size"></span>
        </div>
      </section>
      <section class="panel" aria-labelledby="finish">
        <div class="row"><h2 id="finish">Button finish</h2>
          <button id="reset">${icon('<path d="M4 5v5h5M4 10a8 8 0 1 1 1 7"/>')}Reset</button>
        </div>
        <div class="row color-row"><label for="hex">Base color</label><input spellcheck="false" id="hex" maxlength="7" pattern="#[A-Fa-f0-9]{6}" aria-describedby="hex-error"></div>
        <p id="hex-error" role="alert" hidden>Use a hex color like #FFB536. The preview keeps your last valid color.</p>
        <div class="colors">
          ${swatches.map(([name,color]) => `<button class="swatch" type="button" data-color="${color}" style="--swatch:${color}" aria-label="${name}" title="${name}"></button>`).join("")}
          <label class="picker" title="Custom color">${icon('<path d="M12 5v14M5 12h14"/>')}<input type="color" aria-label="Custom color" id="custom"></label>
        </div>
        <div class="row radius-row"><label for="radius">Corner radius</label><output id="pixels" for="radius"></output></div>
        <input type="range" min="0" max="48" value="18" id="radius">
        <h3>Light &amp; depth</h3>
        <div class="layers">
          ${layers.map(([key,name,path]) => `<label>${icon(path)}<span>${name}</span><input id="${key}" type="checkbox" role="switch" checked></label>`).join("")}
        </div>
      </section>
    </div>
    <dialog aria-labelledby="code-title">
      <div class="row"><h2 id="code-title">Button CSS</h2>
        <button class="icon" aria-label="Close" id="close">${icon('<path d="M5 5l14 14M5 19 19 5"/>')}</button></div>
      <p>Apply <code>premium-button</code> to a native button. Check focus and contrast on your own background.</p>
      <textarea id="code" readonly aria-label="Generated CSS" spellcheck="false"></textarea>
      <div class="row"><span id="copy-result" role="status"></span><button class="secondary" id="copy">Copy CSS</button></div>
    </dialog>
    <dialog id="manual" aria-labelledby="manual-title">
      <div class="row"><h2 id="manual-title">Copy manually</h2><button class="icon" aria-label="Close" id="manual-close">${icon('<path d="M5 5l14 14M5 19 19 5"/>')}</button></div>
      <p>Use your copy shortcut or the selection menu.</p>
      <input type="text" id="manual-value" readonly aria-label="Selected text">
    </dialog>`;

  const defaults = () => Object.fromEntries(layers.map(([key]) => [key, true]));
  let settings = defaults(), flat = false, color = swatches[0][1], theme = "dark";
  const dialog = $("code").closest("dialog");
  const button = $("download");
  const size = () => { $("size").textContent = `${button.offsetWidth} × ${button.offsetHeight} px`; };
  function render() {
    document.documentElement.dataset.theme = theme;
    const themeButton = $("theme");
    themeButton.innerHTML = theme === "dark" ? sun : moon;
    themeButton.title = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    themeButton.setAttribute("aria-label", themeButton.title);
    $("flat").setAttribute("aria-pressed", String(flat));
    $("layered").setAttribute("aria-pressed", String(!flat));
    const active = {};
    for (const [key] of layers) $(key).checked = active[key] = !flat && settings[key];
    const radius = $("radius").valueAsNumber;
    $("pixels").textContent = radius + " px";
    $("radius").style.setProperty("--amount", radius / 48 * 100 + "%");
    $("custom").value = color;
    if (document.activeElement !== $("hex") && $("hex-error").hidden) $("hex").value = color.toUpperCase();
    document.querySelectorAll("#studio [data-color]").forEach(el => {
      el.setAttribute("aria-pressed", String(el.dataset.color === color));
    });
    const result = PremiumUI.make({color, radius, theme, ...active});
    $("generated").textContent = $("code").value = result.css;
    $("contrast").textContent = (Math.floor(result.ratio * 100) / 100).toFixed(2) + ":1";
    size();
  }
  function changeColor(value) {
    const invalid = !/^#[a-f0-9]{6}$/i.test(value);
    $("hex-error").hidden = !invalid;
    $("hex").setAttribute("aria-invalid", String(invalid));
    if (!invalid) { color = value.toLowerCase(); render(); }
  }
  $("hex").oninput = e => changeColor(e.target.value);
  $("hex").onblur = () => { if ($("hex-error").hidden) $("hex").value = color.toUpperCase(); };
  $("custom").oninput = e => changeColor(e.target.value);
  document.querySelectorAll("#studio [data-color]").forEach(el => {
    el.onclick = () => changeColor(el.dataset.color);
  });
  $("flat").onclick = () => { flat = true; render(); };
  $("layered").onclick = () => { flat = false; render(); };
  $("theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; render(); };
  $("radius").oninput = render;
  $("reset").onclick = () => {
    settings = defaults();
    flat = false;
    $("radius").value = 18;
    changeColor(swatches[0][1]);
  };
  for (const [key] of layers) {
    $(key).onchange = e => {
      if (flat) for (const [k] of layers) settings[k] = false;
      settings[key] = e.target.checked;
      flat = !Object.values(settings).some(Boolean);
      if (flat) settings = defaults();
      render();
    };
  }
  $("view").onclick = () => { $("copy-result").textContent = ""; dialog.showModal(); };
  $("close").onclick = () => dialog.close();
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("code").value);
      $("copy-result").textContent = "CSS copied";
    } catch {
      $("code").focus();
      $("code").select();
      $("copy-result").textContent = "CSS selected. Use your copy shortcut.";
    }
  };
  button.onclick = () => {
    const url = URL.createObjectURL(new Blob([$("code").value], {type: "text/css"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "premium-button.css";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  new ResizeObserver(size).observe(button);
  let timer;
  function announce(message) {
    clearTimeout(timer);
    $("feedback").textContent = message;
    timer = setTimeout(() => { $("feedback").textContent = ""; }, 2800);
  }
  async function copyText(text, success) {
    try {
      await navigator.clipboard.writeText(text);
      announce(success);
    } catch {
      $("manual-value").value = text;
      $("manual").showModal();
      $("manual-value").select();
    }
  }
  $("manual-close").onclick = () => $("manual").close();
  $("share").onclick = () => {
    const link = StudioPreset.link({color, radius: $("radius").valueAsNumber, theme, settings, flat});
    copyText(link, "Preset link copied");
  };
  if ($("install-copy")) $("install-copy").onclick = () => {
    copyText($("install-command").textContent, "Install command copied");
  };
  function loadPreset() {
    const preset = StudioPreset.parse(location.hash);
    if (preset) {
      ({color, settings, flat, theme} = preset);
      $("radius").value = preset.radius;
      $("hex-error").hidden = true;
      $("hex").setAttribute("aria-invalid", "false");
      $("hex").value = color.toUpperCase();
    } else if (location.hash.startsWith("#v1-")) {
      announce("Invalid preset. Current finish kept.");
    }
    render();
  }
  window.addEventListener("hashchange", loadPreset);
  document.querySelectorAll("a[data-preset]").forEach(a => {
    a.onclick = () => {
      if (location.hash === a.hash) loadPreset();
      button.focus({preventScroll: true});
      button.scrollIntoView({block: "center"});
    };
  });
  loadPreset();
})();
