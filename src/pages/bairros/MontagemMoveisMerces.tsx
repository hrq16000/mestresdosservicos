import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisMerces = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Mercês Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis nas Mercês em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-merces-curitiba" />
        <meta name="keywords" content="montagem móveis mercês curitiba, montador móveis mercês, montar guarda-roupa mercês" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Mercês" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisMerces;
