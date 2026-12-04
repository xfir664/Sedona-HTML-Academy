# Примеры — vue-component

## Сценарий 1 — Структура SFC

**User:** Переставь блоки в `MyBtn.vue`.

**Agent:** Порядок: `<script setup>` (imports → props/emits → state → methods → lifecycle) → `<template>` → `<style scoped lang="scss">` с `@use` конфига.

## Сценарий 2 — Options API

**User:** Добавь новый компонент на `export default { data() }`.

**Agent:** Отказываю — новые SFC только Composition API + `<script setup lang="ts">`.

## Сценарий 3 — Логика в SFC

**User:** 200 строк fetch и map в `<script setup>` страницы.

**Agent:** Fetch/map — composable; компонент/страница — props, emits, разметка и `AppLoading`/`AppError` для состояний.
