# Site public & metadata (Next rule)

## Зачем

Контакты, origin, дефолты SEO/OG — один модуль `site` из `NEXT_PUBLIC_*`, не хардкод в footer и каждом `page.tsx`.

## Когда

**alwaysApply:** false — scoped на `**/*.{tsx,ts,jsx,js}` при правках layout, footer, metadata.

## Канон

Структура `site` и Metadata API: [site-public-metadata.mdc](./site-public-metadata.mdc).

## Связанные модули

- [`next-rules/references/app-router.md`](../../../skills/frontend/next-rules/references/app-router.md)

## Справочник

Примеры: [examples.md](./examples.md)
