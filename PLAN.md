# Developer Portfolio — Implementation Plan

A complete plan to turn the Google Stitch **Monolith Brutal** design export into a fast, maintainable, production-ready developer portfolio.

## Design Source of Truth

All visual design specs live in `stitch_minimal_developer_portfolio/stitch_minimal_developer_portfolio/` (treat as read-only reference):

- **Design System:** `monolith_design_system.md`
- **Home / Portfolio:** `developer_portfolio/code.html` + `developer_portfolio/screen.png`
- **Skills & Experience:** `skills_experience/code.html` + `skills_experience/screen.png`
- **Contact:** `contact/code.html` + `contact/screen.png`

## Recommended Stack

- **Framework:** Next.js (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS configured with `Monolith Brutal` theme tokens (fonts: `Space Grotesk`, `Inter`, `Space Mono` via `next/font/google`)
- **Language:** TypeScript (strict mode)
- **Icons:** `lucide-react`
- **Content / Data:** Typed TypeScript data modules (`src/data/*.ts`)
- **Deployment:** Vercel, Netlify, or Cloudflare Pages

## Target Directory Structure

```text
dev-portfolio/
├── stitch_minimal_developer_portfolio/   # Read-only Stitch design reference
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.astro              # Primary, secondary, icon, and copy buttons
│   │   │   ├── Badge.astro               # Bracketed mono tags & status dot badge
│   │   │   ├── Card.astro                # 2px ink border + hard-offset shadow panel
│   │   │   └── SectionHeader.astro       # Mono eyebrow label + display heading + divider
│   │   ├── layout/
│   │   │   ├── Header.astro              # Sticky/top nav, availability pill, active link
│   │   │   └── Footer.astro              # Copyright, location/timezone
│   │   ├── CopyEmailButton.astro         # Interactive clipboard copy with feedback state
│   │   └── ContactForm.astro             # Validated inquiry form + submission state
│   ├── data/
│   │   ├── profile.ts                    # Name, role, location, timezone, availability, email, socials
│   │   ├── projects.ts                   # Selected work cards (slug, title, year, stack, color panel, links)
│   │   ├── skills.ts                     # Technical stack category cards & tags
│   │   └── experience.ts                 # Roles, dates, company, summary, education & OSS
│   ├── layouts/
│   │   └── BaseLayout.astro              # HTML shell, Google Fonts, SEO/OG metadata
│   ├── pages/
│   │   ├── index.astro                   # Home / Overview
│   │   ├── experience.astro              # Skills & Experience
│   │   ├── contact.astro                 # Contact
│   │   └── work/
│   │       └── [slug].astro              # Optional: project architecture notes
│   └── styles/
│       └── global.css                    # Tailwind layers, brutalist shadow/motion utilities
├── AGENTS.md
├── PLAN.md
├── RULES.md
└── package.json
```

## Implementation Phases

### Phase 1 — Project Scaffold & Design Tokens
- [ ] Initialize Astro + TypeScript + Tailwind CSS project in the repo root (leaving `stitch_minimal_developer_portfolio/` intact).
- [ ] Load `Space Grotesk` (700), `Inter` (400, 600), and `Space Mono` (400, 700) via Google Fonts or `@fontsource`.
- [ ] Configure `tailwind.config.mjs` with the exact color tokens, spacing, border radii, and font families from `monolith_design_system.md`.
- [ ] Add reusable CSS utility classes in `src/styles/global.css` for:
  - `2px solid #111111` ink borders
  - Hard-offset shadows (`shadow-brutal`: `4px 4px 0 #111111`, `shadow-brutal-lg`: `6px 6px 0 #111111`)
  - Tactile hover/press translation (`120ms ease-out`)
  - `tabular-nums` helper for dates and metrics

### Phase 2 — Shared Layout & Core UI Components
- [ ] Build `BaseLayout.astro` with semantic landmarks (`<header>`, `<main>`, `<footer>`), page titles, meta descriptions, and Open Graph tags.
- [ ] Build `Header.astro` with brand name plaque, availability status pill (`rounded-full` green dot), navigation links (`Work`, `About`, `Experience`, `Contact`), active-route highlight, and responsive mobile menu.
- [ ] Build `Footer.astro` with copyright year, name, and location/timezone readout.
- [ ] Build `Button.astro`, `Badge.astro`, `Card.astro`, and `SectionHeader.astro` matching the Stitch component styling.

### Phase 3 — Content Data Layer
- [ ] Replace all placeholder **Nadia Okafor** copy with your personal details in:
  - `src/data/profile.ts` (name, headline, intro bio, availability text, email, GitHub, LinkedIn, location, timezone)
  - `src/data/projects.ts` (featured projects, summaries, tech/year tags, panel hue, repo/live URLs)
  - `src/data/skills.ts` (4 core stack categories + compact tags)
  - `src/data/experience.ts` (work timeline, education, open-source contributions)

### Phase 4 — Pages & Interactivity
- [ ] Build **`/` (`index.astro`)**: Hero section with intro callout plaque, 2x2 Selected Work grid, About section with structured capability table, compact Experience timeline, and Contact CTA band.
- [ ] Build **`/experience` (`experience.astro`)**: Back link, page header with copy-email button, 2x2 Technical Stack grid with bracketed skill chips, full Experience timeline, and Education & OSS table.
- [ ] Build **`/contact` (`contact.astro`)**: Back link, page header, 2-column layout with validated Inquiry Form card on the left, Direct Email copy card and Profiles & Writing links card on the right.
- [ ] Wire `CopyEmailButton` with clipboard API and temporary `"Copied!"` feedback state.
- [ ] Wire `ContactForm` to a form backend (e.g., Formspree, Web3Forms, or Resend serverless endpoint) with loading, success, and error states.
- [ ] *(Optional)* Build **`/work/[slug].astro`** for deep-dive project case studies / architecture notes.

### Phase 5 — Verification & Deployment
- [ ] Verify desktop (`1440px`), tablet (`768px`), and mobile (`375px`) layouts against the Stitch `screen.png` references.
- [ ] Check keyboard navigation, focus rings, form labels, and WCAG AA contrast.
- [ ] Run production build (`npm run build`) and confirm zero errors or broken internal links.
- [ ] Add `public/favicon.svg`, `public/og-image.png`, and `robots.txt` / sitemap.
- [ ] *(Optional)* Add a light/dark theme toggle using the `dark.*` tokens already defined in `monolith_design_system.md`.
- [ ] Deploy to Vercel, Netlify, or Cloudflare Pages and connect custom domain.

## Content Checklist (Verified from Uploaded Resume & Portfolio)

- [x] Full name, role/headline, summary, location & availability (`Shaik Sameer Basha` — Full Stack Developer, Hyderabad, India, Immediate Joiner)
- [x] Contact email, phone, GitHub, LinkedIn (`shaiksameer6011@gmail.com`, `+91 7658978144`, `github.com/sameer60`, `linkedin.com/in/sameer-frontend-dev`)
- [x] 3 verified key projects (`VoiceDraw`, `EverTutor AI`, `Vertical TV`) — with live URLs (`voice-draw.vercel.app`, `studio.evertutor.ai`, `play.watchvertical.co`)
- [x] Core skills grouped into 7 verified categories from the latest resume (Languages, Frontend, Backend & Databases, State/Data/Forms, AI, Testing & Performance, Tools & Analytics)
- [x] 2 work experience entries (`Antino Labs` May 2025 – Jul 2026; `MetricStream` Sep 2022 – Aug 2024)
- [x] Education (`B.Sc. in Computer Science`, `2017 – 2020`, `Rayalaseema University, Andhra Pradesh, India`)
- [x] 6 colleague testimonials (from `sameer-frontend-dev.vercel.app`) — optional section
- [ ] Preferred framework (**Astro + Tailwind CSS** vs. **Next.js**) & contact form backend (Formspree / Web3Forms / Resend / `mailto:` fallback)
