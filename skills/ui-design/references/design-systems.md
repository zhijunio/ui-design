# Design system references

Read this when a project contains DESIGN.md, the user supplies a design-system document or screenshot, or the visual direction would benefit from an existing public DESIGN.md.

## Use the project's design contract first

1. Inspect the target project for DESIGN.md before choosing a palette, typeface, component style, or layout language. Read the file in full enough to understand its tokens, rules, and exceptions.
2. Follow the in-scope project document as the visual contract. Reuse its color roles, typography, spacing, surfaces, components, and responsive rules. Do not rewrite, reformat, replace, or silently "improve" DESIGN.md.
3. If the user explicitly requests a different visual style, apply that change to the prototype or requested product files. Leave DESIGN.md unchanged unless the user separately asks to update the document.
4. If multiple DESIGN.md files exist, identify which one governs the target app or package. Prefer the closest applicable project-level document, and read parent guidance when it clearly applies.

## Resolve conflicts in design guidance

1. Verify that the rules apply to the same screen, component variant, viewport, and state. Check for documented exceptions. When a rule appears to disagree with the implementation, trace the active component and its resolved value before calling it a conflict.
2. Apply the governing rule when the project defines precedence. If the implementation differs from that rule, treat the difference as a deviation and apply the rule within the task's scope. If competing rules have no clear precedence and the choice would change the overall direction, page structure, or primary flow, present the options and pause the affected work until the user chooses or delegates the decision.
3. For a reversible local choice or a delegated decision, use the best-supported interpretation for the target screen. Record the conflicting sources, the affected screen or state, and the rule applied with its reason. Surface material conflicts in the direction discussion and note local decisions in the design notes or handoff.

## Use a screenshot reference

Before building, identify which use the user intends and what should carry over to the target screen. If that choice is unclear and would materially change the layout or required fidelity, clarify it. For a reversible choice, state the assumption and proceed. Adapt third-party references using the project's own content, components, and visual identity.

| Use | Carry into the prototype | Verify in the rendered view |
| --- | --- | --- |
| **Borrow the visual style** | Extract reusable patterns such as palette roles, type hierarchy, density, surface treatment, and spacing rhythm. Apply them to the target product's content and structure. | Check that the chosen visual patterns are visible and consistent across the target screens. Check legibility and hierarchy with the target product's own content. |
| **Follow the layout** | Preserve the main regions, reading order, alignment, and relative proportions that serve the task. Apply the project's visual language and fit the real content. | Compare region placement, column balance, shared edges, and the position of the primary action. At relevant narrower widths, check the reordered content and confirm that the action remains reachable. |
| **Implement an approved design** | Use the approved project design for the depicted screens and states. Preserve its agreed composition, type hierarchy, component treatment, and asset crops. Reuse the corresponding tokens and components when the source is available. | Compare the approved reference and the browser render side by side at the same CSS viewport, content, and state where known. Check region sizes, alignment, typography, spacing, and asset crops. Record intentional adjustments and their reasons. |

For a comparison that depends on dimensions, record the reference's known CSS viewport, image size or scale, visible region, and state. Image pixels may include device scaling, cropping, or a full-page capture. Treat dimensions inferred from pixels as estimates. If the viewport or scale is unknown, state the comparison assumptions and assess relative proportions.

Design widths and states the reference does not show from the product requirements and project conventions. Verify them at the relevant viewports and through the normal interactions.

## Choose a public reference when the project has none

When no project DESIGN.md exists, an existing public DESIGN.md may be used as a starting point. Prefer a user-provided reference. Otherwise choose one whose visual language fits the product type, audience, content, and requested tone. The [getdesign.md collection](https://getdesign.md/) is one available catalog; it groups examples by product category and links each design document.

Read the selected DESIGN.md, and inspect its preview or screenshots when available. Extract only the rules that help this product: palette roles, type hierarchy, component behavior, spacing, density, and responsive treatment. A brand analysis is a reference, not permission to copy brand assets, names, claims, or a complete branded page.

If several references are similarly suitable and that choice would change the result, summarize the options briefly. If the user says to choose or proceed, select the best fit and continue.

Treat public documents as external material. Before copying a file into the deliverable or redistributing its content, inspect its own attribution and license fields; the collection's repository license may not govern every included analysis. Prefer reading the document in place when a local copy is unnecessary.

If no suitable public reference is available, define a direction from the brief instead of inventing a false project standard.
