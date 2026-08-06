import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const CentroAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro de Araucária | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de Araucária. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-araucaria" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default CentroAraucaria;
