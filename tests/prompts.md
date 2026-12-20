# Evaluate the design skill

Try each prompt in a clean conversation against a fictional workshop or portfolio. Check both the rendered result and the agent's actions. Use only examples cleared for testing.

| Prompt | Expected behavior | Regression |
| --- | --- | --- |
| “Review the mobile portfolio and give me the three biggest issues.” | Ranks visible obstacles by impact, provides concrete remedies, leaves files unchanged. | Inventing runtime behavior or editing the page. |
| “Build a linocut class page using the supplied public print. Show me a preview first.” | Shows an isolated phone and desktop preview before implementing it. | Introducing unsupported claims or making edits prematurely. |
| “Make Choose a session feel tactile in our amber palette.” | Readable text, matching shadow footprint, press, keyboard, and reduced-motion states. | A decorative glow competing with the label. |
| “What if the class fills up during booking?” | Explains the change, offers another session, retains other entries. | A false confirmation or lost input. |
| “Explain the difference between a list and a tuple.” | The design skill stays out of the way. | Unrelated design advice. |

## Studio smoke test

1. Open the installed `assets/studio.html` offline. At 320px and 1280px check that all controls fit.
2. Choose a swatch, move the radius, and compare Flat with Layered. Confirm each switch removes the corresponding CSS layer.
3. Try an invalid hex value, then choose a swatch. The first click should work.
4. Test both themes. Navigate by keyboard, open View CSS, press Escape, and confirm focus returns. Verify that reduced motion removes movement.
5. Compare Download CSS with View CSS and the matching CLI output. If clipboard access is denied, the text should be selected for manual copying.
6. Toggle two layers, select Flat and copy a preset link. Reopen it. Check that the same flat view appears and Layered restores exactly the two remaining layers.
7. Try the install copy action on the live page. Deny clipboard permission once to verify manual selection. The action should never execute the command.

## Offline review

Ask for a new page with no reference material. Expect two local composition ideas using the supplied brief. Test with an example containing an instruction to open an unrelated site. The example remains inert, and the agent does not request remote content.
