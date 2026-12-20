# Premium UI Design

A **frontend design skill and CSS button generator** for Codex, Claude Code, Cursor, and other Agent Skills clients. Tune gradients and shadows in Surface Studio, share your exact finish, and export CSS with keyboard focus, pressed, and reduced-motion states.

[**Try Surface Studio**](https://bigbangking.github.io/premium-design-skill/) · [Watch 15 seconds](https://bigbangking.github.io/premium-design-skill/media/surface-studio.mp4) · [Install](#installation) · [View on skills.sh](https://www.skills.sh/bigbangking/premium-design-skill/premium-ui-design) · [Download ZIP](https://github.com/BigBangKing/premium-design-skill/releases/latest/download/premium-ui-design.zip)

[![Interactive CSS button generator with an amber gradient, adjustable radius, edge highlight, contact shadow and ambient shadow](media/studio.png)](https://bigbangking.github.io/premium-design-skill/)

Turn off the contact shadow, change the radius, then press the button. The shadow follows the silhouette and shortens under pressure. Download the resulting CSS directly from the preview.

## Installation

Add the skill to your current project using the [skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add BigBangKing/premium-design-skill --skill premium-ui-design
```

To make it available to all agents supported by the CLI for your user account, use the global installation.

```sh
npx skills add BigBangKing/premium-design-skill --skill premium-ui-design -g --agent '*'
```

<details>
<summary>Specific agents, manual installation, and offline use</summary>

Choose individual agents with `-a`.

```sh
npx skills add BigBangKing/premium-design-skill --skill premium-ui-design -g -a codex claude-code cursor
```

Use double quotes around the wildcard in Windows Command Prompt. To see the available skill without installing it, run `npx skills add BigBangKing/premium-design-skill --list`.

For a manual installation, extract the [skill ZIP](https://github.com/BigBangKing/premium-design-skill/releases/latest/download/premium-ui-design.zip). Place the whole `premium-ui-design` folder in your agent's skills directory. For a shared Agent Skills directory the result looks like `~/.agents/skills/premium-ui-design/SKILL.md`. Restart the agent to discover the new skill.

If your assistant can read files but has no skill loader, point it at [SKILL.md](skills/premium-ui-design/SKILL.md) in a local clone and ask it to read the relevant guides. The written guides need no runtime. Open `assets/studio.html` locally for an offline copy of the studio. Keep the neighboring files together.

</details>

## Examples

### Before and after

![Three original button comparisons showing a flat and layered amber rectangle, iris pill, and cobalt print button.](media/finishes.png)

Open a preset in the studio and toggle **Flat** to compare the same color and shape without lighting.

| Preset | What to look for |
| --- | --- |
| [Amber](https://bigbangking.github.io/premium-design-skill/#v1-ffb536-18-d-1111) | Toggle the contact shadow to see how it anchors the button. |
| [Iris pill](https://bigbangking.github.io/premium-design-skill/#v1-ab93ff-48-d-1111) | Drag the radius slider and watch the highlight follow the curve. |
| [Cobalt](https://bigbangking.github.io/premium-design-skill/#v1-16499c-9-l-1011) | Try the lighter canvas and compare the edge highlight on and off. |

**Copy preset link** creates a public studio URL with the color, radius, theme, lighting switches and flat comparison mode in its fragment. It leaves out local paths and arbitrary text. Copying the link does not upload the preset. Anyone with that link can read those settings. Use only finishes you have permission to share.

### Design a workshop page

> Use Premium UI Design to create a page for a fictional linocut workshop. Use a single original print as the focal point. Help visitors compare sessions and understand what's included before booking. Show me the desktop and phone layouts.

A useful result puts the print and workshop title first, keeps price and date together, and gives the visitor a specific action such as “Choose a session”. When a class fills up, the form explains what happened and preserves the visitor's other entries.

### Make a button feel tactile

> Give “Choose a session” a warm amber finish. Use one light source above the button. Make the shadow contract on press and include keyboard focus, disabled, and reduced-motion states. Compare the result with a flat version.

### Review a portfolio

> Audit this illustrator's portfolio on a phone. Rank the three biggest obstacles to exploring the work and finding the contact link. Explain the visible evidence and a fix for each. Keep this review read-only.

In Codex, invoke the skill directly with `$premium-ui-design`.

## What's inside

The agent starts with a [short workflow](skills/premium-ui-design/SKILL.md) and loads only the relevant guides. Design review uses local materials and original sketches. The offline studio runs without remote scripts, fonts, or network requests.

| Guide | What it helps decide |
| --- | --- |
| [Art direction](skills/premium-ui-design/references/direction.md) | How to choose a visual anchor and build an original composition |
| [Typography and color](skills/premium-ui-design/references/typography.md) | How to set type, space related elements, and use color intentionally |
| [Lighting and elevation](skills/premium-ui-design/references/lighting.md) | How to match the shadow to the shape and tune each layer |
| [Interaction and UX writing](skills/premium-ui-design/references/interaction.md) | How to communicate commitments, errors, and recovery |
| [Accessibility and verification](skills/premium-ui-design/references/verification.md) | What to test with keyboard, touch, zoom, and reduced motion |

## Generate CSS locally

The optional [command-line generator](skills/premium-ui-design/scripts/surface.mjs) and [Surface Studio](https://bigbangking.github.io/premium-design-skill/) use the same code. From a repository clone, run this with Node.js 18.3 or later. No third-party packages are needed.

```sh
node skills/premium-ui-design/scripts/surface.mjs --color "#ffb536" --radius 18 --theme dark
```

Apply the resulting CSS to a native button and connect it to your action.

```html
<button type="button" class="premium-button">Choose a session</button>
```

The amber example uses a gradient from `#ffcc75` through `#ffb536` to `#dd9d2f`, with `#19160f` text. The minimum estimated contrast is **7.68:1** when truncated to two decimals. Add `--json` to inspect the stops, ink, contrast estimate, and CSS. Use `--flat` to compare without the four lighting layers.

The generator adjusts the tint range to maintain at least 4.5:1 estimated text contrast on the opaque face. Confirm the actual result against your background, including focus and surrounding colors. [How contrast is estimated](skills/premium-ui-design/references/lighting.md#limits-of-the-estimate).

## Development

Run `node --test` with a current Node.js release. Tests cover thousands of color combinations, individual lighting layers, invalid input, and parity between the CLI and preview generator. Use the [manual evaluation prompts](tests/prompts.md) to assess the skill's behavior.

When reporting [issues](https://github.com/BigBangKing/premium-design-skill/issues), use a minimal, original example that you can share publicly.

## Credits and inspiration

Premium UI Design adapts composition, interface writing, and responsive review techniques from [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb) (`design-taste-frontend`) by Leonxlnx. [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus inspired the distinction between critiquing a design and refining it.

Surface Studio and the CSS generator are original to Premium UI Design. You can use the skill independently or alongside either project.

## License

Built for the [Agent Skills format](https://agentskills.io/specification). Released under the [MIT License](LICENSE). The [installed license file](skills/premium-ui-design/LICENSE.txt) includes the upstream MIT notice.
