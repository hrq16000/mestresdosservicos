/**
 * Gate: todos os links internos de bairro/cidade renderizados em /areas-atendidas
 * precisam ter rota declarada em App.tsx e estar presentes em algum sitemap.
 * Evita links 404, URLs órfãs (fora do sitemap) e variações não indexáveis.
 */
import fs from "node:fs";
import path from "node:path";
import { allBairroInternalPaths } from "../src/data/areaLinks";

const ROOT = process.cwd();
const app = fs.readFileSync(path.join(ROOT, "scripts/.generated/route-manifest.txt"), "utf8");
const sitemapXml = fs
  .readdirSync(path.join(ROOT, "public"))
  .filter((f) => f.startsWith("sitemap") && f.endsWith(".xml"))
  .map((f) => fs.readFileSync(path.join(ROOT, "public", f), "utf8"))
  .join("\n");

const CITY_PATHS = [
  "/curitiba",
  "/sao-jose-dos-pinhais",
  "/pinhais",
  "/colombo",
  "/araucaria",
  "/campo-largo",
  "/piraquara",
];

const hasRoute = (p: string) => {
  if (app.includes(`path="${p}"`)) return true;
  // rotas dinâmicas: /local/:slug cobre todos os /local/*
  if (p.startsWith("/local/") && app.includes('path="/local/:slug"')) return true;
  return false;
};

const targets = [...allBairroInternalPaths(), ...CITY_PATHS, "/areas-atendidas"];
const semRota = targets.filter((p) => !hasRoute(p));
const foraDoSitemap = targets.filter((p) => !sitemapXml.includes(`${p}</loc>`));

if (semRota.length || foraDoSitemap.length) {
  if (semRota.length) console.error(`❌ Sem rota em App.tsx (${semRota.length}):\n  ${semRota.join("\n  ")}`);
  if (foraDoSitemap.length)
    console.error(`❌ Fora do sitemap (${foraDoSitemap.length}):\n  ${foraDoSitemap.join("\n  ")}`);
  process.exit(1);
}

console.log(`✅ check:areas-links — ${targets.length} URLs de área com rota e presentes no sitemap.`);