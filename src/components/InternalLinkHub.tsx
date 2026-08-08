import ContextualServiceLinks, { type ContextualLink } from "@/components/ContextualServiceLinks";

/**
 * Âncoras internas padronizadas (mesmo texto em todas as páginas) para
 * concentrar relevância nas rotas que mais convertem: preços, cobertura
 * local e prova social.
 */
export const CORE_INTERNAL_LINKS: ContextualLink[] = [
  {
    to: "/precos",
    anchor: "Preços de serviços em Curitiba",
    hint: "Valores por serviço, o que está incluso e condições de orçamento.",
  },
  {
    to: "/tabela-de-precos",
    anchor: "Tabela de preços completa",
    hint: "Referências rápidas a partir de R$ 99,99 por serviço rápido.",
  },
  {
    to: "/areas-atendidas",
    anchor: "Áreas atendidas em Curitiba e região",
    hint: "Bairros e cidades com atendimento confirmado.",
  },
  {
    to: "/servicos",
    anchor: "Todos os serviços disponíveis",
    hint: "Elétrica, hidráulica, eletrônicos, informática, CFTV e mais.",
  },
  {
    to: "/depoimentos",
    anchor: "Depoimentos de clientes verificados",
    hint: "Relatos reais de atendimentos em Curitiba e região.",
  },
  {
    to: "/garantias",
    anchor: "Garantia de 90 dias",
    hint: "Como funciona a cobertura de mão de obra e peças.",
  },
];

interface Props {
  title?: string;
  /** Rotas a ocultar (evita autolink na própria página). */
  exclude?: string[];
}

const InternalLinkHub = ({ title = "Continue por aqui", exclude = [] }: Props) => (
  <ContextualServiceLinks
    title={title}
    links={CORE_INTERNAL_LINKS.filter((l) => !exclude.includes(l.to))}
  />
);

export default InternalLinkHub;
