/**
 * Block-local store (one consumer). Folder/file: kebab-case.
 */

import { defineStore } from "pinia";

export const useExampleStore = defineStore("example-block", {
  state: () => ({}),
});