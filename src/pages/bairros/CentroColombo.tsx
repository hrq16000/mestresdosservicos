import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const CentroColombo = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro de Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de Colombo. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-colombo" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default CentroColombo;
