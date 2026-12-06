import { test, expect } from "@playwright/test";

test("classes de geometria e fontes são estáveis já no SSR", async ({ request, page }) => {
  for (const [path, cls] of [["/", "route-home"], ["/local/eletricista-batel-curitiba", "route-local"]]) {
    const res = await request.get(path);
    expect(res.ok()).toBe(true);
    expect(await res.text()).toMatch(new RegExp('<body[^>]*class=["\'][^"\']*' + cls));
  }
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return (url.hostname === "127.0.0.1" || url.hostname === "localhost") && route.request().method() === "GET" ? route.continue() : route.abort();
  });
  await page.goto("/local/eletricista-batel-curitiba");
  await expect.poll(async () => page.evaluate(() =>
    Array.from(document.fonts).filter(f => /Inter|Montserrat/.test(f.family)).map(f => f.display)
  )).toEqual(["optional", "optional", "optional", "optional", "optional"]);
});

test("busca abre sob demanda; interações comuns não solicitam GPS nem Google Tag sem aceite", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({width:1440,height:900});
  const tagRequests: string[] = [];
  await page.addInitScript(() => {
    (window as any).__qaGps = 0;
    Object.defineProperty(navigator.geolocation,"getCurrentPosition",{value: () => { (window as any).__qaGps++; }});
  });
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.hostname === "www.googletagmanager.com" && url.pathname.endsWith("/gtag/js")) tagRequests.push(url.href);
    if ((url.hostname === "127.0.0.1" || url.hostname === "localhost") && route.request().method() === "GET") return route.continue();
    return route.abort();
  });
  await page.goto("/");
  const consent = page.getByRole("dialog", {name:"Aviso de cookies"});
  await expect(consent).toBeVisible({timeout:30_000});
  await consent.getByRole("button",{name:"Recusar cookies de medição"}).click();
  await expect(consent).toBeHidden();
  expect(tagRequests).toHaveLength(0);
  await page.getByRole("button",{name:"Buscar no site"}).click();
  const field = page.getByPlaceholder("Buscar serviços, bairros, marcas, artigos do blog…");
  await expect(field).toBeVisible({timeout:20_000});
  await field.fill("elétrica");
  await expect(page.getByRole("option").filter({hasText:/elétrica/i}).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(field).toBeHidden();
  await page.mouse.wheel(0,500);
  expect(await page.evaluate(() => (window as any).__qaGps)).toBe(0);
  expect(tagRequests).toHaveLength(0);
  // Restaura a opção de consentimento pelo evento existente, com rede interceptada.
  await page.evaluate(() => window.dispatchEvent(new Event("mds-consent-reopen")));
  await expect(consent).toBeVisible();
  await consent.getByRole("button",{name:/Aceitar apenas cookies de analytics/i}).click();
  await expect.poll(() => tagRequests.length).toBe(1);
  await expect(consent).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem("mds_consent"))).toBe("analytics");
});


test("aviso no SSR, sem flash para consentimento salvo e sem regressão do scrubber", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain('data-mds-cookie-banner=""');
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return (url.hostname === "localhost" || url.hostname === "127.0.0.1") && route.request().method() === "GET"
      ? route.continue() : route.abort();
  });
  await page.goto("/");
  const cookies = page.getByRole("dialog", {name:"Aviso de cookies"});
  await cookies.getByRole("button", {name:"Recusar cookies de medição"}).click();
  await expect(cookies).toBeHidden();
  // Instrumenta as varreduras completas após a montagem inicial, sem remover o guard.
  await page.evaluate(() => {
    const original = document.createTreeWalker.bind(document);
    (window as any).__qaBodyWalks = 0;
    document.createTreeWalker = (root, whatToShow, filter) => {
      if (root === document.body) (window as any).__qaBodyWalks++;
      return original(root, whatToShow, filter);
    };
    const root = document.createElement("div");
    root.id = "qa-scrub";
    const a = document.createElement("a");
    const number = ["55", "41", "99745", "2053"].join("");
    a.href = "tel:+" + number;
    a.textContent = number;
    root.appendChild(a);
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({ telephone: number });
    root.appendChild(schema);
    document.body.appendChild(root);
  });
  const sample = page.locator("#qa-scrub a");
  await expect(sample).toHaveText("");
  await expect(sample).toHaveAttribute("aria-label", "Solicitar atendimento via quiz");
  // characterData é coberto mesmo quando não há nós inseridos.
  await page.evaluate(() => {
    const a = document.querySelector("#qa-scrub a")!;
    a.firstChild!.nodeValue = ["55","41","99745","2053"].join("");
  });
  await expect(sample).toHaveText("");
  expect(await page.locator("#qa-scrub script").textContent()).toContain(["55","41","99745","2053"].join(""));
  expect(await page.evaluate(() => (window as any).__qaBodyWalks)).toBe(0);
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-mds-cookie-visible", "");
  await expect(cookies).toBeHidden();
});
