# Примеры — rust-anything

## Один горячий модуль

**User:** У нас узкое место в парсере JSON на Node — можно на Rust?

**Agent:** Читает [`SKILL.md`](SKILL.md) и `languages/typescript.md` → предлагает `rust-anything profile` / `record` / port одного юнита → **gate** зелёный до «готово». Не переписывает весь репозиторий без плана.

---

## Весь сервис на Rust

**User:** Переписать микросервис на чистый Rust, старый только как reference.

**Agent:** Следует **`whole-app.md`**: decisions → obligations → юниты по одному → `app lift`. Согласует с пользователем объём до кода.

---

## Новый CLI

**User:** Нужна утилита `sedona-lint` на Rust с нуля.

**Agent:** Следует **`new-app.md`**: spec → кейсы, которые user утвердил → `spec check`.

---

## Sedona (Nuxt) — не тот кейс

**User:** Поставь rust-anything для вёрстки MainHero.

**Agent:** Объясняет: skill не для Vue; для Sedona — nuxt-rules / create-component. Rust-anything только если отдельно выносим native/CLI.
