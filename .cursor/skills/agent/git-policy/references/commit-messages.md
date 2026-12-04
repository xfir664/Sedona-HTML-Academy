# Commit messages

Use when the user asks for a commit and the repo has **no clear style** in recent `git log` or contributing docs. If the project has its own convention, follow that instead.

**Not in commit text:** `> **Поехали**`, `## Чеклист`, or any Cursor chat frame — those belong in the chat reply only ([output channels](../../agent-communication/references/modes.md#output-channels)).

## Format (Conventional Commits fallback)

```
<type>(<optional scope>): <subject>

<optional body>

<optional footer>
```

### Subject

- ≤50 characters
- Imperative mood: `add handler` not `added handler`
- Lowercase after the type prefix; no trailing period

### Types

| Type | Use for |
|------|---------|
| `feat` | New user-facing behavior |
| `fix` | Bug fix |
| `refactor` | Restructure without behavior change |
| `docs` | Documentation only |
| `test` | Tests only |
| `chore` | Tooling, deps, build config |
| `perf` | Performance |
| `style` | Formatting only (not CSS/UI) |
| `ci` | CI/CD pipeline |
| `revert` | Revert a prior commit |

### Scope (optional)

Area affected: `feat(auth): …`, `fix(api): …`, `chore(deps): …`

### Body

Explain **why**, not what — the diff shows what changed. Use when the subject alone is not enough.

Example:

```
fix(checkout): prevent duplicate order submissions

The submit control stayed enabled after the first click, so users
could double-submit. That produced duplicate charges in the payment provider.
```

### Footer

- `BREAKING CHANGE: …` with migration notes
- `Closes #123` when the user links an issue
- `Co-authored-by:` only when accurate

Breaking type prefix: `feat(api)!: change token shape`

## Good vs bad

**Good:**

```
feat(dashboard): add notification badge
fix: prevent duplicate form submit on checkout
refactor(users): extract validation into service
test: cover payment webhook edge cases
chore: bump typescript to 5.4
```

**Bad:** `fixed stuff`, `WIP`, `update`, `changes`, `asdf`

## One commit, one logical change

- Each commit = one coherent change (feature slice, fix, refactor, or test-only).
- Do not mix refactoring with feature work in the same commit unless the user explicitly wants a single squashed commit.
- Do not commit half-working code — finish the slice or `git stash`; avoid subject lines like `WIP` or `update`.
- On a feature branch, multiple small commits are fine when the user asked to commit; squash or rebase before merge **only** if the user or repo docs say so.

## Agent constraints

- Commit **only** when the user asks — see [`SKILL.md`](../SKILL.md).
- Do not commit secrets, `.env`, or broken builds; run checks first when code changed ([`lint-policy`](../../lint-policy/SKILL.md), [`test-policy`](../../test-policy/SKILL.md)).
- Before committing: `git status`, `git diff --staged`; message should match the staged diff.

## Drafting workflow

1. Read `git log -5 --oneline` for project style.
2. If unclear, use Conventional Commits above.
3. Subject = outcome in one line; body only if why matters.
4. Pass message via HEREDOC in shell to preserve formatting.
