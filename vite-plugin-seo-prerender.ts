import type { Plugin } from "vite";
import { promises as fs } from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES, SITE, DEFAULT_OG } from "./src/seo/routesManifest";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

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

      let count = 0;
      for (const route of PRERENDER_ROUTES) {
        const url = `${SITE}${route.path === "/" ? "" : route.path}`;
        const ogImage = route.ogImage || `${SITE}/og-image.jpg`;
        const ogType = route.ogType || "website";

        const head: string[] = [];
        head.push(`<title>${escape(route.title)}</title>`);
        head.push(`<meta name="description" content="${escape(route.description)}" />`);
        if (route.keywords) {
          head.push(`<meta name="keywords" content="${escape(route.keywords)}" />`);
        }
        head.push(`<link rel="canonical" href="${url}" />`);
        head.push(
          `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`
        );
        head.push(`<meta property="og:type" content="${ogType}" />`);
        head.push(`<meta property="og:url" content="${url}" />`);
        head.push(`<meta property="og:title" content="${escape(route.title)}" />`);
        head.push(`<meta property="og:description" content="${escape(route.description)}" />`);
        head.push(`<meta property="og:image" content="${ogImage}" />`);
        head.push(`<meta property="og:image:width" content="1200" />`);
        head.push(`<meta property="og:image:height" content="${ogType === "article" ? 800 : 630}" />`);
        head.push(`<meta property="og:locale" content="pt_BR" />`);
        head.push(`<meta property="og:site_name" content="Mestre dos Serviços" />`);
        head.push(`<meta name="twitter:card" content="summary_large_image" />`);
        head.push(`<meta name="twitter:title" content="${escape(route.title)}" />`);
        head.push(`<meta name="twitter:description" content="${escape(route.description)}" />`);
        head.push(`<meta name="twitter:image" content="${ogImage}" />`);

        if (route.schemas?.length) {
          for (const schema of route.schemas) {
            head.push(
              `<script type="application/ld+json">${JSON.stringify(schema).replace(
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
          .replace(/<meta\s+property="og:(type|url|title|description|image|image:width|image:height|locale|site_name)"[^>]*>/gi, "")
          .replace(/<meta\s+name="twitter:(card|title|description|image|url)"[^>]*>/gi, "")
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
      // eslint-disable-next-line no-console
      console.log(`[seo-prerender] wrote ${count} route(s) with default OG ${DEFAULT_OG}`);
    },
  };
}