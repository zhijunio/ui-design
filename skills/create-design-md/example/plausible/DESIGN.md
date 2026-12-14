---
version: alpha
name: Plausible Analytics
description: Reconstructed design reference for the public Plausible Analytics marketing pages and blog.
colors:
  primary: "#5850EC"
  primary-hover: "#4F46E5"
  page-background: "#F9FAFB"
  section-background: "#F4F5F7"
  panel-background: "#FFFFFF"
  panel-tint: "#EEF2FF"
  text-primary: "#252F3F"
  text-heading: "#161E2E"
  text-body: "#333333"
  text-secondary: "#4B5563"
  text-muted: "#6B7280"
  link-editorial: "#3182CE"
  border-subtle: "#E5E7EB"
  accent-border: "#C7D2FE"
typography:
  body:
    fontFamily: system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 400
  lead:
    fontSize: 20px
    lineHeight: 30px
    fontWeight: 400
  page-title:
    fontSize: 48px
    lineHeight: 48px
    fontWeight: 800
    letterSpacing: -0.025em
  blog-title:
    fontSize: 36px
    lineHeight: 54px
    fontWeight: 900
  section-heading:
    fontSize: 30px
    lineHeight: 36px
    fontWeight: 800
  editorial-heading:
    fontSize: 24px
    lineHeight: 32px
    fontWeight: 700
  feature-heading:
    fontSize: 24px
    lineHeight: 36px
    fontWeight: 600
  card-heading:
    fontSize: 18px
    lineHeight: 32px
    fontWeight: 600
  eyebrow:
    fontSize: 12px
    lineHeight: 18px
    fontWeight: 700
    letterSpacing: 0.3px
rounded:
  control: 6px
  feature-panel: 12px
  homepage-preview: 12px
spacing:
  page-gutter: 16px
  wide-gutter: 24px
  nav-vertical: 32px
  action-gap: 12px
  action-to-copy: 24px
  feature-block-top: 40px
---

## Overview

Reconstructed draft based on the public Plausible Analytics home page, feature page, and blog. The public pages use a pale neutral canvas, dark system typography, indigo actions, and centered marketing layouts. The blog keeps the same header and action colors while using a narrower, left-aligned editorial column.

## Colors

Use the page background for the shared header and the main page canvas. Use the section background to separate pricing and subscription bands. Place forms and pricing plans on white. The blog's topic directory uses a pale indigo panel with an indigo-tinted border.

Use indigo for filled actions, short headline emphasis, and small category labels. Use blue for inline links in editorial prose. Keep heading text darker than paragraph text. Use muted gray for supporting descriptions, navigation, and secondary labels. Keep separators light and low contrast.

## Typography

Use the system sans-serif stack across the sampled pages. The home and feature page titles use an 800 weight, 48px size, and 48px line height on desktop. Their tight tracking is about -0.025em. At the 390px viewport, the home title falls to 30px with 40px line height. The feature page title uses the same narrow-screen scale.

Use a 30px, 36px, 800-weight heading for centered marketing sections. Long-form feature content uses 24px, 700-weight section headings with 32px line height, then 24px, 600-weight subheadings with 36px line height. Keep paragraph copy at 16px with 28px line height in long-form sections.

The blog title is a separate editorial treatment at 36px, 900 weight, and 54px line height. Its topic heading is 20px, 900 weight, and 30px line height. Use 12px, bold, uppercase category labels with 0.3px tracking. Blog article links use 16px semibold text with a compact 22px line height.

Use 20px, 30px supporting copy under the home headline on desktop. Reduce it to 16px, 24px on narrow screens. Keep the feature page introduction at 16px with 28px line height.

## Layout

Center the shared navigation content in a 1088px wide container on desktop. At 1440px, the outer content leaves a 176px margin on each side. The header has 32px of vertical padding. At widths below the medium navigation breakpoint, replace the inline links with a menu button. Preserve a horizontal logo-and-menu row.

Center the home page hero and constrain its text to a narrower column than the dashboard preview below it. On a 1440px desktop viewport, the home hero title spans a 1040px container while its supporting copy spans about 768px. The dashboard preview spans about 1088px. At 390px wide, keep 16px minimum side gutters. Stack the primary and secondary hero actions as equal-width buttons.

Center feature-page content within the same wide page shell. Keep its article text in a column about 608px wide on desktop, including its side padding. At narrow widths, preserve 16px page gutters and let the text use the remaining width. Keep long article paragraphs left aligned.

The blog index and article use a centered reading column with a 640px maximum width and 16px horizontal padding. Keep introductory blog copy centered. Left-align topic links, article headings, and article body text. In the topic directory, arrange category columns side by side on wide screens and stack them on narrow screens.

Separate large sections with generous vertical space. Keep the page title, supporting copy, actions, and first product image in a clear vertical sequence. Allow each page template to set its own section spacing rather than forcing the blog and marketing pages into one grid.

## Elevation & Depth

Give primary and secondary actions a shallow neutral shadow. Keep the dashboard preview visibly raised from the page background with a broader soft shadow. Pricing plans use a lighter shadow and a thin border. Keep editorial lists and body copy flat.

## Shapes

Use 6px corners on buttons and form controls. Use 12px corners on the homepage dashboard frame and pricing cards. Keep section backgrounds full bleed and square at their outer edges.

## Components

Use a filled indigo button with white text for the primary action. Pair it with a white button and indigo text when a secondary action is present. Keep both buttons the same height. Place them side by side on desktop with a 12px gap. Stack them at full width on narrow screens.

Use a one-column pricing-card layout at narrow widths and a four-column row on desktop. Give each plan a white surface, a subtle border, 12px corners, a semibold plan name, and a full-width action at the bottom. The Enterprise action uses a dark slate fill while the other plan actions use indigo.

Use a pale indigo background and border for the blog topic directory. Separate topic groups with compact uppercase labels and a thin horizontal rule. Use semibold dark links with a 22px line height.

Style the blog subscription form as a white email field with a light gray border and a filled indigo submit button. Stack the field and button on narrow screens. Keep the form inside a pale gray section.

Present testimonials as quoted text with a narrow pale indigo vertical rule at the left. Put the speaker's name and role beneath the quote in smaller, muted text.
