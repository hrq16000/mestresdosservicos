import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const Pintura = () => {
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
        description="Pintura decorativa, pós-obra, ambientes internos e externos com profissionais especializados."
        icon={PaintBucket}
        services={services}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "Pintura Residencial e Comercial",
          serviceDescription: "Serviços de pintura residencial e comercial em Curitiba e região. Acabamento de alto padrão.",
          serviceUrl: "https://mestredosservicos.com.br/pintura",
          serviceType: "HousePainter"
        }}
      />
    </>
  );
};

export default Pintura;
