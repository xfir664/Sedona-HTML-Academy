# Anti-patterns (layout vs semantics)

HTML describes structure; **margin, indent, font-size** belong in CSS.

## Do not

| Misuse | Why | Instead |
|--------|-----|---------|
| `blockquote` to indent random text | Quote semantics only | CSS `margin` / `padding`; real quotes in `blockquote` + `cite` if needed |
| `ul` with text not in `li` | List semantics; invalid content model | `ul` > `li` only, or `div` + CSS |
| Empty `p` or `p` with only `&nbsp;` for vertical gap | Paragraph semantics | `margin`, `gap`, spacer utility class |
| `h*` chosen only for default browser size | Heading outline | Correct `h1`–`h6` + CSS `font-size` |
| `div` with class `h1` / styled `span` as page title | No document outline | One `h1`, style in CSS |
| `aside` for primary content in a sidebar layout | Tangential content only | `section` / `div` for main column content |
| `article` for every generic card on a landing page | Over-tagging | `section` + list or single `article` wrapping feed |

## Do

- Pick the most specific semantic tag that fits the **content**.
- When unsure between `section` and `div`, ask: does this block need a **heading** describing the theme? If yes → likely `section`; if purely decorative wrapper → `div`.

## Review checklist

- [ ] No tag chosen because of default browser styling
- [ ] Lists use `li` children
- [ ] `section`/`article` have headings where they represent a named theme
- [ ] Spacing implemented without abusing `p` / `br` stacks
