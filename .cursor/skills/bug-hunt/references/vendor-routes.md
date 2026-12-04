# Vendor route table (claude-bughunter)

Relative to repo: `skills/bug-hunt/services/claude-bughunter/skills/<name>/SKILL.md`.

## Stack templates (this monorepo)

| Area | Vendor skills (read selectively) | Canon |
|------|----------------------------------|-------|
| Nuxt BFF / Nitro | `hunt-ssrf`, `hunt-api-misconfig`, `hunt-auth-bypass`, `hunt-idor` | `bff-core`, `public-api-errors` |
| Nuxt / Vue client | `hunt-dom`, `hunt-xss`, `hunt-csrf`, `hunt-session` | `vue-component`, `nuxt-rules` |
| Next.js App Router | `hunt-nextjs`, `hunt-nodejs` | `next-rules`, `bff-core` |
| Nest API | `hunt-api-misconfig`, `hunt-auth-bypass`, `hunt-jwt-crypto`, `hunt-sqli`, `hunt-nosqli` | `nest-rules`, `public-api-errors` |
| Auth / login flows | `hunt-oauth`, `hunt-forgot-password`, `hunt-mfa-bypass`, `hunt-brute-force` | `auth-bff` (Nuxt) |
| Forms / validation | `hunt-business-logic`, `hunt-exceptional-conditions` | `forms-validation` |
| Secrets in repo | `hunt-source-leak` (as **static** checklist) | [`secrets-safety`](../../agent/secrets-safety/SKILL.md) |
| GraphQL (if present) | `hunt-graphql`, `hunt-fintech-graphql` | — |
| File upload | `hunt-file-upload` | — |

## Methodology & reporting (any external hunt)

| Step | Skill |
|------|-------|
| Start / lost | `bb-methodology` |
| Recon | `web2-recon`, `recon-scope-triage` |
| Validate finding | `triage-validation` |
| Evidence | `evidence-hygiene` |
| Write-up | `report-writing` |

## Default off (unless user names target)

Enterprise: `m365-entra-attack`, `okta-attack`, `enterprise-vpn-attack`, `hunt-sharepoint`, `vmware-vcenter-attack`, `apk-redteam-pipeline`, `ios-redteam-pipeline`, `web3-audit`, `meme-coin-audit`.

Full list: `skills/bug-hunt/services/claude-bughunter/docs/skills.md`.