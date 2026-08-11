import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const PortaoCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Portão Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Portão em Curitiba. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/portao-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Portão" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default PortaoCuritiba;
