# RULES.md — Design & Engineering Rules

Strict constraints derived from the **Monolith Brutal** design system and modern frontend engineering standards.

## 1. Color Palette

- **Paper canvas:** `#F6F6EE` (`paper`)
- **Primary ink, borders, shadows:** `#111111` (`ink`)
- **Flat accent panels:**
  - `panel-yellow`: `#FEF9C3` (pale lemon)
  - `panel-mint`: `#86EFAC` (leaf green)
  - `panel-coral`: `#D9F99D` (chartreuse lime)
  - `panel-lavender`: `#E2E8D5` (pale sage)
- **Primary CTA:** `#00652C` (`light-primary`) with `#FFFFFF` text (`light-on-primary`)
- **Strict exclusions:** Never use red, blue, orange, purple, or dark yellow accents.
- **Contrast:** Every text/background pair must meet WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large headings).

## 2. Borders, Elevation & Shapes

- All structural borders use **`2px solid #111111`**.
- Use **zero-blur hard-offset shadows only**:
  - Cards and buttons: `4px 4px 0 #111111`
  - Featured plaques / hero callout: `6px 6px 0 #111111`
- **Never** use soft blurred shadows, gradients, or glassmorphism (`backdrop-blur`).
- **Corner radii:** Sharp `0px` or `4px` (`sm`/`md`). Reserve `rounded-full` (`9999px`) strictly for tiny status indicator dots.

## 3. Typography

- **Display / Headings / Card titles:** `Space Grotesk` (700), tight negative letter spacing.
- **Body / UI labels:** `Inter` (400 / 600), comfortable line height (`24px`–`28px`).
- **Eyebrows, bracketed tags, dates, metrics:** `Space Mono` (400 / 700).
- **Numbers & dates:** Always apply `font-variant-numeric: tabular-nums` (`tabular-nums`).
- **Voice & casing:** Sentence case for headings and descriptions; uppercase monospace for compact tags and eyebrows (`// BACKGROUND`, `// DIRECT`).

## 4. Layout & Spacing

- Centered container with max width **`1200px`** (`max-w-[1200px] mx-auto`).
- Generous page margins (`24px` on mobile, `48px` on desktop) and `24px` grid gaps so hard-offset shadows never clip or collide.
- Separate major vertical sections with solid `2px` `#111111` horizontal rules.
- Layouts must remain readable and free of horizontal overflow from `375px` to `1440px+`.

## 5. Motion & Micro-interactions

- Hovering an interactive hard-shadow button or card translates it **`2px`** toward its shadow while reducing the shadow offset by `2px`.
- Pressing/active snaps it flush into the shadow offset (`translate(4px, 4px)` with `shadow-none`).
- Transitions must stay crisp and mechanical: **`120ms ease-out`**.
- Respect `prefers-reduced-motion: reduce`.

## 6. Code & Architecture

- Strict TypeScript — no implicit `any`.
- Keep all portfolio content decoupled in `src/data/*.ts`.
- Semantic HTML first: one `<h1>` per page, logical heading order, proper `<label>` elements on every form input, descriptive `aria-label` on icon-only buttons.
- All external links opening in a new tab must include `rel="noopener noreferrer"`.
- Zero console errors, zero dead links, and passing `npm run build` before considering any task done.

## 7. Performance & SEO

- Keep client-side JavaScript minimal (only for clipboard copy, form submission, mobile nav, and optional theme toggle).
- Define unique `<title>`, meta description, and Open Graph tags per page.
- Self-host or preconnect Google Fonts cleanly to avoid jarring layout shift.
- Avoid oversized images; use SVG/optimized WebP where imagery is added.

## 8. Content Integrity (Non-Negotiable)

- **Source of truth:** Only populate the portfolio with verified facts extracted from the user's previous portfolio website, resume, or direct instructions.
- **Zero fabrication:** Never invent projects, metrics, latency improvements, GitHub star counts, degrees, employers, dates, locations, or bios to make a section look full.
- **Adapt the layout to the data, not the other way around:** If a Stitch design slot (e.g., 4 project cards, OSS row, availability badge, or timezone) has no verified user data, omit it or adjust the grid cleanly instead of filling it with made-up copy.
- **No leftover template persona:** Remove all *Nadia Okafor* sample copy before final build.
