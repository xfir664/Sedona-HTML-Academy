# PR description template

Use for `gh pr create --body`. Adjust sections if the project template differs.

```markdown
## Summary

1–3 sentences: what and why.

Closes #123

## Changes

- …
- …

## Test plan

- [ ] …
- [ ] …
```

## Section rules

| Section | Content |
|---------|---------|
| **Summary** | Outcome for the reviewer; link issues (`Closes #`, `Fixes #`) when the user provided IDs |
| **Changes** | Bullet list of notable changes; not a repeat of every file |
| **Test plan** | Concrete steps the reviewer (or CI) can follow; checkboxes OK |

## Test plan quality

- Cover happy path and the bug/regression you fixed.
- Name commands when relevant (`pnpm test`, `pnpm lint:check`).
- UI: navigation steps, browsers, or viewports if applicable.

## What to omit

- Essay-length implementation narrative (diff + summary are enough).
- Internal agent notes or tool narration.
