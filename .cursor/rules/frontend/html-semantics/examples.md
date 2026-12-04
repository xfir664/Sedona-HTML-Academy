# Примеры — rule html-semantics

## Сценарий 1 — Блок «3 преимущества»

**User:** Сверстай секцию преимуществ: заголовок, три пункта с иконкой и текстом.

**Agent:**

```markdown
> **Поехали**

Секция: `section` + `h2` + `ul`/`li` (не три `article` без самостоятельного контента). Отступы — в SCSS, не `blockquote`/`ul` для сдвига.

Фрагмент разметки:

<section class="advantages" aria-labelledby="advantages-title">
  <h2 id="advantages-title">Преимущества</h2>
  <ul class="advantages__list">
    <li class="advantages__item">
      <svg class="advantages__icon" aria-hidden="true">…</svg>
      <p>Краткое описание.</p>
    </li>
  </ul>
</section>
```

## Сценарий 2 — Антипаттерн (отклонить)

**User:** Сдвинь абзац через `ul` без списка.

**Agent:**

```markdown
> **Поехали**

Так делать не буду: `ul` только со `li`, сдвиг — через CSS. См. anti-patterns в skill `html-semantics`.
```

## Сценарий 3 — Nuxt-страница

**User:** Добавь блок в `app/pages/index.vue`.

**Agent:**

```markdown
> **Поехали**

В `<template>` — те же семантические теги; один `h1` на страницу (остальное `h2`+). Kit — `My*` по vue-component; стили — токены design-system.
```
