# nuxt.config, env and app.config

Reference: Nitro BFF + Pinia + SCSS (no layers, Sanctum, Tailwind-only vite plugin, Cloudflare preset). Public vs private and BFF boundaries — **[runtime-env.md](../../../../rules/frontend/bff-core/references/runtime-env.md)**. Per-route render — **[rendering-strategies.md](./rendering-strategies.md)**. `public.site` / `useSitePublic()` — **[architecture.md](./architecture.md)**.

## Hierarchy

```
nuxt.config.ts     → build-time: modules, components, runtimeConfig keys, routeRules
.env / .env.local  → values (NUXT_*), do not commit secrets
runtimeConfig      → useRuntimeConfig() after merge env + defaults from nuxt.config
app.config.ts      → defineAppConfig (optional): reactive UI/module settings, no secrets
```

## nuxt.config.ts

```typescript
export default defineNuxtConfig({
	compatibilityDate: "2025-01-15",

	modules: ["@pinia/nuxt", "@nuxt/image"],

	components: [{ path: "~/components", pathPrefix: false }],

	css: ["~/assets/styles/main.scss"],

	devtools: { enabled: true },

	runtimeConfig: {
		// Private — Nitro/server only (upstream Nest, etc.)
		fastApiUrl: "",
		public: {
			apiUrl: "", // same-origin BFF: often empty → client uses /api/...
			site: {
				/* storefront fields; defaults from app/config/, see architecture.md */
			},
		},
	},

	routeRules: {
		// prerender / ssr: false / redirect — see rendering-strategies.md
	},

	nitro: {
		routeRules: {
			"/**": { headers: { /* security headers */ } },
		},
	},
});
```

| Area | Where to edit |
|---------|-------------|
| New env key | First `runtimeConfig` / `runtimeConfig.public` in `nuxt.config.ts`, then `.env` and **`.env.example`** (names without secrets) |
| Component auto-import | `components` + `pathPrefix: false` (see `nuxt-project.mdc`) |
| Redirect without Vue | `routeRules.redirect` or `nitro.routeRules` |
| Dev port / HMR | `devServer`, `vite.server` — local only, not prod secrets |

**Do not pull from agentic `nuxt-config`:** `extends` layers, `nuxt-auth-sanctum`, `ui` block (@nuxt/ui), Tailwind in `vite.plugins`, Cloudflare — not part of base rule stack.

## Environment variables

```bash
# .env — example names
FASTAPI_URL=https://nest.internal.example
NUXT_PUBLIC_API_URL=
```

- Prefix **`NUXT_`** / **`NUXT_PUBLIC_`** maps to `runtimeConfig` (key names set in `nuxt.config.ts`).
- **`.env.local`** — local overrides (not in git).
- Nested keys in env: `NUXT_PUBLIC_SITE_SUPPORT_EMAIL` → `runtimeConfig.public.site.supportEmail` (see Nuxt docs).

Upstream URL ban in public bundle — **[runtime-env.md](../../../../rules/frontend/bff-core/references/runtime-env.md)**.

## Access in code

```typescript
const config = useRuntimeConfig();
const apiBase = config.public.apiUrl; // client / SSR
// config.fastApiUrl — only server routes, composables with server-only guard
```

```typescript
// If app.config.ts exists
const appConfig = useAppConfig();
```

## app.config.ts (optional)

`defineAppConfig({ … })` — **runtime**, changeable without rebuild (unlike static `nuxt.config` fields). Fits module defaults that read `useAppConfig()`.

In current BFF stack **no** agentic patterns:

- ❌ `repositories` / HTTP interceptors in app.config
- ❌ `errorHandlers` by status — handling in composable/page + util contract (**[nitro-errors.md](./nitro-errors.md)**)
- ❌ `permissions` / shadow cache / query defaults from layers

Storefront contacts — **`runtimeConfig.public.site`**, not Pinia and not duplicated in `app.config`.

When extending types:

```typescript
declare module "nuxt/schema" {
	interface AppConfigInput {
		// your fields
	}
}

export default defineAppConfig({});
```

## tsconfig and ESLint

```json
{
	"extends": "./.nuxt/tsconfig.json",
	"compilerOptions": {
		"strictPropertyInitialization": false
	}
}
```

```javascript
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
	rules: {
		"vue/multi-word-component-names": "off",
		"@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
	},
});
```

## Related

- **[pages.md](./pages.md)** — `definePageMeta`, when redirect in meta vs `routeRules`
- **[bff-nitro.mdc](../../../../rules/frontend/bff-nitro/bff-nitro.mdc)** — private upstream in server handlers
- **`rules/nuxt-project/nuxt-project.mdc`** — short always-on pointer

## Not from agentic (dropped)

Layers `extends`, Sanctum module/config, Echo/WebSocket env block, per-repository `NUXT_PUBLIC_REPOSITORIES_*`, Tailwind `@theme` in config.md, Nuxt UI `ui: { colorMode, theme }`, full `app.config` with repositories/interceptors/errorHandlers/permissions.