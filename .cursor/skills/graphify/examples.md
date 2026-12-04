# Graphify — примеры

## Первый запуск в `output/client`

**User:** Поставь Graphify на клиент и проиндексируй.

**Agent:** `uv tool install graphifyy` (если нет), `cd output/client`, `graphify install --platform cursor --project`, `graphify extract . --code-only`, `graphify-out/` в `.gitignore`, кратко — как вызывать `query` / `path`.

---

## «Где используется composable?»

**User:** Кто тянет `useCatalogFilters`?

**Agent:** Из `output/client`: `graphify explain "useCatalogFilters"` или `graphify query "who imports useCatalogFilters"`, затем точечный Read по выданным `file:line`.

---

## Монорепо

**User:** Работаем из корня `.new-ai-rules`, граф в клиенте.

**Agent:** Не искать `graphify-out/` в корне rules-репо; для команд — `cd output/client` или `--graph output/client/graphify-out/graph.json`.