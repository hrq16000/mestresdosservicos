import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisPedroMoro = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Pedro Moro São José dos Pinhais | Montador</title>
        <meta name="description" content="Montagem de móveis no Pedro Moro em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-pedro-moro-sao-jose" />
        <meta name="keywords" content="montagem móveis pedro moro são josé, montador móveis pedro moro, montar guarda-roupa são josé" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Pedro Moro" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisPedroMoro;
