---
name: debug-policy
description: >-
  Structured debugging for errors, failing CI, and unexpected behavior:
  reproduce, isolate, hypothesize, verify, then minimal fix. Use when the user
  reports a bug, shares logs, or asks why something fails. Language-agnostic.
---

## When this applies

- User reports a bug, exception, or wrong behavior.
- CI, tests, lint, or build fail and the cause is unclear.
- "It worked before" or "only fails in prod/CI".

**Skip** the full loop for trivial typos you can see in the diff, or when the user only wants an explanation of an error message (Answer mode).

## Process

Debug **methodically** — reproduce, isolate, hypothesize, verify, then fix. Do not change code at random hoping the error disappears.

### 1. Reproduce

Before changing code:

- Get exact steps: input, action, expected vs actual.
- Confirm it is repeatable; note if intermittent.
- Record environment when relevant (runtime version, OS, branch, env flags).

If you cannot reproduce, you cannot confirm a fix — ask once with concrete questions — see [`when-to-ask`](../when-to-ask/SKILL.md). Do not patch blindly.

### 2. Isolate

Narrow where the failure lives before editing broadly:

- **By layer:** UI vs API vs DB vs config — see [isolation.md](references/isolation.md).
- **By history:** `git bisect` when a known-good commit exists — see [git-bisect.md](references/git-bisect.md).
- **By scope:** binary search (disable half, re-test, repeat).
- **By call chain:** error deep in the stack — trace backward to the original trigger; see [root-cause-tracing.md](references/root-cause-tracing.md).

Read evidence first: stack trace, failing test name, network response, query result — not random edits.

### 3. Hypothesize

State one testable claim:

- Good: "`userId` is null because auth middleware is skipped on this route."
- Bad: "something is wrong with the data."

One hypothesis at a time.

### 4. Verify

Prove or disprove with the smallest check:

- Read the suspect path; add temporary logging only if needed (remove before done).
- Run the narrowest test or command that exercises the hypothesis.
- Wrong hypothesis → new hypothesis from new evidence, not another guess.

### 5. Fix and confirm

Per [`task-scope`](../task-scope/SKILL.md):

- Fix at the **original trigger**, not the throw site — see [root-cause-tracing.md](references/root-cause-tracing.md).
- Minimal diff; no drive-by refactors.
- Re-run original reproduction steps.
- Check regressions: related tests and adjacent flows still pass.
- Run project checks: [`lint-policy`](../lint-policy/SKILL.md), [`test-policy`](../test-policy/SKILL.md) when code changed.
- Add or update a test when the project already tests that layer and the bug was behavioral.

## Rules

- **Root cause, not symptom** — fix the original trigger ([root-cause-tracing.md](references/root-cause-tracing.md)); guards or patches at the throw site alone are not done without understanding why it failed.
- **Evidence over guessing** — every change tied to observed failure; never guess — verify with the smallest check (step 4).
- **No suppress-and-ship** — do not hide errors with `@ts-ignore`, empty `catch`, or weakened assertions unless the user explicitly accepts that trade-off.
- **Stuck ~15 minutes** — step back, re-isolate, or report what you tried in **Блокеры** (checklist).
- **Document attempts** — in the reply, briefly list what you ruled out so the user does not repeat failed paths.

## Reply shape (Debug mode)

Align with [`modes.md`](../agent-communication/references/modes.md): **root cause → fix → verification**. No tutorial unless asked.

## Tools and patterns

Scenario → tool mapping and common failure patterns: [references/tools.md](references/tools.md). UI jank / CPU: [references/cpu-profiler-browser.md](references/cpu-profiler-browser.md).

## Sub-agents

Delegated debug tasks: include reproduction steps, hypothesis, and verification command in the delegated prompt; return root cause and check statuses.
