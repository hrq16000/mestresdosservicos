import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisAristocrata = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Aristocrata São José dos Pinhais | Montador</title>
        <meta name="description" content="Montagem de móveis no Aristocrata em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-aristocrata-sao-jose" />
        <meta name="keywords" content="montagem móveis aristocrata são josé, montador móveis aristocrata, montar guarda-roupa" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Aristocrata" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisAristocrata;
