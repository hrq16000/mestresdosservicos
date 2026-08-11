import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCentroCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Centro Campo Largo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Centro de Campo Largo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-centro-campo-largo" />
        <meta name="keywords" content="montagem móveis centro campo largo, montador móveis campo largo, montar guarda-roupa campo largo" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Centro" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default MontagemMoveisCentroCampoLargo;
