# Git bisect

Use when the bug appeared between two known commits (e.g. "worked on `main` last week").

```bash
git bisect start
git bisect bad          # current commit is broken
git bisect good <sha>   # last known good commit
# Git checks out midpoint — run reproduction steps
git bisect good         # or git bisect bad
# Repeat until first bad commit is found
git bisect reset        # always reset when done
```

## Notes

- Define a **single command or script** that fails on bad and passes on good (test, build, or manual checklist).
- Do not leave the repo in bisect state — `git bisect reset` before other git work.
- Bisect is read-only investigation; commits only when the user asks — see [`git-policy`](../../git-policy/SKILL.md).
