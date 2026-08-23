import { Helmet } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const CentroCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel no Centro de Campo Largo | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel no Centro de Campo Largo. Elétrica, hidráulica, pintura, montagem, informática. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/centro-campo-largo" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Centro" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default CentroCampoLargo;
