import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const CampoLargo = () => {
  const neighborhoods = [
    "Centro", "Jardim Bom Pastor", "Vila Solene", "Jardim das Américas",
    "Canguiri", "São Silvestre", "Ferraria", "Itaqui", "Três Córregos",
    "Rondinha", "Botiatuva", "Vila Bernardete", "Vila Gillette",
    "Jardim Campo Verde", "Jardim Santa Bárbara", "Jardim Esperança",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Campo Largo | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Campo Largo. Serviços de elétrica, hidráulica, pintura, montagem de móveis e mais. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="Campo Largo" neighborhoods={neighborhoods} />
    </>
  );
};

export default CampoLargo;
