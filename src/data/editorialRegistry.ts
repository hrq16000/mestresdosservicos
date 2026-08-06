/**
 * Registro editorial fail-closed.
 * Um conteúdo só é considerado indexável/promovível quando estiver aqui com
 * status "indexable". A simples existência do arquivo de página não libera nada.
 */
export interface EditorialEntry {
  /** Caminho da rota (sem domínio). */
  slug: string;
  status: "indexable" | "noindex";
  /** Intenção editorial (educacional) — nunca comercial dominante. */
  intent: string;
  /** Destino comercial principal. */
  commercialTarget: string;
  /** Destinos secundários (links de saída obrigatórios). */
  secondaryTargets: string[];
  /** Rotas que precisam linkar para este conteúdo. */
  entryLinks: string[];
  /** Arquivo da página. */
  file: string;
  canonical: string;
  author: string;
  reviewedAt: string; // ISO date, nunca futura
  /** Rotas comparadas no contrato anticanibalização. */
  cannibalizationChecked: string[];
}

export const EDITORIAL_AUTHOR = "Equipe Mestre dos Serviços";

export const EDITORIAL_REGISTRY: EditorialEntry[] = [
  {
    slug: "/guias/organizacao-de-ti-para-pequenos-escritorios",
    status: "indexable",
    intent:
      "Educacional: como levantar, organizar, documentar e priorizar a informática de um pequeno escritório.",
    commercialTarget: "/assistencia-tecnica-empresas-curitiba",
    secondaryTargets: [
      "/servicos/redes-e-wifi",
      "/seguranca-dos-dados",
      "/servicos/montagem-de-pc",
    ],
    entryLinks: [
      "src/pages/Blog.tsx",
      "src/pages/servicos/AssistenciaTecnicaEmpresas.tsx",
    ],
    file: "src/pages/guias/OrganizacaoTiEscritorios.tsx",
    canonical:
      "https://www.mestredosservicos.com.br/guias/organizacao-de-ti-para-pequenos-escritorios",
    author: EDITORIAL_AUTHOR,
    reviewedAt: "2026-05-09",
    cannibalizationChecked: [
      "/assistencia-tecnica-empresas-curitiba",
      "/seguranca-dos-dados",
    ],
  },
  {
    slug: "/guias/como-escolher-uma-workstation",
    status: "indexable",
    intent:
      "Educacional: critérios e levantamento de requisitos para definir uma estação de trabalho profissional.",
    commercialTarget: "/servicos/montagem-de-pc",
    secondaryTargets: [
      "/assistencia-tecnica-empresas-curitiba",
      "/equipamentos-atendidos",
      "/upgrade-hardware",
    ],
    entryLinks: [
      "src/pages/Blog.tsx",
      "src/pages/servicos/MontagemDePc.tsx",
      "src/pages/servicos/MontagemComoFunciona.tsx",
    ],
    file: "src/pages/guias/ComoEscolherWorkstation.tsx",
    canonical:
      "https://www.mestredosservicos.com.br/guias/como-escolher-uma-workstation",
    author: EDITORIAL_AUTHOR,
    reviewedAt: "2026-05-09",
    cannibalizationChecked: ["/servicos/montagem-de-pc", "/upgrade-hardware"],
  },
];

/** Teto de guias editoriais indexáveis simultâneos (derivado, não hardcodado no gate). */
export const MAX_INDEXABLE_GUIDES = 7;
