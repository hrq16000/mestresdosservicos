import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const BoaVistaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel na Boa Vista Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel na Boa Vista em Curitiba. Elétrica, hidráulica, pintura, montagem. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/boa-vista-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Boa Vista" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default BoaVistaCuritiba;
