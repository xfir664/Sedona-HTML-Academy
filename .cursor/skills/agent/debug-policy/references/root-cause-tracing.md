# Root cause tracing

Use when the error appears **deep in the call stack** — wrong path, bad parameter, polluted test state — and fixing at the throw site would treat a symptom.

**Core rule:** trace **backward** through the call chain to the **original trigger**, then fix there.

## When to use

- Long stack trace; failure not at the entry point.
- Invalid data origin is unclear (`null`, empty string, wrong `cwd`).
- Side effect in tests (files, DB rows, env) but the triggering test is unknown.

For horizontal isolation (UI vs API vs DB), use [isolation.md](isolation.md) first or in parallel.

## Backward trace (5 steps)

1. **Observe the symptom** — exact error, line, and environment.
2. **Find immediate cause** — what code directly triggers the failure?
3. **Ask: what called this?** — walk up the stack (trace, debugger, or read call sites).
4. **Trace values** — what was passed at each hop? When did it become wrong?
5. **Find original trigger** — setup, test order, default, race, or missing guard at the source.

Do not patch the throw site until step 5 is answered or explicitly ruled out.

## Instrumentation

When manual reading is not enough, add **temporary** logging **before** the dangerous operation:

- Parameters, `cwd`, relevant env vars, timestamp.
- Call stack: `new Error().stack` (language equivalent).

**Logging choice:**

- Prefer the project logger when output is visible — see [tools.md](tools.md).
- In tests, if the logger is suppressed, use `console.error` temporarily; remove before done.

Run the narrowest repro command, capture output, identify the test or caller line from the stack.

## Test pollution

When something appears during the suite but the source test is unknown:

1. Run a **single test** or **bail on first failure** with the project's test runner.
2. Bisect: run halves of the suite until one test reproduces the side effect.
3. Fix at the test setup/teardown or the code that mutates shared state — not by masking in unrelated tests.

## Fix

- Fix at the **original trigger**, not where the error surfaces.
- Remove all temporary debug logs.
- Re-run the original reproduction and project checks — [`SKILL.md`](../SKILL.md) §5.

## Source

Adapted from [claude-skills root-cause-tracing](../../../../downloads/github/claude-skills/plugins/root-cause-tracing/skills/root-cause-tracing/SKILL.md).
