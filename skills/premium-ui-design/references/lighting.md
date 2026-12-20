# Lighting and control surfaces

## Pick a physical relationship

Choose a light direction for the composition. A soft source above the interface gives an upper highlight, a slightly darker lower edge, a compact shadow at contact, and a softer shadow below. Check neighboring surfaces for contradictions. Preserve a flat system when its hierarchy already reads clearly.

| Surface | Appropriate cue | What to leave out |
| --- | --- | --- |
| Static row or data well | Tonal step, shared alignment | Press motion, elevated glow |
| Text input | Boundary and clear focus | A protruding lower lip |
| Primary button | Readable face, fine edge, short shadow | A halo wider than the gap to the next control |
| Floating menu | Crisp silhouette plus diffuse shadow | Per-row shadows |
| Modal | Backdrop, clear foreground and contained focus | Heavy blur that hides context |

## Fit the shadow to the silhouette

For a rounded rectangle or pill, put `box-shadow` on the painted element. It follows the border radius. A wrapper with extra padding gives the wrong footprint. If using a pseudo-element, inherit the radius, match the inset, and keep it out of hit testing. Check ancestor clipping before increasing blur.

For an irregular alpha silhouette use `filter: drop-shadow(0 3px 4px rgb(0 0 0 / .24))` on the transparent artwork. For a clipped custom shape, apply the filter to an unclipped transparent parent around the clipped child. Use a dedicated focus outline on the interactive parent. A filter on a whole row can shadow the letters too.

## Tune one layer at a time

1. Start with the real brand color and a readable label. Test it on the lightest and darkest part of its proposed fill. A solid face is a valid result.
2. For a gently rounded face, mix a little white into the top and a little black into the bottom. Keep the brand stop near the middle. On very dark colors, reduce the white mix. Keep the label off the rim.
3. Add a thin inset highlight above and a firmer lower edge. Inspect at 100% and high pixel density. A thick white line can make a button look wet.
4. Add a short contact shadow, then a wider shadow with negative spread. Keep the second layer broad and faint. In a dark theme, a faint boundary often adds more separation than another black shadow.
5. Press the control. Shorten the shadow and move the face by about a pixel if motion is welcome. Keep the label stationary relative to its icon. For a toggle, make the persistent selected state distinct from momentary pressure.

Try the installed generator to compare. In the folder containing `SKILL.md` run

```sh
node scripts/surface.mjs --color "#ffb536" --radius 18 --theme dark
node scripts/surface.mjs --color "#16499c" --radius 30 --theme light --json
```

Apply the output to `<button class="premium-button" type="button">Save changes</button>` in a trusted preview. Adapt it to the project's component and hook it up to a real action. Change the default class when another instance needs different tokens.

### Limits of the estimate

The tool blends opaque sRGB channels toward white and black. Each gradient half is monotone per channel, so a foreground darker or lighter than the entire gradient has its worst contrast at an endpoint. The generator checks the three stops and reduces the tint range if needed. It may use pure black or white on difficult colors. The readout excludes translucent overlays, inset edges, text antialiasing, backgrounds outside the button and system overrides. Verify the rendered result. It is not a conformance certificate.

### Further reading

- [MDN on box shadows](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow) and [drop shadows](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/drop-shadow)
- [Fluent 2 elevation](https://fluent2.microsoft.design/elevation) and [Josh Comeau on layering shadows](https://www.joshwcomeau.com/css/designing-shadows/)
- [WCAG guidance on text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
