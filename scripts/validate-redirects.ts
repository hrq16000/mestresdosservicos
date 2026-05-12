#!/usr/bin/env tsx
/**
 * Valida que apex (mestredosservicos.com.br) e www entregam o mesmo conjunto
 * de meta tags sociais em um sample de rotas. Apex deve redirecionar (3xx)
 * para www OU servir HTML idêntico em og/twitter.
 *
 * Use: bun scripts/validate-redirects.ts
 */
const APEX = "https://mestredosservicos.com.br";
const WWW = "https://www.mestredosservicos.com.br";
const ROUTES = [
  "/",
  "/informatica",
  "/assistencia-tecnica",
  "/montagem-moveis-batel-curitiba",
  "/local/informatica-centro-curitiba",
  "/conserto-tv-tcl-roku",
  "/tecnicos",
  "/blog",
];
const TAGS = ["og:image", "og:image:url", "og:image:secure_url", "twitter:image"];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractMeta(html: string, name: string) {
  const re = new RegExp(
    `<meta\\s+[^>]*(?:property|name)=["']${escapeRe(name)}["'][^>]*content=["']([^"']+)["']`,
    "i",
  );
  return html.match(re)?.[1];
}

async function fetchInfo(url: string) {
  const r = await fetch(url, {
    redirect: "manual",
    headers: { "User-Agent": "MestreDosServicos-RedirectCheck/1.0" },
  });
  if (r.status >= 300 && r.status < 400) {
    return { status: r.status, location: r.headers.get("location") || "", html: "" };
  }
  return { status: r.status, location: "", html: await r.text() };
}

const issues: string[] = [];

for (const route of ROUTES) {
  let apex, www;
  try {
    apex = await fetchInfo(`${APEX}${route}`);
    www = await fetchInfo(`${WWW}${route}`);
  } catch (e) {
    issues.push(`${route}: erro de rede ${(e as Error).message}`);
    continue;
  }

  const apexRedirectsToWww =
    apex.status >= 300 &&
    apex.status < 400 &&
    /^https?:\/\/www\.mestredosservicos\.com\.br/i.test(apex.location);

  if (!apexRedirectsToWww) {
    if (!apex.html) {
      issues.push(`${route}: apex retornou ${apex.status} sem redirect nem corpo`);
    } else {
      for (const t of TAGS) {
        const a = extractMeta(apex.html, t);
        const w = extractMeta(www.html, t);
        if (a !== w) issues.push(`${route}: ${t} diverge (apex=${a || "—"} vs www=${w || "—"})`);
      }
    }
  }

  if (www.status !== 200) {
    issues.push(`${route}: www retornou ${www.status}`);
    continue;
  }
  for (const t of TAGS) {
    const v = extractMeta(www.html, t);
    if (!v) issues.push(`${route}: www sem ${t}`);
    else if (!v.includes("/og-image.jpg")) issues.push(`${route}: ${t}=${v} (esperado /og-image.jpg)`);
  }
}

if (issues.length) {
  console.error("\nFalhas no validador de redirects:");
  issues.forEach((i) => console.error(`- ${i}`));
  process.exit(1);
}
console.log(`Redirects OK: ${ROUTES.length} rotas conferidas (apex→www + tags sociais consistentes).`);
