# Примеры — find-skills

## Поиск skill для Playwright

**User:** Есть готовый skill под e2e на Playwright?

**Agent:** Смотрит leaderboard на skills.sh → при необходимости `npx skills find playwright e2e` → предлагает 1–2 варианта с числом установок, командой `npx skills add …` и ссылкой. Не рекомендует пакет только по одному совпадению в поиске без проверки источника.

---

## Установка founder-pack

**User:** Поставь Founder Skill в Cursor.

**Agent:**

```bash
npx skills add jakeschincariol/founder-skill -g
```

(без `-y`, если нужно выбрать Cursor вручную). Кратко: что это бизнес-пакет, не код Sedona; см. `founder-board/README.md`.

---

## Skill не найден

**User:** Найди skill для нашего внутреннего ERP.

**Agent:** Честно — в публичном каталоге ничего подходящего; предлагает помочь задачей напрямую или `npx skills init` для своего skill. Не выдумывает несуществующие пакеты.

---

## Обычный вопрос без find-skills

**User:** Как в Nuxt подключить Pinia?

**Agent:** Отвечает по [`nuxt-rules`](../frontend/nuxt-rules/SKILL.md) / доке проекта. **find-skills не включает**, если пользователь не просил искать внешний пакет.
