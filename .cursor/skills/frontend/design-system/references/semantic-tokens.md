# Semantic tokens (SCSS)

Adaptation of agentic `nuxt-design-tokens` for our stack: **CSS variables in `:root`**, not Tailwind `@theme`.

## Rules

1. Components and pages reference **semantic** tokens: `var(--ds-c-text)`, `var(--ds-c-page-bg)`, `var(--ds-spacing-md)`.
2. Primitives (`--ds-c-blue-600`) define palette in `_tokens.scss`; semantics may reference primitives: `--ds-c-primary: var(--ds-c-blue-600);`.
3. Dark mode: override **semantics only** in `_dark.scss` (`[data-theme="dark"]` + `prefers-color-scheme`).
4. Context surfaces (card on page background) — separate semantic tokens (`--ds-c-elevated-bg`), not a second hex.

## Anti-patterns

- `color: #2563eb` in component
- `text-gray-800` / utility palette (we use SCSS + `var()`)
- Duplicate one color under different names without reason

## View transitions (optional)

On theme change you may use `view-transition-name` on root/surface — only if View Transitions are already enabled in project; not mandatory.

## New semantic color checklist

- [ ] Primitive or reference to primitive in `_tokens.scss`
- [ ] Semantic key in “Semantic” section
- [ ] `_dark.scss` — both blocks (`[data-theme="dark"]` and media fallback)
- [ ] Component uses `var(--…)`, not hex
