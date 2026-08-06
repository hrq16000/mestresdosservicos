import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCabral = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Cabral Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Cabral em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-cabral-curitiba" />
        <meta name="keywords" content="montagem móveis cabral curitiba, montador móveis cabral, montar guarda-roupa cabral" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Cabral" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisCabral;
