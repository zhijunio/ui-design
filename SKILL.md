---
name: ui-design
description: Design and build standalone, runnable product UI prototypes with React, Next.js, or the framework already used by the project. Use to explore or review an interface, screen set, landing page, or interaction flow before production implementation; not for ordinary edits to a production UI.
metadata:
  short-description: Design runnable product UI prototypes
---

# UI Design

Create an honest, runnable prototype that makes a product idea easy to inspect and discuss. Treat it as a small front-end project, not a picture. Keep a new exploration separate from production code unless the user asks to implement the design in an existing application.

## Choose the right boundary and framework

- For a new exploration, create or use a clearly named prototype workspace. Do not quietly alter the production application.
- For a request to build, fix, or restyle a production application, work in that application and follow its architecture and design system. Do not create a parallel prototype unless asked.
- Preserve the requested framework. In an existing prototype, inspect its package scripts and project structure and continue with its framework and package manager.
- If the user requests Next.js, use the existing Next.js router and project conventions. For a new Next.js prototype, scaffold or extend a Next.js project rather than substituting Vite. Read [Next.js support](references/nextjs.md) before implementing it.
- If no framework is specified, choose the smallest suitable stack for the requested screens and interactions. Explain setup choices that affect how the user runs it.
- For a static visual, keep the artifact static. Add navigation and state only when they help answer the design question. Do not invent app navigation for posters, slides, or other static work.
- If the user asks only for a UI review, keep it read-only: inspect the existing artifact, report evidence-based findings and recommendations, and stop. Make changes only when the user asks for them.

## Product type and default canvas

Choose the product type from the user's request before selecting a viewport. Do not default to a phone canvas for a desktop dashboard. Use these dimensions as starting points when no device, output size, or project convention is specified. They are design canvases, not fixed browser viewport constraints.

| Product type | Default canvas | What matters |
| --- | --- | --- |
| Mobile screen | 390 × 844 | One primary action; thumb reach; full state coverage. |
| Watch app | 208 × 248 | Glanceable information and target-device dimensions. |
| Desktop app / dashboard | 1440 × 900 | Real density; aligned grid; no empty middle. |
| Landing page | 1440 × 2400 | Hero → proof → CTA rhythm. |
| Slide | 1920 × 1080 | One idea; large type; generous margins. |
| Poster / social | 1080 × 1440 | One focal point; strong scale contrast. |
| Square social post | 1080 × 1080 | Use when the requested output is square. |
| Infographic / chart | Fit to content; no fixed default | Honest data, labeled axes, readable legend. |
| A4 print, portrait | 794 × 1123 at 96 dpi; 2480 × 3508 at 300 dpi | Use 300 dpi only when the user asks for print. |

An explicit device or output size takes precedence. A project can mix product types; size each screen or artifact for its actual target. For phone-specific or watch-specific guidance, read the corresponding guidance under `references/taste/app/`.

## Workflow

### 1. Frame the design problem

Identify the audience, goal, primary task, platform, fidelity, required screens, and constraints. Read the brief, references, brand material, assets, and project design files. For an existing product, inspect relevant routes, shared components, style tokens, and data definitions before asking questions. Separate confirmed requirements and facts from assumptions. Ask about unanswered decisions that would materially change the result. When those decisions depend on one another and the host provides the grilling skill, use it to ask the current decision frontier in rounds of 2 to 3 questions, each with a recommended answer grounded in project facts. If the user gives a vague answer to a structural choice, clarify the unresolved choice once. For independent material questions, use one concise grouped round. If grilling is unavailable, ask one concise question about the highest-impact unresolved dependent decision, then follow up only if another decision would still materially change the result. State reasonable assumptions and continue only when project facts resolve the remaining ambiguity or the user has delegated those choices.

Resolve uncertainty about product behavior before using a prototype to explore its presentation. Use a prototype to compare visual hierarchy, layout, or interaction details when the intended product behavior is understood; do not use a visual mockup to decide what the product itself should do.

For an application, identify its domain objects, the people and jobs behind the screens, the main question each important screen answers, and the action or evidence that follows. Use these to shape the content and hierarchy instead of starting from a generic dashboard or card template. For a landing page, identify the audience, offer, evidence, and primary action. Do not invent product claims, customer quotes, or performance figures.

For a work app or dashboard, read [app-screen guidance](references/taste/app-screens.md); for a content-led consumer app, read [content-led app guidance](references/taste/app-screens-content.md) beside it. Read matching [app detail references](references/taste/app/) for KPIs, charts, tables, forms, shell/navigation, and visual values. Read [phone](references/taste/app/phone.md) or [watch](references/taste/app/watch.md) guidance for those devices.

### 2. Establish the design context and direction

Before choosing colors, fonts, or components, inspect the project for an existing DESIGN.md.

- If the project has DESIGN.md, read it first and follow it as the project's visual contract. Do not rewrite or replace it. Change the visual style only when the user explicitly asks for a style change; then make the requested change in the prototype or product files without silently rewriting the design document.
- If there is no project DESIGN.md, you may consult public DESIGN.md references. Choose one that fits the product, audience, and requested mood; do not pick one arbitrarily. Treat it as a source of design guidance, not as a requirement to clone the referenced brand. See [design-system references](references/design-systems.md).
- When a supplied screenshot informs the direction, use [the screenshot guidance](references/design-systems.md#derive-rules-from-a-screenshot) to carry its visual patterns across screens.
- User-provided style instructions take precedence over a public reference. If no suitable reference exists, define a direction from the brief.

For a new direction, make the choices concrete: tone, visual anchor, typography character, density, composition, and how imagery or icons support the product. Define a compact shared vocabulary for colors, type roles, spacing, surfaces, corners, and repeated components.

Write interface copy from the user's task and the product's domain. Remove explanatory subtitles, decorative eyebrows, and repeated notices when they add no decision, action, recovery, or data context. Avoid generic AI-sounding filler while keeping necessary data-source and simulated-behavior disclosures. Read the guidance for [copy](references/taste/copy.md), [color](references/taste/color.md), or [typography](references/taste/typography.md) when those decisions need more guidance. For posters, slides, and infographics without an established design system, state a direction as tone, anchor hue, type pairing, and composition before building; see [directions](references/taste/directions.md) and [whitespace](references/taste/whitespace.md).

When the user asks for alternatives, provide the requested number. Make the options meaningfully different in product approach, information hierarchy, navigation, page structure, density, or primary interaction; do not present color variations of one template as distinct concepts. Keep shared requirements and sample content consistent so the options can be compared. When direction is materially unresolved, offer a small set of concise direction cards before detailed implementation; if the user delegates the choice or asks you to proceed, recommend a fit and continue.

For a new app or landing page with no project DESIGN.md or explicit style direction, normally sketch three concise directions before detailed implementation. For app directions, vary the product-specific screen structure or primary interaction as well as the visual language. These are direction proposals, not three full prototypes; build every option only when the user asks for that.

If a choice would materially change the page structure or primary flow, present the viable directions and pause for the user's choice unless they have asked you to decide or continue. Continue independent work that does not depend on that choice.

Before detailing the first screen, decide whether users should enter directly into useful content, see a full visual introduction, or move through a scroll driven scene. Read [opening format guidance](references/visual-direction.md#choose-the-opening-format) when that choice is unclear.

If the brief combines two distinct tasks or modes, decide [how they fit together](references/visual-direction.md#combine-tasks-or-modes) before detailing the screens.

Use project-owned or user-provided assets when available. Avoid generic visual shortcuts such as filling every section with cards, gradients, glass, arbitrary badges, icon tiles, or repeated centered layouts. Use a divider or enclosing border only when it communicates a real boundary, supports scanning, marks overlap, or makes an editable control findable; prefer spacing, alignment, type, and surface tone when they express the same grouping.

Use [anti-patterns](references/taste/anti-patterns.md) when a screen feels templated or overdecorated. Use [texture](references/taste/texture.md) only when a physical object or a chosen direction calls for it; keep material effects focused on that object.

### 3. Plan screens, data, and shared structure

For a multi-screen flow, map the entry point, primary action, next screen or state, and a recovery or cancellation path. Decide routes, navigation, page hierarchy, and shared shell before writing detailed screens. Put repeated navigation and components in shared structures so state and active navigation behave consistently.

For each key screen, identify which fields, values, or assets answer the user's question and what action they support. When the project has data types or fixtures, use their fields, units, and states to shape realistic sample records. When the product is new, define the smallest data model needed to try the primary path. Derive repeated facts, totals, and comparisons from the same records. Keep labels and content specific to the product and within the agreed scope. Avoid placeholder copy and invented evidence.

For a multi-screen prototype or a complex interaction, record the decisions that guide implementation and review. Note what the first screen answers, which components and tokens to reuse, how the layout adapts, and which states to verify. Keep the decisions in the existing design notes or a short implementation plan.

When motion reveals information or links views, [plan what changes at each step](references/interaction.md#plan-motion-that-conveys-information) before implementing it.

Build the shared shell and rough screen skeletons first, then fill related screens in coherent groups so the whole flow becomes reviewable early. Read [interaction and navigation](references/interaction.md) when wiring a multi-screen flow.

### 4. Build the smallest convincing prototype

Implement the primary path and the states that change what the user sees or decides. Use local state and realistic sample data for tabs, dialogs, menus, filters, forms, loading, empty, error, and success states when they matter to the task. A prototype does not need a fake backend: make local behavior clear, and do not imply that a submission or integration reached a service.

Use existing project components and dependencies where available. Keep standalone dependencies proportionate to the design. Avoid adding a UI kit just to draw ordinary controls if it would impose an unrelated visual system. Use semantic controls, keyboard-accessible interactions, visible focus states, and touch-friendly targets.

### 5. Render and inspect

Use the preview or browser tools available in this environment. Start the project's documented local preview command when appropriate. Inspect the actual rendered screens at their intended viewport sizes and, when relevant, a narrower size. For interactive interfaces, walk the primary path, back/cancel behavior, and one meaningful empty or error state. Check that changed screens fit, text wraps, contrast is legible, navigation preserves expected state, and controls work with keyboard or touch where supported. For static artifacts, inspect visual fit, legibility, and cropping without inventing interaction checks.

Do not treat source inspection or a successful build as visual verification. Fix concrete issues found in the render, then recheck affected screens. Read [quality review](references/quality.md) before handoff. If browser preview is unavailable, report the limitation and the strongest checks actually completed.

Scale the check to the work: inspect the rendered output for a static artifact; exercise the primary action and relevant states for an interactive screen; for multi-screen work or a substantial redesign, also check affected route continuity, shared components and tokens, and a recovery path where applicable. Before changing an existing interface, capture the affected screens and states as a baseline where the environment allows it. Save the baseline with the task's other review evidence, note its viewport, and compare the changed screens against it.

### 6. Hand off clearly

For a read-only UI review, report the reviewed scope, findings and recommendations, evidence with relevant viewports, and anything that could not be verified. For a prototype, provide its path and run or preview instructions, relevant screenshot paths and viewports, which flows are clickable, and what remains simulated or out of scope. Distinguish prototype completeness from production readiness. Keep the summary short and do not claim checks that were not performed.

## Read references as needed

- [Visual direction](references/visual-direction.md): choose or compare a style and avoid generic generated-UI patterns.
- [Directions](references/taste/directions.md): choose a deliberate direction for posters, slides, and infographics.
- [Whitespace](references/taste/whitespace.md): decide when lines, borders, and containers earn their place.
- [Color](references/taste/color.md): create coherent light/dark palettes, readable contrast, and meaningful status/chart colors.
- [Typography](references/taste/typography.md): choose type roles and scale, including multilingual and CJK interfaces.
- [Copy](references/taste/copy.md): write specific labels, actions, empty/error states, and grounded sample content.
- [Anti-patterns](references/taste/anti-patterns.md): diagnose familiar generated-UI defaults and replace them with purposeful choices.
- [Texture](references/taste/texture.md): render a physical hero object or intentional surface depth without decorating the whole interface.
- [Product type and default canvas](#product-type-and-default-canvas): choose the starting dimensions for mobile, watch, desktop, landing page, slide, poster, infographic, and print work.
- [Design-system references](references/design-systems.md): inspect an existing or public DESIGN.md and apply it without overwriting the project's contract.
- [Next.js support](references/nextjs.md): scaffold or extend a Next.js prototype using its router, layouts, and client/server component boundaries.
- [Interaction and navigation](references/interaction.md): model honest local behavior and multi-screen flows.
- [Quality review](references/quality.md): inspect rendered screens, content, accessibility, and behavior before handoff.
- [App screens](references/taste/app-screens.md): design work-tool screens and dashboards from their data, jobs, and key question.
- [Content-led app screens](references/taste/app-screens-content.md): adapt the work-tool defaults for media, ordering, travel, consumer finance, and other content-led products.
- [Upstream reference files and history](references/taste/UPSTREAM.md): source mapping, synchronization guidance, attribution, and provenance and license details for the adapted references.

## Source

The guidance under `references/` is adapted for Codex from [Open Vetta's Vetta UI Design skill](https://github.com/openvetta/open-vetta/tree/dev/packages/plugins/presets/vetta-ui-design/agent/skills/vetta-ui-design), replacing Vetta-specific canvas operations with project inspection, editing, and preview workflows. Source mapping, synchronization notes, and license information are in [UPSTREAM.md](references/taste/UPSTREAM.md).
