import { Helmet } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";

const SantaFelicidadeCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel Santa Felicidade Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel em Santa Felicidade, Curitiba. Elétrica, hidráulica, pintura, montagem. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/bairro/santa-felicidade-curitiba" />
      </Helmet>
      <NeighborhoodPageTemplate neighborhood="Santa Felicidade" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default SantaFelicidadeCuritiba;
