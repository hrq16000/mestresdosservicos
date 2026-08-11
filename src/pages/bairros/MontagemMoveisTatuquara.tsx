import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisTatuquara = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Tatuquara Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Tatuquara em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-tatuquara-curitiba" />
        <meta name="keywords" content="montagem móveis tatuquara, montador móveis tatuquara, montar guarda-roupa tatuquara" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Tatuquara" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisTatuquara;
