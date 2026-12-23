import { describe, expect, it } from "vitest";
import { canonicalHeadLinks, staticCanonicalPath, CANONICAL_ORIGIN, SSR_CANONICAL_ID, preferSsrCanonical } from "@/lib/ssr-canonical";

import { getBairroEntry } from "@/data/bairroServicos";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";

describe("canonical SSR das rotas revisadas", () => {
  it("mantém host e caminhos das páginas principais, sem UTMs ou barras extras", () => {
    for (const path of ["/", "/servicos", "/diretorio-de-localidades", "/areas-atendidas", "/orcamento-quiz", "/curitiba", "/sao-jose-dos-pinhais", "/cftv", "/montagem-moveis"]) {
      expect(canonicalHeadLinks(staticCanonicalPath(path, "?utm_source=teste"))).toEqual([
        { rel: "canonical", href: CANONICAL_ORIGIN + path, id: SSR_CANONICAL_ID },
      ]);
    }
    expect(staticCanonicalPath("/servicos/")).toBe("/servicos");
  });
  it("não impõe canonical de uma página pai em artigos ou subrotas", () => {
    for (const path of ["/blog/artigo", "/servicos/backup-para-empresas", "/admin", "/auth", "/404", "/capital/invalida"]) {
      expect(canonicalHeadLinks(staticCanonicalPath(path))).toEqual([]);
    }
  });
  it("preserva canonical editorial do blog nas páginas posteriores", () => {
    expect(staticCanonicalPath("/blog", "?page=1&q=teste")).toBe("/blog");
    expect(staticCanonicalPath("/blog", "?page=2&q=teste")).toBeUndefined();
    expect(staticCanonicalPath("/blog", "?page=999")).toBeUndefined();
  });
  it("emite link dinâmico apenas se o catálogo forneceu caminho", () => {
    expect(canonicalHeadLinks(undefined)).toEqual([]);
    for (const slug of ["eletricista-batel-curitiba", "encanador-centro-curitiba"]) {
      expect(canonicalHeadLinks(getBairroEntry(slug)?.path)[0]?.href).toBe(CANONICAL_ORIGIN + "/local/" + slug);
    }
    expect(canonicalHeadLinks(getBairroEntry("nao-existe")?.path)).toEqual([]);
    expect(CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais).some((c) => c.slug === "sao-paulo")).toBe(true);
  });
  it("mantém o nó gerenciado e remove somente duplicados imperativos", () => {
    const removed: string[] = [];
    const link = (id: string, attrs: string[]) => ({
      id, hasAttribute: (name: string) => attrs.includes(name), remove: () => removed.push(id),
    }) as unknown as HTMLLinkElement;
    const native = link(SSR_CANONICAL_ID, []);
    const helmet = link("helmet", ["data-rh"]);
    const fallback = link("fallback", ["data-canonical-fallback"]);
    const other = link("other-react-link", []);
    expect(preferSsrCanonical([helmet, fallback])).toBe(false);
    expect(removed).toEqual([]);
    expect(preferSsrCanonical([native, helmet, fallback, other])).toBe(true);
    expect(removed).toEqual(["helmet", "fallback"]);
  });
});
