# Typography, rhythm, and color

## Build a small type system

Start with actual words. Set the body first, then introduce roles only where an observable difference helps. The following values illustrate an editorial page. Adapt them to the selected font and the existing system.

| Role | Example | Check |
| --- | --- | --- |
| Display | `clamp(2.4rem, 1.5rem + 4vw, 5rem)` at 1.05 line height | Long headings and tall accents fit |
| Section heading | `1.5rem` at 1.2 | Clear change of topic without competing with the title |
| Reading text | `1.0625rem` at 1.55 | Comfortable measure and distinct links |
| Caption | `0.9375rem` at 1.45 | Legible on the actual paper or image color |
| Action | Body size, slightly stronger weight | Fits a translated verb and object |

Check glyph coverage, license, fallback font metrics, and layout shift. Set a comfortable measure for prose, often around 55–75 characters, and test the actual font. Tune the available width before changing letter spacing. Keep essential words together when practical. Avoid manual line breaks that fail in other languages.

## Space by relationship

Use a small gap between a label and its control, a larger gap between different choices, and a clear break before a new section. For a workshop form try 6px, 16px, and 32px as a starting point. Inspect the visual space from the ink, including the line boxes. Enlarge hit areas independently of glyph size.

In a two-column opening, align the first line of text with a meaningful edge in the image. On small screens keep the text with its action. Use `minmax(0, 1fr)` for flexible tracks and allow long words to wrap.

## Give color a job

Start with paper, ink, a secondary text color, an accent and functional colors. Use a supplied palette where available. Inspect neutral values against one another in both themes. Keep sufficient contrast in captions, borders and active states.

Try the layout in grayscale. If the next step disappears, use stronger typography, placement, or shape. Give color-dependent information a second cue. Use a text label or recognizable symbol for errors. In a design system, define tokens by role so another theme can change their values.
