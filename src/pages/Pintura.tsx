import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { pillarContent } from "@/data/pillarServices";

const Pintura = () => {
  const rich = pillarContent["pintura"];
  const services = [
    "Pintura residencial",
    "Pintura comercial",
    "Acabamento de alto padrão",
    "Pintura decorativa",
    "Pintura pós-obra",
    "Ambientes internos",
    "Ambientes externos",
    "Textura e grafiato",
    "Pintura de portões",
    "Pintura de muros",
    "Repintura de paredes",
    "Aplicação de massa corrida",
  ];

  const relatedLinks = [
    { label: "FAQ - Pintor", href: "/faq-pintura" },
    { label: "Sobre Pintor", href: "/sobre-pintura" },
    { label: "Pintor Curitiba", href: "/pintor-curitiba" },
    { label: "Pintor São José dos Pinhais", href: "/pintor-sao-jose-dos-pinhais" },
    { label: "Pintor Pinhais", href: "/pintor-pinhais" },
    { label: "Pintor Colombo", href: "/pintor-colombo" },
  ];

  return (
    <>
      <LocalBusinessSchema
        name="Mestre dos Serviços — Pintura"
        description="Pintura residencial, comercial e predial em Curitiba e RM. Pintura lisa a partir de R$ 19,99/m² por demão. Tintas Suvinil, Coral e Sherwin-Williams."
        city="Curitiba"
        url="https://www.mestredosservicos.com.br/pintura"
        service="Pintura Residencial e Comercial"
      />
      <Helmet>
        <title>Pintor Residencial e Predial em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Pintor residencial, comercial e predial em Curitiba, São José dos Pinhais, Pinhais, Colombo e em todo o Brasil via rede de parceiros. Pintura interna, externa, textura, grafiato e pós-obra com tintas Suvinil, Coral, Sherwin-Williams e Eucatex. Bairros nobres com acabamento de alto padrão desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="pintor curitiba, pintura residencial, pintura predial, tinta suvinil, tinta coral, sherwin williams, eucatex, textura grafiato, pintor são josé dos pinhais, pintor pinhais, pintor brasil" />
        <meta property="og:title" content="Pintor de Alto Padrão em Curitiba e Brasil | Mestre dos Serviços" />
        <meta property="og:description" content="Pintura residencial, predial e comercial com tintas Suvinil, Coral e Sherwin-Williams. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pintor de Alto Padrão em Curitiba e Brasil" />
        <meta name="twitter:description" content="Suvinil, Coral, Sherwin-Williams. Acabamento premium. A partir de R$ 99,99." />
      </Helmet>
      <ServicePageTemplate
        title="Pintura Residencial e Comercial"
        subtitle="Acabamento de alto padrão"
        description="Pintura decorativa, pós-obra, ambientes internos e externos. Pintura lisa simples a partir de R$ 19,99/m² por demão."
        icon={PaintBucket}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        schemaData={{
          serviceName: "Pintura Residencial e Comercial",
          serviceDescription: "Serviços de pintura residencial e comercial em Curitiba e região. Acabamento de alto padrão.",
          serviceUrl: "https://www.mestredosservicos.com.br/pintura",
          serviceType: "HousePainter"
        }}
      />
    </>
  );
};

export default Pintura;
