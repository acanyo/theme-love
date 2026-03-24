import UnoCSS from "@unocss/svelte-scoped/preprocess";
import svelte from "rollup-plugin-svelte";
import { defineConfig } from "vite-plus/pack";

export default defineConfig({
  dts: {
    tsgo: true,
  },
  deps: {
    neverBundle: ["svelte", /^svelte\//, "esm-env"],
  },
  exports: true,
  plugins: [
    svelte({
      compilerOptions: {
        customElement: true,
        runes: true,
      },
      emitCss: false,
      preprocess: [
        UnoCSS({
          configOrPath: "./uno.config.ts",
        }),
      ],
    }),
  ],
});
