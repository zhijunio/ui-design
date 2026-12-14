---
name: ui-design
description: Design, build, and verify runnable prototypes for product interfaces, landing pages, and interaction flows. Use when exploring how a product should look or behave before production implementation.
metadata:
  short-description: Design runnable product UI prototypes
---

# UI Design

Create a runnable prototype that people can use to inspect a product idea and try its main interaction.

## Choose the right boundary and framework

- Use a clearly named prototype workspace for a new exploration. Route production implementation to the existing application and follow its conventions.
- For a standalone review of an existing interface, use `ui-review` when available.
- Preserve the requested framework. In an existing prototype, inspect its package scripts and project structure and continue with its framework and package manager.
- If the user requests Next.js, use the existing Next.js router and project conventions. For a new Next.js prototype, scaffold or extend a Next.js project rather than substituting Vite. Read [Next.js support](references/nextjs.md) before implementing it.
- If no framework is specified, choose the smallest suitable stack for the requested screens and interactions. Explain setup choices that affect how the user runs it.

Choose a viewport for the requested product and platform. When the brief and project leave dimensions open, see [canvas sizes and static artifacts](references/canvases.md).

## Workflow

### 1. Frame the design problem

Identify the audience, goal, primary task, platform, fidelity, required screens, and constraints. Read relevant briefs, references, brand and design materials, and assets; separate confirmed requirements and facts from assumptions.

For apps, ground content and hierarchy in domain objects, the people and jobs behind the screens, and the question, next action, or evidence for each important screen. Use these to shape the content and hierarchy instead of a generic dashboard or card template. For landing pages, identify the audience, offer, evidence, and primary action. Do not invent product claims, customer quotes, or performance figures.

For a redesign or change to an existing interface, first audit only the affected routes, shared surfaces, and representative states. Trace each flow's entry, primary action, visible result, and relevant empty, error, cancellation, or recovery behavior. Inspect the running interface when available; use source and project documentation to understand active components, tokens, and data. Record what to preserve, requested changes, verified mismatches, and cross-screen inconsistencies; separate observed evidence from assumptions. Capture baseline screenshots with their viewport and state when available. Keep the audit within the feature's impact area; do not add unrelated product areas to the redesign scope. If the running interface or any required route or state cannot be inspected, record that limit; do not infer behavior from a screenshot or source alone.

Once the brief and any applicable audit are clear, ask only about unresolved decisions that could materially change the result. If decisions depend on one another and the host provides the grilling skill, use it to ask the current decision frontier in rounds of 2 to 3 questions, each with a recommended answer grounded in project facts. If the user's answer leaves a structural choice ambiguous, explain the unresolved trade-off and clarify once. Group independent material questions in one concise round. Without grilling, ask one concise question about the highest-impact unresolved dependent decision; follow up only if another decision would still materially change the result. State reasonable assumptions and continue only when project facts resolve the remaining ambiguity or the user has delegated those choices.

Resolve uncertainty about product behavior before using a prototype to explore its presentation. Use a prototype to compare visual hierarchy, layout, or interaction details when the intended product behavior is understood; do not use a visual mockup to decide what the product itself should do.

For a work app or dashboard, read [app-screen guidance](references/taste/app-screens.md); for a content-led consumer app, read [content-led app guidance](references/taste/app-screens-content.md) beside it. Read matching [app detail references](references/taste/app/) for KPIs, charts, tables, forms, shell/navigation, and visual values. Read [phone](references/taste/app/phone.md) or [watch](references/taste/app/watch.md) guidance for those devices.

### 2. Establish the design context and direction

Before choosing colors, fonts, or components, inspect the project for an existing DESIGN.md. For a redesign, use the current-state audit to distinguish existing behavior and visual rules to preserve from the requested changes; do not turn every observed inconsistency into scope automatically.

- If the project has DESIGN.md, read it first and follow it as the project's visual contract. If the applicable guidance disagrees with another source or with the active implementation, [resolve the conflict](references/design-systems.md#resolve-conflicts-in-design-guidance) before building the affected part. Do not rewrite or replace the document. Apply explicitly requested style changes in the prototype or product files.
- If there is no project DESIGN.md, you may consult public DESIGN.md references. Choose one that fits the product, audience, and requested mood; do not pick one arbitrarily. Treat it as a source of design guidance, not as a requirement to clone the referenced brand. See [design-system references](references/design-systems.md).
- When using a supplied screenshot, decide whether to borrow its style, follow its layout, or implement an approved design. Use the [reference and acceptance guidance](references/design-systems.md#use-a-screenshot-reference) for that choice.
- User-provided style instructions take precedence over a public reference. If no suitable reference exists, define a direction from the brief.

For a new direction, make the choices concrete: tone, visual anchor, typography character, density, composition, and how imagery or icons support the product. Define a compact shared vocabulary for colors, type roles, spacing, surfaces, corners, and repeated components.

Write interface copy from the user's task and the product's domain. Remove explanatory subtitles, decorative eyebrows, and repeated notices when they add no decision, action, recovery, or data context. Keep necessary data-source and simulated-behavior disclosures. Read the guidance for [copy](references/taste/copy.md), [color](references/taste/color.md), or [typography](references/taste/typography.md) as needed.

When the task and constraints are clear, recommend one direction. State the first-screen focus, the primary action where relevant, and why the direction fits, then continue within the agreed scope. Apply this default to new apps and landing pages without a project DESIGN.md.

Offer alternatives when the user asks to compare or needs to make a choice that would materially change the page structure or primary flow. Honor the requested number and format. Otherwise, start with concise direction cards and a recommendation. Use [the comparison guidance](references/visual-direction.md#compare-directions) to decide whether the choice needs side-by-side first screens or small interactive samples. Pause only the work that depends on a decision the user still needs to make. When the user has delegated the choice, select a direction and proceed.

Before detailing the first screen, decide whether users should enter directly into useful content, see a full visual introduction, or move through a scroll driven scene. Read [opening format guidance](references/visual-direction.md#choose-the-opening-format) when that choice is unclear.

For a landing page, consult the [Hallmark references](references/taste/UPSTREAM.md#hallmark) when you need help arranging the primary action and sections or reviewing the first screen. Apply the project’s design system and this skill’s workflow. If the links are unavailable, continue with the local opening format and quality guidance.

If the brief combines two distinct tasks or modes, decide [how they fit together](references/visual-direction.md#combine-tasks-or-modes) before detailing the screens.

Use project-owned or user-provided assets when available. When an image defines the composition, [select it before settling the layout](references/visual-direction.md#choose-imagery-before-layout-when-it-sets-the-composition). Avoid generic visual shortcuts such as filling every section with cards, gradients, glass, arbitrary badges, icon tiles, or repeated centered layouts. Use a divider or enclosing border only when it communicates a real boundary, supports scanning, marks overlap, or makes an editable control findable; prefer spacing, alignment, type, and surface tone when they express the same grouping.

Use [anti-patterns](references/taste/anti-patterns.md) when a screen feels templated or overdecorated. Use [texture](references/taste/texture.md) only when a physical object or a chosen direction calls for it; keep material effects focused on that object.

### 3. Plan screens, data, and shared structure

For a multi-screen flow, map the entry point, primary action, next screen or state, and a recovery or cancellation path. Decide routes, navigation, page hierarchy, and shared shell before writing detailed screens. Put repeated navigation and components in shared structures so state and active navigation behave consistently.

For each key screen, identify which fields, values, or assets answer the user's question and what action they support. When the project has data types or fixtures, use their fields, units, and states to shape realistic sample records. When the product is new, define the smallest data model needed to try the primary path. Derive repeated facts, totals, and comparisons from the same records. Keep labels and content specific to the product and within the agreed scope. Avoid placeholder copy and invented evidence.

For a multi-screen prototype or a complex interaction, record the decisions that guide implementation and review. Note what the first screen answers, which components and tokens to reuse, how the layout adapts, and which states to verify. Keep the decisions in the existing design notes or a short implementation plan.

When motion reveals information or links views, [plan what changes at each step](references/interaction.md#plan-motion-that-conveys-information) before implementing it.

Build the shared shell and rough screen skeletons first, then fill related screens in coherent groups so the whole flow becomes reviewable early. Read [interaction and navigation](references/interaction.md) when wiring a multi-screen flow.

For a sidebar with an icon rail, workspace switcher, nested navigation, or account menu, use the local [shell guidance](references/taste/app/shell.md) to choose the layout and alignment, and the [interaction guidance](references/interaction.md#shared-chrome-component-or-layout) to keep navigation state consistent.

### 4. Build the smallest convincing prototype

Implement the primary path and the states that change what the user sees or decides. Use local state and realistic sample data for tabs, dialogs, menus, filters, forms, loading, empty, error, and success states when they matter to the task. A prototype does not need a fake backend: make local behavior clear, and do not imply that a submission or integration reached a service.

Use existing project components and dependencies where available. Keep standalone dependencies proportionate to the design. Avoid adding a UI kit just to draw ordinary controls if it would impose an unrelated visual system. Use semantic controls, keyboard-accessible interactions, visible focus states, and touch-friendly targets.

### 5. Render and inspect

Start the project's documented local preview command when appropriate. Use the project's existing browser checks or the available browser tools to look for unintended horizontal overflow, broken images, and console errors at the intended viewport sizes and a relevant narrow size.

Review the rendered hierarchy, fit, wrapping, contrast, and cropping. For interactive screens, walk the primary path, back or cancel behavior, and one meaningful empty or error state. Check interaction feedback, expected navigation state, and keyboard or touch behavior where supported. When a flow promises to keep saved data across reloads, save a change through the UI, reload, and verify the saved value through the normal interface. Exercise the save failure and recovery behavior where the prototype implements it.

Base visual findings on the actual render. Fix concrete issues and repeat the affected checks at the same viewport and state. Follow the [quality review](references/quality.md) for the checks and evidence, and report any checks the available tools could not perform.

Scale the check to the work: inspect the rendered output for a static artifact; exercise the primary action and relevant states for an interactive screen; for multi-screen work or a substantial redesign, also check affected route continuity, shared components and tokens, and a recovery path where applicable. For an existing-interface change, compare the changed screens with the baseline captured during the current-state audit, using the same viewport and state where possible. If the environment prevented a baseline capture, record that limitation.

When the user requests independent usability review or a decision depends on whether someone unfamiliar with a multi-step flow can use it, use the independent walkthrough in `ui-review` when available. Report whether the walkthrough was completed and keep the functional checks above as part of the prototype handoff.

### 6. Hand off clearly

Provide the prototype path, preview instructions, and relevant screenshots with viewport sizes and visible states. Summarize the browser checks performed, which flows work, which use simulated data or behavior, and what remains unverified.

## Read references as needed

- [Visual direction](references/visual-direction.md): choose or compare a style and avoid generic generated-UI patterns.
- [Imagery](references/visual-direction.md#choose-imagery-before-layout-when-it-sets-the-composition): select and review images that shape the layout.
- [Screenshot evidence](references/quality.md#capture-and-deliver-screenshots): capture, store, and identify review screenshots.
- [Whitespace](references/taste/whitespace.md): decide when lines, borders, and containers earn their place.
- [Color](references/taste/color.md): create coherent light/dark palettes, readable contrast, and meaningful status/chart colors.
- [Typography](references/taste/typography.md): choose type roles and scale, including multilingual and CJK interfaces.
- [Copy](references/taste/copy.md): write specific labels, actions, empty/error states, and grounded sample content.
- [Anti-patterns](references/taste/anti-patterns.md): diagnose familiar generated-UI defaults and replace them with purposeful choices.
- [Texture](references/taste/texture.md): render a physical hero object or intentional surface depth without decorating the whole interface.
- [Canvas sizes and static artifacts](references/canvases.md): choose starting dimensions for screens and static work.
- [Design-system references](references/design-systems.md): inspect an existing or public DESIGN.md and apply it without overwriting the project's contract.
- [Next.js support](references/nextjs.md): scaffold or extend a Next.js prototype using its router, layouts, and client/server component boundaries.
- [Interaction and navigation](references/interaction.md): model honest local behavior and multi-screen flows.
- [Quality review](references/quality.md): inspect rendered screens, content, accessibility, and behavior before handoff.
- [App screens](references/taste/app-screens.md): design work-tool screens and dashboards from their data, jobs, and key question.
- [Content-led app screens](references/taste/app-screens-content.md): adapt the work-tool defaults for media, ordering, travel, consumer finance, and other content-led products.
- [Upstream references and history](references/taste/UPSTREAM.md): optional Hallmark reading, taste-skill source versions, and licenses.

## Source

The guidance under `references/` is adapted for Codex from [Open Vetta's Vetta UI Design skill](https://github.com/openvetta/open-vetta/tree/dev/packages/plugins/presets/vetta-ui-design/agent/skills/vetta-ui-design), replacing Vetta-specific canvas operations with project inspection, editing, and preview workflows. Source mapping, synchronization notes, and license information are in [UPSTREAM.md](references/taste/UPSTREAM.md).
