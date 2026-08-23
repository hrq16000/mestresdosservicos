import { Helmet } from "@/lib/helmet-compat";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisBoqueiraoSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Boqueirão São José dos Pinhais | Montador</title>
        <meta name="description" content="Montagem de móveis no Boqueirão em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-boqueirao-sao-jose" />
        <meta name="keywords" content="montagem móveis boqueirão são josé, montador móveis boqueirão, montar guarda-roupa são josé" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Boqueirão" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisBoqueiraoSaoJose;
