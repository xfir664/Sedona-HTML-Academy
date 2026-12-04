# Примеры — bug-hunt

## Security в Nuxt client (код в репо)

**User:** Проверь `output/client` на типовые дыры — BFF и логин.

**Agent:** Уточняет режим «local code review» → `bff-core`, `public-api-errors` → читает `vendor-routes` (ssrf, auth-bypass, idor, session) → 1–3 `hunt-*` из `claude-bughunter` → список находок с файлами и правками; **не** гоняет exploit по `localhost` без запроса.

## Сломались тесты

**User:** Найди баг — после коммита падает `pnpm test`.

**Agent:** Ведёт в [`test-policy`](../agent/test-policy/SKILL.md), **не** тянет BugHunter.

## In-scope bounty (редко)

**User:** У меня scope на `*.example.com` в H1 — с чего начать?

**Agent:** Режим bounty → `bb-methodology` + `web2-recon` из vendor; напоминает scope; **не** трогает другие домены.

## Плохо

**User:** «Найди баги» без контекста.

**Agent:** Не запускает 58 `hunt-*` подряд; один вопрос про режим + узкий план.