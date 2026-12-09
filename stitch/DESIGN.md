---
name: HireIQ Editorial Obsidian
colors:
  surface: '#121319'
  surface-dim: '#121319'
  surface-bright: '#383940'
  surface-container-lowest: '#0d0e14'
  surface-container-low: '#1a1b22'
  surface-container: '#1e1f26'
  surface-container-high: '#292930'
  surface-container-highest: '#34343b'
  on-surface: '#e3e1eb'
  on-surface-variant: '#c9c4d7'
  inverse-surface: '#e3e1eb'
  inverse-on-surface: '#2f3037'
  outline: '#928ea0'
  outline-variant: '#474554'
  surface-tint: '#c7bfff'
  primary: '#c7bfff'
  on-primary: '#2b009e'
  primary-container: '#8e7fff'
  on-primary-container: '#25008c'
  inverse-primary: '#5a46d3'
  secondary: '#45dfa4'
  on-secondary: '#003825'
  secondary-container: '#00bd85'
  on-secondary-container: '#00452e'
  tertiary: '#7bd0ff'
  on-tertiary: '#00354a'
  tertiary-container: '#009bd1'
  on-tertiary-container: '#002d40'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e4deff'
  primary-fixed-dim: '#c7bfff'
  on-primary-fixed: '#180065'
  on-primary-fixed-variant: '#4228bb'
  secondary-fixed: '#68fcbf'
  secondary-fixed-dim: '#45dfa4'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#c4e7ff'
  tertiary-fixed-dim: '#7bd0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#121319'
  on-background: '#e3e1eb'
  surface-variant: '#34343b'
typography:
  headline-lg:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Outfit
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-lg:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes a refined, dark-mode editorial tech aesthetic tailored for **HireIQ â€” Technical & Design Assessment Platform**. Designed for engineering managers, design leads, and technical candidates, the interface balances analytical precision with editorial calm. It evokes confidence, clarity, and focusâ€”eliminating visual noise so complex assessment rubrics, code evaluations, and portfolio reviews take center stage.

The visual language blends **Minimalism** with **Low-Contrast Outlines and Tonal Layering**:
- **Minimalism:** Generous negative space, disciplined typographic hierarchy, and restrained use of color accents ensure high cognitive comfort during long evaluation sessions.
- **Tonal Layering & Luminous Outlines:** Rather than relying on heavy drop shadows, depth is achieved through a curated progression of obsidian-slate surfaces (`#090a10`, `#11131d`, `#171926`) separated by hairline luminous borders (`rgba(255, 255, 255, 0.08)`).

## Colors

The palette is anchored in deep obsidian neutrals, allowing crisp white/slate typography and electric domain accents to pop with high contrast.

- **Canvas & Surfaces:**
  - **Base Background (`#090a10`):** Deep obsidian canvas for primary application backgrounds.
  - **Elevated Surface (`#11131d`):** Primary card, sidebar, and panel surface.
  - **Highest Surface (`#171926`):** Interactive hover states, modals, dropdowns, and nested containers.
- **Primary Accent (`#7c6af7`):** Electric indigo-violet reserved for primary actions, active navigation indicators, focus rings, and key assessment highlights.
- **Domain Accents:** Used purposefully to categorize assessment tracks, skill badges, and status indicators:
  - **Emerald (`#34d399`):** Passing scores, completed assessments, and engineering tracks.
  - **Sky (`#38bdf8`):** In-progress states, system architecture, and analytical metrics.
  - **Amber (`#fbbf24`):** Pending reviews, warnings, and intermediate proficiency.
  - **Rose (`#f472b6`):** Design/UX tracks, critical alerts, and flagged items.
- **Text & Borders:**
  - Primary text uses crisp off-white (`#f8fafc`) for maximum legibility; secondary and metadata text uses cool slate (`#94a3b8` and `#64748b`).
  - Hairline borders use `rgba(255, 255, 255, 0.08)` at rest, brightening to `rgba(255, 255, 255, 0.16)` or `#7c6af7` on hover and focus.

## Typography

The typographic system pairs **Outfit** for editorial headlines with **DM Sans** for body copy and UI labels, delivering a clean, geometric sans-serif voice.

- **Headlines (`Outfit`):** Tight negative letter-spacing (`-0.01em` to `-0.02em`) gives page titles and section headers an authoritative, editorial presence. On mobile viewports, `headline-lg` scales down to `headline-lg-mobile` (`28px`) to preserve breathing room.
- **Body & Interface (`DM Sans`):** Generous line heights (`1.5x`â€“`1.6x`) ensure effortless reading of technical prompts, candidate responses, and rubric criteria.
- **Tabular Numerals:** Enable `font-variant-numeric: tabular-nums` on all scores, timers, and data tables so numerical columns align cleanly.

## Layout & Spacing

The design system uses a **12-column fluid grid** with a maximum content width of `1280px` on desktop, ensuring editorial proportions without stretching text lines too wide.

- **Desktop (`>= 1024px`):** 12-column grid with `1.5rem` (`24px`) gutters and `2rem` (`32px`) outer margins. Assessment workspaces typically split into an 8-column primary canvas and a 4-column contextual rubric or metadata sidebar.
- **Tablet (`768px â€“ 1023px`):** Collapses to an 8-column grid with `1.25rem` (`20px`) gutters and `1.5rem` (`24px`) margins. Sidebars stack below the primary content or toggle via a drawer.
- **Mobile (`< 768px`):** Single-column or 4-column compact grid with `1rem` (`16px`) gutters and `1rem` (`16px`) outer margins.
- **Rhythm:** Use `space-sm` (`8px`) for tight inline groupings (e.g., icon + label), `space-md` (`16px`) for form field stacks, `space-lg` (`24px`) for card internal padding, and `space-xl` (`40px`) between major editorial sections.

## Elevation & Depth

In a dark obsidian environment, traditional drop shadows lose effectiveness. This design system conveys hierarchy through **Tonal Layering** combined with **Low-Contrast Luminous Outlines**:

- **Level 0 (Canvas):** `#090a10` â€” The deepest recessed plane.
- **Level 1 (Cards & Panels):** `#11131d` â€” Elevated containers bordered by a `1px solid rgba(255, 255, 255, 0.08)` hairline.
- **Level 2 (Interactive & Nested):** `#171926` â€” Hover states, active cards, and nested wells, with borders brightening to `rgba(255, 255, 255, 0.14)`.
- **Level 3 (Overlays & Popovers):** `#171926` paired with a subtle ambient shadow (`0 16px 40px rgba(0, 0, 0, 0.6)`) and a `1px solid rgba(255, 255, 255, 0.12)` border to separate floating menus and modals from the workspace.

## Shapes

A **Rounded** (`0.5rem` / `8px` base) shape language softens the technical rigor of the platform, creating a modern, approachable interface:

- **Small Controls (`0.5rem` / `8px`):** Buttons, text inputs, checkboxes, and compact badges.
- **Containers (`1rem` / `16px`, `rounded-lg`):** Assessment cards, rubric panels, and modal dialogs.
- **Pills (`9999px`):** Status chips, skill tags, and avatar frames.

## Components

All interactive components share crisp focus rings (`0 0 0 2px #090a10, 0 0 0 4px #7c6af7`) and smooth `150ms ease` transitions.

- **Buttons:**
  - *Primary:* Solid `#7c6af7` fill with crisp white text; lightens to `#8e7ff8` on hover.
  - *Secondary:* `#171926` fill with `1px solid rgba(255, 255, 255, 0.12)` border; transitions to `#1f2233` on hover.
  - *Ghost:* Transparent background with `#94a3b8` text; reveals `#171926` fill and `#f8fafc` text on hover.
- **Cards:**
  - `#11131d` background, `1px solid rgba(255, 255, 255, 0.08)` border, `1rem` (`16px`) corner radius, and `1.5rem` (`24px`) internal padding. Interactive cards shift to `#171926` on hover with a subtle `#7c6af7` border tint.
- **Input Fields:**
  - `#090a10` or `#11131d` recessed fill with `1px solid rgba(255, 255, 255, 0.1)` border and `#f8fafc` text. On focus, the border transitions to `#7c6af7` with a soft `rgba(124, 106, 247, 0.2)` outer glow.
- **Chips & Domain Badges:**
  - Pill-shaped (`9999px`) with `12%` opacity tinted backgrounds and matching high-contrast text (e.g., Emerald `#34d399` for *Passed*, Sky `#38bdf8` for *In Review*, Amber `#fbbf24` for *Pending*, Rose `#f472b6` for *Design Track*).
- **Checkboxes & Radio Buttons:**
  - `1px solid rgba(255, 255, 255, 0.2)` border on `#090a10` fill. Selected states fill with `#7c6af7` and crisp white indicators.
- **Lists & Assessment Rows:**
  - Separated by `1px solid rgba(255, 255, 255, 0.06)` dividers. Hovering a row highlights the surface to `#171926` and reveals quick-action controls on the trailing edge.
