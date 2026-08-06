import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const BoqueirãoCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Boqueirão Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Boqueirão em Curitiba. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/boqueirao-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Boqueirão" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default BoqueirãoCuritiba;
