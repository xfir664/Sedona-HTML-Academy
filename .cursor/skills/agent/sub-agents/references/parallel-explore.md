# Parallel explore

Read-only exploration of a large or unfamiliar codebase using multiple `explore` sub-agents in **one batch**. See [`SKILL.md`](../SKILL.md) for delegation basics.

## When to use

- Onboarding, architecture map, or cross-cutting question ("where is auth enforced?").
- Repo too large for one sequential search pass.

## When not to use

- Known path or symbol — `Grep` / `Read` yourself.
- One or two files — no sub-agents.
- Implementation work — explore agents are **read-only**; use `generalPurpose` only if edits are required and scope is clear.

## Steps

### 1. Split into zones

Pick 2–4 non-overlapping areas. Examples:

| Zone | Typical paths (adapt to repo) |
|------|-------------------------------|
| Frontend app | `src/app/`, `app/`, `pages/`, `components/` |
| Backend / API | `src/`, `server/`, `api/`, `modules/` |
| Data / config | `prisma/`, `db/`, `*.config.*`, env schema |
| Infra / CI | `.github/`, `docker*`, `templates/.cursor/` |
| Shared | `types/`, `utils/`, `common/` |

For monorepos with multiple app roots: **one agent per touched app root**, not one vague "the monorepo" prompt.

### 2. Launch in parallel

Single message, multiple Task calls, `subagent_type: "explore"`.

Each prompt must include:

- **Goal** — what question this zone answers.
- **Paths** — directories to search (from project layout, not guesses).
- **Output contract** — framework, entry points, key files, open questions.
- **Constraints** — read-only; report to parent: `Respond in Russian. Lead with conclusion. No tool narration. Do not use > **Поехали** or ## Чеклист.`
- **Thoroughness** — `quick` for narrow lookup, `medium` default, `very thorough` for architecture audits.

**Example prompts (adapt paths):**

```
Explore frontend in the Nuxt app root: routing, Pinia stores, component layout under app/.
Report: framework version, auth flow entry, 5–10 key file paths.
```

```
Explore backend in the Nest app root: modules under src/, global filters, ConfigService usage.
Report: module list, public API error shape, DB access layer (Prisma/Mongo).
```

```
Explore monorepo workspace rules: templates/.cursor/rules/, how lint/reports apply across templates.
Report: always-on rules and which templates they mention.
```

### 3. Synthesize

When agents return, merge into one answer:

- Tech stack summary per layer
- Data flow in plain language (request → handler → DB → response)
- Key entry files with paths
- Gaps or conflicts between zones
- Do not paste full agent logs — cite paths.

Spot-check critical claims before acting on them.

## Other patterns

| Question | Parallel split |
|----------|----------------|
| Where is auth? | UI guards / API middleware / session storage |
| Migration scope | App code / tests / CI / docs |
| Dependency risk | Runtime deps / build tooling / unused imports per package |

## Pitfalls

- Duplicate zones → wasted tokens.
- Vague prompts → agents grep randomly; always name roots.
- Explore for a one-line answer → overkill.
