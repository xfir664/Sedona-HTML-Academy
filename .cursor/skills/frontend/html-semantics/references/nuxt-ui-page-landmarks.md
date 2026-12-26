# Nuxt UI Page components and semantics

Marketing / storefront pages: prefer **Nuxt UI Page** primitives where the layout matches the design. They carry structure and slots; keep landmarks correct with the **`as`** prop when defaults are not enough.

## When to use what

| Design block                                         | Component                 | Semantic notes                                                                                              |
| ---------------------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Hero (title, media, CTA)                             | `UPageHero`               | Often `:as="{ root: 'section', title: 'h2' }"` + `aria-labelledby` on root; project example: `MainHero.vue` |
| Content section (heading + body + optional features) | `UPageSection`            | Set `id` for in-page anchors; include visible title/headline                                                |
| Call to action band                                  | `UPageCTA`                | Subscribe, promo blocks                                                                                     |
| Feature / card grid                                  | `UPageGrid` + `UPageCard` | Advantages, offers                                                                                          |
| Full page wrapper                                    | `UPage` + `UPageBody`     | Blog/changelog-style pages                                                                                  |

## Rules

1. **Storefront / landing** — try `UPageHero` / `UPageSection` / `UPageCTA` before a plain `<section class="…">` when the mockup is a standard marketing section.
2. **`as` prop** — override rendered tag (`root`, `title`, …) so landmarks and heading levels stay valid (one `h1` per page policy unchanged).
3. **App / dashboard** — do **not** replace panels with `UPageSection`; use `UDashboardPanel`, `UCard`, or semantic `<section>` + feature SCSS.
4. **Hybrid** — feature component (`MainAdvantages.vue`) may wrap content in `UPageSection` or use `<section>` + BEM if the markup is custom; still require a section heading for a11y.
5. **Selection matrix** — [`component-selection.md`](../../../nuxt-ui/references/guidelines/component-selection.md) § Layout containers; patterns — [`landing.md`](../../../nuxt-ui/references/layouts/landing.md).

## Anti-patterns

- Raw `<section>` only because it is easier, when `UPageSection`/`UPageHero` matches Figma and Nuxt UI is already in the stack.
- `UPageSection` inside dense app UI (settings forms, tables).
- Skipping `as` when the hero root must be `<section>` and the default is a `div`.
