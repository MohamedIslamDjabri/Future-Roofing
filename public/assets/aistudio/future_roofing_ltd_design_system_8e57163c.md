---
name: "Future Roofing Ltd Design System"
description: "High-trust, modern UK residential roofing design system pairing deep slate charcoal (#474751) surfaces with warm copper (#ab6946) calls-to-action and clean white content sections."
---

## Overview

Future Roofing Ltd is a trusted local roofing contractor serving Cardiff, Wales, UK, with over 10 years of hands-on experience. The design system conveys reliability, craftsmanship, and straightforward professionalism—combining a **Corporate / Modern** layout with high-contrast slate charcoal (`#474751`) hero and footer bands, crisp white and light gray content sections, and warm copper (`#ab6946`) action triggers.

## Colors

The palette anchors on **Slate Charcoal** (`#474751` and `#2F3039`) for navigation, dark showcase bands, and the footer, paired with **Warm Copper** (`#ab6946` for CTAs and `#E59973` for icons, stars, badges, and highlights on dark surfaces) and clean **White / Light Gray** (`#FFFFFF`, `#F6F3F5`) for content sections.

- **Slate Charcoal (`navy` / `primary`):** Commands authority and trust in the header, hero overlay, gallery band, and footer.
- **Warm Copper (`accent` / `secondary`):** Draws immediate attention to quote CTAs, phone links, step numbers, and service icons.
- **Surfaces:** Alternating crisp white and soft light-gray surfaces keep long-form service and process content scannable.

```yaml
colors:
  navy: "#474751"
  on-navy: "#FFFFFF"
  navy-surface: "#2F3039"
  on-navy-surface: "#F1EFFC"
  navy-muted: "#C7C5D1"
  accent: "#ab6946"
  on-accent: "#0B0C10"
  accent-text: "#8B4F2E"
  accent-bright: "#FFB691"
  on-accent-bright: "#1A1B24"
  accent-soft: "#FFEDE6"
  on-accent-soft: "#522205"
  light:
    primary: "#474751"
    on-primary: "#FFFFFF"
    primary-container: "#2F3039"
    on-primary-container: "#E3E1EE"
    secondary: "#ab6946"
    on-secondary: "#0B0C10"
    secondary-container: "#FFDBCB"
    on-secondary-container: "#522205"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#1B1B1D"
    surface: "#FFFFFF"
    surface-dim: "#DCD9DB"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F3F5"
    surface-container: "#F0EDEF"
    surface-container-high: "#EAE7E9"
    surface-container-highest: "#E4E2E3"
    on-surface: "#1B1B1D"
    surface-variant: "#E2E2E9"
    on-surface-variant: "#45474C"
    outline: "#75777D"
    outline-variant: "#C5C6CD"
```

## Typography

A clean, modern geometric and neo-grotesque pairing: **Red Hat Text** delivers strong, confident headings with crisp proportions, while **Instrument Sans** provides high-legibility body copy and form labels across desktop and mobile viewports. **Red Hat Mono** is reserved for step numbers and phone/postcode details.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Red Hat Text"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Red Hat Text"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Red Hat Text"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (`max-w-7xl`, 1280px) centered on desktop with generous section breathing room and a responsive single-column fluid grid on mobile. Spacing follows an 8px base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Cards on light backgrounds use crisp hairline borders (`border-light-outline-variant`) paired with subtle ambient elevation (`shadow-sm` resting, `shadow-md` on hover) so service cards, process steps, and review cards feel refined and tactile without heavy drop shadows. Dark-navy sections rely on tonal surface stepping (`bg-navy` to `bg-navy-surface`) and subtle white-alpha borders (`border-white/10`).

## Shapes

Modern rounded geometry throughout: pill-shaped primary CTAs and trust badges (`rounded-full`), rounded content cards (`rounded-lg` 16px), and clean form inputs (`rounded-md` 12px).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactive elements respond crisply within 150ms–250ms using `transform`, `opacity`, and color transitions only. Cards lift subtly on hover (`hover:-translate-y-1`), buttons darken smoothly, and scroll-triggered section entrances fade in cleanly while respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, trustworthy, and practical—written like a proud local Cardiff tradesperson who explains work clearly without hype or jargon.
- **Capitalisation:** Sentence case for body copy and descriptions; Title Case or Uppercase tracking for section eyebrows and primary hero/CTA headlines as specified.
- **Action labels:** Clear, outcome-driven verbs (`Get a Free Quote`, `Explore Our Services`, `Call Now`, `View More of Our Work`).
- **Factual integrity:** Never invent addresses, ratings, certifications, or client testimonials; use only verified Future Roofing Ltd details (`Cardiff, UK`, `+44 7347 597396`, `tony@futureroofingltd.com`, `Monday – Saturday, 8am – 6pm`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
