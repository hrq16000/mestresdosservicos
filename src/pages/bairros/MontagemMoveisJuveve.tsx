import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisJuveve = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Juvevê Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Juvevê em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-juveve-curitiba" />
        <meta name="keywords" content="montagem móveis juvevê curitiba, montador móveis juvevê, montar guarda-roupa juvevê" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Juvevê" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisJuveve;
