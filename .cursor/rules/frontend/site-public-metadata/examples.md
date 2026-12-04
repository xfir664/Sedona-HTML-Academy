# Примеры — site-public-metadata

## Сценарий 1 — Footer phones

**User:** Телефоны в подвале.

**Agent:**

```markdown
> **Поехали**

`config/site-public.ts` из `NEXT_PUBLIC_SITE_PHONE_*`; в `AppFooter` — `site.phones.map(...)`, без строк в JSX.
```

## Сценарий 2 — metadataBase

**User:** OG url relative ломается.

**Agent:**

```markdown
> **Поехали**

`site.url` из `NEXT_PUBLIC_SITE_URL` в `generateMetadata` / `metadataBase` — абсолютные openGraph URLs.
```

## Сценарий 3 — Не в store

**User:** Положи контакты в uiStore.

**Agent:**

```markdown
> **Поехали**

Статичные контакты — модуль `site`, не MobX; store только для данных запроса (кабинет, корзина).
```
