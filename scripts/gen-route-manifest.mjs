// Gera um manifesto de rotas a partir de src/routes/ (TanStack Start).
// Substitui o antigo parsing de src/App.tsx nos scripts de QA/SEO:
// emite linhas no formato `path="/rota"` para manter compatível o regex
// `path="([^"]+)"` usado por audit-indexability, normalize-sitemaps etc.
import fs from "node:fs";
import path from "node:path";

const ROUTES_DIR = path.resolve("src/routes");
const OUT_DIR = path.resolve("scripts/.generated");
const OUT_FILE = path.join(OUT_DIR, "route-manifest.txt");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const toRoutePath = (file) => {
  let rel = path.relative(ROUTES_DIR, file).replace(/\\/g, "/");
  if (!rel.endsWith(".tsx") && !rel.endsWith(".ts")) return null;
  rel = rel.replace(/\.tsx?$/, "");
  if (rel === "__root") return null;
  // segmentos pathless (_layout) e rotas de API ficam de fora
  if (rel.split("/").some((s) => s.startsWith("_"))) return null;
  if (rel.startsWith("api/")) return null;
  if (rel === "index") return "/";
  if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length);
  // TanStack `$param` → convenção antiga `:param`; `$` (splat) → `*`
  rel = rel
    .split("/")
    .map((seg) => (seg === "$" ? "*" : seg.startsWith("$") ? `:${seg.slice(1)}` : seg))
    .join("/");
  // TanStack interpolated params (e.g. alarmes-{$citySlug}) are dynamic too.
  rel = rel.replace(/\{\$([A-Za-z0-9_]+)\}/g, ":$1");
  // dot-notation vira /
  rel = rel.replace(/\./g, "/");
  return `/${rel}`;
};

const routes = [...new Set(walk(ROUTES_DIR).map(toRoutePath).filter(Boolean))].sort();
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, routes.map((r) => `path="${r}"`).join("\n") + "\n");
console.log(`route-manifest: ${routes.length} rotas → ${path.relative(process.cwd(), OUT_FILE)}`);
