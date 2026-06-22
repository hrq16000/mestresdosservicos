import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { seoPrerender } from "./vite-plugin-seo-prerender";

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
    mode === "development" && componentTagger(),
    mode !== "development" && seoPrerender(),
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
    chunkSizeWarningLimit: 1200,
    // Source maps habilitados para que o Sentry (quando DSN/auth token estiverem
    // configurados) consiga simbolicar stack traces com trechos exatos do código
    // por release. O arquivo .map é gerado mas não referenciado no HTML público.
    sourcemap: true,
  },
}));
