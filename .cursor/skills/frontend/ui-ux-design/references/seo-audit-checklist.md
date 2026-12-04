# Technical SEO checklist (cross-stack)

Ideas from awesome `seo-auditing`. Stack-specific: Nuxt [`seo.md`](../../nuxt-rules/references/seo.md), Next [`site-public-metadata.mdc`](../../../../rules/frontend/site-public-metadata/site-public-metadata.mdc).

## On every public page

- [ ] Unique `<title>` (or `useSeoMeta` / `generateMetadata`)
- [ ] `description` ~120–155 characters, not a duplicate of title
- [ ] `viewport` on layout / `app.vue`
- [ ] `lang` on `<html>` (template: `ru`)
- [ ] Canonical URL on dynamic details (prod origin from `site.url` / runtime config)

## Open Graph / social

- [ ] `og:title`, `og:description` (explicit or fallback from title/description)
- [ ] `og:url` — absolute, with `https://` and without extra query
- [ ] `og:image` — absolute URL; default in site config

## Indexing

- [ ] `robots.txt` available on prod (or documented that CDN serves it)
- [ ] `sitemap.xml` for marketing routes (if the project is public)
- [ ] No `noindex` on the storefront without reason

## Content and a11y (SEO signals)

- [ ] One logical H1 per page
- [ ] Images with meaningful `alt` (decorative — `alt=""`)
- [ ] Links with clear text (not “read more” without context)

## Performance (brief)

See [`web-vitals.md`](../../browser-qa/references/web-vitals.md) — LCP/CLS/INP do not block indexing but affect UX and crawling.