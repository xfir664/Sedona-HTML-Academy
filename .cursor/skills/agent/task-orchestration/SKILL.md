---
name: task-orchestration
description: >-
  Recommend Cursor mode (Ask / Plan / Agent), Plan Build (Local vs Parallel), and
  Task subagents before large or multi-zone work; ask user to confirm. Use when
  starting agentic audits, multi-template tasks, plans with several todos, or
  when the user asks about subagents or orchestration.
---

# Task orchestration

Human-in-the-loop: **recommend first**, then execute only after the user confirms (or gives an explicit «делай» / "go" / Build on a plan).

Works in **Ask**, **Plan**, and **Agent** modes. In Ask/Plan — recommend only, no file edits unless the user switches mode.

## When to surface a recommendation

Show the **Рекомендация по работе** block (see below) when **any** of:

- Task touches **2+ independent zones** (e.g. `util/` + `nuxt/`, or 3+ subagent-sized file owners in a plan).
- User references **agentic-skills**, **awesome-cursor-skills**, **awesome-cursorrules**, `FRONTEND-AGENTIC-SKILLS.md` (skills A–F / cursorrules CR-*), or a `.plan.md` with multiple SA todos.
- Estimated work is **not** a single-file fix (under ~15 lines) and scope is unclear.
- User asks to **split work**, use **subagents**, or **Build** a plan.

**Skip** the block for: one obvious file, pure Q&A, "explain X", or user already said «делай по плану» / "implement the plan" / clicked Build with clear todos.

## Recommendation block (mandated Russian user-facing template)

Put **Рекомендация по работе** immediately after mandatory [`chat-opening`](../../../rules/agent/chat-opening/chat-opening.mdc) (`> **Поехали**`, blank line) — not as the first line of the reply. Show this block only when [When to surface](#when-to-surface-a-recommendation) applies; skipping the recommendation block does **not** skip opening.

```markdown
## Рекомендация по работе

| | |
|--|--|
| **Режим Cursor** | Ask / Plan / Agent — одна строка почему |
| **План** | нужен / не нужен; если есть — Build **Locally** или **Parallel** |
| **Subagent (Task)** | 0 / N — кто за что (кратко) |
| **Ваш шаг** | подтвердите, уточните, или «делай» |

**Почему:** 1–2 предложения.
```

Then **wait** for confirmation on large/multi-SA work. Exception: user message is already "Implement the plan" with attached plan — treat as confirmed; still use Task for SA todos if the plan says so.

## Mode picker

Detail: [mode-matrix.md](references/mode-matrix.md).

| Cursor mode | Prefer when |
|-------------|-------------|
| **Ask** | Review, feasibility («можно ли»), compare options, no edits yet |
| **Plan** | Many files, new skill/rule set, agentic row mapping, need agreed todos before code |
| **Agent** | Scoped implementation, plan already approved, or small fix |

## Plan Build: Locally vs Parallel

| Build | Prefer when |
|-------|-------------|
| **Build Locally** | Sequential deps (SA2 needs SA1 output in same file); first time trying a plan; verify-heavy single thread |
| **Build in Parallel** | Plan todos have **disjoint file ownership** (e.g. SA1 architecture / SA2 components / SA3 composables) |

Parallel Build does **not** replace explicit **Task** subagents when the plan requires them — it only parallelizes plan todos.

## Subagents (Task)

Delegation rules: [`sub-agents`](../sub-agents/SKILL.md). Orchestration-specific:

- **Parent orchestrator** must not edit files owned by an SA todo; only verify + meta docs (`SOURCES`, audit tables) unless the plan assigns verify to parent.
- Launch **one Task per SA todo** with full prompt (repo path, owned files, constraints, return contract).
- `run_in_background: false` for canon edits the user should see in one session unless they ask for background.
- Parallel Task batch when file zones do not overlap.

## Plan authoring (Plan mode)

When **writing** a plan for multi-SA work, include:

1. **Orchestration** section: parent must use Task; file ownership per SA; final verify todo.
2. Frontmatter **todos** = one SA per todo + `verify-*`.
3. Prompt template per SA (copy-paste for Agent mode).
4. Explicit **do not edit plan file** during implement if user wants that.

Examples: [examples.md](references/examples.md).

## Agent mode without a plan file

Still recommend when scope grew mid-chat (sample Russian one-liners to the user):

- «Сейчас 3 зоны — предлагаю остановиться и оформить Plan» **or**
- «Подтвердите: запущу 2 Task (SA-A util, SA-B nuxt) параллельно.»

## Cross-links

- Exploration-only subagents: [`sub-agents/references/parallel-explore.md`](../sub-agents/references/parallel-explore.md)
- Scope per delegate: [`task-scope`](../task-scope/SKILL.md)
- Monorepo lint after 2+ templates: `templates/.cursor/rules/lint-all-touched-services/lint-all-touched-services.mdc`
