# Nuxt styles — SCSS + BEM + tokens

## Design tokens

All colors, spacing, radii, shadows, font sizes — **only** via CSS Custom Properties in `app/assets/styles/_tokens.scss`:

```scss
:root {
	--ds-c-primary: #2563eb;
	--ds-c-primary-hover: #1d4ed8;
	--ds-c-text: #0f172a;
	--ds-c-text-muted: #64748b;
	--ds-c-bg: #ffffff;
	--ds-c-surface: #f8fafc;
	--ds-c-border: #e2e8f0;
	--ds-spacing-xs: 4px;
	--ds-spacing-sm: 8px;
	--ds-spacing-md: 16px;
	--ds-spacing-lg: 24px;
	--ds-spacing-xl: 32px;
	--ds-radius-sm: 4px;
	--ds-radius-md: 8px;
	--ds-radius-lg: 16px;
	--ds-fs-sm: 14px;
	--ds-fs-base: 16px;
	--ds-fs-lg: 20px;
}
```

Usage:

```scss
.card {
	color: var(--ds-c-text);
	background: var(--ds-c-surface);
	padding: var(--ds-spacing-md);
	border-radius: var(--ds-radius-md);
}
```

**NEVER** hardcode values in components. If a token is missing — add it in `_tokens.scss` first.

## Dark theme

`app/assets/styles/_dark.scss`:

```scss
[data-theme="dark"] {
	--ds-c-text: #f1f5f9;
	--ds-c-bg: #0f172a;
	--ds-c-surface: #1e293b;
	--ds-c-border: #334155;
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
	padding: var(--ds-spacing-sm);

	@media (min-width: $breakpoint-tablet) {
		padding: var(--ds-spacing-md);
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
	padding: var(--ds-spacing-md);

	&__image {
		width: 100%;
	}

	&__title {
		font-size: var(--ds-fs-lg);

		&--large {
			font-size: var(--ds-fs-xl);
		}
	}

	&--featured {
		border: 2px solid var(--ds-c-primary);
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
		var(--ds-c-primary-text),
		var(--ds-c-primary),
		var(--ds-c-primary-hover),
		var(--ds-c-primary-active)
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
		color: var(--ds-c-text),
		bg: var(--ds-c-surface),
		bg-hover: var(--ds-c-base-hover),
	),
	primary: (
		color: var(--ds-c-primary-text),
		bg: var(--ds-c-primary),
		bg-hover: var(--ds-c-primary-hover),
	),
	secondary: (
		color: var(--ds-c-secondary-text),
		bg: var(--ds-c-secondary),
		bg-hover: var(--ds-c-secondary-hover),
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
  padding: var(--ds-spacing-sm) var(--ds-spacing-md);
  border-radius: var(--ds-radius-md);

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
		color: var(--ds-c-primary);
	}
}
```
