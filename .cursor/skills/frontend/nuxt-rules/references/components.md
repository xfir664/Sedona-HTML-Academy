# Nuxt components

## Prefixes and layout

| Type    | Prefix | Path                                  | Examples                                                                                                                                                                                                |
| ------ | ------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| UI     | `My`    | `app/components/UI/MyName/MyName.vue` | MyBtn, MyInput, MySelect, MyCheckboxInput, MyRadioInput, MyFileInput, MyIcon, MyLink, MyNavLink, MyPagination, MyTabs, MySwitch, MyTooltip, MyBadge, MyTag, MyDropdown, MyAccordion, MyTable, MyAvatar |
| Layout | `App`   | `app/components/Layout/AppName.vue`   | AppHeader, AppFooter, AppBreadcrumbs                                                                                                                                                                   |
| State  | `App`   | `app/components/State/AppName.vue`    | AppLoading, AppError, AppEmpty, AppModal, AppToast                                                                                                                                                     |

## Component directory structure

### UI (`My*`) — always a folder

```
MyBtn/
├── MyBtn.vue
├── _btn.config.scss     ← SCSS variant map (per component: _input.config.scss, …)
├── MyBtn.scss           ← optional if styles moved out of scoped
└── scripts/
    └── useMyBtn.ts      ← only for this component
```

- `_*.config.scss` — next to `.vue`, not global styles
- `scripts/` — **only** for this component; at 2+ consumers → `app/composables/`

### Layout / State — single-file by default

```
app/components/Layout/AppHeader.vue
app/components/State/AppModal.vue
```

**Do not** create `AppHeader/AppHeader.vue` until sibling files exist only for that component. UI kit exception by convention: always folder with `_*.config.scss`.

### Feature / domain

While everything is one SFC — `Catalog/ProductCard.vue`. When `productCardFields.ts`, `scripts/useProductCard.ts` appear — `Catalog/ProductCard/ProductCard.vue` + siblings (like UI).

### Without variant map

Tabs, Table, **AppModal** and similar — `<style scoped lang="scss">` on `var(--*)` tokens, no `_*.config.scss` (see project `docs/components.md` when present).

## Size limits

- **≤150 lines** — optimal
- **150–250** — acceptable, consider decomposition
- **>250** — split into subcomponents or move logic to composable

## Props and emits

Type with generic:

```typescript
const props = defineProps<{
	variant?: "base" | "primary" | "secondary";
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
}>();

const emit = defineEmits<{
	click: [event: MouseEvent];
	"update:modelValue": [value: string];
}>();
```

Defaults — `withDefaults`:

```typescript
const props = withDefaults(defineProps<{ variant?: "base" | "primary" }>(), {
	variant: "base",
});
```

### Generics in SFC

Generic UI wrappers (list, table cell) — `generic` attribute on `<script setup>`:

```vue
<script setup lang="ts" generic="T extends { id: string }">
defineProps<{ items: T[]; labelKey: keyof T }>();
</script>
```

Do not duplicate prop unions for one field — extract `T` to generic or `~/types`.

### Reactivity: `ref` vs `shallowRef`

- **`ref`** — deep reactivity; forms, small local state, inner `v-model`.
- **`shallowRef`** — re-render only on **replace** of `.value` (not nested field mutation). For large lists/trees with table or chart: after `push`/`splice` assign `data.value = { ...data.value, items: next }` or new array to `.value`.

Browser-only init in setup — **[composables.md](./composables.md)** (§ SSR safety); do not read `localStorage` / `window` before `import.meta.client` or `onMounted`.

## Variants

Each UI component supports `variant` prop. Variants from SCSS map via `@each`:

```scss
@each $name, $v in cfg.$variants {
	&--#{$name} {
		@include interactive-colors(
			map.get($v, color),
			map.get($v, bg),
			map.get($v, bg-hover),
			...
		);
	}
}
```

In template:

```vue
<template>
	<button
		:class="['my-btn', variant && `my-btn--${variant}`]"
		@click="emit('click', $event)"
	>
		<slot />
	</button>
</template>
```

## Adding a new variant

1. Add key to `_*.config.scss` map
2. Add value to `variant?: "..."` in TypeScript props
3. CSS class `.component--name` generates automatically

## SFC block order

Matches `nuxt-rules` skill and `vue-component.mdc`:

```vue
<script setup lang="ts">
// 1. Imports (non auto-imported only)
import type { User } from "~/types/user";

// 2. defineProps / defineEmits (defineProps<T>())
const props = defineProps<{ user: User }>();
const emit = defineEmits<{ save: [user: User] }>();

// 3. Reactive data (ref, computed)
const isEditing = ref(false);
const fullName = computed(() => `${props.user.firstName} ${props.user.lastName}`);

// 4. Methods
function handleSave() {
	emit("save", props.user);
}

// 5. Lifecycle hooks
onMounted(() => {
	/* ... */
});
</script>

<template>
	<div class="user-card">
		<!-- single root element -->
	</div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;

.user-card {
	/* ... */
}
</style>
```

### Group order inside blocks

For large SFC keep **five blocks** above; inside them top to bottom:

1. Imports  
2. Props & emits (`withDefaults` here)  
3. Composables → `inject` → `useTemplateRef` → simple `ref` → complex state → `computed` → fetch/store  
4. `watch` → methods → `provide` (if needed)  
5. Lifecycle  

Not from agentic: Slideovers, `UModal` / Nuxt UI, XTable, realtime channels as required step.

## Modals (`State/AppModal`)

Shell canon — `app/components/State/AppModal.vue` (reference layout). Domain dialogs **do not** duplicate Teleport/backdrop.

### API

| Prop / emit | Type | Description |
|-------------|-----|----------|
| `modelValue` | `boolean` | Visibility; **`v-model`** |
| `title` | `string?` | Title (`header` slot overrides) |
| `persistent` | `boolean?` | `true` — do not close on backdrop click |
| `maxWidth` | `string?` | Content width (default `500px`) |
| `update:modelValue` | `boolean` | Close / open from parent |

Slots: `default` (body), `header`, `footer`.

### Behavior and a11y

- **`Teleport to="body"`** — overlay outside nested layout
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` via `useId()` when `title`
- **Escape** — close; **backdrop click** — close unless `persistent`
- Focus trap (Tab) inside dialog; on open — `document.body.style.overflow = hidden`
- Close button with `aria-label="Закрыть"`

### Domain modal pattern

```vue
<script setup lang="ts">
const open = defineModel<boolean>({ required: true });

const props = defineProps<{ itemId: string }>();
const emit = defineEmits<{ deleted: [] }>();

async function confirmDelete() {
	await deleteItem(props.itemId);
	emit("deleted");
	open.value = false;
}
</script>

<template>
	<AppModal v-model="open" title="Удалить запись?" persistent>
		<p>Действие необратимо.</p>
		<template #footer>
			<MyBtn type="button" variant="base" @click="open = false">Отмена</MyBtn>
			<MyBtn type="button" variant="primary" @click="confirmDelete">Удалить</MyBtn>
		</template>
	</AppModal>
</template>
```

Parent holds visibility `ref`; heavy logic in composable; buttons in `#footer`.

## Lazy components

**`Lazy`** prefix in template (`<LazyMyHeavyChart />`) — code-split and chunk load on first render. Heavy widgets (charts, rich-editor) — behind `v-if` or deferred hydration, not first-screen critical path.

Deferred **hydration** of SSR HTML (`hydrate-on-visible`, `hydrate-on-idle`, `hydrate-on-interaction`, …) — **[rendering-strategies.md](./rendering-strategies.md)** (§ hydration). Pure client-only blocks — `<ClientOnly>` or `.client.vue` suffix (see there).

`.client.vue` / `.server.vue` suffixes and component islands — **experimental**, not enabled in base template; prefer `Lazy*` + hydration strategies or `ClientOnly`.