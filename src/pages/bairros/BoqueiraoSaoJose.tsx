import { Helmet } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const BoqueiraoSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de São José dos Pinhais. Elétrica, hidráulica, pintura, montagem. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-sao-jose" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default BoqueiraoSaoJose;
