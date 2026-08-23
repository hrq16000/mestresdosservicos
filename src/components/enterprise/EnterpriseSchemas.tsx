import { Helmet } from "@/lib/helmet-compat";

const SITE = "https://www.mestredosservicos.com.br";

export interface EnterpriseFaqItem {
  q: string;
  a: string;
}

interface Props {
  /** Caminho absoluto da rota, ex.: "/suporte-tecnico". */
  path: string;
  name: string;
  description: string;
  /** Trilha na mesma ordem exibida no hero (sem o item "Início"). */
  breadcrumbs: { name: string; path?: string }[];
  /** Perguntas que estão visíveis na página. */
  faq?: EnterpriseFaqItem[];
}

/**
 * JSON-LD padrão das páginas empresariais: WebPage + BreadcrumbList
 * e, quando há FAQ visível, FAQPage. Não substitui o Service da página.
 */
const EnterpriseSchemas = ({ path, name, description, breadcrumbs, faq }: Props) => {
  const url = `${SITE}${path}`;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    inLanguage: "pt-BR",
    isPartOf: { "@type": "WebSite", name: "Mestre dos Serviços", url: SITE },
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
      ...breadcrumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: c.name,
        item: c.path ? `${SITE}${c.path}` : url,
      })),
    ],
  };

  const faqPage = faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(webPage)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbList)}</script>
      {faqPage && <script type="application/ld+json">{JSON.stringify(faqPage)}</script>}
    </Helmet>
  );
};

export default EnterpriseSchemas;