import { promises as fs } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { buildOutput } from "./build-output.mjs";

/** Read only the actual build. If Nitro is present, stale static files never win. */
export async function createHtmlReader(cwd = process.cwd()) {
  const layout = buildOutput(cwd);
  if (layout.outputPath === ".output") {
    const entry = path.join(layout.server, "index.mjs");
    let stat;
    try {
      stat = await fs.stat(entry);
    } catch {
      throw new Error("Nitro incompleto: .output/server/index.mjs ausente. Rode bun run build.");
    }
    if (!stat.isFile() || stat.size === 0) throw new Error("Nitro incompleto: entry SSR vazio ou inválido.");
    const { default: worker } = await import(pathToFileURL(entry).href);
    if (typeof worker?.fetch !== "function") throw new Error("Nitro: entry não exporta o handler fetch.");
    return {
      mode: "SSR Nitro",
      async read(route) {
        // Local synthetic GET into the compiled worker, not dev server or production.
        const response = await worker.fetch(
          new Request(new URL(route, "http://localhost"), { headers: { accept: "text/html" } }),
          {},
          { waitUntil(promise) { void Promise.resolve(promise).catch(() => {}); }, passThroughOnException() {} },
        );
        if (response.status !== 200) throw new Error(`SSR HTTP ${response.status} (esperado 200)`);
        if (!/^text\/html(?:;|$)/i.test(response.headers.get("content-type") ?? "")) {
          throw new Error("SSR não retornou Content-Type text/html");
        }
        return response.text();
      },
    };
  }

  // Preserve the historical prerender gate for a genuinely static build.
  try {
    await fs.access(layout.root);
  } catch {
    throw new Error("dist/ não encontrado. Rode bun run build antes.");
  }
  return {
    mode: "SSG legado",
    async read(route) {
      const file = path.join(layout.root, route.replace(/^\//, ""), "index.html");
      try {
        return await fs.readFile(file, "utf8");
      } catch {
        throw new Error("static file NOT FOUND (route not prerendered)");
      }
    },
  };
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
  return match?.[1] ?? match?.[2];
}

/** The pre-existing title/description minimums and SEO checks apply to both layouts. */
export function inspectHtml(route, html, expectedCanonicalOrigin) {
  const issues = [];
  const error = (msg) => issues.push({ route, level: "error", msg });
  const structuralHtml = html.replace(/<!--[^]*?-->/g, "");
  const head = structuralHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const title = head.match(/<title\b[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
  if (title.length < 8) error("missing/short <title>");
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag);
  if (!metas.some((tag) => attribute(tag, "name")?.toLowerCase() === "description" &&
    (attribute(tag, "content")?.trim().length ?? 0) >= 30)) error("missing/short meta description");
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => tag);
  const canonicals = links.filter((tag) => attribute(tag, "rel")?.toLowerCase() === "canonical");
  if (!canonicals.some((tag) => Boolean(attribute(tag, "href")?.trim()))) error("missing canonical");
  if (expectedCanonicalOrigin && canonicals.length > 0) {
    if (canonicals.length !== 1) error("duplicate canonical");
    const href = attribute(canonicals[0], "href")?.trim();
    try {
      if (!href || new URL(href).href !== new URL(route, expectedCanonicalOrigin).href) error("canonical diverge da rota/host");
    } catch {
      error("canonical inválido");
    }
  }
  const scripts = [...structuralHtml.matchAll(/(<script\b[^>]*>)([\s\S]*?)<\/script\s*>/gi)];
  const validJsonLd = scripts.some(([, tag, body]) => {
    if (attribute(tag, "type")?.toLowerCase() !== "application/ld+json") return false;
    try {
      const value = JSON.parse(body);
      return value !== null && typeof value === "object" && Object.keys(value).length > 0;
    } catch {
      return false;
    }
  });
  if (!validJsonLd) error("missing/invalid JSON-LD");
  if (html.length < 2000) issues.push({ route, level: "warn", msg: `html < 2KB (${html.length}b)` });
  return issues;
}

export async function validateRenderedRoutes(routes, cwd = process.cwd(), { expectedCanonicalOrigin } = {}) {
  const reader = await createHtmlReader(cwd);
  const issues = [];
  // Sequential to avoid concurrent requests exhausting the compiled worker.
  for (const route of routes) {
    try {
      issues.push(...inspectHtml(route, await reader.read(route), reader.mode === "SSR Nitro" ? expectedCanonicalOrigin : undefined));
    } catch (error) {
      issues.push({ route, level: "error", msg: error instanceof Error ? error.message : String(error) });
    }
  }
  return { mode: reader.mode, issues };
}
