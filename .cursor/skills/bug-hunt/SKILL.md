---
name: bug-hunt
description: >-
  Hunt defects and security issues in authorized repos and in-scope targets.
  Routes to test-policy, code review, or vendor services under services/
  (claude-bughunter hunt-* skills). Use when the user asks to find bugs,
  security audit, vulnerability hunt, pentest prep, or OWASP-style review.
---

## Before anything else

1. **Confirm engagement type** (ask once if unclear) — see [engagement-modes.md](references/engagement-modes.md).
2. **Never** run offensive exploitation against URLs or hosts outside written scope / local dev the user owns.
3. User-facing replies: Russian per [`agent-communication`](../agent/agent-communication/SKILL.md).

## Route by intent

| User intent | Primary path | Vendor (if applicable) |
|-------------|--------------|------------------------|
| Regressions, broken behavior after change | [`test-policy`](../agent/test-policy/SKILL.md), project tests | — |
| Review local diff / uncommitted changes | Cursor `review-bugbot` skill + stack code-review rules | — |
| Security in **our codebase** (BFF, auth, forms) | Canon rules + [`vendor-routes.md`](references/vendor-routes.md) | Read selected `hunt-*` from [claude-bughunter](services/claude-bughunter/README.md) |
| Live target / bounty / external pentest | [`bb-methodology`](services/claude-bughunter/README.md#methodology-entry) first | Full vendor tree via `services/` |

Do **not** load all 85 vendor skills. Read **1 orchestrator + 1–3 hunt skills** from the route table per task.

## Workflow (codebase security pass)

1. **Scope** — which app (`output/client`, `nest-template`, etc.); authorized = user's repo or stated in-scope program.
2. **Canon** — `public-api-errors`, `bff-core`, `secrets-safety`, stack `*-rules` / testing policy.
3. **Static pass** — grep/read handlers, env usage, auth middleware, client error surfaces (no raw upstream leaks).
4. **Vendor checklists** — open paths from [vendor-routes.md](references/vendor-routes.md); read matching `skills/bug-hunt/services/claude-bughunter/skills/<name>/SKILL.md` sections relevant to findings (not full payloads dump in chat).
5. **Validate** — [`triage-validation`](services/claude-bughunter/README.md#reporting) mindset for anything labeled a security finding; separate hygiene vs impact.
6. **Report** — short RU summary: finding, severity, file/endpoint, fix hint; no secrets/PII in output.

## Services (vendor bundles)

Registered backends live under [`services/`](services/README.md). Today:

- **[claude-bughunter](services/claude-bughunter/README.md)** — 85 hunt/methodology skills; path `skills/bug-hunt/services/claude-bughunter/`.

Add new vendors as sibling folders under `services/` with a `README.md` manifest; wire routes in `references/vendor-routes.md`.

## Red lines

- No scanning third-party production without explicit authorization.
- No committing exploit scripts or real credentials into the repo unless the user asks for a **local** fixture.
- Enterprise-only vendor skills (M365, VPN appliances, etc.) — only when the target is explicitly that stack.

## References

- [engagement-modes.md](references/engagement-modes.md)
- [vendor-routes.md](references/vendor-routes.md)
- [examples.md](examples.md) (human scenarios, RU)