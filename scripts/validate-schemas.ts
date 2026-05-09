#!/usr/bin/env tsx
/**
 * Validates JSON-LD schemas in the prerender manifest against
 * Google Rich Results minimum required fields.
 *
 * Usage: bunx tsx scripts/validate-schemas.ts
 * Exits with code 1 if any required field is missing.
 */
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

type Issue = { path: string; type: string; level: "error" | "warn"; message: string };

const REQUIRED: Record<string, string[]> = {
  Article: ["headline", "image", "datePublished", "author"],
  NewsArticle: ["headline", "image", "datePublished", "author"],
  BlogPosting: ["headline", "image", "datePublished", "author"],
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
  LocalBusiness: ["name", "address", "telephone"],
  Service: ["name", "provider"],
  Place: ["name"],
};

function typeOf(s: Record<string, unknown>): string[] {
  const t = s["@type"];
  return Array.isArray(t) ? (t as string[]) : t ? [t as string] : [];
}

const issues: Issue[] = [];
let totalSchemas = 0;

for (const route of PRERENDER_ROUTES) {
  if (!route.title || route.title.length < 10)
    issues.push({ path: route.path, type: "meta", level: "error", message: "title missing/too short" });
  if (route.title && route.title.length > 70)
    issues.push({ path: route.path, type: "meta", level: "warn", message: `title >70 chars (${route.title.length})` });
  if (!route.description || route.description.length < 50)
    issues.push({ path: route.path, type: "meta", level: "error", message: "description missing/too short" });
  if (route.description && route.description.length > 165)
    issues.push({ path: route.path, type: "meta", level: "warn", message: `description >165 chars (${route.description.length})` });

  for (const schema of route.schemas ?? []) {
    totalSchemas += 1;
    for (const t of typeOf(schema)) {
      const req = REQUIRED[t];
      if (!req) continue;
      for (const field of req) {
        if (schema[field] == null || (Array.isArray(schema[field]) && (schema[field] as unknown[]).length === 0)) {
          issues.push({ path: route.path, type: t, level: "error", message: `missing required field "${field}"` });
        }
      }
      if (t === "Article" && schema["image"]) {
        const img = schema["image"];
        const url = typeof img === "string" ? img : (img as { url?: string }).url;
        if (url && !/^https?:\/\//.test(url))
          issues.push({ path: route.path, type: t, level: "error", message: "Article.image must be absolute URL" });
      }
    }
  }
}

const errors = issues.filter((i) => i.level === "error");
const warns = issues.filter((i) => i.level === "warn");

console.log(`\nValidated ${PRERENDER_ROUTES.length} routes / ${totalSchemas} schemas`);
console.log(`  ${errors.length} error(s), ${warns.length} warning(s)\n`);
for (const i of issues) {
  const tag = i.level === "error" ? "✗" : "!";
  console.log(`  ${tag} [${i.path}] ${i.type}: ${i.message}`);
}

if (process.argv.includes("--json")) {
  process.stdout.write(JSON.stringify({ totalRoutes: PRERENDER_ROUTES.length, totalSchemas, issues }, null, 2));
}

process.exit(errors.length > 0 ? 1 : 0);