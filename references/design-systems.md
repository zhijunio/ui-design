# Design system references

Read this when a project contains DESIGN.md, the user supplies a design-system document or screenshot, or the visual direction would benefit from an existing public DESIGN.md.

## Use the project's design contract first

1. Inspect the target project for DESIGN.md before choosing a palette, typeface, component style, or layout language. Read the file in full enough to understand its tokens, rules, and exceptions.
2. Follow the in-scope project document as the visual contract. Reuse its color roles, typography, spacing, surfaces, components, and responsive rules. Do not rewrite, reformat, replace, or silently "improve" DESIGN.md.
3. If the user explicitly requests a different visual style, apply that change to the prototype or requested product files. Leave DESIGN.md unchanged unless the user separately asks to update the document.
4. If multiple DESIGN.md files exist, identify which one governs the target app or package. Prefer the closest applicable project-level document, and read parent guidance when it clearly applies.

## Derive rules from a screenshot

Identify the patterns that repeat in the screenshot. Record the roles of backgrounds and text, the spacing between groups, and how corners, borders, and dividers mark different levels. Use observed patterns to define a small set of tokens and component styles for the screens you need to build.

When the source project is available, use the corresponding tokens and components for exact values. Otherwise, treat values inferred from pixels as estimates. If the screenshot shows one viewport or state, infer responsive layouts and unseen states from the task and the project's conventions. For a third-party reference, adapt the patterns to the product's own content and visual identity.

## Choose a public reference when the project has none

When no project DESIGN.md exists, an existing public DESIGN.md may be used as a starting point. Prefer a user-provided reference. Otherwise choose one whose visual language fits the product type, audience, content, and requested tone. The [getdesign.md collection](https://getdesign.md/) is one available catalog; it groups examples by product category and links each design document.

Read the selected DESIGN.md, and inspect its preview or screenshots when available. Extract only the rules that help this product: palette roles, type hierarchy, component behavior, spacing, density, and responsive treatment. A brand analysis is a reference, not permission to copy brand assets, names, claims, or a complete branded page.

If several references are similarly suitable and that choice would change the result, summarize the options briefly. If the user says to choose or proceed, select the best fit and continue.

Treat public documents as external material. Before copying a file into the deliverable or redistributing its content, inspect its own attribution and license fields; the collection's repository license may not govern every included analysis. Prefer reading the document in place when a local copy is unnecessary.

If no suitable public reference is available, define a direction from the brief instead of inventing a false project standard.
