import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisIPE = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Ipê São José dos Pinhais | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Ipê em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-ipe-sao-jose" />
        <meta name="keywords" content="montagem móveis ipê são josé, montador móveis ipê, montar guarda-roupa são josé" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Ipê" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisIPE;
