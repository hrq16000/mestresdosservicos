import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const Araucaria = () => {
  const neighborhoods = [
    "Centro", "Costeira", "Chapada", "Iguaçu", "Cachoeira", "Thomaz Coelho",
    "Tindiquera", "Guajuvira", "Campina da Barra", "Porto das Laranjeiras",
    "Fazenda Velha", "Vila Nova", "Barigui", "Jardim Iguaçu", "Jardim Alvorada",
    "Jardim São Paulo", "Jardim das Américas", "Capela Velha", "Sabiá",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Araucária | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Araucária. Serviços de elétrica, hidráulica, pintura, montagem de móveis e mais. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="Araucária" neighborhoods={neighborhoods} />
    </>
  );
};

export default Araucaria;
