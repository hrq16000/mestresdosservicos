import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisJardimBomPastor = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Jardim Bom Pastor Campo Largo | Montador</title>
        <meta name="description" content="Montagem de móveis no Jardim Bom Pastor em Campo Largo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-jardim-bom-pastor-campo-largo" />
        <meta name="keywords" content="montagem móveis jardim bom pastor campo largo, montador móveis jardim bom pastor, montar guarda-roupa" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Jardim Bom Pastor" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default MontagemMoveisJardimBomPastor;
