## The phone

A phone screen is not a desktop folded down; its composition comes from the
direction. What holds on every phone screen:

- The frame is the screen: no drawn bezel, notch, island or home indicator. Keep
  the bottom 34px free of controls.
- Follow the target platform's real status bar and safe-area conventions rather
  than drawing a fake status bar into a design. On a mockup canvas, keep the
  screen as the screen; add device framing separately only when requested.
- Account for the platform's top safe-area height. On recent iPhones, Dynamic
  Island layouts are often around 59px and notch/flat status areas around 47px,
  but use the actual target device when known. Keep controls below the inset;
  background images or color may extend behind translucent system chrome if the
  design calls for it.
- 44px touch targets, 16-24px side margins, body 15-17px, nothing under 11px.
- One primary action per screen, in thumb reach (the lower half) unless the
  content needs it elsewhere.
- Navigation earns its place: a tab bar only for three to five peer destinations
  people switch between; otherwise a back arrow and a title, or nothing.

What phones do well, as material rather than a template: a full-bleed picture or
colour field as the first screen, one very large figure, a sheet that slides over
the content, horizontal shelves of covers, a bar pinned to the bottom with the
one action, a persistent mini-player or order summary.

When the screen holds work-tool data: tables become two-line rows (identity and
the key number on line 1, the rest in 13px grey on line 2), KPIs a two-column
grid with an even count, charts full width at 160-200px with 3-4 x labels.
