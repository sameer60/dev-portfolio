---
name: "Monolith Brutal"
description: "A neobrutalist developer portfolio design system combining 2px ink borders, hard-offset shadows, multi-hue flat color panels, and chunky grotesque typography."
---

## Overview

Monolith Brutal is an energetic, high-contrast neobrutalist design system for an independent software engineer's portfolio. It pairs a warm botanical off-white paper ground (`paper`) and solid `#111111` ink borders with flat, interlocking green, pale lemon, and sage panels (`panel-yellow` pale lemon, `panel-mint` leaf green, `panel-coral` chartreuse lime, `panel-lavender` pale sage), a deep forest green primary CTA (`light-primary`), and zero-blur hard-offset shadows. Heavy grotesque display headings (`Space Grotesk`) contrast with `Space Mono` code-syntax brackets and tabular telemetry readouts.

## Colors

The palette pairs a warm botanical paper canvas (`paper`) and solid near-black ink (`ink`) with distinct green, chartreuse, pale lemon, and sage flat panel hues—strictly excluding red, blue, orange, and dark yellow shades—anchored by a deep forest green primary CTA. Every foreground color meets WCAG AA contrast against its panel or paper ground.

- **Default mode:** Light
- **Ink & Borders:** Solid `#111111` (`ink`) used for all 2px structural borders, hard-offset shadows, and primary typography on paper or panels.
- **Panels:** Flat `panel-yellow` (pale lemon `#FEF9C3`), `panel-mint` (leaf green `#86EFAC`), `panel-coral` (chartreuse lime `#D9F99D`), and `panel-lavender` (pale sage `#E2E8D5`) color blocks distinguish project cards, metric tiles, and callout bands.
- **Primary CTA:** Deep forest green (`light-primary`) with crisp white ink (`light-on-primary`).

```yaml
colors:
  ink: "#111111"
  paper: "#F6F6EE"
  panel-yellow: "#FEF9C3"
  on-panel-yellow: "#111111"
  panel-mint: "#86EFAC"
  on-panel-mint: "#111111"
  panel-coral: "#D9F99D"
  on-panel-coral: "#111111"
  panel-lavender: "#E2E8D5"
  on-panel-lavender: "#111111"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#3F6212"
  on-warning: "#FFFFFF"
  light:
    primary: "#00652C"
    on-primary: "#FFFFFF"
    primary-container: "#15803D"
    on-primary-container: "#D3FFD5"
    secondary: "#436648"
    on-secondary: "#FFFFFF"
    secondary-container: "#C4EDC6"
    on-secondary-container: "#2C4E32"
    tertiary: "#3F6212"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BEF264"
    on-tertiary-container: "#1A2E05"
    error: "#365314"
    on-error: "#FFFFFF"
    error-container: "#ECFCCB"
    on-error-container: "#1A2E05"
    background: "#F6FBF2"
    on-background: "#181D17"
    surface: "#F6FBF2"
    surface-dim: "#D6DCD3"
    surface-bright: "#F6FBF2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F5EC"
    surface-container: "#EAEFE6"
    surface-container-high: "#E4EAE1"
    surface-container-highest: "#DFE4DB"
    on-surface: "#181D17"
    surface-variant: "#DAE6D7"
    on-surface-variant: "#3F493F"
    outline: "#6F7A6E"
    outline-variant: "#BECABC"
    inverse-surface: "#2C322C"
    inverse-on-surface: "#EDF2E9"
    inverse-primary: "#79DB8D"
  dark:
    primary: "#79DB8D"
    on-primary: "#003916"
    primary-container: "#15803D"
    on-primary-container: "#D3FFD5"
    secondary: "#A9D0AB"
    on-secondary: "#14371D"
    secondary-container: "#2E5134"
    on-secondary-container: "#9BC29D"
    tertiary: "#BEF264"
    on-tertiary: "#1A2E05"
    tertiary-container: "#3F6212"
    on-tertiary-container: "#ECFCCB"
    error: "#D9F99D"
    on-error: "#1A2E05"
    error-container: "#365314"
    on-error-container: "#ECFCCB"
    background: "#0F1510"
    on-background: "#DFE4DB"
    surface: "#0F1510"
    surface-dim: "#0F1510"
    surface-bright: "#353B34"
    surface-container-lowest: "#0A0F0A"
    surface-container-low: "#181D17"
    surface-container: "#1B211B"
    surface-container-high: "#262B26"
    surface-container-highest: "#313630"
    on-surface: "#DFE4DB"
    surface-variant: "#3F493F"
    on-surface-variant: "#BECABC"
    outline: "#889487"
    outline-variant: "#3F493F"
    inverse-surface: "#DFE4DB"
    inverse-on-surface: "#2C322C"
    inverse-primary: "#006D30"
```

## Typography

Chunky, tight-tracked **Space Grotesk** headings establish immediate graphic weight. **Inter** keeps body prose and controls clean and readable, while **Space Mono** frames code-syntax eyebrows, bracketed tags, and tabular metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 68px
    fontWeight: 700
    lineHeight: 72px
    letterSpacing: -2.0px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -1.0px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.6px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Space Grotesk"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a centered `1200px` max-width container with `24px`–`48px` page margins and a 12-column grid. Sections are separated by solid `2px` `#111111` ink rules, and cards sit in crisp 2-column or 3-column grids with generous `24px` gaps so hard-offset shadows have clean breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 48px
```

## Elevation & Depth

Neobrutalist depth relies on uniform `2px` solid `#111111` borders paired with zero-blur hard-offset drop shadows (`4px 4px 0 #111111` for interactive buttons and cards, `6px 6px 0 #111111` for featured plaques). Soft blurred shadows and glassmorphism are never used.

## Shapes

Sharp rectangular `0px` and `4px` corners define cards, plaques, and buttons, reinforcing the raw print-poster geometry. `full` (`9999px`) is reserved strictly for small status indicator dots.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 0px
  md: 4px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel tactile and mechanical: hovering a hard-shadow button or card translates it `2px` toward its shadow, while pressing snaps it flush into the shadow offset. Transitions are crisp (`120ms`).

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  row-hover:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Bold, direct, and technical—pairing plain-spoken engineering outcomes with developer-native monospace syntax markers (`//`, `[ ]`).
- **Capitalisation:** Sentence case for headings and descriptions; uppercase monospace for compact bracketed tags.
- **Numbers and dates:** Always `tabular-nums` (`3.8x`, `2024—2025`).

## Components

The Component Kit is defined in `components/` and contains:
- `components/button.html` — Primary, icon, and with-icon actions (`button-primary`, `button-icon`, `button-with-icon`)
- `components/typography.html` — Display, body, and label specimens (`typography-display`, `typography-body`, `typography-label`)
- `components/list.html` — Single-line, two-line, leading-icon, trailing-action, and interactive lists (`list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`)
- `components/badge.html` — Numeric and dot status indicators (`badge-numeric`, `badge-dot`)
