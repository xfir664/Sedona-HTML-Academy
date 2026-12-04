# PR pre-flight

Run before `gh pr create`.

## Git state

| Check | Command / action |
|-------|------------------|
| Working tree | `git status` — no unintended untracked or staged files |
| Diff vs base | `git diff <base>...HEAD` — every hunk is intentional |
| Commit range | `git log <base>..HEAD --oneline` — messages match [commit-messages.md](../../git-policy/references/commit-messages.md) |
| Branch tracks remote | `git branch -vv` before push |
| Base branch | Confirm with `git remote show origin` or project docs |

## Self-review

- No secrets, `.env`, or credentials in the diff — [`secrets-safety`](../../secrets-safety/SKILL.md)
- No unrelated drive-by edits — [`task-scope`](../../task-scope/SKILL.md)
- Debug logging removed
- Lockfile changes only when deps intentionally changed

## Quality gates (when code changed)

Discover commands from the repo — do not hardcode `npm`:

- Lint / typecheck — [`lint-policy`](../../lint-policy/SKILL.md)
- Tests for touched area — [`test-policy`](../../test-policy/SKILL.md)

Report results in checklist **Линтер** and **Тесты**.

## Size

- Aim for reviewable size; suggest splitting stacked PRs if the diff mixes unrelated concerns.
- Large PR (>~400 lines): note a suggested file review order in the PR body or a comment.
