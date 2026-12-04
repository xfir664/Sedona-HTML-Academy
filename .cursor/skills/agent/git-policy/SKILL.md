---
name: git-policy
description: >-
  Safe git usage for agents: commit only when asked, never rewrite shared
  history, never bypass hooks or change user config. Applies to every repo
  regardless of language or stack.
---

## Commit and push

- Commit **only** when the user asks. Finished edits are not a reason to commit.
- Push **only** when the user asks, and only to the branch already checked out.
- One logical change per commit; do not bundle unrelated edits.
- Follow the repo's existing message style (read recent `git log`); if none is clear, use [commit-messages.md](references/commit-messages.md) (Conventional Commits fallback).
- Commit messages and PR bodies: repo style only — **never** `> **Поехали**` or `## Чеклист` (chat frame). See [output channels](../agent-communication/references/modes.md#output-channels).

## Never without explicit request

- `push --force`, `push --force-with-lease`
- `commit --no-verify`, `--no-gpg-sign`, skipping hooks
- `git config` / `--global` changes
- `git reset --hard`, `checkout .`, `clean -fd`, `stash drop`
- `rebase`, `cherry-pick`, branch deletion, tag changes on shared branches
- Adding or changing remotes

## Amend

Allowed only when **all** hold: the commit is yours from this session, it is not pushed, and the user asked for the change. Otherwise create a new commit.

## What not to commit

- `.env`, credentials, tokens, keys, certificates — see [`secrets-safety`](../secrets-safety/SKILL.md).
- Build output, `node_modules`, local caches, editor settings not tracked by the repo.
- Unrelated files that happened to be dirty in the working tree.

## Staging

- Stage explicit paths you changed; avoid blanket `git add -A` when the tree has unrelated changes.
- Before committing, review `git status` and `git diff --staged`; report anything unexpected instead of committing it.

## Destructive operations

If a task seems to require history rewriting, force push, or discarding user work: stop, explain the options, and let the user decide.

## Pull requests

- Create or update a PR **only** when the user asks — full workflow: [`pr-policy`](../pr-policy/SKILL.md).
- Push for a PR is allowed as part of that explicit request; ad-hoc push without PR intent still needs a separate ask.

## Reporting

Mention commits and pushes in the reply body with the short SHA and branch. Do not claim a commit or PR you did not make.
