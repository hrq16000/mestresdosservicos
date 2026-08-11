import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisUberaba = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Uberaba Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Uberaba em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-uberaba-curitiba" />
        <meta name="keywords" content="montagem móveis uberaba curitiba, montador móveis uberaba, montar guarda-roupa uberaba" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Uberaba" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisUberaba;
