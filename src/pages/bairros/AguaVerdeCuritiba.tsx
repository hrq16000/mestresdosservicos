import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const AguaVerdeCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel na Água Verde Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel na Água Verde em Curitiba. Elétrica, hidráulica, pintura, montagem. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/agua-verde-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Água Verde" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default AguaVerdeCuritiba;
