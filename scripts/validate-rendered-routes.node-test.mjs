import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { inspectHtml, validateRenderedRoutes } from "./validate-rendered-routes.mjs";

const html = '<!doctype html><html lang="pt-BR"><head><title>Serviços completos</title>' +
  '<meta content="Serviços de manutenção residencial e comercial" name="description">' +
  '<link href="https://example.test/servicos" rel="canonical">' +
  '<script id="schema" type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>' +
  '</head><body>' + 'conteúdo explicativo '.repeat(130) + '</body></html>';

function fixture(t) {
  const cwd = mkdtempSync(resolve(tmpdir(), "mds-rendered-routes-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}
function staticRoute(cwd, route, content = html) {
  const dir = resolve(cwd, "dist", "." + route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.html"), content);
}
function worker(cwd, source) {
  const dir = resolve(cwd, ".output/server");
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.mjs"), source);
}
const errorMessages = (report) => report.issues.filter((i) => i.level === "error").map((i) => i.msg);

test("legacy SSG validates static HTML and missing routes remain errors", async (t) => {
  const cwd = fixture(t);
  staticRoute(cwd, "/servicos");
  const report = await validateRenderedRoutes(["/servicos", "/faltando"], cwd);
  assert.equal(report.mode, "SSG legado");
  assert.deepEqual(errorMessages(report), ["static file NOT FOUND (route not prerendered)"]);
});

test("Nitro renders from the exact compiled worker, even with stale dist", async (t) => {
  const cwd = fixture(t);
  staticRoute(cwd, "/servicos", "<html>stale</html>");
  worker(cwd, `export default { fetch(request) {
    if (new URL(request.url).pathname !== "/servicos") return new Response("404", {status:404});
    return new Response(${JSON.stringify(html)}, {headers:{"content-type":"text/html; charset=utf-8"}});
  }}`);
  const report = await validateRenderedRoutes(["/servicos"], cwd);
  assert.equal(report.mode, "SSR Nitro");
  assert.deepEqual(report.issues, []);
});

test("partial Nitro cannot pass through an otherwise valid legacy build", async (t) => {
  const cwd = fixture(t);
  staticRoute(cwd, "/");
  mkdirSync(resolve(cwd, ".output/public"), { recursive: true });
  await assert.rejects(validateRenderedRoutes(["/"], cwd), /Nitro incompleto/);
});

test("invalid Nitro worker does not fall back", async (t) => {
  const cwd = fixture(t);
  staticRoute(cwd, "/");
  worker(cwd, "export default {}");
  await assert.rejects(validateRenderedRoutes(["/"], cwd), /handler fetch/);
});

test("SSR redirect, HTTP error, and non-HTML each fail", async (t) => {
  const cwd = fixture(t);
  worker(cwd, `export default { fetch(request) {
    switch (new URL(request.url).pathname) {
      case "/redirect": return new Response(null, {status:301,headers:{location:"/"}});
      case "/error": return new Response("failed",{status:500});
      default: return new Response("{}", {headers:{"content-type":"application/json"}});
    }
  }}`);
  const report = await validateRenderedRoutes(["/redirect", "/error", "/json"], cwd);
  assert.deepEqual(errorMessages(report), [
    "SSR HTTP 301 (esperado 200)", "SSR HTTP 500 (esperado 200)", "SSR não retornou Content-Type text/html",
  ]);
});

test("SEO checks accept React attribute order without relaxing any minimum", () => {
  assert.deepEqual(inspectHtml("/servicos", html), []);
  const invalid = '<head><title>Curto</title><meta name="description" content="Curta">' +
    '<link rel="canonical" href=""><script type="application/ld+json">invalid</script></head>';
  assert.deepEqual(errorMessages({issues:inspectHtml("/", invalid)}), [
    "missing/short <title>", "missing/short meta description", "missing canonical", "missing/invalid JSON-LD",
  ]);
});

test("absent build is a failure, not a source/dev fallback", async (t) => {
  await assert.rejects(validateRenderedRoutes(["/"], fixture(t)), /dist\/ não encontrado/);
});

test("metadata in comments or body does not count as a valid head", () => {
  const invalid = '<html><head><!--' + html + '--></head><body>' + html.replace(/<head>|<\/head>/g, "") + '</body></html>';
  assert.deepEqual(errorMessages({issues:inspectHtml("/", invalid)}), [
    "missing/short <title>", "missing/short meta description", "missing canonical",
  ]);
});

test("SSR canonical must be unique, absolute and self-referential on the production origin", () => {
  const origin = "https://example.test";
  assert.deepEqual(inspectHtml("/servicos", html, origin), []);
  const duplicate = html.replace("</head>", '<link rel="canonical" href="https://example.test/servicos"></head>');
  assert.deepEqual(errorMessages({issues:inspectHtml("/servicos", duplicate, origin)}), ["duplicate canonical"]);
  assert.deepEqual(errorMessages({issues:inspectHtml("/servicos", html.replace("https://example.test/servicos", "https://example.test/"), origin)}), ["canonical diverge da rota/host"]);
  assert.deepEqual(errorMessages({issues:inspectHtml("/servicos", html.replace("https://example.test/servicos", "/servicos"), origin)}), ["canonical inválido"]);
  assert.deepEqual(errorMessages({issues:inspectHtml("/servicos", html.replace("https://example.test/servicos", "https://other.test/servicos"), origin)}), ["canonical diverge da rota/host"]);
});

test("the compiled-worker gate checks the exact canonical, while legacy retains the previous contract", async (t) => {
  const cwd = fixture(t);
  const opts = { expectedCanonicalOrigin: "https://www.mestredosservicos.com.br" };
  staticRoute(cwd, "/servicos", html);
  assert.deepEqual(errorMessages(await validateRenderedRoutes(["/servicos"], cwd, opts)), []);
  worker(cwd, `export default { fetch() { return new Response(${JSON.stringify(html)}, {headers:{"content-type":"text/html"}}); } }`);
  assert.deepEqual(errorMessages(await validateRenderedRoutes(["/servicos"], cwd, opts)), ["canonical diverge da rota/host"]);
});
