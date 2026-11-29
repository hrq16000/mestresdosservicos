import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    // Permite apontar para um Chromium do sistema (ex.: sandboxes sem as libs
    // do binário baixado pelo Playwright). Ignorado quando a env não existe.
    launchOptions: process.env.PW_CHROMIUM_PATH
      ? { executablePath: process.env.PW_CHROMIUM_PATH, args: ["--no-sandbox"] }
      : {},
  },
  webServer: {
    // TanStack Start: `vite preview` não suporta o layout nitro (dist/server/index.mjs),
    // então os E2E rodam contra o dev server SSR (mesmo pipeline de hidratação).
    command: "bunx vite dev --host 127.0.0.1 --port 4173",
    // Node 20.10+ exposes native WebSocket only when explicitly enabled.
    // Keep both matrix shards; scope the compatibility flag to this test server.
    ...(process.versions.node.startsWith("20.") && typeof globalThis.WebSocket === "undefined"
      ? { env: { NODE_OPTIONS: [process.env.NODE_OPTIONS, "--experimental-websocket"].filter(Boolean).join(" ") } }
      : {}),
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: "Desktop Chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "Mobile Chrome", use: { ...devices["Pixel 5"] } },
  ],
});