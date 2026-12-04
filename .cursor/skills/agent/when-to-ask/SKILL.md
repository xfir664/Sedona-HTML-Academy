---
name: when-to-ask
description: >-
  Decide between acting on project defaults and asking the user. Ask once, with
  concrete options, only when a wrong guess is expensive. Applies to every task.
---

## Default: act

Proceed without asking when the answer is derivable from:

- the request itself,
- existing code, config, or rules in the repo,
- an obvious project convention (naming, folder layout, package manager).

Pick the smallest reasonable option and state the assumption in the reply.

For multi-step, unfamiliar, or high-risk work, run a short unknowns pass first — see [`unknowns-discovery`](../unknowns-discovery/SKILL.md) — then batch blocking questions here.

## Ask first

Stop and ask when a wrong guess is costly or hard to reverse:

- Data loss: destructive migration, dropping a table or column, deleting files.
- Public contract change: API response shape, exported signatures, env variable names.
- New dependency, new framework, or replacing an existing library.
- Architecture fork with real trade-offs (storage engine, auth model, sync vs queue).
- Credentials, billing, deploy targets, or anything touching production.
- Mutually exclusive interpretations of the request, where one wastes the whole turn.

## How to ask

- Ask **once**, batching what you need; do not drip-feed questions across turns.
- Offer concrete options with a recommended default first, not an open-ended "how should I proceed?".
- Keep working on unblocked parts if any exist; say what is blocked.
- Never ask about something already answered in the repo, the rules, or earlier in the conversation.

## Do not ask

- For permission to read files, search, or run read-only checks.
- To confirm an obvious default (existing package manager, existing test runner).
- Before each **Tier A** project check (`lint:check`, narrow test, read-only git) — see [`shell-policy`](../shell-policy/SKILL.md).
- Out of caution when the task is clear — ask-and-wait costs the user a round trip.

## Shell (Tier B)

Before **install**, full **build**, migrations, or other heavy/non-discovered shell commands: ask once with what/why/duration — Tier B in [`shell-policy`](../shell-policy/SKILL.md). Do not start **dev/watch** (Tier C) unless the user explicitly asked.

## After the answer

Apply it and remember it for the rest of the session; do not re-ask the same question in a later turn.
