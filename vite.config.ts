import { defineConfig } from "vite-plus";

export default defineConfig({
  // Keep this file JSON-serializable so vp fmt/check can read it.
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    useTabs: false,
    tabWidth: 2,
    insertFinalNewline: true,
    sortImports: {},
    sortPackageJson: true,
    ignorePatterns: [
      "dist/**",
      "templates/**",
      "packages/**/dist/**",
      "node_modules/**",
      "coverage/**",
    ],
  },
  lint: {
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: [
      "dist/**",
      "templates/**",
      "node_modules/**",
      "coverage/**",
      "*.d.ts",
      "*.test.ts",
    ],
  },
});
