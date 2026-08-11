import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisJardimBotanico = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Jardim Botânico Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Jardim Botânico em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-jardim-botanico-curitiba" />
        <meta name="keywords" content="montagem móveis jardim botânico curitiba, montador móveis jardim botânico, montar guarda-roupa" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Jardim Botânico" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisJardimBotanico;
