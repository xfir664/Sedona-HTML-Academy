---
name: ui-ux-design
description: Visual UI quality — colors, spacing, radii, states, typography, accessibility. Use when improving component appearance, building attractive UI, checking a11y or design consistency.
---

# UI/UX design

Skill for visual component polish. Covers **appearance**, not token architecture (see `design-system` skill).

## Variant color palette

| Variant   | Role                 | Text                          | Background       | Border                     |
| --------- | -------------------- | ----------------------------- | ---------------- | -------------------------- |
| base      | Neutral action       | `--ds-c-base-text`            | `--ds-c-base-bg` | none or `transparent`      |
| primary   | Primary action (CTA) | `--ds-c-primary-text` (white) | `--ds-c-primary` | none                       |
| secondary | Secondary / outline  | `--ds-c-primary`              | `transparent`    | `1px solid --ds-c-primary` |

Text / background contrast — minimum **4.5:1** (WCAG AA).

## Spacing

All interactive elements **must** have padding:

| Element               | Padding                                                |
| --------------------- | ------------------------------------------------------ |
| Button                | `var(--ds-spacing-sm) var(--ds-spacing-md)` (8px 16px) |
| Input, select, search | `var(--ds-spacing-sm) var(--ds-spacing-md)` (8px 16px) |
| Link, nav link        | `var(--ds-spacing-xs) var(--ds-spacing-sm)` (4px 8px)  |
| Pagination            | `var(--ds-spacing-xs) var(--ds-spacing-sm)` (4px 8px)  |

Min touch target on mobile — **44×44px** (`min-height: var(--ds-component-height-md)`).

## Border radius

| Element                       | Radius                      |
| ----------------------------- | --------------------------- |
| Button, input, select, search | `var(--ds-radius-md)` (8px) |
| Link, nav link, pagination    | `var(--ds-radius-sm)` (4px) |
| Checkbox                      | `var(--ds-radius-sm)` (4px) |
| Radio                         | `50%`                       |
| Card, dropdown                | `var(--ds-radius-md)` (8px) |

## States

Every interactive element **must** have:

| State         | Visual                                                           |
| ------------- | ---------------------------------------------------------------- |
| hover         | Background one step darker                                       |
| focus-visible | `outline: none` + `box-shadow: 0 0 0 3px var(--ds-c-focus-ring)` |
| active        | Background two steps darker                                      |
| disabled      | `opacity: 0.5` + `cursor: not-allowed`                           |

Focus ring — always via `box-shadow`, not `outline`.

## Typographic hierarchy

| Level    | Desktop | Weight | When to use             |
| -------- | ------- | ------ | ----------------------- |
| title    | 24–33px | 700    | Section headings, H1–H2 |
| subtitle | 18–23px | 600    | Subheadings, H3–H4      |
| text     | 14–16px | 400    | Body text, paragraphs   |

Levels **must** differ visibly in size and weight.

## Forms

### Inputs

- `border: 1px solid var(--ds-c-border)` by default
- Focus: `border-color: var(--ds-c-primary)` + focus ring
- `min-height: var(--ds-component-height-md)` (40px)

### Checkbox

- `appearance: none`, `border: 2px solid var(--ds-c-border)`, `border-radius: var(--ds-radius-sm)`
- Checked: `bg = var(--ds-c-primary)`, `border-color = var(--ds-c-primary)`, checkmark via `::before`

### Radio

- `appearance: none`, `border: 2px solid var(--ds-c-border)`, `border-radius: 50%`
- Checked: `border-color = var(--ds-c-primary)`, dot via `::before` with `var(--ds-c-primary)`

## Consistency

1. All buttons of one variant — same height
2. All inputs — same height
3. One font size for all variants of one component (variants change color, not size)
4. Same spacing between sections

## Checklist

- [ ] Padding set (not 0)
- [ ] Border-radius set
- [ ] All states work (hover, focus, active, disabled)
- [ ] Focus ring visible on keyboard navigation
- [ ] Disabled visually distinct
- [ ] Variants visually distinct from each other
- [ ] Text/background contrast >= 4.5:1
- [ ] Colors from tokens, not hardcode
- [ ] Dark theme considered

## Opt-in: Web Interface Guidelines (Vercel)

Skill `web-design-guidelines` (skills-npx): before UI review fetch current rules from upstream `command.md`, findings as `file:line`. **Supplements** [`references/a11y-browser-audit.md`](references/a11y-browser-audit.md) (browser snapshot + checklist); **does not replace** opt-in Playwright + `@axe-core/playwright` from same reference.

## Links (awesome audit)

- Markup semantics (landmarks, headings): [`../../../skills/frontend/html-semantics/SKILL.md`](../../../skills/frontend/html-semantics/SKILL.md)
- A11y in browser: [`references/a11y-browser-audit.md`](references/a11y-browser-audit.md)
- Microcopy: [`references/microcopy.md`](references/microcopy.md)
- Theme / responsive QA: [`theme-qa.md`](../browser-qa/references/theme-qa.md)
- UX audit (external): [vercel-web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines)
