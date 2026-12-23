// Rotas revisadas contra o canonical já declarado nas páginas ou no fallback do cliente.
// Não atribuir canonical a subrotas, login, admin, 404 ou slugs sem catálogo.
export const CANONICAL_ORIGIN = "https://www.mestredosservicos.com.br";
export const SSR_CANONICAL_ID = "mds-ssr-canonical";

const STATIC_PATHS = new Set([
  "/", "/servicos", "/locais", "/diretorio-de-localidades", "/areas-atendidas", "/precos", "/orcamento-quiz", "/hub-prestadores", "/blog", "/contato",
  "/curitiba", "/sao-jose-dos-pinhais", "/pinhais", "/colombo", "/araucaria", "/campo-largo",
  "/tecnicos", "/eletronicos", "/construcao", "/eletrica", "/hidraulica", "/pintura",
  "/marido-de-aluguel", "/informatica", "/cftv", "/montagem-moveis",
]);

export function staticCanonicalPath(pathname: string, searchStr = ""): string | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (!STATIC_PATHS.has(path)) return;
  // O Blog já tem canonical dependente de paginação e filtro. Não substituir
  // páginas posteriores por /blog nem duplicar a lógica editorial.
  if (path === "/blog" && (parseInt(new URLSearchParams(searchStr).get("page") || "1", 10) || 1) > 1) return;
  return path;
}

export function canonicalHeadLinks(path: string | undefined) {
  return path ? [{ rel: "canonical", href: CANONICAL_ORIGIN + path, id: SSR_CANONICAL_ID }] : [];
}

/** Não remova nós gerenciados pelo React. Os duplicados conhecidos são imperativos. */
export function preferSsrCanonical(links: readonly HTMLLinkElement[]): boolean {
  const native = links.find((link) => link.id === SSR_CANONICAL_ID);
  if (!native) return false;
  for (const link of links) {
    if (link !== native && (link.hasAttribute("data-rh") || link.hasAttribute("data-canonical-fallback"))) {
      link.remove();
    }
  }
  return true;
}
