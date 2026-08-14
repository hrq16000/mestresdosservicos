import { BAIRROS_TOP } from "./bairroServicos";

/**
 * Resolução de links internos por bairro para /areas-atendidas.
 *
 * Regra de canonicidade (evita duplicidade de destino e de JSON-LD):
 *   1) Se existe página curada em /bairro/{slug}, ela é o destino canônico.
 *   2) Senão, se o bairro está em BAIRROS_TOP, usa a página local canônica
 *      /local/marido-{bairroSlug}-{citySlug} (hub do bairro).
 *   3) Senão, não há rota indexável — o bairro segue apenas como gatilho de
 *      triagem (botão), sem link quebrado nem URL fora do sitemap.
 */

export const slugifyBairro = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Páginas curadas de bairro (rotas declaradas em App.tsx). */
export const CURATED_BAIRRO_PAGES: Record<string, string> = {
  "curitiba:centro": "/bairro/centro-curitiba",
  "curitiba:batel": "/bairro/batel-curitiba",
  "curitiba:agua-verde": "/bairro/agua-verde-curitiba",
  "curitiba:boa-vista": "/bairro/boa-vista-curitiba",
  "curitiba:boqueirao": "/bairro/boqueirao-curitiba",
  "curitiba:cajuru": "/bairro/cajuru-curitiba",
  "curitiba:portao": "/bairro/portao-curitiba",
  "curitiba:santa-felicidade": "/bairro/santa-felicidade-curitiba",
  "curitiba:xaxim": "/bairro/xaxim-curitiba",
  "sao-jose-dos-pinhais:centro": "/bairro/centro-sao-jose",
  "sao-jose-dos-pinhais:afonso-pena": "/bairro/afonso-pena-sao-jose",
  "pinhais:centro": "/bairro/centro-pinhais",
  "colombo:centro": "/bairro/centro-colombo",
  "araucaria:centro": "/bairro/centro-araucaria",
  "campo-largo:centro": "/bairro/centro-campo-largo",
};

/** Índice bairroSlug real usado nas páginas /local (pode ter sufixo por cidade). */
const LOCAL_SLUG_BY_KEY = new Map<string, string>(
  BAIRROS_TOP.map((b) => [`${b.citySlug}:${slugifyBairro(b.bairro)}`, b.bairroSlug]),
);

/** Retorna a URL interna canônica do bairro, ou null quando não há página. */
export const bairroInternalPath = (citySlug: string, bairro: string): string | null => {
  const key = `${citySlug}:${slugifyBairro(bairro)}`;
  const curated = CURATED_BAIRRO_PAGES[key];
  if (curated) return curated;
  const localSlug = LOCAL_SLUG_BY_KEY.get(key);
  if (localSlug) return `/local/marido-${localSlug}-${citySlug}`;
  return null;
};

/** Todas as URLs de bairro linkadas a partir de /areas-atendidas (para sitemap/testes). */
export const allBairroInternalPaths = (): string[] => {
  const set = new Set<string>(Object.values(CURATED_BAIRRO_PAGES));
  for (const b of BAIRROS_TOP) set.add(`/local/marido-${b.bairroSlug}-${b.citySlug}`);
  return [...set].sort();
};