# `_localScripts`

**Локальные** скрипты: быстрые проверки, эксперименты, одноразовые утилиты.

## Зачем

- Проверить ответ API без Postman.
- Прогнать сортировку/парсинг на фикстуре.
- Дать агенту место для «чернового» кода **без** засорения [`projectScripts/`](../projectScripts/README.md) и [`app/scripts/`](../app/scripts/README.md).

## Правила

| Делать | Не делать |
|--------|-----------|
| `node _localScripts/check-api.mjs` вручную | Добавлять в `package.json` scripts |
| Удалять после эксперимента | Коммитить содержимое (gitignore) |
| Копировать итог в `projectScripts/` или `app/scripts/`, если стало нужно команде | Хранить секреты — только `.env` |

Содержимое папки (кроме этого README) в **`.gitignore`**.

## Шаблон

```bash
pnpm exec tsx _localScripts/my-check.ts
# или node, если без TS
```

При необходимости общий TS — импорт из [`_mockData/`](../_mockData/README.md).