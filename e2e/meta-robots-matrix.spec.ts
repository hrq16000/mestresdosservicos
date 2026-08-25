import { expect, test } from "@playwright/test";

/**
 * Valida, antes do deploy:
 *  1. Open Graph e Twitter Cards mudam por página/produto (título + descrição
 *     únicos, tipos coerentes);
 *  2. robots.txt existe, é text/plain e libera rastreio + aponta o sitemap;
 *  3. sitemap.xml é XML válido com <urlset>/<sitemapindex>;
 *  4. nenhum cabeçalho HTTP `x-robots-tag: noindex` nas rotas indexáveis.
 */
const PAGINAS = [
  "/",
  "/informatica",
  "/conserto-geladeira",
  "/conserto-tv-tcl-roku",
  "/eletricista-curitiba",
  "/local/eletricista-batel-curitiba",
];

const attr = (page: import("@playwright/test").Page, selector: string) =>
  page.locator(selector).first().getAttribute("content");

test.describe("Meta social + indexação", () => {
  const titulos = new Map<string, string>();
  const descricoes = new Map<string, string>();

  for (const rota of PAGINAS) {
    test(`OG/Twitter dinâmicos e sem noindex em ${rota}`, async ({ page }) => {
      const res = await page.goto(rota, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `status de ${rota}`).toBe(200);

      const headers = res?.headers() ?? {};
      expect(headers["x-robots-tag"] ?? "").not.toMatch(/noindex/i);
      const metaRobots = (await page.locator('meta[name="robots"]').first().getAttribute("content")) ?? "";
      expect(metaRobots).not.toMatch(/noindex/i);

      const ogTitle = (await attr(page, 'meta[property="og:title"]')) ?? "";
      const ogDesc = (await attr(page, 'meta[property="og:description"]')) ?? "";
      const twTitle = (await attr(page, 'meta[name="twitter:title"]')) ?? ogTitle;
      const twCard = (await attr(page, 'meta[name="twitter:card"]')) ?? "";

      expect(ogTitle.length, `og:title de ${rota}`).toBeGreaterThan(10);
      expect(ogDesc.length, `og:description de ${rota}`).toBeGreaterThan(20);
      expect(twCard).toMatch(/summary|summary_large_image/);
      expect(twTitle.length).toBeGreaterThan(10);

      titulos.set(rota, ogTitle);
      descricoes.set(rota, ogDesc);
    });
  }

  test("títulos e descrições sociais são únicos por página", async ({ page }) => {
    const vistos = new Map<string, string>();
    for (const rota of PAGINAS) {
      await page.goto(rota, { waitUntil: "domcontentloaded" });
      const chave = `${await attr(page, 'meta[property="og:title"]')}|${await attr(
        page,
        'meta[property="og:description"]',
      )}`;
      const anterior = vistos.get(chave);
      expect(anterior, `${rota} duplica o card social de ${anterior}`).toBeUndefined();
      vistos.set(chave, rota);
    }
  });

  test("robots.txt libera rastreio e aponta o sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"] ?? "").toMatch(/text\/plain/);
    const body = await res.text();
    expect(body).toMatch(/User-agent:\s*\*/i);
    expect(body).toMatch(/Sitemap:\s*https?:\/\/\S+sitemap/i);
    expect(body).not.toMatch(/^\s*Disallow:\s*\/\s*$/im);
  });

  test("sitemap.xml é XML válido e indexa URLs", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml.trim().startsWith("<?xml")).toBe(true);
    expect(xml).toMatch(/<(urlset|sitemapindex)[\s>]/);
    expect(xml).toMatch(/<loc>https?:\/\//);
  });
});
