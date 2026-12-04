# Test seams (BFF and side effects)

Idea from agentic `nuxt-testing`: tests must not import Nitro/route handlers for side effects. Extract a **driver** and test through the seam.

## Principle

1. **Production** — real driver (email API, queue, upstream fetch wrapper).
2. **Test** — in-memory / mock driver, switched via env (`NODE_ENV=test`, `EMAIL_DRIVER=memory`).
3. **Assert** — against mock buffer or pure map output, not the HTTP handler file.

## BFF mapping (our stack)

| What to test | How |
|-----------------|-----|
| `toPublicUpstreamMessage`, map 422 | Unit `*.spec.ts` next to util |
| Handler wiring only | Integration / e2e, rarely |
| Form + 422 | Unit map + e2e happy path |

Do not import `server/api/*.get.ts` or `route.ts` in Vitest to assert error message text — only pure functions.

## Side effects (optional)

If Nitro sends email/webhook: interface + memory buffer + `clear()` in `beforeEach`. Dev-only `/_dev/*` endpoint — **only** if already accepted in the project; not required in canon.

## Layers (summary)

```
unit (pure, map, schema)  →  most
integration (BFF chain)   →  targeted
e2e (critical flows)      →  few
```

### Which layer when (upstream `vitest-testing`, adapted)

| Question | Unit | Vitest `tests/integration/` | Playwright |
| ------ | ---- | ----------------------------- | ---------- |
| Testing pure map / `publicClientError`? | yes | only if driver→map chain | no |
| Need HTTP status + JSON same-origin BFF? | no | rare (prefer PW API tier) | yes (`request`) |
| Need cookie, redirect, UI hydration? | no | no | yes (`page`) |
| Handler = wiring only? | mock driver + unit | seam + fixture | e2e smoke |

Vitest integration — **in-process** seam (memory driver, mocked upstream wrapper), not “mini-e2e”. Composable/Pinia with `@pinia/testing` / jsdom — opt-in tier antfu [`vitest`](../../../../downloads/github/skills/skills/vitest/SKILL.md); canon does not require mount every SFC.

See [`testing-core.mdc`](../testing-core.mdc), Playwright decision tree — [`playwright-testing-notes.md`](playwright-testing-notes.md).