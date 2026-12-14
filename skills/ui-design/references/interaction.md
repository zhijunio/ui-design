# Interaction and navigation

Use this when the prototype contains multiple screens, a key task flow, controls that change visible state, or motion that conveys information.

## Model the flow first

Write down the entry point, the primary action, the next screen or state, and the recovery or cancellation path. Add secondary routes only when they support the brief. Keep navigation labels and page names consistent with the product language.

For each important screen, name the question the user has at that point, the information that answers it, and the next action the answer supports. Use this to set hierarchy and remove blocks that do not serve the task. Put the most frequent action near the information needed to make that decision.

Decide the domain data before duplicating values across components. Reuse the same sample record for repeated facts, and derive displayed totals and comparisons from it. Represent zero, missing, loading, empty, and error states distinctly when they affect the decision.

## Routing

Use the routing approach already present in the project. If none exists, choose a simple approach supported by its framework and follow its route conventions. Make the root route the natural entry point for a multi-screen prototype; direct loading of a named route should work.

Use the framework's client-side navigation link for internal screens so navigation does not cause an unnecessary full-page reload or discard expected shell state. In Next.js, use its `Link` and router APIs rather than adding React Router.

For view state users may want to bookmark, share, or restore after reload—such as search, filters, tabs, pagination, or expanded panels—keep the URL in sync and make direct links reproduce that view. Leave short-lived input state local when restoring or sharing it has no user value, and never put secrets or sensitive field values in the URL.

## Shared chrome: component or layout?

Choose based on whether repeated chrome must persist across route changes. Extract reused navigation and common UI into a shared component. Put persistent shell in the framework's shared layout when it must remain mounted as screens change. Keep route-specific state in the route or component that owns it.

Create a shared layout only when chrome must persist across navigation. A single-screen prototype, poster, slide deck, or infographic has nothing to persist. If one project presents distinct phone and desktop experiences, give each form factor the shell and navigation that fit it rather than stretching one shell across both.

## Make controls behave honestly

- Tabs switch content or view state.
- Menus and dialogs open and close, and can be dismissed in the expected ways.
- Forms accept input and provide visible validation or a clear local success state.
- Filters and search update the visible sample data.
- Buttons either perform the displayed action or are clearly disabled/unavailable.
- Loading, empty, error, and success states appear only when relevant to the task.

Use local component state for prototype behavior. Do not add timers or fake network calls merely to imitate a backend. If a real API, payment, login, or integration is outside scope, say so and make the local simulation explicit.

The browser canvas is not the interaction preview: use the rendered app. Verify interactions in the browser and inspect source only to explain a specific behavior that the preview cannot exercise.

## Prevent layout shifts when scrollbars change

Use `scrollbar-gutter: stable` where a classic scrollbar appearing or
disappearing would move content sideways. It reserves space with classic
scrollbars. Overlay scrollbars continue to take up no layout space.

- **List, table, or queue.** Apply it to the scrolling pane, such as the
  wrapper with `overflow-y: auto`. Keep the rule on the pane when the app
  shell fills the viewport and only its panels scroll.
- **Page-level dialog or drawer.** If locking document scroll moves the page,
  apply it to `html` so the viewport keeps the same gutter while locked. Keep
  one compensation method. Check computed padding and margins during the
  lock if the dialog library already compensates for scrollbar width. Align
  full-width headers and fixed controls to the content edge before and after
  opening the overlay.
- **Centered content.** Use `stable both-edges` only when a single gutter
  visibly shifts the center. A single gutter preserves more room in dense
  tables and sidebars.

With classic scrollbars, `stable` can reserve space even when
`overflow: hidden` hides the scrollbar. A fixed shell or a short page can
therefore show an empty gutter when the rule is applied to `html`. Use the
[preview checks](quality.md#inspect-the-rendered-screens) for the affected layout.
[CSS Overflow specification](https://drafts.csswg.org/css-overflow-3/#scrollbar-gutter-property)

## Keep interaction proportional

Interactive product screens should support the primary path end to end. Static posters, slides, and illustrations should stay static unless the user asks otherwise. Do not add hover-only behavior for a control that also needs to work by keyboard or touch.

## Plan motion that conveys information

Before implementing scroll-driven scenes or linked visualizations, write down the trigger, what changes, what the user learns at each step, and the next action once the sequence ends. Set the length of each stage by the time needed to read its content or use its controls. If the scene stays fixed while the user scrolls, decide where it releases and what follows in normal page flow.

Tie each meaningful visual change to a product state, domain rule, or data field. Derive labels, figures, and linked chart or object states from the same data. If the prototype uses illustrative values, keep them consistent and identify them as sample data where needed.

Decide how users will reach the same states with touch, keyboard, and reduced motion. Use a static sequence when users only need to read the states. Use accessible controls when they need to select or compare states.

Make animations interruptible: when input changes during a transition, retarget from the current state without replaying from the beginning or delaying the product state. Check rapid repeated input. Automatically moving, blinking, or scrolling content that starts on its own, lasts more than five seconds, and appears alongside other content needs a pause, stop, or hide control unless that motion is essential. See [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide).

For a continuous scroll or canvas scene, provide a deterministic way to set its normalized progress when that makes visual inspection easier. Use it to revisit the same checkpoints without relying on scroll timing.

## Verify the path

With the preview open, walk the primary path from its entry point. Check back, cancel, and one meaningful failure or empty state where relevant. Confirm that focus is visible, controls are reachable by keyboard, and route transitions do not discard state unexpectedly.
