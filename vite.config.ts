import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { seoPrerender } from "./vite-plugin-seo-prerender";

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
  },
  build: {
    // Code-splitting agressivo para reduzir o tamanho do entry (index.js).
    // Mantém o caminho crítico do TTI enxuto e melhora cache entre deploys
    // (vendor chunks raramente mudam).
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("react-router")) return "vendor-router";
          if (id.includes("@supabase") || id.includes("supabase-js")) return "vendor-supabase";
          if (id.includes("lucide-react")) return "vendor-icons";
          if (id.includes("@radix-ui")) return "vendor-radix";
          if (id.includes("@tanstack")) return "vendor-tanstack";
          if (id.includes("react-helmet")) return "vendor-helmet";
          if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("scheduler"))
            return "vendor-react";
          return "vendor";
        },
      },
    },
    chunkSizeWarningLimit: 800,
  },
}));
