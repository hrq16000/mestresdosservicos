import { Helmet } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const CentroPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro de Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de Pinhais. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-pinhais" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="Pinhais" citySlug="pinhais" />
    </>
  );
};

export default CentroPinhais;
