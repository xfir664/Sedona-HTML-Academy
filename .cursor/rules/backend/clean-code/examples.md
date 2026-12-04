# Примеры — clean-code

## Сценарий 1 — Helper в utils «на всякий случай»

**User:** Вынеси `formatOrderId` в `src/utils/`.

**Agent:** Если используется только в `orders.service.ts` — оставляет в `src/orders/helpers/`; в `src/utils/` только при **2+ domain modules**.

## Сценарий 2 — Раздутая функция

**User:** Метод `importCsv` на 90 строк в service.

**Agent:** Сверяется с ESLint (`max-lines-per-function` / overrides); если правила нет — дробит до **≤50** (helpers в `src/{module}/helpers/` или несколько методов).

## Сценарий 3 — console.log при отладке

**User:** Оставь console.log для мониторинга.

**Agent:** Заменяет на Nest `Logger` с именем класса; пустые catch не добавляет.

## Сценарий 4 — Helper в service и controller одного модуля

**User:** `formatOrderId` нужен в `orders.service.ts` и `orders.controller.ts`.

**Agent:** Кладёт в `src/orders/helpers/`, не в глобальный `src/utils/` — один domain module.