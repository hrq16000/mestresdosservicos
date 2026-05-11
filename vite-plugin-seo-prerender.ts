import type { Plugin } from "vite";
import { promises as fs } from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES, SITE, DEFAULT_OG } from "./src/seo/routesManifest";
import { fetchSeoOverrides, type SeoOverride } from "./src/seo/seoOverrides";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Busca overrides com validação Zod.
 * - `SEO_PRERENDER_STRICT=1` (ou CI=true) → falha a build em qualquer erro.
 * - Caso contrário, registra warning detalhado e segue em modo offline.
 */
async function fetchOverrides(outDir: string): Promise<Map<string, SeoOverride>> {
  const strict =
    process.env.SEO_PRERENDER_STRICT === "1" ||
    process.env.SEO_PRERENDER_STRICT === "true";
  const cachePath = path.resolve(outDir, ".seo-overrides-cache.json");
  const endpoint =
    (process.env.VITE_SUPABASE_URL || "https://vylpjfshosvsyntqwbmc.supabase.co") +
    "/rest/v1/seo_overrides";

  const result = await fetchSeoOverrides({ strict, cachePath });

  const badge =
    result.source === "api"
      ? "✓ API"
      : result.source === "cache"
        ? "⟳ CACHE"
        : result.source === "offline"
          ? "✗ OFFLINE"
          : "∅ EMPTY";

  const lines = [
    "──────────────────────────────────────────",
    `[seo-prerender] overrides ${badge}`,
    `  endpoint  : ${endpoint}`,
    `  cache     : ${cachePath}`,
    `  loaded    : ${result.overrides.length} override(s)`,
    `  strict    : ${strict ? "yes (build falha em erro)" : "no (warning)"}`,
  ];
  if (result.warning) lines.push(`  warning   : ${result.warning.replace(/\n/g, "\n              ")}`);
  if (result.overrides.length) {
    const preview = result.overrides
      .slice(0, 5)
      .map((o) => `    · ${o.path}`)
      .join("\n");
    const more =
      result.overrides.length > 5
        ? `\n    … (+${result.overrides.length - 5} mais)`
        : "";
    lines.push(`  rotas afetadas:\n${preview}${more}`);
  }
  lines.push("──────────────────────────────────────────");

  if (result.source === "api" || result.source === "cache") {
    console.info(lines.join("\n"));
  } else {
    console.warn(lines.join("\n"));
  }

  const map = new Map<string, SeoOverride>();
  for (const o of result.overrides) map.set(o.path, o);
  return map;
}

async function regenerateSitemaps(outDir: string, paths: string[]) {
  const today = new Date().toISOString().slice(0, 10);
  const groups: Record<string, string[]> = {
    "sitemap-services.xml": [],
    "sitemap-locations.xml": [],
    "sitemap-neighborhoods.xml": [],
    "sitemap-blog.xml": [],
    "sitemap-premium.xml": [],
    "sitemap-tecnicos.xml": [],
    "sitemap-eletronicos.xml": [],
    "sitemap-construcao.xml": [],
  };
  for (const p of paths) {
    if (p.startsWith("/blog")) groups["sitemap-blog.xml"].push(p);
    else if (p.startsWith("/bairro")) groups["sitemap-neighborhoods.xml"].push(p);
    else if (/macbook|iphone|placa-video|premium/i.test(p)) groups["sitemap-premium.xml"].push(p);
    else if (p.startsWith("/tecnicos")) groups["sitemap-tecnicos.xml"].push(p);
    else if (p.startsWith("/eletronicos")) groups["sitemap-eletronicos.xml"].push(p);
    else if (p.startsWith("/construcao")) groups["sitemap-construcao.xml"].push(p);
    else if (/curitiba|sao-jose|pinhais|colombo|araucaria|campo-largo/.test(p))
      groups["sitemap-locations.xml"].push(p);
    else groups["sitemap-services.xml"].push(p);
  }
  const wrap = (urls: string[]) =>
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url><loc>${SITE}${u === "/" ? "" : u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
      )
      .join("\n")}\n</urlset>\n`;
  for (const [file, urls] of Object.entries(groups)) {
    if (!urls.length) continue;
    await fs.writeFile(path.resolve(outDir, file), wrap(urls), "utf8");
  }
  // Update sitemap-index lastmod
  const indexFiles = [
    "sitemap.xml",
    ...Object.keys(groups).filter((f) => groups[f].length > 0),
  ];
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexFiles
    .map((f) => `  <sitemap><loc>${SITE}/${f}</loc><lastmod>${today}</lastmod></sitemap>`)
    .join("\n")}\n</sitemapindex>\n`;
  await fs.writeFile(path.resolve(outDir, "sitemap-index.xml"), indexXml, "utf8");
}

async function pingSearchEngines(paths: string[]) {
  // Google's ping endpoint was deprecated in 2023. Use IndexNow (Bing/Yandex/Seznam).
  const key = process.env.INDEXNOW_KEY;
  if (!key) {
    console.log("[seo-prerender] INDEXNOW_KEY not set, skipping search-engine ping");
    return;
  }
  try {
    const body = {
      host: "mestredosservicos.com.br",
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList: paths.slice(0, 50).map((p) => `${SITE}${p === "/" ? "" : p}`),
    };
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    console.log(`[seo-prerender] IndexNow ping: ${r.status}`);
  } catch (e) {
    console.warn("[seo-prerender] IndexNow ping failed", e);
  }
}

interface ValidationIssue { path: string; type: string; level: "error" | "warn"; message: string }

function runValidation(): { totalRoutes: number; totalSchemas: number; issues: ValidationIssue[] } {
  const REQUIRED: Record<string, string[]> = {
    Article: ["headline", "image", "datePublished", "author"],
    NewsArticle: ["headline", "image", "datePublished", "author"],
    BlogPosting: ["headline", "image", "datePublished", "author"],
    FAQPage: ["mainEntity"],
    BreadcrumbList: ["itemListElement"],
    LocalBusiness: ["name", "address", "telephone"],
    Service: ["name", "provider"],
  };
  const issues: ValidationIssue[] = [];
  let totalSchemas = 0;
  for (const route of PRERENDER_ROUTES) {
    if (!route.title || route.title.length < 10)
      issues.push({ path: route.path, type: "meta", level: "error", message: "title curto/ausente" });
    if (route.title && route.title.length > 70)
      issues.push({ path: route.path, type: "meta", level: "warn", message: `title ${route.title.length} chars` });
    if (!route.description || route.description.length < 50)
      issues.push({ path: route.path, type: "meta", level: "error", message: "description curta/ausente" });
    if (route.description && route.description.length > 165)
      issues.push({ path: route.path, type: "meta", level: "warn", message: `description ${route.description.length} chars` });
    for (const schema of route.schemas ?? []) {
      totalSchemas += 1;
      const ts = (schema as Record<string, unknown>)["@type"];
      const types = Array.isArray(ts) ? (ts as string[]) : ts ? [ts as string] : [];
      for (const t of types) {
        for (const f of REQUIRED[t] ?? []) {
          const v = (schema as Record<string, unknown>)[f];
          if (v == null || (Array.isArray(v) && v.length === 0))
            issues.push({ path: route.path, type: t, level: "error", message: `falta "${f}"` });
        }
      }
    }
  }
  return { totalRoutes: PRERENDER_ROUTES.length, totalSchemas, issues };
}

async function postValidationToSupabase(report: ReturnType<typeof runValidation>) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    const errors = report.issues.filter((i) => i.level === "error").length;
    const warnings = report.issues.filter((i) => i.level === "warn").length;
    await fetch(`${url}/rest/v1/seo_validation_reports`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        total_routes: report.totalRoutes,
        total_schemas: report.totalSchemas,
        errors_count: errors,
        warnings_count: warnings,
        issues: report.issues,
        source: "build",
      }),
    });
  } catch (e) {
    console.warn("[seo-prerender] failed to post validation report", e);
  }
}

/**
 * Vite plugin: after build, generate per-route index.html files with
 * fully-resolved <title>, meta tags, canonical, OG/Twitter and JSON-LD,
 * preserving the same SPA bundle. This dramatically improves Google
 * Discovery and rich-result eligibility without an SSR migration.
 */
export function seoPrerender(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-prerender",
    apply: "build",
    configResolved(cfg) {
      outDir = cfg.build.outDir || "dist";
    },
    async closeBundle() {
      const indexPath = path.resolve(outDir, "index.html");
      let template: string;
      try {
        template = await fs.readFile(indexPath, "utf8");
      } catch {
        // Build may not have produced index.html yet (SSR/lib build); skip.
        return;
      }

      const overrides = await fetchOverrides(outDir);

      let count = 0;
      for (const route of PRERENDER_ROUTES) {
        const o = overrides.get(route.path);
        const title = o?.title || route.title;
        const description = o?.description || route.description;
        const keywords = o?.keywords || route.keywords;
        const url = `${SITE}${route.path === "/" ? "" : route.path}`;
        // Compartilhamento global: Facebook/WhatsApp/Twitter devem receber sempre
        // a imagem local da marca, sem depender de CDN externa nem de redirects.
        const ogImage = `${SITE}/og-image.jpg`;
        const ogType = route.ogType || "website";

        const head: string[] = [];
        head.push(`<title>${escape(title)}</title>`);
        head.push(`<meta name="description" content="${escape(description)}" />`);
        if (keywords) {
          head.push(`<meta name="keywords" content="${escape(keywords)}" />`);
        }
        head.push(`<link rel="canonical" href="${url}" />`);
        head.push(
          `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`
        );
        head.push(`<meta property="og:type" content="${ogType}" />`);
        head.push(`<meta property="og:url" content="${url}" />`);
        head.push(`<meta property="og:title" content="${escape(title)}" />`);
        head.push(`<meta property="og:description" content="${escape(description)}" />`);
        head.push(`<meta property="og:image" content="${ogImage}" />`);
        head.push(`<meta property="og:image:url" content="${ogImage}" />`);
        head.push(`<meta property="og:image:secure_url" content="${ogImage}" />`);
        head.push(`<meta property="og:image:type" content="image/jpeg" />`);
        head.push(`<meta property="og:image:width" content="1200" />`);
        head.push(`<meta property="og:image:height" content="630" />`);
        head.push(`<meta property="og:image:alt" content="Mestre dos Serviços - Soluções completas para sua casa e empresa" />`);
        head.push(`<meta property="og:locale" content="pt_BR" />`);
        head.push(`<meta property="og:site_name" content="Mestre dos Serviços" />`);
        head.push(`<meta name="twitter:card" content="summary_large_image" />`);
        head.push(`<meta name="twitter:title" content="${escape(title)}" />`);
        head.push(`<meta name="twitter:description" content="${escape(description)}" />`);
        head.push(`<meta name="twitter:image" content="${ogImage}" />`);
        head.push(`<meta name="twitter:image:alt" content="Mestre dos Serviços - Soluções completas para sua casa e empresa" />`);

        if (route.schemas?.length) {
          for (const schema of route.schemas) {
            // Se houver og_image override, reflete também na imagem do schema
            // (LocalBusiness, Article, etc.) para preview consistente em ferramentas.
            const finalSchema = JSON.parse(
              JSON.stringify(schema).replace(
                /"image"\s*:\s*"[^"]*"/g,
                `"image":"${ogImage.replace(/"/g, '\\"')}"`,
              ),
            );
            head.push(
              `<script type="application/ld+json">${JSON.stringify(finalSchema).replace(
                /</g,
                "\\u003c"
              )}</script>`
            );
          }
        }

        // Replace <title> in the template, strip the existing canonical/description
        // so we don't end up with conflicting tags from index.html defaults.
        let html = template
          .replace(/<title>[\s\S]*?<\/title>/i, "")
          .replace(/<meta\s+name="description"[^>]*>/gi, "")
          .replace(/<meta\s+name="keywords"[^>]*>/gi, "")
          .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
          .replace(/<meta\s+property="og:(type|url|title|description|image|image:url|image:secure_url|image:type|image:width|image:height|image:alt|locale|site_name)"[^>]*>/gi, "")
          .replace(/<meta\s+name="twitter:(card|title|description|image|image:alt|url)"[^>]*>/gi, "")
          .replace(/<meta\s+name="robots"[^>]*>/gi, "");

        const injection = `\n    ${head.join("\n    ")}\n  `;
        html = html.replace(/<\/head>/i, `${injection}</head>`);

        // Write to dist/<route>/index.html (root stays as-is).
        if (route.path === "/") {
          await fs.writeFile(indexPath, html, "utf8");
        } else {
          const dir = path.resolve(outDir, route.path.replace(/^\//, ""));
          await fs.mkdir(dir, { recursive: true });
          await fs.writeFile(path.join(dir, "index.html"), html, "utf8");
        }
        count += 1;
      }
      console.log(`[seo-prerender] wrote ${count} route(s) with default OG ${DEFAULT_OG}`);

      // Auto-rebuild sitemaps from the manifest, then ping search engines.
      try {
        await regenerateSitemaps(
          outDir,
          PRERENDER_ROUTES.map((r) => r.path),
        );
        console.log(`[seo-prerender] regenerated sitemaps for ${PRERENDER_ROUTES.length} route(s)`);
        await pingSearchEngines(PRERENDER_ROUTES.map((r) => r.path));
      } catch (e) {
        console.warn("[seo-prerender] sitemap rebuild failed", e);
      }

      // Build-time JSON-LD / metadata validation report
      try {
        const report = runValidation();
        const errors = report.issues.filter((i) => i.level === "error").length;
        const warnings = report.issues.filter((i) => i.level === "warn").length;
        await fs.writeFile(
          path.resolve(outDir, "seo-validation-report.json"),
          JSON.stringify({ generatedAt: new Date().toISOString(), ...report }, null, 2),
          "utf8",
        );
        console.log(`[seo-prerender] validation: ${errors} error(s), ${warnings} warning(s)`);
        await postValidationToSupabase(report);
      } catch (e) {
        console.warn("[seo-prerender] validation failed", e);
      }
    },
  };
}