# `_funcs/func-name` — эталон внутри блока

Та же схема, что [`app/scripts/func-name/`](../../../scripts/func-name/README.md), но **только для одного блока** (`example`).

- Папка и файл: **kebab-case** (`func-name/func-name.ts`).
- Экспорт функции: **camelCase** (`export function funcName`).

При **2+** потребителях — перенос в `app/scripts/func-name/`.

Док: [`docs/app/scripts-structure.md`](../../../../docs/app/scripts-structure.md).