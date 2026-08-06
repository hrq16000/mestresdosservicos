import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisIguacu = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Iguaçu Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Iguaçu em Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-iguacu-araucaria" />
        <meta name="keywords" content="montagem móveis iguaçu araucária, montador móveis iguaçu, montar guarda-roupa iguaçu" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Iguaçu" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisIguacu;
