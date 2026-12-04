# Render strategies (per-route)

**Default Nuxt storefront** — **SSR** for pages. `nuxt.config.ts` `nitro.routeRules` mostly sets **security headers** on `/**`, without mass prerender/SPA — normal for internal/showcase apps. For marketing and account areas add rules consciously.

## Three modes

| Mode | `routeRules` | When |
|-------|----------------|--------|
| **SSR** | (default) | Personalization, auth, API data per request |
| **Prerender** | `{ prerender: true }` | Landing, docs, content identical for all at build |
| **SPA** | `{ ssr: false }` | Account without SEO, heavy client-only UI, multi-step flow with `useState` across routes |

```typescript
// nuxt.config.ts — hybrid example (not required template default)
export default defineNuxtConfig({
	routeRules: {
		"/": { prerender: true },
		"/about": { prerender: true },
		"/login": { ssr: true },
		"/account": { redirect: "/account/profile" },
		"/account/**": { ssr: false },
	},
	nitro: {
		routeRules: {
			"/**": {
				headers: {
					/* existing template security headers */
				},
			},
		},
	},
});
```

Globs: `'/x'` — exact; `'/x/**'` — recursive; `'/x/*'` — one segment. More specific rule wins.

**Do not** put prerender/ssr on `'/api/**'` — those are server handlers.

## Decision table

| Page shape | Mode | Why |
|----------------|--------|--------|
| Marketing / landing | Prerender | SEO, cache, one HTML |
| Blog static at build | Prerender | Content fixed on deploy |
| Showcase / app with API (template) | SSR | Data and session per request |
| Account, wizard | SPA (`ssr: false`) | No SEO; shared `useState` between steps |
| URL alias | `redirect` | Cheaper than page + `navigateTo` |

## SSR and hydration mismatch

Server HTML and first client render must match. Typical mismatch causes:

| ❌ | ✅ |
|----|-----|
| `localStorage`, `window`, `document` in setup / template | `useCookie`, `import.meta.client`, `onMounted`, composable from **[composables.md](./composables.md)** |
| `Math.random()`, `Date.now()` in template without fixing | `useState('key', () => …)` — one value for SSR + hydrate |
| `v-if` on window width in JS | SCSS `@media` / mixins from `var.scss`; else `<ClientOnly>` + `#fallback` |
| Different list order/content SSR vs client | same `:key`, same data from `useFetch` / payload (see composables § API) |

Console symptom: “Hydration … mismatch”. Align markup and data first; `ClientOnly` — conscious SEO loss for that fragment.

## Lazy components and deferred hydration

`<LazyComponentName />` (auto-import from `app/components/`) ships SSR markup, JS chunk loads separately. On **Lazy** you can set when the block becomes interactive:

| Attribute | When |
|---------|--------|
| `hydrate-on-visible` | below fold, carousels, comments |
| `hydrate-on-idle` | analytics, non-critical widgets |
| `hydrate-on-interaction` | dropdown, tooltip (`="mouseover"` if needed) |
| `hydrate-on-media-query="(max-width: …)"` | mobile-only UI (same breakpoints as SCSS) |
| `hydrate-after="ms"` | ads / secondary blocks |
| `:hydrate-when="flag"` | editor after `isReady` |
| `hydrate-never` | static footer without JS |

`@hydrated` event — init chart/DOM after hydration. Heavy **My\*** / feature components: `Lazy*` + `hydrate-on-visible` preferred over layout monolith. Names and folders — **[components.md](./components.md)** (§ Lazy).

## When prerender breaks

No session on build / private API unreachable from CI → `useAuthStore`, `useFetch` to protected API returns empty. Options:

- move route to SSR;
- move “live” part to `<ClientOnly>` (no SEO for that part);
- for public content — fetch only public BFF at build.

## When `ssr: false`

Browser gets shell, Vue mounts on client. Fits:

- `/account/**` and similar post-login zones;
- multi-step flows: one page per step, state in composable — **[multi-step-state.md](./multi-step-state.md)**;
- client-only libraries.

Downsides: slower first paint, crawlers without JS miss content. **Do not** use on public articles/landings.

## Redirects

```typescript
routeRules: {
	"/old": { redirect: "/new" },
	"/old-blog/**": { redirect: { to: "/blog/**", statusCode: 301 } },
},
```

Prefer over redirect in `<script setup>` via `navigateTo` on first visit.

## Multi-step flow

```
pages/checkout/
├── index.vue      # step 1
├── review.vue     # step 2
└── thanks.vue     # final
```

Each step — separate URL; active step from `route`, data — `useState` in `useCheckoutFlow()`. One page with internal `step = 1|2|3` breaks deep link, back/forward and refresh.

Details: **[multi-step-state.md](./multi-step-state.md)**.

## SEO and mode

| Mode | Meta for crawlers |
|-------|-------------------|
| Prerender | In static HTML |
| SSR | In server response |
| SPA | Near-empty shell |

See **[seo.md](./seo.md)**.

## Anti-patterns

```typescript
// ❌ prerender on dashboard with user-specific data
"/dashboard": { prerender: true },

// ❌ ssr: false on public /blog/[slug]
"/blog/**": { ssr: false },

// ❌ one route, internal currentStep instead of several pages

// ❌ redirect only in onMounted without routeRules for permanent alias
```

## Related

- **[components.md](./components.md)** — Lazy prefix, generics/shallowRef in SFC
- **[composables.md](./composables.md)** — SSR-safe composables, `useFetch` / payload
- **[pages.md](./pages.md)** — `definePageMeta`, list/detail
- **[seo.md](./seo.md)** — meta by mode
- **[multi-step-state.md](./multi-step-state.md)** — state between SPA routes
- util **[runtime-env.md](../../../../rules/frontend/bff-core/references/runtime-env.md)** — staging vs prod URL

## Dropped from agentic

Cloudflare Workers artifacts as mandatory path, `@nuxtjs/seo` coupling — not migrated; decision table and multi-step link adapted for Nest BFF + Pinia auth.