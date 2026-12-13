# Quality review

Use this after a meaningful screen or interaction change and before handing off a prototype.

## Inspect the rendered screens

At the intended viewport size, check:

- Alignment: related labels, controls, columns, and cards share sensible edges and baselines.
- Wrapping: navigation, buttons, tabs, and short labels do not wrap or clip unexpectedly; long content wraps where intended.
- Sizing: text, icons, controls, and images have consistent scale; the main content fits without accidental overflow.
- Rhythm: spacing, type hierarchy, corners, borders, and elevation follow a coherent system.
- Contrast: text and controls remain legible on their actual surfaces, including muted, disabled, and status colors.
- Assets: images and icons load, have useful crops and dimensions, and do not leave broken or empty slots.
- Responsive behavior: the layout remains usable at the requested viewport and a narrower width when relevant.
- Whitespace and containment: each border, divider, shadow, or card wrapper has a clear job. Remove enclosing decoration that repeats grouping already expressed by spacing, alignment, or surface tone.
- Direction consistency: the chosen visual direction is visible in the rendered page, and alternatives differ in hierarchy, structure, or interaction rather than only color.

Inspect every changed screen in the browser or preview. A clean build does not prove that the layout is correct.

Compare panel edges, heading baselines, control rows, table columns, and repeated spacing in the rendered view. When something is off, trace the relevant grid, flex alignment, gap, padding, and computed styles before adjusting it. Check narrow layouts for labels or controls clipped at container edges.

Check that map labels, callouts, and moving markers remain legible and do not cover each other at the start, key transitions, and end of a route animation.

For a prototype with recorded design decisions, check the first screen, repeated components, responsive changes, and key states against those decisions. For motion that conveys information, inspect the start, the moments when the information changes, and the end. Check those states at the intended widths, especially when labels or controls move.

Compare repeated design tokens across screens and below the first viewport. Check that colors, typography, spacing, corners, borders, and elevation follow the project design system or the chosen direction. Record and resolve intentional exceptions.

When a continuous scene has a deterministic progress control, set it to the start, each important transition, and the end. Repeat the same values at relevant viewport widths and check that labels, geometry, and linked views stay aligned.

When motion changes a data visualization or product representation, change the relevant control or state and confirm that the motion, labels, and displayed values agree with the same underlying data and rules.

When CSS transitions are present, inspect the changed transition rules. Name the properties that should animate, such as `transform` or `opacity`, instead of applying `transition: all` to a component. Set a duration and easing that fit the interaction, and confirm both in the rendered interface. Keep unrelated layout or content changes immediate.

When a screen uses Canvas, check that its backing resolution accounts for `devicePixelRatio` and updates when the canvas size changes. Inspect the rendered canvas on a high density display for blurry lines or text. At the target and narrow viewport widths, check that labels and callouts stay inside the visible canvas or reposition cleanly.

Three rendering failures deserve a specific pass because source inspection often misses them:

1. **Misalignment:** compare shared edges, baselines, columns, and repeated controls in the rendered screen.
2. **Unintended wrapping:** check headlines, navigation, buttons, tabs, labels, and table cells at their actual widths.
3. **Styles or icons that resolve to nothing:** an unknown utility class, missing CSS token, or failed icon name can leave an element with default styling or no visible glyph while the source looks plausible. Inspect every icon and token-colored surface, including elements you did not just edit.
4. **The rest:** inspect the actual image for clipping, missing assets, unexpected overflow, contrast loss, and any other difference between source intent and rendered output.

When a rendered style is missing or differs from the source intent, inspect the element's computed styles and matching CSS rules. Check selector specificity, source order, and shorthand declarations for rules that override the intended value.

Also scan for the [generated-UI tells](taste/anti-patterns.md) in the chosen direction. Clear specific issues that make the page feel templated; do not replace removed ornament with filler.

If a build or route fails, confirm the browser is showing the current build rather than a stale last-good rendering. Read the actual compiler or console error, fix the named source, and recheck the affected route.

## Check the content and hierarchy

- The most important action is easy to find.
- The screen tells the user what it is for and what to do next.
- Labels, sample values, and page names fit the product domain and stay consistent.
- No invented claim, decorative section, or repeated card pattern distracts from the task.
- Shared navigation and shell elements behave consistently across routes.
- The first screen answers the product's main question; the primary action is close to the information needed to take it.
- Each subtitle or explanatory line helps users decide, act, recover, or understand data; remove copy that repeats a heading, visible control, or nearby notice.
- Repeated facts and totals agree across the screen and derive from one coherent set of sample data.
- There are no generic placeholder labels, arbitrary decorative badges, or fabricated customer and performance claims.

## Check behavior and accessibility

- Complete the primary path with mouse or touch, and with keyboard where supported.
- Confirm buttons, links, inputs, dialogs, tabs, and menus use appropriate semantics and focus states.
- Check that modal or popover behavior has an expected close path and that disabled controls look disabled.
- For forms, give each control a programmatic label and use suitable input types, `inputmode`, and `autocomplete`. Keep paste and autofill available. Associate field errors with their inputs, focus the first invalid field on submit, and announce asynchronous status changes when they are not otherwise conveyed to assistive technology.
- Confirm the prototype communicates simulated behavior instead of suggesting a real external operation occurred.
- Check that the shared shell is implemented once and that navigation does not reset state the user expects to keep.
- If the prototype uses motion, test with `prefers-reduced-motion: reduce`. Confirm that nonessential motion is reduced or removed and that users can still reach the same information and complete the same actions.

## Fix from evidence

Make targeted changes based on a visible defect or failed interaction, then recheck the affected screen or path. Do not revise a screen blindly before inspecting its render. If the same check produces no visible change twice, inspect whether the check applies to the rendered result before making another edit. Prefer project-owned or bundled images for reliable previews; if a remote image is necessary, verify it loads and provide a fallback. If the artifact will be exported to a canvas or image, avoid cross-origin images that can taint that export. If a check cannot be performed in the available environment, state exactly what remains unverified.
