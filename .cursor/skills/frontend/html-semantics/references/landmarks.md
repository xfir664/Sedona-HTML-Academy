# Landmarks and sections

Based on HTML Living Standard / MDN; condensed for agents.

## Page-level

| Element | Role |
|---------|------|
| `main` | Primary unique content of the page (one per page) |
| `header` | Introductory block for a section or site (may repeat) |
| `footer` | Footer for a section or site (may repeat; not always at visual bottom) |
| `nav` | Major navigation blocks (not every link group) |

## Regions

| Element | When |
|---------|------|
| `section` | Thematic grouping with a **heading**; not independently distributable |
| `article` | Self-contained composition (post, card, comment) that could stand alone |
| `aside` | Tangentially related content (sidebar, pull quote aside), not main column |

Each `section` should have an accessible name (usually `h2`–`h6`). Avoid empty wrapper `section` without heading — use `div` if purely presentational.

## Headings

- One logical `h1` per document (page title).
- Do not skip levels for styling; use CSS on the correct heading level.
- Section title ≠ page title: use `h2`+ inside `main`.

## Markup order (coarse)

1. `header` / `main` / `footer` on the page
2. Inside `main`: `nav`, `section`, `article`, `aside` as needed
3. Headings, lists, figures, forms inside those regions

## Decision tree {#decision-tree}

1. Can you name the block **and** syndicate it alone (RSS, embed)? → **`article`**
2. Can you name it but it only makes sense on this page? → **`section`** (+ heading)
3. No clear name, only layout label («right column», «block 2»)? → **`div`** + CSS

## Benefits block (marketing)

Typical pattern: **`section`** + **`h2`** + **`ul`** of **`li`** items (icon + text). Use **`article`** per item only when each item is independently reusable (e.g. blog teaser cards), not for three equal bullet advantages.

Decorative SVG: `aria-hidden="true"`; meaning in text or subheading inside `li`.

## Related stack

- Nuxt SFC structure: [`../../../../skills/nuxt-rules/references/components.md`](../../nuxt-rules/references/components.md)
- SEO / one H1: [`../../../../skills/frontend/ui-ux-design/references/seo-audit-checklist.md`](../../ui-ux-design/references/seo-audit-checklist.md)
