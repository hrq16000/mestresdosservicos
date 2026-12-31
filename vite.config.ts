// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

const isOjBuild = /(?:^|[\\/])oj(?:\.exe)?$/.test(process.execPath);

const buildRelease =
  process.env["LOVABLE_BUILD_SHA"] ||
  process.env["VERCEL_GIT_COMMIT_SHA"] ||
  process.env["GITHUB_SHA"] ||
  new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");

export default defineConfig({
  // `oj build` compila os ambientes client + ssr para validação e ainda não
  // aceita o ambiente separado do Nitro. `vite build` mantém o Nitro e a saída
  // completa de publicação; nenhum recurso de servidor é removido do site.
  nitro: isOjBuild ? false : undefined,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [mcpPlugin()],
    define: {
      "import.meta.env.VITE_APP_RELEASE": JSON.stringify(buildRelease),
    },
  },
});
