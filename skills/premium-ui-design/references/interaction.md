# Forms and interface writing

Adapted in part from [Taste Skill's writing guide](https://github.com/Leonxlnx/taste-skill/blob/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/skills/taste-skill/references/writing.md).

## Write the decision first

Read each action outside the page. Use a familiar verb and a concrete object. “Choose a session” should open a choice. “Reserve my place” should make a reservation. Put price, commitment, and cancellation terms at the relevant decision. Preserve the user's language and required disclosures.

Use a native radio group for mutually exclusive options. Put the question in a legend. Make each full label clickable. Place the time, duration, and fee in a consistent order. Give a full class a textual explanation. Preserve the selection while navigating within the form.

| Moment | Example wording | Behavior |
| --- | --- | --- |
| Ready | Choose a session | Show available choices and terms |
| Missing input | Choose a date to continue. | Associate the instruction with the group and move focus appropriately |
| Waiting | Reserving your place… | Prevent duplicate submissions and announce the transition once |
| Confirmed | Your place is reserved. | Use only after confirmation and show the relevant details |
| Capacity changed | This session just filled up. | Explain the alternative and preserve other entries |
| Result unknown | We could not confirm your reservation. | Offer a way to check before another attempt |

Keep persistent labels visible while typing. Examples and placeholders can supplement a label. Use local dates, measures and currencies. Keep the person's entered values when validation fails. Pair field messages with the relevant controls. Use a summary for multiple errors when it helps orientation.

## Complete the interaction

For a short choice, an inline disclosure may be sufficient. Use a modal only when the person needs a focused, separate decision. Name it, choose initial focus, keep keyboard focus inside while modal, provide an obvious close action, and return focus to the invoker when dismissed.

Show a change near its cause. If the session changes, update the displayed total and date together. Use motion to clarify the transition when useful. Respect reduced motion. Keep illustrations, examples and proposed copy distinguishable from actual claims.

See the WAI-ARIA [radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) and [modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) patterns.
