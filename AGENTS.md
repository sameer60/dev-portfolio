# AGENTS.md — AI Agent Guide

Instructions for AI coding agents working in `dev-portfolio`.

## Project Goal

Build a personal developer portfolio faithful to the **Monolith Brutal** Google Stitch design export located in `stitch_minimal_developer_portfolio/stitch_minimal_developer_portfolio/`.

## Key Reference Files

Always read before making design or structural changes:

1. `PLAN.md` — Phased roadmap, file structure, and checklist
2. `RULES.md` — Non-negotiable design, typography, motion, accessibility, and code rules
3. `SKILLS.md` — Repeatable project skills (content extraction, design fidelity, components, QA, SEO)
4. `stitch_minimal_developer_portfolio/stitch_minimal_developer_portfolio/monolith_design_system.md` — Canonical color, typography, spacing, and shape tokens
5. `stitch_minimal_developer_portfolio/stitch_minimal_developer_portfolio/*/code.html` and `screen.png` — Visual and layout references for each page

## Working Rules

- **Do not modify or delete** anything inside `stitch_minimal_developer_portfolio/`. It is the read-only design reference.
- **Truthful content only — never fabricate details.** Do not blindly copy or invent facts, projects, metrics, star counts, employers, degrees, locations, or bios to fill Stitch layout slots. Only use verified details from the user's previous portfolio or resume. If a Stitch section has no real data, adapt or omit it cleanly.
- **No hardcoded personal copy inside components.** Keep all names, bios, projects, skills, roles, and links inside `src/data/*.ts`.
- **Match the Stitch layout and visual hierarchy closely** while adapting grid counts and sections to the user's real content. Do not introduce unrequested visual styles (gradients, glassmorphism, soft drop shadows, neon accents, or colors outside the palette).
- **Keep components small and reusable.** Prefer shared UI primitives (`Button`, `Badge`, `Card`, `SectionHeader`) over duplicated Tailwind classes.
- **Minimal dependencies.** Only add packages that clearly serve the portfolio (framework, Tailwind, icons/fonts). Avoid heavy UI libraries.

## Standard Commands

Once scaffolded, keep these commands accurate:

- `npm install` — Install dependencies
- `npm run dev` — Start local dev server
- `npm run build` — Build production static site and verify zero errors
- `npm run preview` — Preview production build locally

## Verification Workflow

After any significant UI or code change:

1. Run `npm run build` to verify TypeScript and build integrity.
2. Check that all routes (`/`, `/experience`, `/contact`) link cleanly with no dead anchors.
3. Verify responsive behavior on narrow mobile viewports (`375px`) and wide desktop viewports (`1280px+`).
4. Confirm interactive controls (email copy button, contact form validation/submission, mobile nav) work with keyboard and mouse.
5. Summarize changed files and verification results concisely.
