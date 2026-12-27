---
name: create-component
description: Create a new UI component for a Nuxt project with SCSS variant config, typing, and scoped styles. Use when you need a new component, button, input, card, or any reusable UI element.
---

# Creating a UI component

## Structure

Each UI component lives in its own folder:

```
app/components/UI/MyName/
├── MyName.vue         # Component
└── _name.config.scss  # SCSS variant map
```

### Layout / State (`App*`)

Single file in `app/components/Layout/` or `State/` — **no** nested `AppHeader/AppHeader.vue` folder until sibling files exist only for that component. Do **not** create new dialog overlays from scratch: shell already in **`State/AppModal`** (see “Modal” step).

### Domain / feature component

While everything is in one SFC — one file (`Catalog/ProductCard.vue`).  
When local files appear only for this block — folder + private `_…` (canonical: **`docs/app/components-structure.md`**, rule **`app-colocation`**):

```
app/components/Catalog/ProductCard/
├── ProductCard.vue
├── _constants/              # static data (kebab-case *.ts)
├── _interface/                # interfaces
├── _funcs/                    # pure helpers (kebab-case subfolders)
└── _composables/useProductCard/
```

Reference: `app/components/Layout/AppHeader/`, `app/components/Main/MainAdvantages/`.  
With **2+** consumers — `app/composables/`, `app/scripts/`, `app/utils/` per doc tables.

## Step 1 — SCSS config `_name.config.scss`

```scss
$name-variants: (
	base: (
		color: var(--ds-c-neutral-900),
		bg: var(--ds-c-neutral-100),
		bg-hover: var(--ds-c-neutral-200),
		bg-click: var(--ds-c-neutral-300),
		color-active: var(--ds-c-white),
		bg-active: var(--ds-c-blue-600),
		size-mob: 14px,
		size-tab: 15px,
		size-desk: 16px,
		lh-mob: 18px,
		lh-tab: 20px,
		lh-desk: 22px,
	),
	primary: (
		color: var(--ds-c-white),
		bg: var(--ds-c-blue-600),
		bg-hover: var(--ds-c-blue-700),
		bg-click: var(--ds-c-blue-800),
		color-active: var(--ds-c-white),
		bg-active: var(--ds-c-blue-900),
		size-mob: 14px,
		size-tab: 16px,
		size-desk: 18px,
		lh-mob: 18px,
		lh-tab: 22px,
		lh-desk: 24px,
	),
);
```

**Map keys**: `color`, `bg`, `bg-hover`, `bg-click`, `color-active`, `bg-active`, `size-mob`, `size-tab`, `size-desk`, `lh-mob`, `lh-tab`, `lh-desk`.

Values from `_tokens.scss` — CSS custom properties (`var(--ds-c-blue-600)`).

## Step 2 — Vue component `MyName.vue`

```vue
<script setup lang="ts">
const props = defineProps<{
	variant?: "base" | "primary";
	disabled?: boolean;
}>();

const emit = defineEmits<{
	(e: "click"): void;
}>();

const classes = computed(() =>
	["name", props.variant && `name--${props.variant}`].filter(Boolean).join(" ")
);
</script>

<template>
	<div :class="classes">
		<slot />
	</div>
</template>

<style scoped lang="scss">
@use "sass:map";
@use "./_name.config.scss" as cfg;
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;

.name {
	transition: var(--ds-transition-base);

	@each $name, $v in cfg.$name-variants {
		&--#{$name} {
			@include interactive-colors(
				map.get($v, color),
				map.get($v, bg),
				map.get($v, bg-hover),
				map.get($v, bg-click),
				map.get($v, color-active),
				map.get($v, bg-active)
			);
			@include responsive-font(
				map.get($v, size-mob),
				map.get($v, size-tab),
				map.get($v, size-desk)
			);
			@include responsive-line-height(
				map.get($v, lh-mob),
				map.get($v, lh-tab),
				map.get($v, lh-desk)
			);
		}
	}
}
</style>
```

## Step 3 — Usage

Component is global (Nuxt auto-import, `pathPrefix: false`):

```vue
<MyName variant="primary">Content</MyName>
```

## Modal (confirmation / form dialog)

This is **not** UI-kit with `_*.config.scss`. Use existing shell:

1. Component in domain folder or next to page: `Catalog/DeleteProductModal.vue`
2. Inside — only content and buttons in `AppModal` slots
3. Visibility — `v-model` / `defineModel` on parent
4. `persistent` — when backdrop close is not allowed (delete, unsaved data)

```vue
<script setup lang="ts">
const open = defineModel<boolean>({ required: true });

const props = defineProps<{ productId: string }>();

async function onConfirm() {
	await removeProduct(props.productId);
	open.value = false;
}
</script>

<template>
	<AppModal v-model="open" title="Delete product?">
		<p>Product will be removed from catalog.</p>
		<template #footer>
			<MyBtn type="button" variant="base" @click="open = false">Cancel</MyBtn>
			<MyBtn type="button" variant="primary" @click="onConfirm">Delete</MyBtn>
		</template>
	</AppModal>
</template>
```

Teleport, a11y, focus details — `nuxt-rules/references/components.md` (AppModal section).

## Checklist

- [ ] Folder `app/components/UI/MyName/`
- [ ] `_name.config.scss` with SCSS variant map
- [ ] `MyName.vue` with `<script setup lang="ts">`, `<style scoped lang="scss">`
- [ ] Props typed via `defineProps<{ ... }>()`
- [ ] Variant via `variant` prop and dynamic class `name--${variant}`
- [ ] Colors/spacing from `_tokens.scss`
- [ ] Mixins from `@/assets/styles/mixins`

## Adding a variant to an existing component

1. Add key to SCSS map in `_name.config.scss`
2. Add value to `variant` union in `.vue`
3. Class is generated automatically — `@each` picks up new key
