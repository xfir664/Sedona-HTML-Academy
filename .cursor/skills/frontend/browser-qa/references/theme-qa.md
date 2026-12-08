# Theme and responsive QA

Ideas from awesome `dark-mode-testing`, `responsive-testing`. Run in Cursor browser after UI changes; supplements [`browser-verification.md`](browser-verification.md).

## Viewports

| Name    | Size     | Why                     |
| ------- | -------- | ----------------------- |
| mobile  | 390×844  | Touch targets, wrapping |
| tablet  | 768×1024 | Grid / sidebar          |
| desktop | 1280×800 | Main layout             |

For each: screenshot affected page; note clipped text, horizontal scroll, overlapping fixed elements.

## Light / dark

1. Switch theme as in template (class on `html`, `data-theme`, or UI toggle).
2. Screenshot **both** modes on the same page.
3. Check: background/text from **semantic** tokens (`--ds-c-*`, `--bg-*`), not hardcoded `#fff` in module.
4. Contrast for key text and CTA — see `ui-ux-design` (WCAG AA 4.5:1).

Token semantics: [`semantic-tokens.md`](../../design-system/references/semantic-tokens.md).

## Breakpoints (SCSS, not utility CSS)

Template canonical: `assets/styles/var.scss` — `$breakpoint-mobile` / `$breakpoint-tablet` / `$breakpoint-desktop`; layout and typography via **mobile-first** `@media (min-width: …)` and mixins (`responsive-font`, stack `scss-styling.mdc`). **Not** Tailwind/UnoCSS breakpoint classes — upstream `responsive-web-design` ideas adapted for SCSS tokens.
