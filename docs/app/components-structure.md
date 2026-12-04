# Структура компонентов (`app/components`)

Именование `_funcs` / `_composables` / `_stores`: [colocation-naming.md](./colocation-naming.md) (функции **kebab-case**, composables **`useИмя/`**).

Соглашение для storefront: колокация по **странице/роуту** → **блоки-секции** → приватные `_…` папки **по необходимости** внутри каждого блока.

Референс-скелет: [`app/components/example/`](../app/components/example/README.md).

## Верхний уровень `components/`

| Папка | Назначение |
|--------|------------|
| **`catalog/`**, **`news/`**, **`about-us/`** … | Зона одной страницы/роута (kebab-case). Внутри — блоки PascalCase. |
| **`global/`** | Секции и блоки, нужные **≥ 2** страницам (контакты, promo, …). |
| **`Layout/`** | Каркас сайта: шапка, подвал, хлебные крошки (`AppHeader`, `AppFooter`). |
| **`State/`** | Общие **UI-состояния оболочки**, не контент страницы — см. ниже. |
| **`UI/`** | Дизайн-система (`My*`) — **когда появится**; пока допустимы нативные элементы / `@nuxt/ui`. |

Правило выноса: один роут → блоки в `catalog/`; тот же блок на двух роутах → `global/`.

## Блок (секция)

Пример: `app/components/catalog/CatalogFilter/CatalogFilter.vue`.

- Один блок = одна логическая **секция** страницы (фильтр, список, поиск).
- Пока всё помещается в один SFC — достаточно `CatalogFilter.vue` в папке блока.
- По росту — подключаются только нужные `_…` папки (не создавать пустые «на будущее»).

## Приватные папки `_…` (внутри блока)

Префикс `_` = **только этот блок**, не auto-import в глобальный каталог компонентов (для `_components` — см. `nuxt.config`).

| Папка | Зачем | Примеры |
|--------|--------|---------|
| **`_components/`** | Дочерние Vue-SFC, которые **не** используются снаружи блока (кусок формы, внутренний ряд). | `CatalogFilterActions.vue` — импорт **вручную** из `CatalogFilter.vue`. |
| **`_composables/`** | Реактивная логика: папка **`useName/`** + `useName.ts`, та же колокация `_funcs`, `_types`, … ([composables-and-stores-structure.md](./composables-and-stores-structure.md)). | `useCatalogFilter/`. При **2+** → `app/composables/useCatalogFilter/`. |
| **`_constants/`** | Константы блока: ключи фильтров, лимиты, enum-like строки без логики. | `FILTER_DEFAULTS`, `SORT_KEYS`. |
| **`_funcs/`** | **Чистые** функции: одна функция = папка **kebab-case** + `имя/имя.ts` и при необходимости `_constants`, `_types`, вложенные `_funcs/` (как в [`scripts-structure.md`](./scripts-structure.md)). | `parse-query-to-filters/`. При **2+** потребителях → `app/scripts/<kebab-name>/`. |
| **`_interface/`** | `interface` для объектов форм, props-контрактов, view-model блока. | `CatalogFilterModel`. |
| **`_types/`** | `type` — union, alias, utility types блока. | `SortDirection`, `FilterId`. |
| **`_stores/`** | Pinia: папка **kebab-case** + `имя/имя.ts`, экспорт `use…Store`, colocation как у scripts ([composables-and-stores-structure.md](./composables-and-stores-structure.md)). | `catalog-filter/`. При **2+** → `app/stores/catalog-filter/`. |
| **`_styles/`** | SCSS блока: partials, `_variables.scss`, подключаемые из `CatalogFilter.vue`. | `_catalog-filter.scss`, не глобальные стили. |

### `_interface` vs `_types`

- **`_interface/`** — формы объектов (поля сущности на экране).
- **`_types/`** — объединения, псевдонимы, вспомогательные generic-типы.

Если проекту проще один каталог — можно держать всё в `_types/`; тогда `_interface/` не заводить (решение команды).

### `_funcs/` внутри блока

Не один файл `parseQuery.ts` в корне `_funcs/`, а **модуль на функцию**:

```text
CatalogFilter/_funcs/parse-query-to-filters/
├── parse-query-to-filters.ts   # export function parseQueryToFilters — camelCase
├── _constants/
└── _funcs/                     # приватное разбиение, снова kebab-case папки
```

Эталон: [`app/components/example/_funcs/func-name/`](../app/components/example/_funcs/func-name/README.md). Полное правило: [scripts-structure.md](./scripts-structure.md).

## Nuxt

- `components` в `nuxt.config`: `ignore: ["**/_components/**"]` — приватные SFC из `_components/` **не** регистрируются глобально; импорт относительный: `./_components/Foo/Foo.vue`.
- `_composables/`, `_funcs/`, … **не** сканируются как `app/composables/` — импорт явный из блока.
- Рекомендация: `pathPrefix: false`, чтобы имя в шаблоне было `<CatalogFilter />`, а не с префиксом пути (зафиксировать в `nuxt.config` при внедрении).

## `State/` — что это

Не «состояние Pinia» и не бизнес-данные.

**`app/components/State/`** — переиспользуемые **паттерны UI оболочки** с префиксом `App*`:

| Компонент | Роль |
|-----------|------|
| `AppLoading` | Индикатор загрузки страницы/секции |
| `AppError` | Ошибка с понятным сообщением пользователю |
| `AppEmpty` | Пустой список / нет данных |
| `AppModal` | Общая оболочка модалки (Teleport, backdrop) |
| `AppToast` | Всплывающие уведомления |

Контент каталога (`CatalogList`) — в `catalog/` или `global/`, не в `State/`.

## Схема (блок с колокацией)

```text
app/components/catalog/CatalogFilter/
├── CatalogFilter.vue
├── _components/          # по необходимости
│   └── CatalogFilterActions/
│       └── CatalogFilterActions.vue
├── _composables/         # по необходимости
│   └── useCatalogFilter.ts
├── _constants/
├── _funcs/
├── _interface/
├── _stores/
├── _styles/
└── _types/
```

## Открытые вопросы (согласовать с командой)

1. **Дубли `_…` на уровне роута** — нужны ли `catalog/_composables/` для общего внутри страницы, или только внутри каждого блока?
2. **`_stores/`** — допускаем ли colocated Pinia или всегда `app/stores/` + composables в блоках?
3. **`example/`** — оставить как живой эталон или переименовать в `docs`-only скелет без пустых папок?
4. **UI** — до появления `UI/My*` использовать только `@nuxt/ui` / нативную разметку без отдельного слоя кнопок.

## Ссылки

- План: [PLAN.md](./PLAN.md) §2–3
- Канон шаблона (UI/Layout/State): `skills/nuxt-rules/references/components.md` в репозитории rules