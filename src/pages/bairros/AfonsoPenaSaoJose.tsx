import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const AfonsoPenaSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel Afonso Pena São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Afonso Pena em São José dos Pinhais. Elétrica, hidráulica, pintura. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/afonso-pena-sao-jose" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Afonso Pena" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default AfonsoPenaSaoJose;
