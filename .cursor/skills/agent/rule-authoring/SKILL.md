---
name: rule-authoring
description: >-
  How to write and maintain AI rules and skills: size limits, one concern per
  rule, progressive disclosure, and where the canonical copy lives. Use when
  creating or refactoring .mdc rules, SKILL.md files, or AGENTS.md.
---

## Size and focus

- Always-on rules (`alwaysApply: true`): ~50 lines max; one concern per rule.
- Skills: ~500 lines max in `SKILL.md`; move detail into `references/`.
- Prefer several small modules over one monolithic `AGENTS.md` (progressive disclosure).
- Before adding a module, check whether an existing one owns the concern; prefer extending it or adding a `references/` file over creating a new module.
- English for `SKILL.md`, `.mdc`, and `references/`; Russian for module `README.md` and `examples.md` (human docs). User reply language: [`agent-communication`](../agent-communication/SKILL.md).

## Rule vs skill

| Form | Loaded | Use for |
|------|--------|---------|
| Always-on rule | every request | short, non-negotiable constraints |
| Scoped rule (globs) | matching files | stack or path specific conventions |
| Skill | on relevance or request | workflows, checklists, deeper guidance |

Do not duplicate the same content as both an always-on rule and a skill; link instead.

## Canonical location

Canonical content lives in top-level `rules/` and `skills/` (by domain):

- Agent behavior → `rules/agent/` (always-on `.mdc`) and `skills/agent/` (workflows)
- Stack conventions → `rules/backend/`, `rules/frontend/`, `skills/backend/`, `skills/frontend/`, `skills/design/`

Deploy preview: `pnpm run deploy:agent <agent>` → `output/.cursor/` (or `.claude`, …). Copy from `output/` into a project; never edit the deploy tree as source of truth.

Workspace-wide rules that only make sense in one repo (monorepo lint, report layout) stay in that repo's `.cursor/rules/`.

## Writing style

- Imperative statements the agent can follow; no essays or rationale dumps.
- Concrete paths, commands, and file patterns over vague advice.
- Say what **not** to do when it is a common failure mode.
- No attribution notes, changelogs, or provenance inside a rule — those belong in a README.

## Frontmatter

- Skills: `name` and a `description` that states when to use it.
- Cursor rules: `description`, optional `globs`, explicit `alwaysApply`. Human doc: [cursor-rules-globs.md](../../../docs/cursor-rules-globs.md).
- Do not repeat the file name as an `#` heading right after frontmatter.

## When to propose (not auto-create)

Repeated corrections or workflows → offer a rule, skill, or hook. Triggers, rule-vs-skill table, offer phrasing: [when-to-propose.md](references/when-to-propose.md).

Create only after the user agrees. Check existing rules/skills first.

Drafting a new or updated skill (iterate with the user, no eval harness): [skill-draft-loop.md](references/skill-draft-loop.md).

## Changing an existing rule

1. Edit the canonical copy under `rules/` or `skills/` (correct domain subtree).
2. Check for cross-references that need updating (README tables, linked modules).
3. Deploy to templates or the user profile as a separate, explicit step — not implicitly.
