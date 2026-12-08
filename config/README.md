# `config/`

Фрагменты конфигурации, подключаемые из корневых файлов.

## Зачем

Держать [`nuxt.config.ts`](../nuxt.config.ts) коротким: модули, `routeRules`, `runtimeConfig`, hooks — в отдельных файлах.

## Пример

```text
config/
├── svgo.shared.mjs
├── nuxt/
│   ├── modules.ts
│   └── …
└── README.md
```

```typescript
// nuxt.config.ts
import { sharedSvgoConfig } from "./config/svgo.shared.mjs";
import { nuxtModules } from "./config/nuxt/modules";

export default defineNuxtConfig({
	modules: nuxtModules,
});
```

## Правила

- Только **build-time** / конфиг — не runtime-бизнес-логика.
- Секреты не здесь — `.env` + `runtimeConfig` private.
- ESLint/Stylelint остаются в корне, пока не решите иначе (`eslint.config.mjs`).
