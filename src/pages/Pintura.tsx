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

  return (
    <>
      <Helmet>
        <title>Pintor em Curitiba | Serviços de Pintura | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Serviços de pintura residencial e comercial em Curitiba e região. Acabamento de alto padrão. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
      </Helmet>
      <ServicePageTemplate
        title="Pintura Residencial e Comercial"
        subtitle="Acabamento de alto padrão"
        description="Pintura decorativa, pós-obra, ambientes internos e externos com profissionais especializados."
        icon={PaintBucket}
        services={services}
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
