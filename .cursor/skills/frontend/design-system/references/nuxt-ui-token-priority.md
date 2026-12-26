# Token priority: `nuxt-ui.css` vs `_tokens.scss`

## Two systems

| Layer         | File                                                 | Role                                                                                                                                                                   |
| ------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary**   | `app/assets/styles/nuxt-ui.css` (+ `ds-palette.css`) | HEX primitives in `ds-palette.css`; `@theme` + component tokens (`--btn-*`, …) in `nuxt-ui.css`. Wired via `app.config` / `:ui` / `text-(--token)`.                    |
| **Secondary** | `app/assets/styles/_tokens.scss`                     | Sedona design system (`--ds-*`): full styleguide, spacing, radius, shadows, legacy component blocks, dark-mode companions in `_dark.scss` / `_tokens-color-mode.scss`. |

Load order in `nuxt.config.ts`: `main.scss` then `nuxt-ui.css` (see `app/assets/styles/README.md`).

**Palette file:** `app/assets/styles/ds-palette.css` — rule `scss-styling.mdc` § Palette primitives.

## Priority rule

1. **Prefer `nuxt-ui.css`** for anything that touches **Nuxt UI** (`UButton`, `UInput`, `USelect`, `UFormField`, header icon colors, solid button compounds).
2. If **the same meaning** exists in both files, use the **Nuxt UI** name only in new/edited code.

Examples:

| Meaning                      | Use (primary)                               | Legacy (do not add in new code)                        |
| ---------------------------- | ------------------------------------------- | ------------------------------------------------------ |
| Solid base button background | `var(--btn-base-bg)` / `bg-(--btn-base-bg)` | `--ds-c-btn-base-bg`                                   |
| Icon stroke (header)         | `--icon-color-base`                         | `--ds-c-icon-base`                                     |
| Page body background         | `--page-body-bg`                            | `--ds-c-body-bg` (alias may remain for dark overrides) |

3. **`_tokens.scss`** when there is **no** equivalent in `nuxt-ui.css`: `--ds-spacing-*`, `--ds-radius-*`, `--ds-shadow-*`, `--ds-z-*`, `--ds-duration-*`, tokens only defined in Sedona blocks not yet migrated to `@theme`.

4. **Primitives** (`--ds-c-brown-500`, …): **only** in `ds-palette.css` (`@import` from `_tokens.scss` and `nuxt-ui.css`). Do not duplicate HEX in SCSS.

5. **Do not** introduce new parallel `--ds-c-btn-*` / `--ds-c-input-*` if the `--btn-*` / `--input-*` family already covers the state.

## Where to add new values

| Need                                      | Add here                                                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| UButton / UInput / USelect / focus ring   | `nuxt-ui.css` `@theme` + optional `app/config/ui-*.ts`                                                     |
| Spacing, layout-only semantic, non-UI-kit | `_tokens.scss` (+ `_dark.scss` if semantic color)                                                          |
| Migrated page typography                  | `nuxt-ui.css`; keep `--ds-*` aliases in `nuxt-ui.css` `:root` only while legacy SCSS still references them |

## Related

- Component colors independent of `--ds-c-text-*`: `docs/feedback/entries/2026-12-23-design-tokens-component-colors.md`
- Nuxt UI overrides: `docs/feedback/entries/2026-12-24-nuxt-ui-theme-overrides.md`
- Rule: `.cursor/rules/frontend/scss-styling/scss-styling.mdc`
