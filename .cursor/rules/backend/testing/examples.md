# Примеры — testing

## Сценарий 1 — Новый helper маппинга ошибок

**User:** Добавь `toPublicHttpMessage` для ERP-ответов.

**Agent:** Реализует helper → unit `*.spec.ts` рядом с файлом, сценарии утечки URL/стека и нейтрального текста; без `Test.createTestingModule`, если Nest не нужен.

## Сценарий 2 — Новый GET в API

**User:** Эндпоинт `GET /api/orders` с пагинацией.

**Agent:** Integration в `tests/integration/` через `create-test-app.ts` + supertest; проверяет форму ответа (поле `data`, `statusCode`), не exact `timestamp`.

## Сценарий 3 — «Напиши тесты на entity»

**User:** Покрой тестами `order.entity.ts`.

**Agent:** Отказывает от лишних тестов: entity без логики не обязательна по политике; предлагает integration smoke, если менялся контракт списка заказов.
