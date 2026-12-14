## Shell

| Shell | What it is |
| --- | --- |
| Open plane | Labelled sidebar on the page ground, nothing or one hairline between; no top bar |
| Tinted frame, white sheet | Sidebar and top bar on one tint (#f6f6f6-#f9fbfc); the page on a white sheet inset 8px, radius ~16, 1px edge, no shadow |
| Ruled T-frame | 210-240px sidebar and 64px top bar on one ground, divided by 1px rules (mostly dark) |
| Icon rail | Unlabelled 50-60px rail, 16px icons; only for five destinations or fewer |
| No sidebar | 46-48px top bar over a centred 1088-1208px column; reports and viewers |

- **Never a dark or saturated sidebar on a light canvas** (0 of 17).
- **Sidebar**: 224-240px; rows 32px on a 34px pitch; 16px outline icons; 14px
  labels at 400. Active item: a neutral grey pill (#e9e9e9-#ededed, radius ~8)
  on light, brightness alone on dark. Groups under 12-13px sentence-case grey
  labels. Counts only on queues that need action, with a clear noun.
- **Top bar** only when it holds something real (search, the switcher, the
  object's name); 44-51px, or 64px with a rule.
- **No floating button** unless it is the one primary action and covers nothing.

### Sidebar alignment and density

For a labelled desktop sidebar, use shared columns for the workspace switcher,
navigation rows, and footer controls. Center the brand mark, leading icons,
and avatar on one vertical line even when their sizes differ. Align nav labels
and group headings on the same text edge. Where rows have counts or chevrons,
reserve a trailing column so long labels never cover them. Mirror the trailing
icon center across the sidebar when the layout is symmetric.

Reuse the project's tokens for outer padding, icon size, icon-to-label gap,
row height, and radius. In a compact group, adjacent rows can touch. Use group
spacing to show where the next section starts. When the sidebar header and main
top bar form a continuous band, share their height and vertical center. Use a
consistent radius for related rows and controls.

For a new compact sidebar, derive the row inset from half the difference
between the row height and the icon size. A 240 px sidebar with 8 px outer
padding, a 32 px row, a 16 px icon, and an 8 px label gap puts the leading icon
center at 24 px, the label edge at 40 px, and the mirrored trailing icon
center at 216 px. A header band with that row height and 8 px vertical padding
is 48 px tall. Use the same calculation if the density changes.

Keep hover and selection from moving the row. If groups collapse, use a short
transition that can reverse on repeated input. Keep the expanded state clear
with reduced motion. Verify the shared columns, long labels, and header
alignment at each density the project supports.

### Collapse to an icon rail

When the sidebar collapses to a rail, preserve the destinations and active
states. Make label transitions and nested navigation work at each supported
density, and keep every destination keyboard accessible.
