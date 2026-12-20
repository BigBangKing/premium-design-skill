# Verification

Work with trusted local previews and synthetic test inputs. Exercise non-destructive paths. Keep personal, client, and unpublished material inside its authorized environment.

## Visual review

1. Start near 360px and 1280px wide. Test a width between the two and the actual requested sizes. Check reflow at 320 CSS pixels and text enlargement at 200%.
2. Compare the same content at the same scale. In a thumbnail, find the main subject and action. At full size, inspect glyphs, wraps, crops, spacing, shadow clipping and focus indicators.
3. Try a long translated label, a failed image, a missing optional value, and a slow response. Check the page with the on-screen keyboard open.
4. Check the rendered text on the background it actually touches. For WCAG AA, target at least 4.5:1 for ordinary text and 3:1 for qualifying large text. Required non-text component boundaries and meaningful graphical cues generally need 3:1 against adjacent colors. Never round a failing measurement up to a pass.

## Interaction review

| Input or condition | Observe |
| --- | --- |
| Keyboard | Predictable Tab order, native activation keys, clear focus and return path |
| Touch | Adjacent controls easy to distinguish, required information accessible without hover |
| Screen reader | Meaningful headings, names, roles, descriptions and errors |
| Reduced motion | Same final information with nonessential movement removed |
| Forced colors | Selection and boundaries remain understandable with shadows removed |
| Interruption | Clear outcome and safe recovery without a duplicate submission |

Aim for comfortable touch targets, often around 44 CSS pixels. WCAG 2.2 AA generally requires a 24 by 24 CSS pixel target or sufficient spacing, with exceptions. Measure the hit area instead of relying on the size of the icon.

## Evidence

Describe one observed problem, the fix, and what was exercised. An example report might read “At 360px the date wrapped over the fee. I stacked the two fields and tested selection with Tab and Space at 360px and 1280px. Screen reader behavior remains unverified.” Report only actual checks.

[Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
