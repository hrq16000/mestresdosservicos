import { Helmet } from "@/lib/helmet-compat";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisThomazCoelho = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Thomaz Coelho Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Thomaz Coelho em Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-thomaz-coelho-araucaria" />
        <meta name="keywords" content="montagem móveis thomaz coelho araucária, montador móveis thomaz coelho, montar guarda-roupa araucária" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Thomaz Coelho" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisThomazCoelho;
