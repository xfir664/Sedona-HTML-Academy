# Vue Component — SFC и Composition API

## Зачем

Порядок блоков SFC, `defineProps<T>()`, scoped SCSS, BEM; только `<script setup lang="ts">`; когда папка UI vs single-file Layout/State.

## Когда агент опирается на модуль

- Правки **`**/*.vue`** — rule с glob, **alwaysApply: false** (активируется по файлу).
- Создание или рефакторинг компонента, props/emits, структура template.

## Канон

[./vue-component.mdc](./vue-component.mdc) · [`references/components.md`](../../../skills/frontend/nuxt-rules/references/components.md).

## Связанные модули

- [`scss-styling`](../scss-styling/README.md) — стили в том же SFC.
- [`component-registry`](../component-registry/README.md) — kit перед новым `My*`.
- [`create-component`](../../../skills/frontend/create-component/SKILL.md), [`nuxt-rules`](../../../skills/frontend/nuxt-rules/SKILL.md).
- [`html-semantics`](../../../skills/frontend/html-semantics/README.md) — семантика в `<template>`.

## Справочник

Примеры: [examples.md](./examples.md)
