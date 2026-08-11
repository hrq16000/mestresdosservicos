import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCentroAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Centro Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Centro de Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-centro-araucaria" />
        <meta name="keywords" content="montagem móveis centro araucária, montador móveis araucária, montar guarda-roupa araucária" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Centro" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisCentroAraucaria;
