import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCruzeiro = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Cruzeiro São José dos Pinhais | Montador</title>
        <meta name="description" content="Montagem de móveis no Cruzeiro em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-cruzeiro-sao-jose" />
        <meta name="keywords" content="montagem móveis cruzeiro são josé, montador móveis cruzeiro, montar guarda-roupa são josé" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Cruzeiro" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisCruzeiro;
