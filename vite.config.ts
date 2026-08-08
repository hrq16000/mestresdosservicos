import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";
import { seoPrerender } from "./vite-plugin-seo-prerender";
import { visualizer } from "rollup-plugin-visualizer";

const buildRelease =
  process.env.LOVABLE_BUILD_SHA ||
  process.env.VERCEL_GIT_COMMIT_SHA ||
  process.env.GITHUB_SHA ||
  new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mcpPlugin(),
    mode === "development" && componentTagger(),
    mode !== "development" && seoPrerender(),
    mode !== "development" &&
      visualizer({
        open: false,
        filename: "dist/bundle-report.html",
        gzipSize: true,
        brotliSize: true,
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    // Garante uma única instância de React/ReactDOM no bundle. Sem isso, o
    // optimizer do Vite pode gerar dois chunks pré-bundled (versões distintas)
    // e quebrar hooks (`useRef`/`useState` lendo dispatcher null) — visto em
    // TooltipProvider e outros providers Radix em modo de preview.
    dedupe: ["react", "react-dom", "react/jsx-runtime"],
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react/jsx-runtime"],
  },
  define: {
    "import.meta.env.VITE_APP_RELEASE": JSON.stringify(buildRelease),
  },
  build: {
    // Evita separar React/Radix em chunks manuais: essa divisão gerava ciclo ESM
    // no deploy publicado e quebrava a hidratação com React.forwardRef indefinido.
    chunkSizeWarningLimit: 400,
    cssCodeSplit: true,
    reportCompressedSize: false,
    target: "es2020",
    // Sourcemaps desabilitados em produção para reduzir ~10MB do deploy. Para
    // simbolicar releases no Sentry, gere os mapas em pipeline separado e
    // faça upload sem publicar os .map junto com os assets.
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("/react-router") ||
            id.includes("/scheduler/")
          ) {
            return "vendor-react";
          }
          if (id.includes("@supabase")) return "vendor-supabase";
          if (id.includes("@tanstack/react-query")) return "vendor-query";
          if (
            id.includes("react-hook-form") ||
            id.includes("@hookform/resolvers") ||
            id.includes("/zod/")
          ) {
            return "vendor-forms";
          }
          if (
            id.includes("@radix-ui") ||
            id.includes("lucide-react") ||
            id.includes("class-variance-authority") ||
            id.includes("/clsx/") ||
            id.includes("tailwind-merge")
          ) {
            return "vendor-ui";
          }
        },
      },
    },
  },
}));
