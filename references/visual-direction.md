# Visual direction

Use this when starting a visual exploration, preparing alternatives, or correcting a prototype that feels like a familiar template.

## Make the direction concrete

Choose a few decisions that can guide every screen:

- **Tone:** name a clear character such as editorial, technical, playful, quiet, luxurious, or austere. “Clean and modern” does not make a useful decision by itself.
- **Anchor:** choose the main color family or tonal center. Keep other colors subordinate and assign them a job.
- **Typography:** decide what carries the headlines and what carries body text, labels, and numbers. They can be one family with distinct weights, or a deliberate pairing.
- **Composition:** choose where attention lands, how dense the interface is, and what creates structure: columns, whitespace, a persistent shell, a large image, or a strong typographic hierarchy.

Ground those choices in the product's own material: its objects, language, places, routines, constraints, and supplied data. A bakery, an operations console, and a travel app should not become the same interface with different colors. For an app, identify the question the first screen answers and the product-specific object or action that can anchor its composition. For a landing page, derive the section order from the offer and its supporting evidence.

Useful tone families include editorial (content-led, typographic, often asymmetrical), precise minimal (aligned, dense where the work requires it, with restrained accents), atmospheric (dark or immersive surfaces with controlled light), and playful (friendly forms and color without sacrificing clarity). Treat these as starting points, not presets: map the user's words and product category to a tone, then choose type, shape, and color that fit it. Do not make a consumer product playful by default or a work tool cold by default.

State the direction briefly before a substantial build so the user can redirect it early. If the brief leaves a material preference unresolved, show a small set of distinct directions before investing in detailed screens.

When comparing directions, change decisions the user can judge: the product metaphor or approach, light/dark balance, information hierarchy, navigation, display typography, accent family, density, or composition. Keep the product goal and representative content stable. If the user delegates or asks you to proceed, recommend a direction and continue rather than blocking on a choice.

Choose a comparison artifact proportional to the decision: use direction cards when prose is enough; use first-screen candidates with the same sample content when visual composition is hard to judge in prose; build full interactive alternatives when the user requests them or when the unresolved question is about behavior, navigation, or recovery.

## Choose the opening format

Choose the first screen based on what users came to do.

- Start with useful content when users arrive to check, find, compare, or change something. This often fits dashboards, utilities, documentation, and news.
- Use a full visual introduction when seeing the product, offer, or subject is part of understanding its value. Keep the next action visible and make the content after the introduction easy to reach.
- Use a scroll driven scene when scrolling itself can explain a physical change, reveal ordered detail, or connect stages of a story. Give users a clear way to reach the useful content afterward.

Check that the opening serves the primary task at the target viewport. Keep introductory material brief when users need to act immediately. Read [interaction guidance](interaction.md#plan-motion-that-conveys-information) before building a scroll driven scene.

## Distinguish alternatives

When asked for options, vary decisions users can actually evaluate: information hierarchy, navigation model, density, content order, interaction pattern, or overall composition. Keep shared product requirements and content consistent so the comparison is meaningful. Do not make three colorways of one layout and call them three concepts.

## Combine tasks or modes

When a brief calls for two distinct modes, decide what users need to see together and whether the tasks have a natural order.

- Use one consistent layout when both tasks fit the same hierarchy and interaction pattern.
- Pair views on the same screen when users need to compare them or when a selection in one view changes the other.
- Use tabs or routes when each task requires the full working area and users can focus on one at a time.
- Use successive sections when one task naturally leads to the next and the user moves through them in order.

Choose the first visible task and the order at narrower widths. Keep the controls and information needed for a decision close together. For linked or switched views, decide which selections, filters, and draft inputs users expect to carry across.

## Build a small design vocabulary

Define only the tokens and patterns the prototype needs:

- A compact palette with clear surface, text, muted, border, primary, and status roles.
- A type scale with visibly different roles for display, section heading, body, label, and numeric data.
- A spacing rhythm and a consistent treatment for corners, borders, and elevation.
- Reusable buttons, fields, navigation, and repeated content patterns.

If the prototype belongs to an existing product, use its real design tokens and components instead of inventing another system. If it is greenfield, make choices that follow from the audience and task, and keep them consistent across screens.

## Avoid generic visual shortcuts

- Do not make every section a bordered card. Group content with spacing and alignment when that is enough.
- Do not use a gradient, glow, blur, glass effect, pill, eyebrow label, or shadow just to make a screen look “designed.” Use one only when it serves the chosen direction or communicates state.
- Do not repeat equal icon-and-title tiles for unrelated content. Give each section a layout that reflects its purpose.
- Do not use emoji or arbitrary Unicode glyphs as a substitute for meaningful icons.
- Do not invent impressive metrics, testimonials, customers, or product claims. Mark illustrative data as sample data when it could be mistaken for a real claim.
- Do not solve empty space by adding filler content. Revisit composition, scale, and grouping.
- Do not center every block or give every section the same rhythm. Let hierarchy and content decide alignment and spacing.

## Use rules, borders, and surfaces with intent

Before drawing a divider or wrapping content in a bordered card, ask what it communicates that spacing and alignment cannot. Prefer whitespace to group sections, shared edges to align them, and a subtle surface shift when separation needs more emphasis. Keep a line when it helps scan dense data, marks a real object boundary, explains overlap, or makes an editable control findable.

This is a design check, not a ban. Grids in maps, diagrams, tables, wireframes, and engineering tools may carry meaning or be part of the requested visual language.

## Use imagery with intent

Images should carry product meaning, establish atmosphere, or show the thing the user is choosing. Use supplied or project-owned images where possible. If using remote images, check that the preview can load them and add a fallback. Use a neutral, clearly labeled placeholder when the final asset is unavailable; avoid fake photos made from gradients and icons.

For more detail on typography, color, content, texture, and whitespace, inspect the relevant project design documentation or design-system source before inventing rules.
