# Engagement modes (bug-hunt)

Condensed from vendor `bb-methodology` — choose **one** before hunting.

| Mode | What counts | In this monorepo |
|------|-------------|------------------|
| **Local code review** | Defects + security design in **source**; fixes in repo | Default for `output/*`, templates |
| **Regression** | Tests fail or behavior changed | [`test-policy`](../../agent/test-policy/SKILL.md) first |
| **Diff review** | Uncommitted / PR changes | Bugbot-style review; not full pentest |
| **Staging / owned URL** | Impact on **your** deployed env only | Vendor `hunt-*` + canon; user confirms URL |
| **Bug bounty / pentest** | Program scope + impact chains | Vendor methodology + `triage-validation`; user must state scope |

If mode is unclear, ask once:

- «Это про код в репо, про staging, или про in-scope bounty?»