import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": fromRoot("./src"),
      "@assets": fromRoot("./assets"),
      "@docs": fromRoot("./docs"),
    },
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
  },
});
