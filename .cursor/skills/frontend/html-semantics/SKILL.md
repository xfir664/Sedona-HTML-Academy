---
name: html-semantics
description: >-
  Semantic HTML and template markup: landmarks (main, header, footer, nav,
  section, article, aside), heading hierarchy, lists and quotes used by meaning
  not for CSS. Use when writing or reviewing .html, Vue SFC templates, or JSX
  markup, static sections (benefits, features), or fixing div-soup and tag abuse.
---

# HTML semantics

Meaning first, presentation in CSS. Works for vanilla HTML, Nuxt `<template>`, Next JSX.

## Workflow

1. **Page shell** — one `main`; site chrome in `header`/`footer`; primary links in `nav` where appropriate.
2. **Regions** — apply [landmarks.md](references/landmarks.md); each `section`/`article` should have a heading when it has a theme.
3. **Decision** — [decision tree](references/landmarks.md#decision-tree) for `article` vs `section` vs `div`.
4. **Phrasing** — `p` for paragraphs, `ul`/`ol`+`li`, `blockquote` only for quotations, `button` vs `a` by behavior.
5. **Avoid** — [anti-patterns.md](references/anti-patterns.md) (indent/spacing hacks).
6. **Stack** — tokens/BEM via [`design-system`](../../../skills/frontend/design-system/SKILL.md); a11y pass via [`ui-ux-design`](../../../skills/frontend/ui-ux-design/SKILL.md).

## Rule in Cursor

Scoped rule (same concern): [`../../../rules/frontend/html-semantics/html-semantics.mdc`](../../../rules/frontend/html-semantics/html-semantics.mdc).

## Bundles

| Profile               | Include                                                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vanilla / static HTML | `frontend/rules/html-semantics` + this skill                                                                                                                      |
| Nuxt                  | `util/` + `nuxt/` + **html** rule/skill; storefront sections → [nuxt-ui-page-landmarks.md](references/nuxt-ui-page-landmarks.md) (`UPageHero`, `UPageSection`, …) |
| Next                  | `util/` + `next/` + **html** rule/skill on JSX                                                                                                                    |

## References

- [landmarks.md](references/landmarks.md) — MDN-aligned landmarks + Academy decision tree
- [anti-patterns.md](references/anti-patterns.md) — blockquote/ul/p misuse for layout
