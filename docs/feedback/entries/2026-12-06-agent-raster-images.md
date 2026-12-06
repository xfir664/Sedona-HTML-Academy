# Растровые изображения: оптимизация и rule/skill для агента

**Статус:** open  
**Дата:** 2026-12-06  
**Автор:** команда / feedback  
**Область:** canon-rules | client | docs | agent

## Контекст

Sedona: hero, каталог отелей, промо-блоки, фоны subscribe — в основном JPG/PNG/WebP из макета. В проекте есть `@nuxt/image`, папки `app/assets/imgs/`, `public/img/`, пример в [nuxt-image.md](../../repo/modules/nuxt-image.md).

## Наблюдение

- **`app/assets/imgs/`** — import в SFC, hash в имени, удобно для «части UI» с бандлом.
- **`public/img/`** — прямой URL `/img/…`, без прохода через сборщик; крупные файлы раздувают git и cache без контроля.
- **`<NuxtImg>`** — resize, форматы (webp/avif), `sizes`, lazy; `<img src="/…">` без width/height даёт CLS.
- Внешний CDN → `image.domains` / `remotePatterns` в `nuxt.config.ts`.

Агенту не хватает отдельного чеклиста «растр Figma → куда положить и как вставить».

## Вопрос / что обсудить

- Обязательный ли `NuxtImg` для всего контентного растра (исключения: favicon, og, email)?
- Предобработка до коммита (Squoosh, sharp CLI, CI) vs только runtime `@nuxt/image`?
- Лимит размера файла в git (например 200 KB)?

## Алгоритм для агента (черновик)

```
1. Экспорт из Figma: предпочтительно WebP или JPG quality 80–85; 2× только если реально нужен retina.
2. Мелкие UI-декоры (< ~30 KB) → public/img/… допустимо; контентные фото → импорт или public + обязательно NuxtImg.
3. В шаблоне: <NuxtImg src="…" width height alt loading="lazy" sizes="…" /> — width/height из макета.
4. Responsive: задать sizes под breakpoints проекта (--layout-* / grid).
5. Не коммитить необработанные многомегабайтные экспорты.
6. Remote URL → сначала добавить домен в nuxt.config, не хардкодить backend URL в src без BFF/CDN policy.
```

## План проверки (до rule)

- Взять 2–3 реальных JPG из макета (hero, карточка каталога).
- Сравнить: сырой файл в `public/` + `<img>` vs `NuxtImg` с `format="webp"` (Lighthouse + вес Network).
- Зафиксировать рекомендуемые `width`/`sizes` для сетки каталога Sedona.

## Предложение (артефакты канона)

1. Раздел в **rule/skill** `nuxt-assets` / `sedona-assets` только для растра (или этот файл → выжимка в rule).
2. Skill шаг Figma `download_assets` → raster → путь + `NuxtImg` snippet.
3. Ссылка из [docs/app/assets.md](../../app/assets.md) на эту заметку до закрытия темы.

## Ссылки

- [docs/repo/modules/nuxt-image.md](../../repo/modules/nuxt-image.md)
- `app/assets/imgs/img.jpg` — пример импорта
- [2026-12-04-agent-sprites-nuxt-image.md](./2026-12-04-agent-sprites-nuxt-image.md) (общая матрица)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
