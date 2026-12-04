# SEO: `useSeoMeta`, `useHead`

In the base Nuxt stack there is no `@nuxtjs/seo`, `nuxt-og-image`, `nuxt-schema-org` — only built-in Nuxt/Unhead API and setup in `app.vue` + pages.

## Base defaults in `app.vue`

Template already sets:

- `useHead({ htmlAttrs: { lang: "ru" }, meta: charset/viewport })`
- `titleTemplate`: `«{title} — Template»` or `Template` without title

Pages override only what differs — via **`useSeoMeta`** in `<script setup>` (synchronously, top level of setup).

```vue
<script setup lang="ts">
useSeoMeta({
	title: "О нас",
	description: "Краткое описание для сниппета",
	ogTitle: "О нас",
	ogDescription: "Краткое описание для сниппета",
});
</script>
```

Rules:

- **One title approach** — `useSeoMeta({ title })` or `useHead({ title })`, not both without reason.
- **`ogTitle` / `ogDescription`** — if unset, Unhead often duplicates `title` / `description`; for marketing set explicitly (like template `index.vue`).
- **Static public pages** — prefer fixed strings; predictable meta per route.
- **Dynamic details** — getters in `useSeoMeta` after data load (`useAsyncData` / composable with `item`), not `watch` + late call on prerender.

```vue
<script setup lang="ts">
const { data: article } = await useAsyncData("article", () =>
	$fetch(`/api/articles/${id.value}`)
);

useSeoMeta({
	title: () => article.value?.title ?? "Статья",
	description: () => article.value?.excerpt ?? "",
});
</script>
```

## `useSitePublic()` and SEO

Site name, canonical base URL (if in `runtimeConfig.public.site`) — read via **`useSitePublic()`**, do not hardcode on every page:

```vue
<script setup lang="ts">
const site = useSitePublic();

useSeoMeta({
	title: "Контакты",
	description: () => `Связаться с ${site.name}`,
});
</script>
```

Footer contacts in body — same composable; Pinia not needed.

## Open Graph / images

Without `nuxt-og-image`:

- Put static PNG/SVG in `public/og/` and set **absolute** URL in prod (`ogImage`), or path from origin: `useRuntimeConfig().public.siteUrl` + `/og/page.png`.
- Relative `ogImage` is poorly picked up by messengers — build absolute on server or in config.

**Nuxt Image / `<NuxtImg>`** not covered in SEO guide — module exists in template for UI, not OG pipeline replacement.

## Sitemap / robots

No auto sitemap in template. When needed:

- static `public/robots.txt` / `public/sitemap.xml`, or
- Nitro route `server/routes/sitemap.xml.ts` with explicit public URL list.

Exclude `/login`, account, post-submit “thank you” — no SEO value.

## Canonical

By default one URL per page (file routing). Duplicates (old path) — **redirect** in `routeRules`, not second page with manual canonical.

If needed:

```vue
useSeoMeta({
	canonical: "https://example.com/new-path",
});
```

## Render mode and crawlers

| Mode | Meta in response HTML |
|-------|-------------------|
| SSR (template default) | Yes, per request |
| `prerender: true` | Yes, in static build |
| `ssr: false` | No until JS runs — **not** for SEO pages |

Prod check: raw HTML, not only browser DOM:

```bash
curl -s https://your-host/ | grep -E '<title>|<meta'
```

Link to `routeRules`: [rendering-strategies.md](./rendering-strategies.md).

## Anti-patterns

- `useSeoMeta` only in `onMounted` / inside `watch` — too late for SSR/prerender.
- Meta only from client-only data without server `useAsyncData`.
- SEO-critical content inside `<ClientOnly>` without fallback title/description.
- Duplicate phone/email in meta and layout — one source `useSitePublic()`.

## Technical SEO checklist

Cross-stack items (canonical, robots, OG): [`skills/frontend/ui-ux-design/references/seo-audit-checklist.md`](../../ui-ux-design/references/seo-audit-checklist.md).

## Opt-in: `@nuxtjs/seo` ecosystem (v5)

**Only if team explicitly added modules** — base Nuxt stack stays on `useSeoMeta` / `useHead` (see above). Do not install bundle “by default” in template.

Install (example):

```bash
npx nuxt module add @nuxtjs/seo
```

Minimal config:

```typescript
export default defineNuxtConfig({
  modules: ["@nuxtjs/seo"],
  site: {
    url: "https://example.com", // required for sitemap/canonical
    name: "My Site", // v5: name no longer from package.json
    defaultLocale: "ru",
  },
});
```

After enable: check `/robots.txt`, `/sitemap.xml`; in dev — module debug JSON (see Nuxt SEO v5 docs).

| Task | Module / API (opt-in) |
|--------|------------------------|
| robots + crawl rules | `@nuxtjs/robots` |
| XML sitemap | `@nuxtjs/sitemap`, hooks `__sitemap__/urls` |
| OG images from Vue | `nuxt-og-image` (`defineOgImage`, not manual `ogImage` URL) |
| JSON-LD | `nuxt-schema-org` |
| Unified site config | `nuxt-site-config` — on server **`getSiteConfig(event)`** (v5: not `useSiteConfig(event)`) |

Rules when coexisting with manual meta:

- **One source of title/description** per page — module helpers or `useSeoMeta`; do not duplicate both without merge strategy.
- **Staging:** `robots` disallow or `indexable: false` via env — do not index preview.
- **Private routes** (`/login`, account): exclude from sitemap as in § Sitemap / robots above.
- **SEO route rules** (module prerender/ISR) — align with [`rendering-strategies.md`](./rendering-strategies.md), do not break SSR for auth zones.

Upstream skill (full module catalog): `downloads/github/claude-skills/plugins/nuxt-seo/skills/nuxt-seo/SKILL.md` — do not copy whole into canon.

## Related

- **[pages.md](./pages.md)** — list/detail, thin pages
- **[rendering-strategies.md](./rendering-strategies.md)** — prerender / SPA
- **[architecture.md](./architecture.md)** — `useSitePublic`, `runtimeConfig`
- util **[runtime-env.md](../../../../rules/frontend/bff-core/references/runtime-env.md)** — env → public config

## Dropped from agentic `seo.md` (template default)

Full vendor module catalog and migration v4→v5 — **not** in base canon; on conscious install see § **Opt-in: `@nuxtjs/seo`**. Without modules: sitemap/robots — manual or Nitro (§ above), not default `defineOgImage` / `useSchemaOrg`.