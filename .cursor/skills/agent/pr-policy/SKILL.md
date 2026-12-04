---
name: pr-policy
description: >-
  Create a review-ready pull request when the user asks: prepare branch, run
  checks, self-review the diff, gh pr create with structured body. Push only as
  part of an explicit PR request. Use gh for GitHub repos.
---

## When this applies

- User asks to open, create, or update a pull request.
- User asks to push a branch **for review** (treat as PR prep unless they forbid PR).

**Skip** when the user only wanted a local commit, or PR creation is blocked (no remote, no `gh`, no permission).

Requires an explicit request — same bar as [`git-policy`](../git-policy/SKILL.md) for push and history changes.

## Workflow

### 1. Understand scope

In parallel when possible:

```bash
git status
git diff
git log --oneline -10
```

Identify base branch (`main` / `master` / project default). List commits and files that will enter the PR: `git log <base>..HEAD --oneline`, `git diff <base> --stat`.

Pre-flight checklist: [pre-flight.md](references/pre-flight.md).

### 2. Sync with base (only if user asked for PR)

```bash
git fetch origin
```

Update branch per project convention (merge or rebase). Do **not** rebase or force-push shared branches without explicit user consent — see [`git-policy`](../git-policy/SKILL.md).

### 3. Checks before PR

If the PR includes code changes, run project checks per [`lint-policy`](../lint-policy/SKILL.md) and [`test-policy`](../test-policy/SKILL.md). Do not open a PR while your changes still fail required checks unless the user accepts a draft with known failures (report in **Блокеры**).

### 4. Self-review

Read the full diff. Remove debug noise, stray `TODO`, commented-out code, and files that must not ship (`.env`, secrets). Prefer smaller PRs; suggest splitting if the diff is large and unrelated.

### 5. Title and body

- **Title:** same type prefix as commits — see [`commit-messages.md`](../git-policy/references/commit-messages.md) (`feat: …`, `fix: …`).
- **Body:** [body-template.md](references/body-template.md) — Summary, Changes, Test plan.

### 6. Push and create (GitHub)

Push only when creating the PR (user requested it):

```bash
git push -u origin HEAD
gh pr create --title "<title>" --body "$(cat <<'EOF'
## Summary
...

## Test plan
...
EOF
)"
```

Use `gh` for all GitHub PR tasks (status, checks, comments). Return the PR URL in the reply.

Non-GitHub hosts: follow the repo's documented flow; do not invent tooling.

### 7. After create

Report PR URL, base branch, and what reviewers should focus on. Do not merge unless the user asks.

## Tips

- UI changes: mention screenshots or visual QA when the project uses them.
- Depends on another PR: state the dependency in the body.
- Draft PR: use `gh pr create --draft` when the user wants early feedback on WIP.

## Reporting

Include the PR link in the reply and in **Что сделано** (checklist). If `gh` or push failed, use **Блокеры**.
