# Cursor mode matrix

Use with [`task-orchestration`](../SKILL.md). Recommendations are defaults — user override wins.

## By user intent

| User says / situation | Mode | Subagents |
|----------------------|------|-----------|
| "what is", "where is", "compare" (RU: «что такое», «где лежит», «сравни») | **Ask** | 0; optional `explore` if huge repo |
| "draft a plan", agentic backlog row, 5+ files unknown | **Plan** | 0 in Plan mode (plan lists future SA) |
| "do it", "implement plan", attached `.plan.md` | **Agent** | per plan (often N Task) |
| one file, clear bug | **Agent** | 0 |
| "advice only, no code" | **Ask** | 0 |

## By repo pattern (templates monorepo)

| Pattern | Mode | Plan Build | Task |
|---------|------|------------|------|
| `FRONTEND-AGENTIC-SKILLS` § CR-F (Pinia, MobX, Vitest, Playwright) | Plan → Agent | Parallel if disjoint | 1 Task per stack/zone |
| `FRONTEND-AGENTIC-SKILLS` awesome-skills (A–F, closed) | — | — | see SOURCES |
| `FRONTEND-AGENTIC-SKILLS` agentic (legacy, closed) | — | — | see SOURCES |
| Nuxt SA1–SA3 (architecture / components / composables) | Plan → Agent | **Parallel** | 3 Task |
| Deploy canon → target Nuxt app only | Agent | Locally | 0–1 |
| util + nuxt + next same change | Agent | Locally or Parallel | up to 3 (per template) |
| CI red, one failing check | Agent | — | 0 or `ci-investigator` if user asks |

## Ask-first gate

Before **first edit** in Agent mode, if recommendation would be Plan or N&gt;0 Task:

- Output **Рекомендация по работе** and stop **unless** user already confirmed in the same thread.

Confirmed phrases: `делай`, `ок`, `implement the plan`, Build on plan, «без вопросов».

## Plan mode behavior

- Produce plan + todos; do **not** implement canon edits.
- End plan with orchestration section and SA prompt template.
- Tell user: **Build Locally** vs **Parallel** + suggest one-line Agent follow-up ("use Task for each SA only").