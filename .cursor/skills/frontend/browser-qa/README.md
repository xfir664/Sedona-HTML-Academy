# Browser QA (skill)

## Зачем

Smoke-проверка UI после правок: dev URL, console/network, same-origin `/api`, тема и viewport — без подмены Playwright CI.

## Когда агент опирается на модуль

- Закончены правки компонентов, форм, layout или стилей
- Подозрение на hydration, 422 mapping или сломанный прокси
- Opt-in сравнение веток — только по явной просьбе пользователя

## Когда не применять

- Только backend или unit-тесты без UI
- Пользователь просит не открывать browser

## Канон

Порядок и чеклисты: [SKILL.md](./SKILL.md).

## Связанные модули

- [`browser-verification.md`](references/browser-verification.md)
- [`theme-qa.md`](references/theme-qa.md)
- [`forms-validation`](../forms-validation/SKILL.md) — сценарии submit
- [`ui-ux-design`](../ui-ux-design/SKILL.md) — a11y в browser

## Справочник

Примеры: [examples.md](./examples.md)
