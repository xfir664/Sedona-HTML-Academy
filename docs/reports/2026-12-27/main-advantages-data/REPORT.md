# MainAdvantages: данные и типы в colocated-модулях

**Цель:** вынести контент карточек из разметки в типизированный список рядом с компонентом.

## Сделано

- `_interface/advantage-item.ts` — `AdvantageItem`, `AdvantageItemImage` (как `AppHeader/_interface/nav-link.ts`).
- `_constants/advantages-items.ts` — `advantagesItems` (как `AppHeader/_constants/header-nav-links.ts`).
- `MainAdvantages.vue` — `v-for` по списку, размещение номера через `numberInHeader`.

## Проверка

- Главная: блок преимуществ, 5 карточек, первая с «№ 1» вне header.
- `pnpm lint:check`

## Осталось

- Подключить `img` / вёрстку для `isSpecial` при появлении ассетов.
