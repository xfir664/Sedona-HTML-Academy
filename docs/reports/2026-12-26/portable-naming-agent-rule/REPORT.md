# Portable naming для переиспользуемого UI-конфига

## Цель

Не привязывать имена общих констант (Nuxt UI `app.config`, class strings) к названию проекта; зафиксировать правило для агента.

## Сделано

- `app/app.config.ts` — `sedonaSolidButtonShell` → `solidUIButtonShell`.
- `.cursor/skills/agent/portable-naming/SKILL.md`
- `.cursor/rules/agent/portable-naming/portable-naming.mdc` (`alwaysApply: true`)

## Как проверить

Агент при новых `const` в `app.config` не использует префикс Sedona; skill `portable-naming` в списке skills.
