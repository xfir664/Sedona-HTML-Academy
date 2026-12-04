# Architecture and folder tree (Nuxt)

Reference: canonical Nuxt app layout; optional project `.docs/structure.md`. Not admin/SaaS layout (models, repositories, features, layers) — UI/Layout/State, composables, Pinia, SCSS, Nitro BFF to Nest.

## Principle: composable-first

Ideas from awesome `vue-3-nuxt-3-development` — composable-first and styles only; persona/Tailwind from source **not** ported.

### Styles and UI

- Storefront — **SCSS Modules + CSS custom properties** (`assets/styles/`, `scss-styling.mdc`), not utility-first CSS from external cursorrules.
- Components — [`vue-component.mdc`](../../../../rules/frontend/vue-component/vue-component.mdc); kit — `UI/My*`, tokens from util `design-system`.

- **Page** (`app/pages/`) — route, `definePageMeta`, SEO (`useSeoMeta`), layout + components; minimal logic.
- **Composable** (`app/composables/` or colocated `…/scripts/use*.ts`) — reactive logic, fetch via `useApi` / `useApiFetch`, side effects with SSR checks.
- **Component** — markup and local UI; no thick API chains or global state.
- **Pinia** — only global state needed across **multiple** routes/UI branches (auth, ui/toast/sidebar). Page-local state — composable or `ref` on page/component.

Pure functions without Vue → `app/utils/`. Shared types (2+ consumers) → `app/types/` or `app/interface/`. “2+ files” rule — see `clean-code.mdc`.

## `app/` tree

```
app/
├── app.vue, error.vue
├── assets/styles/          # SCSS: tokens, mixins, global (not component scoped)
├── components/
│   ├── UI/MyName/          # My* prefix — kit
│   ├── Layout/App*.vue     # shell (header, footer, breadcrumbs)
│   ├── State/App*.vue      # loading, error, empty, modal, toast
│   └── {Domain}/           # domain widgets (optional)
├── composables/            # use* — auto-import
├── stores/                 # Pinia use*Store (Setup Stores, Composition API)
├── pages/                  # file-based routing
├── layouts/
├── middleware/             # route middleware (not server/)
├── plugins/                # Nuxt plugins (often *.client.ts)
├── utils/                  # pure functions
├── types/, interface/
└── scripts/                # rare — app helper scripts
```

Repo root (outside `app/`): `server/` (Nitro), `public/` (static), `tests/`, `nuxt.config.ts`.

### Nuxt 4: `shared/` and aliases (antfu `nuxt` ideas, adapted)

- **`shared/`** — code imported from both `app/` and `server/` (types, Zod schemas, pure utils). No Vue/Pinia/DOM; do not duplicate Nitro-only secrets.
- **Aliases:** `~` / `~/` → `app/`; `@@` / `@@/` → project root (incl. `shared/`). In `server/` prefer relative imports or `@@/shared/...`, do not import SFC.
- **`extends` / layers** — not part of base template; conscious opt-in in fork only.

## Components: UI / Layout / State

| Folder | Prefix | Purpose |
|-------|---------|------------|
| `components/UI/` | `My` | Reusable kit, folder `UI/MyBtn/MyBtn.vue` + `_*.config.scss` |
| `components/Layout/` | `App` | Page shell |
| `components/State/` | `App` | States and overlays |
| `components/{Domain}/` | by entity | Domain UI without kit extraction |

`pathPrefix: false` — in template use components by name without path prefix. SFC details and line limits → `references/components.md`.

## When to use `server/`

Nitro BFF: proxy to backend (Nest), hide secrets, normalize errors, health.

```
server/
├── api/              # REST: *.get.ts, *.post.ts, nested auth/, …
├── middleware/       # auth, CORS, rate limit (server-only)
├── plugins/        # Nitro plugins
├── routes/           # non-standard routes (rare)
└── utils/            # upstream-proxy, public-error, …
```

**Put in `server/`:** handlers, server-only utils, no Vue/Pinia/client composables.  
**Do not duplicate:** client HTTP — `useApi` / `useApiFetch`; shared Zod form schemas — util `forms-validation` (shared client + Nitro), not separate `features/`.

BFF details → `rules/bff-nitro/bff-nitro.mdc`, util `bff-core.mdc`.

## Pinia vs `runtimeConfig.public.site` / `useSitePublic()`

| Source | When |
|----------|--------|
| **`useSitePublic()`** → `useRuntimeConfig().public.site` | Session-static storefront data: phones, addresses, email, map, hours. Type `SitePublic` in `app/types/`, defaults in `app/config/`, keys in `nuxt.config.ts`. Arrays (`phones`, `addresses`, …) + `v-for`, no markup duplication. |
| **Pinia** (`useAuthStore`, `useUiStore`, …) | API data, runtime changes, auth/session, global UI (toast, sidebar). |
| **Composable** | Single feature/page logic, fetch, form, local UI state. |

Public contacts **do not** hardcode in Layout and **do not** put in Pinia if they come only from env/config.

## Page vs composable vs store (brief)

| Layer | Responsibility |
|------|-----------------|
| **Page** | Route, meta, child composition, composable calls |
| **Composable** | Reusable reactive logic (2+ places or complex page flow) |
| **Store** | App-wide shared state |
| **Utils** | Pure functions, no `ref`/`computed` |

SSR: create reactive state **inside** `setup` / composable (`ref`, `useState`), not at module level in `.vue`/`.ts` (module `ref` → state leak across requests). Details → `references/composables.md`.

## Not in template (do not suggest by default)

Nuxt UI, Tailwind, `extends` layers, Sanctum, `features/queries/mutations`, models/repositories, Drizzle D1, Laravel Echo, components organized as Tables/Forms/Modals like admin-shape agentic.

## Related material

- `references/components.md`, `references/composables.md`, `references/pinia.md`
- `rules/nuxt-project/nuxt-project.mdc` — brief always-on pointer
- Env / `runtimeConfig` — `rules/nuxt-project/nuxt-project.mdc`, util [`rules/bff-core/references/runtime-env.md`](../../../../rules/frontend/bff-core/references/runtime-env.md)