# Shell command tiers

## Tier A — run without asking

Use when the command is a **bounded check** documented for the project or obviously read-only.

| Kind | Examples |
|------|----------|
| Lint / typecheck | `pnpm lint:check`, `tsc --noEmit`, stack discovery commands — [lint discovery](../../lint-policy/references/discovery.md) |
| Tests (narrow) | Single file or suite + `--bail` / `--runInBand` when needed — [test discovery](../../test-policy/references/discovery.md) |
| Git read-only | `git status`, `git diff`, `git log`, `git show` |

Rules:

- Run from the **touched package** root in a monorepo.
- Default **5 min** bound per invocation; prefer `--bail` on slow suites.
- Re-runs in the grind loop do **not** need a new user prompt.

## Tier B — ask once before run

Use when the command is **heavy, mutating, or not in project discovery**.

| Kind | Examples |
|------|----------|
| Dependencies | `pnpm install`, `npm ci`, lockfile refresh |
| Build | Full production build, whole monorepo build |
| Data | Migrations, seed, destructive DB scripts |
| Unknown | Anything not listed in README / package.json scripts / discovery |

**Preflight (one message, batched):**

1. Exact command (copy-paste ready).
2. What it does and why it is needed now.
3. Expected duration and proposed time bound.
4. Options: run / skip / you run locally.

Do not drip-feed multiple approval rounds for the same planned action.

## Tier C — forbidden unless user explicitly asked

| Kind | Why |
|------|-----|
| `dev`, `watch`, `start`, `serve` (Vite/Nuxt/Next/Nest) | Process stays alive; chat and terminal block |
| `docker compose up` without detach | Same |
| Interactive installers or prompts | Agent cannot answer stdin reliably |
| Deploy to remote / prod | [`when-to-ask`](../../when-to-ask/SKILL.md) bar |

If the user said "start dev server" or "run watch": warn that it is long-lived; prefer they run it in a dedicated terminal. Do not leave it running in the agent shell unless they accept that trade-off.

## When a command hangs or times out

1. Do not start another Tier A/B heavy command in the same turn.
2. Checklist **Блокеры**: `` `<command>` — не завершён (таймаут / нет вывода) ``.
3. Suggest narrower Tier A alternative or manual run.
4. Align with **Stuck ~15 minutes** in [`debug-policy`](../../debug-policy/SKILL.md) for investigation tasks.

## Relation to other policies

| Policy | Role |
|--------|------|
| [`when-to-ask`](../../when-to-ask/SKILL.md) | Tier B uses "ask first"; Tier A is in "do not ask" |
| [`agent-communication`](../../agent-communication/SKILL.md) | No narration per Tier A invocation |
| [`grinding-loop`](../../lint-policy/references/grinding-loop.md) | Many Tier A runs; still bounded per call |
