# Примеры — founder-board

## Новая идея с нуля

**User:** Хочу кофейню в Казани, бюджет 2 млн — это нормальная идея?

**Agent (по SKILL.md):**

1. Дополняет недостающие факты (≤3 вопроса), пишет `founder/idea.md`.
2. Пишет `founder/board/brief.md` без собственных оценок.
3. Запускает три суб-агента с разными линзами → `founder/board/offers.md`, `monopoly.md`, `product.md`.
4. Сводит в `founder/board.md` (голоса, средний балл, условия **FUND IF**).

**User** видит вердикт и следующий шаг (часто **founder-competitors** или **founder-consumer**).

---

## Идея уже в чате

**User:** `/founder-board` (без текста, контекст выше).

**Agent:** Берёт идею из переписки → `founder/idea.md` → далее как в сценарии 1.

---

## Не смешивать с кодом Sedona

**User:** Оцени идею и сразу сверстай лендинг.

**Agent:** Сначала **board** и артефакты `founder/*`; вёрстку — отдельной задачей с [`create-page`](../frontend/create-page/SKILL.md), если пользователь подтвердил идею.
