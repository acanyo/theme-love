import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite-plus";

import tsdownConfig from "./tsdown.config.js";

export default defineConfig({
  plugins: [svelte()],
  pack: tsdownConfig,
});
