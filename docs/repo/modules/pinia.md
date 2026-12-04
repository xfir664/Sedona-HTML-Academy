# Pinia + Pinia ORM

## `@pinia/nuxt`

Глобальное состояние: auth, UI flags, корзина.

```ts
// app/stores/session/session.ts — kebab-case папка, см. composables-and-stores-structure.md
import { defineStore } from "pinia";

export const useSessionStore = defineStore("session", () => {
  const token = ref<string | null>(null);
  return { token };
});
```

```vue
<script setup lang="ts">
const session = useSessionStore();
</script>
```

Статические контакты сайта — не в Pinia, а `runtimeConfig.public.site` / `useSitePublic()` (канон `site-public-metadata`).

## `@pinia-orm/nuxt`

ORM-слой поверх Pinia для нормализованных сущностей. Использовать, когда в проекте явно заведены модели; иначе достаточно composables + `useFetch`.

Документация: [pinia-orm](https://pinia-orm-official.github.io/pinia-orm/).

## Правила

- Store при **2+** потребителях — `app/stores/`; иначе colocation `_stores/` у блока.
- SSR: не хранить `ref` на уровне модуля вне store/composable ([nuxt-project](../../../../../rules/frontend/nuxt-project/nuxt-project.mdc)).