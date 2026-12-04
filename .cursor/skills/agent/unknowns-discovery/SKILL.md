---
name: unknowns-discovery
description: >-
  Discover task unknowns — blindspots, missing context, map-vs-territory gaps —
  before committing to a plan or implementation. Use for multi-step, unfamiliar,
  or high-risk work. Language-agnostic.
---

## Map vs territory

The prompt, ticket, and chat context are the **map**. The codebase, product, data, history, and constraints are the **territory**. The gap is the task's **unknowns**.

This skill answers **what is still missing** before work starts. [`when-to-ask`](../when-to-ask/SKILL.md) answers **whether to ask or act** on every task.

## When to activate

Activate when **any** of these is true:

- Multi-step work across files, modules, or layers.
- Unfamiliar area of the codebase, stack, or domain.
- High-risk change: auth, permissions, migrations, public API, data loss, production, billing, compliance.
- The user asks for a blindspot pass, prototype first, merge-readiness quiz, or similar.
- A plan already disagrees with what the code or history shows.

**Skip** for tiny deterministic tasks: typo, rename, single obvious fix, or a direct read-only answer with no meaningful unknowns. On those, [`when-to-ask`](../when-to-ask/SKILL.md) alone is enough.

## Unknown types

| Type | Meaning | Move |
|------|---------|------|
| Known knowns | Explicit facts in the prompt | Restate briefly |
| Known unknowns | Open questions already visible | Research, parameterize, or gate |
| Unknown knowns | Tacit standards revealed only by seeing output | Prototype, mock, or compare |
| Unknown unknowns | Hidden traps: prior art, conventions, failed attempts | Blindspot pass on code, tests, history |

Matrix template: [references/matrix.md](references/matrix.md).

## Core loop

1. **State the map** — task, constraints, what the user claims to know.
2. **Inspect the territory** — relevant files, tests, migrations, docs, prior work (read-only).
3. **Build a short unknowns matrix** — label by type and severity.
4. **Pick the cheapest useful artifact** — see [references/artifact-modes.md](references/artifact-modes.md).
5. **Gate implementation** — proceed only when dangerous unknowns are resolved, explicitly accepted, or isolated behind reversible choices.
6. **Carry discoveries forward** — fold into the reply, plan, or improved prompt; label unverified choices `ASSUMED`.

## Reply shape

Keep output **in chat**, compressed — per [`agent-communication`](../agent-communication/SKILL.md). Do not create report files unless the user asks or a project rule requires it — see [`docs-and-files`](../docs-and-files/SKILL.md).

Minimum bullets when this skill runs:

1. **Scope read** — what was inspected or assumed.
2. **Unknowns found** — type and severity.
3. **Blast radius** — what changes if answered differently.
4. **Conservative default** — what you will do if forced to proceed.
5. **Decision needed** — batched blocking questions, if any — per [`when-to-ask`](../when-to-ask/SKILL.md).
6. **Stop conditions** — when guessing is unacceptable.

Then implement or wait for answers. Do not narrate the process ("I will now run a blindspot pass").

## Autonomy

- **Ask first** when an unknown can change architecture, data model, auth, privacy, cost, public API, migration, rollout, or user-facing behavior — same bar as [`when-to-ask`](../when-to-ask/SKILL.md).
- **Proceed with `ASSUMED`** when the unknown is low-risk, reversible, and the user asked not to be interrupted.
- **Prototype before wiring** when feedback depends on layout, copy, flow, or information architecture — delete throwaway mocks after approval.
- **Prefer existing code** as the behavior reference when porting or adapting patterns.
- **One-question interview** only when the user explicitly requests interview-style questioning; otherwise batch blocking questions once.

## Stop immediately

- Territory contradicts the stated goal.
- Unknown could cause data loss, auth bypass, privacy leak, billing impact, destructive migration, public API break, or compliance failure.
- A prior failed or reverted attempt exists and the reason still applies.
- Legal, security, or compliance behavior is required but the authoritative source is missing.

For an **already failing** system, switch to [`debug-policy`](../debug-policy/SKILL.md) — do not use this skill as a substitute for debugging.

## Plan mode

In read-only Plan mode, run this loop before the file-level plan — see [`ask-mode`](../ask-mode/SKILL.md).

## Growing scope

If discovery shows the task is larger than stated, report it and propose the smallest viable step before broad edits — per [`task-scope`](../task-scope/SKILL.md).

## Sub-agents

Delegated exploration: include map summary, territory paths to inspect, and the highest-blast-radius unknown in the prompt; return matrix bullets and blocking questions only.
