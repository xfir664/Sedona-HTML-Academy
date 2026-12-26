---
name: design-system
description: Manage design tokens — prioritize nuxt-ui.css (--btn-*, --input-*) over _tokens.scss (--ds-*). Colors, typography, dark theme, component config.
---

# Design system

## Architecture

```
assets/styles/
  ds-palette.css     — HEX primitives --ds-c-* (single source; rule scss-styling.mdc)
  nuxt-ui.css        — PRIMARY: Nuxt UI @theme + component tokens (--btn-*, --input-*, …)
  _tokens.scss       — SECONDARY: Sedona --ds-* (spacing, legacy blocks; @import ds-palette)
  _dark.scss         — semantic token overrides for dark mode
  _typography.scss   — SCSS maps + .title, .text, .subtitle classes
  _animations.scss   — @keyframes + utility .animate-* classes
  var.scss           — SCSS variables for breakpoints (NOT in :root)
  mixins/            — SCSS mixins (font, interactive, responsive, typography)
  common.scss        — utility CSS classes (.flex, .visually-hidden, …)
  global.scss        — body reset, base styles
  fonts.scss         — @font-face
  main.scss          — entry (import order)
```

## Token priority (read first)

**`nuxt-ui.css` before `_tokens.scss`** for Nuxt UI and duplicated semantics. Full policy: [`references/nuxt-ui-token-priority.md`](references/nuxt-ui-token-priority.md).

## Tokens (`_tokens.scss` + `nuxt-ui.css`)

Sedona values use `--ds-` in `_tokens.scss`. Nuxt UI / kit values use `--btn-*`, `--input-*`, etc. in `nuxt-ui.css` `@theme`. **Namespace `--ds-`** avoids clashing with third-party palettes; kit tokens are separate on purpose.

Categories and prefixes (after `--ds-`):

| Category        | Prefix    | Example                                               |
| --------------- | --------- | ----------------------------------------------------- |
| Color primitive | `--ds-c-` | `--ds-c-blue-600`, `--ds-c-neutral-200`               |
| Color semantic  | `--ds-c-` | `--ds-c-page-bg`, `--ds-c-text`, `--ds-c-disabled-bg` |

### Semantic vs primitive

- **Primitive** — palette (`--ds-c-blue-600`); in components **do not** use directly except in token file.
- **Semantic** — UI role (`--ds-c-text`, `--ds-c-primary`, `--ds-c-border`); in templates and `_config.scss` only `var(--ds-c-…)`.
- Do not hardcode `#hex` / `rgb()` in `.vue` / `.module.scss` — tokens only.
- Details and dark: [`references/semantic-tokens.md`](references/semantic-tokens.md).

| Font size | `--ds-fs-` | `--ds-fs-sm` (14px), `--ds-fs-base` (16px), `--ds-fs-xl` (24px) |
| Line height | `--ds-lh-` | `--ds-lh-tight` (20px), `--ds-lh-relaxed` (24px) |
| Spacing | `--ds-spacing-` | `--ds-spacing-xs` (4px) … `--ds-spacing-xl` (32px) — **8px grid** (4 only for tight inline); awesome `using-ui-stack` |
| Radius | `--ds-radius-` | `--ds-radius-sm` (4px), `--ds-radius-md` (8px) |
| Shadow | `--ds-shadow-` | `--ds-shadow-sm`, `--ds-shadow-md` |
| Z-index | `--ds-z-` | `--ds-z-dropdown` (100) … `--ds-z-tooltip` (700) |
| Animation | `--ds-duration-` | `--ds-duration-fast` (150ms), `--ds-duration-base` (300ms) |
| Transition | `--ds-transition-` | `--ds-transition-base` |

### Adding a new token

1. Nuxt UI component or duplicate Sedona btn/input/select/icon → add in `nuxt-ui.css` `@theme` (and `app/config/ui-*.ts` if needed)
2. Else → `:root` in `_tokens.scss`; semantic color → `_dark.scss`
3. Use: `var(--btn-*)` or `var(--ds-c-*)` per priority doc — never both names for the same new feature

## Dark theme (`_dark.scss`)

Mechanism: `[data-theme="dark"]` overrides **semantic** tokens only.

```scss
// _dark.scss
[data-theme="dark"] {
	--ds-c-page-bg: #121212;
	--ds-c-text: #e0e0e0;
}
```

Fallback: `@media (prefers-color-scheme: dark)` for `:root:not([data-theme])`.

Control from Vue: `useTheme()` → `toggleTheme()`, `setTheme("dark")`.

### Adding a new semantic token

1. Add in `_tokens.scss` (“Semantic” section): `--ds-c-border: var(--ds-c-neutral-300);`
2. Add override in `_dark.scss`: `--ds-c-border: #444;`
3. Add in `@media (prefers-color-scheme: dark)` block in `_dark.scss`

## Typography (`_typography.scss`)

SCSS map → `typography-variant` mixin → classes `.title--base`, `.text--primary`, …

```scss
$title-variants: (
	base: (
		mob: 18px,
		tab: 18px,
		desk: 18px,
		lh-mob: 21px,
		lh-tab: 21px,
		lh-desk: 24px,
		color: #000,
	),
	primary: (
		mob: 23px,
		tab: 23px,
		desk: 23px,
		lh-mob: 30px,
		lh-tab: 32px,
		lh-desk: 34px,
		color: #419516,
	),
);
```

### Adding a typography variant

1. Add key to map (`$title-variants`, `$text-variants`, `$subtitle-variants`)
2. Class `.title--name` generated via `@each`
3. Use: `<h1 class="title title--name">Text</h1>`

## Animations (`_animations.scss`)

Keyframes + utility classes. Durations via tokens.

| Keyframe        | Class                  | Purpose        |
| --------------- | ---------------------- | -------------- |
| `fadeIn`        | `.animate-fade-in`     | Fade in        |
| `fadeOut`       | `.animate-fade-out`    | Fade out       |
| `slideInUp`     | `.animate-slide-up`    | Slide up       |
| `slideInDown`   | `.animate-slide-down`  | Slide down     |
| `slideInLeft`   | `.animate-slide-left`  | Slide left     |
| `slideInRight`  | `.animate-slide-right` | Slide right    |
| `scaleIn`       | `.animate-scale-in`    | Scale in       |
| `skeletonPulse` | `.animate-skeleton`    | Skeleton pulse |
| `spin`          | `.animate-spin`        | Spin           |

### Adding an animation

1. Create `@keyframes name` in `_animations.scss`
2. Add `.animate-name` with `animation: name var(--ds-duration-base) ease both;`
3. Add demo on `/animations` page

## Link to components

Component configs (`_config.scss`) use tokens:

```scss
// components/UI/MyBtn/_btn.config.scss
$btn-variants: (
	primary: (
		color: var(--ds-c-white),
		bg: var(--ds-c-blue-600),
		// ...
	),
);
```

Styles via `@each` + `interactive-colors`, `responsive-font` mixins.

## Responsive (SCSS)

Mobile-first: breakpoints only from `var.scss` and mixins in `mixins/` — do not duplicate “640/1024” inline or add utility-first CSS. Smoke viewports: [`theme-qa.md`](../browser-qa/references/theme-qa.md).

## Toss-style polish (opt-in)

Upstream `toss-style-design-system`: calm hierarchy, **one** accent, `--ds-spacing-*` grid, grayscale + status semantics; no decorative gradients or “card in card”. Visual button/form details — `ui-ux-design` skill; here only tokens and SCSS architecture.

### Design system change checklist

- [ ] Token added in `_tokens.scss`
- [ ] If semantic — overridden in `_dark.scss` (both blocks)
- [ ] Values from tokens, not hardcode
- [ ] `main.scss` import order intact
- [ ] After token/theme changes — smoke per [`theme-qa.md`](../browser-qa/references/theme-qa.md)
