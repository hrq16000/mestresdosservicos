import { Helmet } from "@/lib/helmet-compat";
import { Settings } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";
import { assistenciaTecnicaEnrichment } from "@/data/servicoEnrichment";
import { tvSmartFaqs } from "@/data/tvSmartFaqs";

const enrichment = assistenciaTecnicaEnrichment("Curitiba");
const tvFaqs = tvSmartFaqs("Curitiba", {
  conserto: "R$ 299,99",
  trocaTela: "R$ 399,99",
  semImagem: "R$ 249,99",
  wifi: "R$ 99,99",
});

const SITE = "https://www.mestredosservicos.com.br";
const PAGE_URL = `${SITE}/assistencia-tecnica-curitiba`;
const PROVIDER = {
  "@type": "LocalBusiness",
  name: "Mestre dos Serviços",
  url: SITE,
  telephone: "+5541997452053",
  address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
};
const AREA = { "@type": "City", name: "Curitiba" };

// Variantes de serviço específicas para TV Smart (Rich Results — Service).
const tvServiceVariants = [
  {
    name: "Conserto de TV Smart em Curitiba",
    description:
      "Reparo de TV Smart LED, QLED, OLED e Mini-LED em domicílio. Samsung, LG, Sony, TCL, Philco, Philips, AOC e Panasonic.",
    priceFrom: "299.99",
  },
  {
    name: "Troca de tela de TV Smart em Curitiba",
    description:
      "Substituição de display quebrado, com manchas ou linhas verticais/horizontais. Mão de obra a partir de R$ 399,99. Peça com valor a confirmar.",
    priceFrom: "399.99",
  },
  {
    name: "Conserto de TV Smart sem imagem em Curitiba",
    description:
      "Diagnóstico e reparo de TVs sem imagem — problemas de backlight, fonte, T-CON ou placa principal. Peças originais ou paralelas.",
    priceFrom: "249.99",
  },
  {
    name: "Conserto de TV Smart com problema de Wi-Fi em Curitiba",
    description:
      "Correção de falhas de conexão Wi-Fi, apps travando, Netflix/YouTube fora do ar, reset de firmware e reconfiguração de rede.",
    priceFrom: "99.99",
  },
].map((s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: s.name,
  name: s.name,
  description: s.description,
  provider: PROVIDER,
  areaServed: AREA,
  url: PAGE_URL,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "BRL",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "BRL",
      minPrice: s.priceFrom,
      description: `A partir de R$ ${s.priceFrom.replace(".", ",")}`,
    },
  },
}));

const AssistenciaTecnicaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Conserto de TV Smart e Assistência Técnica em Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em Curitiba: conserto de TV Smart (Samsung, LG, Sony, TCL), geladeira, máquina de lavar, ar-condicionado. Domicílio, garantia 90 dias. A partir de R$ 99,99." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/assistencia-tecnica-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica"
        serviceSlug="assistencia-tecnica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Settings}
        description="Conserto de TV Smart (LED/QLED/OLED), geladeira, máquina de lavar, ar-condicionado e ferramentas elétricas em Curitiba. Atendimento em domicílio, peças originais ou paralelas, garantia de 90 dias."
        services={services["assistencia-tecnica"].services}
        neighborhoods={locations.curitiba.neighborhoods}
        priceTable={enrichment.priceTable}
        processSteps={enrichment.processSteps}
        brands={enrichment.brands}
        differentials={enrichment.differentials}
        testimonials={enrichment.testimonials}
        extraFaqs={[...enrichment.extraFaqs, ...tvFaqs]}
        extraSchemas={tvServiceVariants}
      />
    </>
  );
};

export default AssistenciaTecnicaCuritiba;
