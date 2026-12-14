---
name: ui-review
description: Review an existing interface or prototype and report evidence-based findings on layout, hierarchy, responsiveness, accessibility, and interactions. Use for a read-only review of a screen, screenshots, or a user flow, including an independent walkthrough when needed.
---

# UI review

Inspect the requested screens, roles, and tasks. Keep product source and design documents read-only. When the user also requests implementation, use the findings to inform the separate implementation work.

## Run an independent walkthrough when needed

Use one walkthrough when the user requests independent usability review or a decision depends on whether a newcomer can find the entry point, interpret feedback, or recover during a multi-step flow. Use a reviewer who did not build the interface and can operate the running preview.

1. Share the preview entry, target viewport, and test data or account when needed. Give the role and goal if the interface alone cannot supply them. Let the reviewer find the route through the interface without the intended click sequence, source code, or design rationale during this first pass.
2. Have the reviewer try one primary path and record the path they took, where they hesitated or got blocked, what they expected, and what the interface did. Include the viewport and a screenshot or reproduction steps in the [findings](#report-findings). Verify reported problems against the observed state before assigning a cause.
3. If an independent reviewer or running preview is unavailable, continue with the applicable review checks and state that independent interaction was unverified. Use walkthrough findings to assess the observed flow. The prototype owner still runs the relevant functional checks after any fixes.

## Inspect the interface

1. Identify what the user should be able to understand or do. Determine which views, states, and viewport sizes matter to that task.
2. Read the applicable `DESIGN.md`, brief, and component conventions. Use them to establish expected behavior and visual treatment. When the project defines neither, evaluate the observed result against the user task and comparable screens in the same product.
3. Capture or inspect the actual interface at the target viewport and a relevant narrow size. For an interactive flow, exercise the primary action and a relevant cancel, recovery, empty, or error state. A static screenshot provides evidence about its visible state. Use a running preview to verify behavior.
4. Compare repeated controls, spacing, alignment, wrapping, and contrast. Check whether the primary action and the information needed to take it are easy to find. For interactive work, check visible keyboard focus, labels, and focus order. Where relevant, check whether forms communicate errors and whether reduced-motion preferences preserve access to all content and actions.
5. When investigating unexpected rendering, inspect the computed styles or affected component. For a before-and-after review, capture matching viewports and states.

## Check accessibility

- Verify accessible names for controls, labels for fields, and meaningful link text. Decorative icons should not add confusing names.
- Exercise keyboard access with real input. Confirm visible focus, sensible tab order, and keyboard equivalents for hover-only actions. Check that sticky bars leave focused controls visible and that a skip link bypasses repeated navigation where needed. Do not infer keyboard behavior from a screenshot.
- For modal dialogs, check initial focus, focus containment, Escape behavior, return focus, and whether opening them unexpectedly scrolls the page.
- Check native semantics and required ARIA relationships, including heading order and list/table structure. Prefer native elements and existing accessible primitives; do not recommend redundant ARIA.
- For forms, check that helper text and errors are associated with fields, invalid state is exposed, required fields are clear, and disabled actions explain what is needed. Verify that critical errors and loading states are announced when relevant, expandable controls expose their state, and a toast is not the only way to receive critical information.
- Check that text and icons meet the applicable contrast target and that state is not communicated by color alone. For images, distinguish meaningful alt text from decorative images; check captions for video with speech and reduced-motion behavior for non-essential animation.
- Report only issues supported by the inspected interface, interaction, or source. Keep the review read-only, avoid unnecessary ARIA or library migrations, and suggest minimal, project-consistent corrections.

## Check web behavior

Use the checks that apply to the screens and flows under review.

- **Navigation.** Use links for destinations and buttons for actions. Verify that links support opening in a new tab with a modifier key or middle click. For shareable views, open the copied URL and use Back and Forward to verify that filters, tabs, or pagination restore as expected.
- **Forms.** Check that labels can activate their controls, paste and autofill work where appropriate, and a pending submission cannot be triggered again. If users can lose an unsaved draft or delete data, verify the relevant warning, confirmation, or undo path.
- **Content and images.** Try empty values and unusually long names or translations. Confirm that truncation leaves enough information to identify the item. Check that media reserves its final dimensions before loading and that critical images in the first viewport appear without waiting for lazy loading.
- **Touch and overlays.** On a touch viewport, check that users can zoom. Scroll a dialog or drawer to its boundaries and verify that the background stays in place when the overlay is meant to contain scrolling.

For a broader review, consult [Vercel's Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md).

## Verify the evidence

- **Expected result.** Identify the requirement that applies to the screen and state. Use an applicable design rule, a requirement of the user task, or a direct contradiction between comparable states in the same flow. Check for documented exceptions. Treat drafts, similarly named tokens, and repeated values as leads until you establish which rules govern the surface.
- **Observed result.** Show where the interface departs from that expectation. Verify usability and behavior in the preview or through user-provided evidence that captures the issue. For a source-based claim, trace the active route, component variant, styles, and resolved values that reach the affected state. A screenshot can verify a visible difference. Cite a code cause only when you can trace it.
- **Proposed correction.** Recommend a specific change when the evidence supports it. Name the existing token, component, or variant to reuse when it governs the affected state. If the problem is verified and the correct fix is still uncertain, report the problem and state what decision or evidence would resolve it.

Before reporting, reopen the cited sources and check for intentional differences, inactive code, and overlapping findings. Report each verified root cause once. Keep observations with an unverified cause scoped to what you can reproduce or see.

## Report findings

- Order findings by their effect on the user's task. For each finding, identify the screen and state, describe what happens and why it matters, cite evidence, and suggest a specific correction where the evidence supports one.
- Include the viewport and a screenshot or reproduction steps for each visual or interaction finding. Use source locations when they help explain the cause.
- State the scope you checked and any limits, such as a missing preview, unavailable state, or screenshot-only input. Keep suspected issues separate from verified findings. If you find no issue within the reviewed scope, say so.

The evidence rules are adapted from [ibelick's improve-ui](https://github.com/ibelick/skills/tree/main/skills/improve-ui), and the accessibility checklist from [fixing-accessibility](https://github.com/ibelick/skills/tree/main/skills/fixing-accessibility). See the [upstream MIT license](LICENSE.ibelick).
