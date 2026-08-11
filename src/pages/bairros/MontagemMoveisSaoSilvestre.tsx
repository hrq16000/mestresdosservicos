import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisSaoSilvestre = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis São Silvestre Campo Largo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no São Silvestre em Campo Largo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-sao-silvestre-campo-largo" />
        <meta name="keywords" content="montagem móveis são silvestre campo largo, montador móveis são silvestre, montar guarda-roupa campo largo" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="São Silvestre" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default MontagemMoveisSaoSilvestre;
