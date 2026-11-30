// Config standalone do Vitest (não usa o vite.config.ts do TanStack Start,
// que puxa SSR/nitro e não é adequado para o runner de testes).
import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  test: {
    // Playwright E2E runs in its dedicated CI jobs; keep Vitest unit-only.
    exclude: [...configDefaults.exclude, "e2e/**"],
    globals: true,
    environment: "jsdom",
    setupFiles: ["src/test/setup.ts"],
    css: false,
  },
});
