import { Helmet } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const BatelCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Batel Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Batel em Curitiba. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/batel-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Batel" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default BatelCuritiba;
