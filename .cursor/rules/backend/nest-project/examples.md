# Примеры — nest-project

## Сценарий 1 — Именование файлов

**User:** Создай `UserService.ts` в корне src.

**Agent:** Переименовывает в kebab-case с суффиксом: `user-profile.service.ts` внутри модуля `users/`.

## Сценарий 2 — Ответ контроллера

**User:** В POST верни `{ data: user, meta: { created: true } }`.

**Agent:** Напоминает про `ResponseInterceptor`: возвращать доменный объект; кастомную обёртку не собирать в controller без согласованного изменения interceptor.

## Сценарий 3 — Shared DTO

**User:** Pagination DTO продублируй в каждом модуле.

**Agent:** Предлагает `common/dto/` при cross-module использовании; один DTO на операцию для create/update.
