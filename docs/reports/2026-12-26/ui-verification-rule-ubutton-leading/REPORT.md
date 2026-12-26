# UI verification rule + UButton #leading в шапке

**Дата:** 2026-12-26

## Цель

Иконка избранного в DOM превращалась в текст «12» — у `UButton` default slot = label. Добавить правило проверки вёрстки в браузере.

## Сделано

- `AppHeader`: `SvgIcon` и бейдж в `#leading`, `color="neutral"`, `gap-0`, `text-(--icon-color-base)` в `headerIconUI`
- Правило `.cursor/rules/frontend/ui-verification/ui-verification.mdc`
- `browser-qa` SKILL: обязательный smoke после layout

## Как проверить

1. Dev → шапка: лупа + сердце с зелёным бейджем, не голый «12».
2. Inspect: внутри кнопки — SVG + span бейджа, без `text-primary` на видимом label.
