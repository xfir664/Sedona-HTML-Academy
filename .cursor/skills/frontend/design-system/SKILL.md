---
name: design-system
description: Manage project design system — tokens, colors, typography, animations, dark theme. Use when adding color, spacing, shadow, font size, animation, dark mode, or linking tokens to component config.
---

# Design system

## Architecture

```
assets/styles/
  _tokens.scss       — CSS Custom Properties (:root), single source of truth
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

## Tokens (`_tokens.scss`)

All values in `:root`. Categories and prefixes:

| Category        | Prefix | Example                                      |
| --------------- | ------ | -------------------------------------------- |
| Color primitive | `--c-` | `--c-blue-600`, `--c-neutral-200`            |
| Color semantic  | `--c-` | `--c-page-bg`, `--c-text`, `--c-disabled-bg` |

### Semantic vs primitive

- **Primitive** — palette (`--c-blue-600`); in components **do not** use directly except in token file.
- **Semantic** — UI role (`--c-text`, `--c-primary`, `--c-border`); in templates and `_config.scss` only `var(--c-…)`.
- Do not hardcode `#hex` / `rgb()` in `.vue` / `.module.scss` — tokens only.
- Details and dark: [`references/semantic-tokens.md`](references/semantic-tokens.md).

| Font size | `--fs-` | `--fs-sm` (14px), `--fs-base` (16px), `--fs-xl` (24px) |
| Line height | `--lh-` | `--lh-tight` (20px), `--lh-relaxed` (24px) |
| Spacing | `--spacing-` | `--spacing-xs` (4px) … `--spacing-xl` (32px) — **8px grid** (4 only for tight inline); awesome `using-ui-stack` |
| Radius | `--radius-` | `--radius-sm` (4px), `--radius-md` (8px) |
| Shadow | `--shadow-` | `--shadow-sm`, `--shadow-md` |
| Z-index | `--z-` | `--z-dropdown` (100) … `--z-tooltip` (700) |
| Animation | `--duration-` | `--duration-fast` (150ms), `--duration-base` (300ms) |
| Transition | `--transition-` | `--transition-base` |

### Adding a new token

1. Add in `:root` inside `_tokens.scss` in the right section
2. If semantic — add override in `_dark.scss`
3. Use: `color: var(--c-new-token);`

## Dark theme (`_dark.scss`)

Mechanism: `[data-theme="dark"]` overrides **semantic** tokens only.

```scss
// _dark.scss
[data-theme="dark"] {
	--c-page-bg: #121212;
	--c-text: #e0e0e0;
}
```

Fallback: `@media (prefers-color-scheme: dark)` for `:root:not([data-theme])`.

Control from Vue: `useTheme()` → `toggleTheme()`, `setTheme("dark")`.

### Adding a new semantic token

1. Add in `_tokens.scss` (“Semantic” section): `--c-border: var(--c-neutral-300);`
2. Add override in `_dark.scss`: `--c-border: #444;`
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
2. Add `.animate-name` with `animation: name var(--duration-base) ease both;`
3. Add demo on `/animations` page

## Link to components

Component configs (`_config.scss`) use tokens:

```scss
// components/UI/MyBtn/_btn.config.scss
$btn-variants: (
	primary: (
		color: var(--c-white),
		bg: var(--c-blue-600),
		// ...
	),
);
```

Styles via `@each` + `interactive-colors`, `responsive-font` mixins.

## Responsive (SCSS)

Mobile-first: breakpoints only from `var.scss` and mixins in `mixins/` — do not duplicate “640/1024” inline or add utility-first CSS. Smoke viewports: [`theme-qa.md`](../browser-qa/references/theme-qa.md).

## Toss-style polish (opt-in)

Upstream `toss-style-design-system`: calm hierarchy, **one** accent, `--spacing-*` grid, grayscale + status semantics; no decorative gradients or “card in card”. Visual button/form details — `ui-ux-design` skill; here only tokens and SCSS architecture.

### Design system change checklist

- [ ] Token added in `_tokens.scss`
- [ ] If semantic — overridden in `_dark.scss` (both blocks)
- [ ] Values from tokens, not hardcode
- [ ] `main.scss` import order intact
- [ ] After token/theme changes — smoke per [`theme-qa.md`](../browser-qa/references/theme-qa.md)
