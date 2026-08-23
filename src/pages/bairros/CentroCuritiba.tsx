import { Helmet } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const CentroCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro de Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de Curitiba. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default CentroCuritiba;
