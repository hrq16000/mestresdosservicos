import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const Hidraulica = () => {
  const services = [
    "Conserto de vazamentos",
    "Instalação de louças sanitárias",
    "Instalação de metais",
    "Troca de chuveiros",
    "Instalação e reparo de pias",
    "Troca de torneiras",
    "Reparos emergenciais",
    "Adequações hidráulicas",
    "Desentupimento",
    "Instalação de aquecedores",
    "Troca de sifões",
    "Reparo de caixas d'água",
  ];

  return (
    <>
      <Helmet>
        <title>Encanador em Curitiba | Serviços de Hidráulica | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Serviços de hidráulica em Curitiba e região. Vazamentos, instalação de louças, chuveiros, torneiras. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
      </Helmet>
      <ServicePageTemplate
        title="Hidráulica & Reparos"
        subtitle="Soluções completas em hidráulica"
        description="Conserto de vazamentos, instalação de louças e metais, chuveiros, pias, torneiras e reparos emergenciais."
        icon={Droplets}
        services={services}
        schemaData={{
          serviceName: "Encanador / Hidráulica",
          serviceDescription: "Serviços de hidráulica em Curitiba e região. Vazamentos, instalação de louças, chuveiros, torneiras.",
          serviceUrl: "https://mestredosservicos.com.br/hidraulica",
          serviceType: "Plumber"
        }}
      />
    </>
  );
};

export default Hidraulica;
