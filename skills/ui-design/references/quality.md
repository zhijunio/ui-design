# Quality review

Use this after a meaningful screen or interaction change and before handing off a prototype.

## Run repeatable browser checks

Start with the changed routes and representative states at the target viewport and a relevant narrow size. Reuse the project's browser checks where available and use the browser's inspection tools for the rest.

- Compare the document's scrollable width with the viewport width. If the page scrolls horizontally, locate the element causing it. A wide table or carousel can scroll inside its own container when the page and its controls still fit as intended.
- Check that the images expected in each state load. Scroll lazy-loaded images into view before checking them. For a missing image, inspect the failed request or resolved asset path when the browser exposes it.
- Check for console errors and uncaught exceptions from page load through the primary interaction. Capture the exact error and the route or action that reproduces it. When comparing a change with a baseline, identify errors already present there.

Record the route or screen, state or reproduction steps, viewport size, and result. After fixing a defect, repeat the same check under the same conditions. Record any check the available tools could not perform.

## Capture and deliver screenshots

Capture screenshots that demonstrate the screens and states needed to review the requested work. Use the requested or project-defined viewport. When the task spans device sizes, capture a representative primary view at each relevant size. When it spans interaction states, capture the primary result and the one or two states material to the design decision, such as an empty state, error recovery, or saved confirmation. Capture a full page only when the page's section order or overall rhythm needs review.

For a before-and-after comparison, keep the viewport and state the same. After revisions, refresh only evidence affected by the change. Recheck other screens when a shared component, token, or asset could affect them.

Save screenshots with the task's existing review evidence or in its established output location. In the handoff, link each screenshot and identify its viewport and visible state. Include any comparison assumptions and note when an unavailable browser or interaction prevented evidence capture.

## Inspect the rendered screens

After the repeatable checks, inspect the following aspects of the rendered screens at the intended viewport size.

- Alignment: related labels, controls, columns, and cards share sensible edges and baselines.
- Wrapping: navigation, buttons, tabs, and short labels do not wrap or clip unexpectedly; long content wraps where intended.
- Sizing: text, icons, controls, and images have consistent scale; the main content fits without accidental overflow.
- Rhythm: spacing, type hierarchy, corners, borders, and elevation follow a coherent system.
- Contrast: text and controls remain legible on their actual surfaces, including muted, disabled, and status colors.
- Assets: images and icons load, have useful crops and dimensions, and do not leave broken or empty slots.
- Responsive behavior: check the requested viewport and a relevant narrow width. Check any intermediate width where the layout changes between columns and a stack. On a short phone viewport, scroll to the end and check that fixed or sticky controls leave the last content and actions reachable.
- Whitespace and containment: each border, divider, shadow, or card wrapper has a clear job. Remove enclosing decoration that repeats grouping already expressed by spacing, alignment, or surface tone.
- Direction consistency: the chosen visual direction is visible in the rendered page, and alternatives differ in hierarchy, structure, or interaction rather than only color.

Inspect every changed screen in the browser or preview. A clean build does not prove that the layout is correct.

When the design uses a screenshot reference, apply the [acceptance checks for its intended use](design-systems.md#use-a-screenshot-reference). Record the comparison viewport, visible state, and any assumptions needed to interpret the reference.

Compare panel edges, heading baselines, control rows, table columns, and repeated spacing in the rendered view. When something is off, trace the relevant grid, flex alignment, gap, padding, and computed styles before adjusting it. Check narrow layouts for labels or controls clipped at container edges.

When the page has a [sidebar](taste/app/shell.md#sidebar-alignment-and-density), compare its icon and label columns across the header, nav groups, and footer. Check that long labels clear trailing controls and that the sidebar header aligns with the main top bar when they share a band.

For a [collapsible rail](taste/app/shell.md#collapse-to-an-icon-rail), toggle it in both directions and reverse mid-transition. Tab through the collapsed links to check their names and visible focus. With reduced motion enabled, confirm the state changes without a slide or fade.

If [scrollbar changes](interaction.md#prevent-layout-shifts-when-scrollbars-change) can shift the layout, test in an environment with classic scrollbars. Add or expand rows until the pane overflows and compare the position of its trailing values and actions. Open and close a scroll-locking dialog or drawer and compare the page content and fixed controls. Check a short page or non-scrolling shell for an unnecessary empty gutter.

Check that map labels, callouts, and moving markers remain legible and do not cover each other at the start, key transitions, and end of a route animation.

For a prototype with recorded design decisions, check the first screen, repeated components, responsive changes, and key states against those decisions. For motion that conveys information, inspect the start, the moments when the information changes, and the end. Check those states at the intended widths, especially when labels or controls move.

Compare repeated design tokens across screens and below the first viewport. Check that colors, typography, spacing, corners, borders, and elevation follow the project design system or the chosen direction. Record and resolve intentional exceptions.

When a continuous scene has a deterministic progress control, set it to the start, each important transition, and the end. Repeat the same values at relevant viewport widths and check that labels, geometry, and linked views stay aligned.

When motion changes a data visualization or product representation, change the relevant control or state and confirm that the motion, labels, and displayed values agree with the same underlying data and rules.

When CSS transitions are present, inspect the changed transition rules. Name the properties that should animate, such as `transform` or `opacity`, instead of applying `transition: all` to a component. Set a duration and easing that fit the interaction, and confirm both in the rendered interface. Keep unrelated layout or content changes immediate.

When a screen uses Canvas, check that its backing resolution accounts for `devicePixelRatio` and updates when the canvas size changes. Inspect the rendered canvas on a high density display for blurry lines or text. At the target and narrow viewport widths, check that labels and callouts stay inside the visible canvas or reposition cleanly.

Check that icons and styles resolve in the browser. An unknown utility class, missing CSS token, or failed icon name can leave an element with default styling or no visible glyph while the source looks plausible. Inspect the icons and token-colored surfaces on the changed screens.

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
- Confirm buttons, links, inputs, dialogs, tabs, and menus use appropriate semantics and focus states. Tab through the page to check that sticky headers and action bars leave the focused control and its indicator visible.
- Check that modal or popover behavior has an expected close path and that disabled controls look disabled.
- For forms, give each control a programmatic label and use suitable input types, `inputmode`, and `autocomplete`. Keep paste and autofill available. Associate field errors with their inputs, focus the first invalid field on submit, and announce asynchronous status changes when they are not otherwise conveyed to assistive technology.
- Confirm the prototype communicates simulated behavior instead of suggesting a real external operation occurred.
- Check that the shared shell is implemented once and that navigation does not reset state the user expects to keep.
- If the prototype promises that an edit survives reload, change a recognizable value through the UI, complete the save action, and reload. Reopen the saved record through its normal entry point and verify the exact value. If the prototype supports failed saves, exercise one and check the feedback, the integrity of the last successful save, and the intended recovery path.
- If the prototype uses motion, test with `prefers-reduced-motion: reduce`. Confirm that nonessential motion is reduced or removed and that users can still reach the same information and complete the same actions.

## Fix from evidence

Make targeted changes based on a visible defect or failed interaction, then recheck the affected screen or path. Do not revise a screen blindly before inspecting its render. If the same check produces no visible change twice, inspect whether the check applies to the rendered result before making another edit. Prefer project-owned or bundled images for reliable previews; if a remote image is necessary, verify it loads and provide a fallback. If the artifact will be exported to a canvas or image, avoid cross-origin images that can taint that export. If a check cannot be performed in the available environment, state exactly what remains unverified.
