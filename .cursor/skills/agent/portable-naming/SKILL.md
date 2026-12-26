---
name: portable-naming
description: >-
  Name shared code (app.config helpers, UI class strings, utils) by role, not
  project codename — so snippets copy across repos. Use when adding reusable
  constants, theme overrides, or extracting shared UI config.
---

## Rule

**Do not** put the product / repo / client name in identifiers meant to be **reused or copied** to another project.

| Avoid                    | Prefer                                   |
| ------------------------ | ---------------------------------------- |
| `sedonaSolidButtonShell` | `solidUIButtonShell`, `solidButtonShell` |
| `acmeHeaderNavUi`        | `headerNavUi`, `mainNavLinkUi`           |
| `clientXBtnTokens`       | `btnPrimaryBg`, `--btn-primary-bg`       |

## Where project names are OK

- Marketing copy, SEO, `public/` assets named after the brand
- `docs/reports/…` task slugs, Figma file titles
- Comments that describe **this** deployment only (sparingly)

## Prefixes and tokens

- **`--ds-*`** (design system) — portable; not `--sedona-*` for colors/spacing.
- **Nuxt UI** theme keys (`--btn-primary-bg`, `--color-accent-500`) — portable.
- **Feature/domain** names in code (`hotelOfferButtonUi`, `catalogCard`) — OK when they describe domain, not agency/client.

## `app.config.ts` / shared UI strings

- Extract repeated Tailwind class blobs to **role-based** `const` at top of file or colocated `app/utils/*ButtonUi.ts`.
- File names: `solidButtonUi.ts`, not `sedonaSolidButtonUi.ts`, unless the file is truly single-site and never shared (then still prefer role name).

## Before naming

Ask: _Would this identifier look wrong if the repo were renamed tomorrow?_ If yes — drop the project token from the name.

## Related

- [`task-scope`](../task-scope/SKILL.md) — minimal diffs
- [`nuxt-rules`](../../frontend/nuxt-rules/SKILL.md) — `app.config` / Nuxt UI theme
