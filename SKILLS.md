# SKILLS.md — Project Skills & Playbooks

Focused, repeatable skills to apply when building and updating `dev-portfolio`.

## 1. Content Extraction & Truthfulness
- **Purpose:** Pull verified personal data from the user's previous portfolio / resume without inventing anything.
- **Process:**
  1. Read every page/section of the provided source URL or file.
  2. Extract only explicitly stated facts: name, title, bio, email, links, skills, projects (titles, descriptions, stacks, URLs), roles/dates, education, and achievements.
  3. Map verified facts into `src/data/*.ts`.
  4. **If a section or field from the Stitch design has no matching real data**, omit that field/card/section cleanly rather than fabricating copy, metrics, star counts, or filler text.
  5. Flag any ambiguous or missing details (e.g., availability status, timezone, contact form backend) for the user to confirm.

## 2. Design Token Fidelity (`Monolith Brutal`)
- **Purpose:** Translate the Google Stitch export accurately without visual drift.
- **Process:**
  1. Reference `stitch_minimal_developer_portfolio/stitch_minimal_developer_portfolio/monolith_design_system.md` before styling.
  2. Use Tailwind theme tokens (`paper`, `ink`, `panel-yellow`, `panel-mint`, `panel-coral`, `panel-lavender`, `light-primary`) instead of raw one-off hex codes.
  3. Enforce `2px solid #111111` borders, hard-offset shadows (`4px`/`6px`), `0px`–`4px` corners, and `120ms` tactile hover/press transitions.
  4. Adapt layout counts gracefully (e.g., 2, 3, or 5 project cards; 3 or 6 skill categories) to fit the user's *real* content while keeping spacing and rhythm intact.

## 3. Component Engineering
- **Purpose:** Keep UI clean, modular, and easy to edit.
- **Process:**
  1. Build reusable primitives (`Button`, `Badge`, `Card`, `SectionHeader`) before composing pages.
  2. Keep all personal copy out of components—pass typed props sourced from `src/data/*.ts`.
  3. Prefer semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).

## 4. Progressive Interactivity
- **Purpose:** Add lightweight client-side behavior without heavy JS bundles.
- **Process:**
  1. One-click email copy button using `navigator.clipboard.writeText` with accessible status announcement (`aria-live="polite"`).
  2. Client-side validation and clear success/error feedback for the contact form.
  3. Keyboard-accessible mobile navigation toggle (`aria-expanded`, Escape key close).

## 5. Responsive & Accessibility QA
- **Purpose:** Ensure the site works cleanly across devices and for all users.
- **Checklist:**
  - Verify `375px` (mobile), `768px` (tablet), and `1280px+` (desktop) with zero horizontal overflow.
  - Confirm hard-offset shadows are never clipped by container edges or `overflow: hidden`.
  - Check WCAG AA contrast, visible focus outlines, proper form labels, and `prefers-reduced-motion` support.
  - Run `npm run build` and verify zero TypeScript errors and zero broken internal links.

## 6. SEO & Performance
- **Purpose:** Ship a fast, shareable static portfolio.
- **Checklist:**
  - Unique `<title>` and meta description per route derived from real profile data.
  - Open Graph metadata, favicon, and clean canonical URLs.
  - Minimal client-side JS and cleanly loaded webfonts (`Space Grotesk`, `Inter`, `Space Mono`).
