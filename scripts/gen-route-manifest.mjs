// Gera um manifesto de rotas a partir de src/routes/ (TanStack Start).
// Emite path="/rota" e, quando aplicável, ssr="false".
// Scripts antigos que leem apenas path continuam compatíveis.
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

const toRouteEntry = (file) => {
  let rel = path.relative(ROUTES_DIR, file).replace(/\\/g, "/");
  if (!rel.endsWith(".tsx") && !rel.endsWith(".ts")) return null;
  const source = fs.readFileSync(file, "utf8");
  rel = rel.replace(/\.tsx?$/, "");
  if (rel === "__root") return null;

  // segmentos pathless (_layout) e rotas de API ficam de fora
  if (rel.split("/").some((s) => s.startsWith("_"))) return null;
  if (rel.startsWith("api/")) return null;

  // File-based dot notation: cliente.index -> cliente/index,
  // admin.atendentes -> admin/atendentes.
  rel = rel.replace(/\./g, "/");

  if (rel === "index") return { path: "/", ssr: !/\bssr\s*:\s*false\b/.test(source) };
  if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length);

  // TanStack $param -> :param; $ (splat) -> *
  rel = rel
    .split("/")
    .map((seg) => (seg === "$" ? "*" : seg.startsWith("$") ? `:${seg.slice(1)}` : seg))
    .join("/");

  return {
    path: `/${rel}`,
    ssr: !/\bssr\s*:\s*false\b/.test(source),
  };
};

const byPath = new Map();
for (const entry of walk(ROUTES_DIR).map(toRouteEntry).filter(Boolean)) {
  const previous = byPath.get(entry.path);
  byPath.set(entry.path, {
    path: entry.path,
    // Se qualquer definição da rota exigir SSR, preserve SSR no manifesto.
    ssr: previous ? previous.ssr || entry.ssr : entry.ssr,
  });
}
const routes = [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path));

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(
  OUT_FILE,
  routes.map((r) => `path="${r.path}"${r.ssr ? "" : ' ssr="false"'}`).join("\n") + "\n",
);
console.log(`route-manifest: ${routes.length} rotas → ${path.relative(process.cwd(), OUT_FILE)}`);
