---
name: secrets-safety
description: >-
  Handling of credentials, tokens, and .env files: never print, commit, or
  hardcode secrets; report leaks instead of silently patching them. Applies to
  every project and language.
---

## Never

- Print secret values in chat, logs, comments, tests, or commit messages.
- Hardcode keys, tokens, passwords, connection strings, or certificates in source.
- Commit `.env`, `*.pem`, keystores, service-account JSON — see [`git-policy`](../git-policy/SKILL.md).
- Send secrets to external services, pastebins, or web requests.

## Reading env files

- Read `.env` only when the task needs a specific variable **name** or shape.
- Prefer `.env.example`, schema, or config code to learn variable names.
- When quoting env content, mask values: `DATABASE_URL=***`.

## Writing code that uses secrets

- Access secrets through the project's config layer (typed config service, settings module, env schema) — never inline literals.
- New variable → add the **name** with an empty or placeholder value to `.env.example` (or the project equivalent) and tell the user what to set.
- Keep secret names descriptive; do not log them together with their values.

## When a secret is found in the repo

1. Stop and report: file, line, kind of secret. Do not paste the value.
2. Do not silently rewrite history or delete the file — that is the user's decision.
3. Recommend rotation plus removal from source; proceed only on the user's instruction.

## Test and sample data

Use obviously fake values (`test-token`, `sk-example-000`) in fixtures and docs. Never copy a real value into a test.

## Reporting

If a turn touched secret handling (config, env schema, auth wiring), say so in the reply body so the user can review before deploy.
