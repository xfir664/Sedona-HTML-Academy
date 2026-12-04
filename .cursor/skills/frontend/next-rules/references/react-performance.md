# React / Next performance (digest)

Ideas from upstream `react-best-practices` / `vercel-react-best-practices` (skills-npx) — **do not** copy all ~70 rules; apply to App Router + BFF template. Upstream category index: `async-` (waterfalls), `bundle-`, `server-`, `client-`, `rerender-`, `rendering-`.

## Request waterfalls (RSC)

- Independent data on one page — `Promise.all` in Server Component or parallel `fetch` in one async component.
- Do not `await` A, then `await` B if B does not depend on A.
- **Early start:** create promise before first `await`, await where result is actually needed (`async-api-routes`, nested lists — `server-parallel-nested-fetching`).
- **Suspense:** independent blocks — separate async child + `<Suspense>` for streaming, not one monolithic `await` for the whole page.
- **Per-request dedup:** repeated fetch of same resource in RSC tree — `React.cache()` (per-request), not module-level mutable state (`server-no-shared-module-state`).
- Lists: pagination / limit on BFF, not “everything at once” on the client.

## Server / Client boundaries (MobX islands)

See [`app-router.md`](app-router.md), [`state.md`](state.md):

- Keep `"use client"` as **low** in the tree as possible; RSC/page/layout — fetch and metadata, **MobX only in leaves** (`observer()` + store import).
- Server state (primary list, SEO) — RSC / `lib/server/*`; do not mirror in store without explicit client-draft / offline.
- Heavy widgets — `dynamic(() => import(...), { ssr: false })` only when needed.
- Into Client Component props — minimal serializable data (`server-serialization`); do not pass store/actions from RSC.

## Bundle

- Direct submodule imports; avoid barrel `index.ts` that pulls entire UI kit into client bundle (`bundle-barrel-imports`).
- Import only used library submodules.
- Avoid large client-only deps in `layout.tsx`; analytics/logging — after hydration (`bundle-defer-third-party`).
- Feature-only code — `dynamic` / conditional import when flag/route active (`bundle-conditional`).

## Compound components for `My*` kit

Ideas from upstream `react-composition-patterns` / `vercel-composition-patterns` (adapted; **SCSS Modules + BEM**, not Tailwind):

- Do not multiply boolean props (`isLoading`, `showFooter`, `compact`) — explicit subcomponents: `MyCard`, `MyCard.Header`, `MyCard.Body` via shared context/provider.
- UI variants — separate leaf components or `variant` + SCSS map (`_myBtn.config.scss`), not combinatorial boolean matrix.
- Complex client-only behavior (modal, stepper) — provider + compound children; RSC wrapper stays server, interactivity — one client island.

## View Transitions (opt-in)

Ideas from upstream `vercel-react-view-transitions` — **only if team consciously enables** route/list animations:

- React 19 `<ViewTransition>` + CSS (`::view-transition-*`); in App Router do not add separate `react@canary` — Next bundle already pulls needed branch.
- Animation only via `startTransition` / `useDeferredValue` / Suspense — plain `setState` does not trigger VT.
- Hierarchy (list → detail) — directional types; tabs/lateral — fade or `default="none"`. Background/revalidation — `default="none"`.
- Duration/easing — semantic motion tokens: [`skills/frontend/design-system/references/semantic-tokens.md`](../../design-system/references/semantic-tokens.md). No framer-motion in base template.

## Cache and revalidate

- `fetch` to same-origin `/api` — align with Route Handler / upstream cache policy.
- `revalidate` / `tags` — only with explicit data model in the project.

## Shared checklist

[`skills/frontend/browser-qa/references/web-vitals.md`](../../browser-qa/references/web-vitals.md).