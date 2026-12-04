/**
 * Shared Pinia store (2+ consumers). Folder/file: kebab-case. Export: useExampleStore.
 */

import { defineStore } from "pinia";

export const useExampleStore = defineStore("example-store", {
  state: () => ({}),
});