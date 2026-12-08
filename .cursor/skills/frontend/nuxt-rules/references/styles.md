# Nuxt styles — SCSS + BEM + tokens

## Design tokens

All colors, spacing, radii, shadows, font sizes — **only** via CSS Custom Properties in `app/assets/styles/_tokens.scss`:

```scss
:root {
	--c-primary: #2563eb;
	--c-primary-hover: #1d4ed8;
	--c-text: #0f172a;
	--c-text-muted: #64748b;
	--c-bg: #ffffff;
	--c-surface: #f8fafc;
	--c-border: #e2e8f0;
	--spacing-xs: 4px;
	--spacing-sm: 8px;
	--spacing-md: 16px;
	--spacing-lg: 24px;
	--spacing-xl: 32px;
	--radius-sm: 4px;
	--radius-md: 8px;
	--radius-lg: 16px;
	--fs-sm: 14px;
	--fs-base: 16px;
	--fs-lg: 20px;
}
```

Usage:

```scss
.card {
	color: var(--c-text);
	background: var(--c-surface);
	padding: var(--spacing-md);
	border-radius: var(--radius-md);
}
```

**NEVER** hardcode values in components. If a token is missing — add it in `_tokens.scss` first.

## Dark theme

`app/assets/styles/_dark.scss`:

```scss
[data-theme="dark"] {
	--c-text: #f1f5f9;
	--c-bg: #0f172a;
	--c-surface: #1e293b;
	--c-border: #334155;
}
```

Toggle — via `useTheme` composable, sets `data-theme` on `<html>`.

## Breakpoints

**CSS Custom Properties do not work in `@media` queries.** Use SCSS variables:

`app/assets/styles/var.scss`:

```scss
$breakpoint-mobile: 320px;
$breakpoint-tablet: 768px;
$breakpoint-desktop: 1440px;
```

Usage:

```scss
@use "@/assets/styles/var.scss" as *;

.card {
	padding: var(--spacing-sm);

	@media (min-width: $breakpoint-tablet) {
		padding: var(--spacing-md);
	}
}
```

## BEM

```scss
.block {
	/* root element */

	&__element {
		/* child of block */
	}

	&--modifier {
		/* variation of block */
	}

	&__element--modifier {
		/* variation of element */
	}
}
```

Example:

```scss
.product-card {
	padding: var(--spacing-md);

	&__image {
		width: 100%;
	}

	&__title {
		font-size: var(--fs-lg);

		&--large {
			font-size: var(--fs-xl);
		}
	}

	&--featured {
		border: 2px solid var(--c-primary);
	}
}
```

## Mixins

Folder `app/assets/styles/mixins/` with `_index.scss`. Import:

```scss
@use "@/assets/styles/mixins" as *;
```

Available mixins:

### `font-face($family, $weight, $style, $src, $formats)`

Load local fonts.

### `interactive-colors($color, $bg, $bg-hover, $bg-click, $color-active, $bg-active)`

Interactive states (hover, active).

```scss
.btn {
	@include interactive-colors(
		var(--c-primary-text),
		var(--c-primary),
		var(--c-primary-hover),
		var(--c-primary-active)
	);
}
```

### `responsive-font($mob, $tab, $desk)`

Responsive font size by breakpoint.

### `responsive-line-height($mob, $tab, $desk)`

Responsive line-height.

### `typography-variant($map)`

Typography from SCSS map. Keys: `mob`, `tab`, `desk` (font-size), `lh-mob`, `lh-tab`, `lh-desk` (line-height), `color`, `weight`.

## Component variant config

`_config.scss` next to `.vue`:

```scss
$variants: (
	base: (
		color: var(--c-text),
		bg: var(--c-surface),
		bg-hover: var(--c-base-hover),
	),
	primary: (
		color: var(--c-primary-text),
		bg: var(--c-primary),
		bg-hover: var(--c-primary-hover),
	),
	secondary: (
		color: var(--c-secondary-text),
		bg: var(--c-secondary),
		bg-hover: var(--c-secondary-hover),
	),
);
```

In `.vue`:

```scss
<style scoped lang="scss">
@use "sass:map";
@use "./_config.scss" as cfg;
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;

.my-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);

  @each $name, $v in cfg.$variants {
    &--#{$name} {
      @include interactive-colors(
        map.get($v, color),
        map.get($v, bg),
        map.get($v, bg-hover)
      );
    }
  }
}
</style>
```

## Scoped styles

Always `<style scoped lang="scss">`. Without scoped — only for `app.vue` / layouts with global styles.

For deep selectors — `:deep()`:

```scss
.parent {
	:deep(.child-component) {
		color: var(--c-primary);
	}
}
```
