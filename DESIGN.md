# Radiant Industrial Co. — Design System (`DESIGN.md`)

## 1. Visual Identity & Color Tokens
- **Primary Ink:** `#141A21` (`--color-ink`) — high-contrast industrial slate for headings, primary dark CTAs, and navigation.
- **Muted Ink:** `#4B5563` (`--color-ink-muted`) — secondary copy, labels, and helper text.
- **Brand Amber / Accent:** `#EA6A12` (`--color-brand-amber`) & `#C24D00` / `#B84700` (WCAG AA high-contrast text/button accent on light surfaces).
- **Industrial Slate:** `#4E5D6C` (`--color-brand-slate`) — brand lockup subtitles and architectural borders.
- **Surfaces:** `#FBFBFA` (`--color-surface`) canvas, `#FFFFFF` (`--color-surface-card`) cards, `#F4F4F0` / `#FAFAF8` subtle bands, `#E4E4E0` (`--color-hairline`) 1px dividers.
- **Semantic Status:** WhatsApp/Success `#15803D`, Warning `#B45309`, Danger `#DC2626`.

## 2. Typography & Numerals
- **Display:** `Plus Jakarta Sans` (`--font-display`) — tight tracking (`tracking-tight`) on headings and brand marks.
- **Body:** `Inter` (`--font-sans`) — clean legibility for industrial specs and B2B procurement text.
- **Technical / Monospace:** `JetBrains Mono` (`--font-mono`, `.font-mono-num`) — **always `font-variant-numeric: tabular-nums`** for SKUs, MPNs, HSN codes, prices, quantities, and counts.

## 3. Motion & Micro-Interaction Discipline
- **Curves:**
  - `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` for drawers, modals, and dropdown entrances.
  - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` for badge pops and tactile confirmations.
- **Composite-Only Performance:** Never use `transition-all`. Animate only `transform`, `opacity`, `border-color`, `background-color`, and `box-shadow`.
- **Tactile Feedback:** Interactive buttons use `active:scale-[0.98]` press states; quote additions trigger instant inline `✓ Added` state + Quote List badge pop; copy actions show inline `✓ Copied`.
- **Keyboard Ergonomics:** `Cmd/Ctrl + K` focuses catalog search at `0ms`; `Esc` closes drawers, modals, and mobile menus.
- **Accessibility:** Honor `@media (prefers-reduced-motion: reduce)` and `@media (prefers-reduced-transparency: reduce)` globally; visible focus rings (`focus-visible:outline-2`) and explicit `caret-color: #EA6A12`.

## 4. Layout, Z-Index & Mobile-Native Guardrails
- **Z-Index Layers:** Sticky Header `z-40`, Drawers & Modals `z-50`, Sileo Toasts top layer.
- **Scroll Containment:** Overlays/drawers use `.scroll-contain` (`overscroll-behavior: contain`) and lock background scroll.
- **Tap Targets & Inputs:** Minimum `40–44px` interactive height on touch devices; `tabular-nums` on all numeric steppers.
