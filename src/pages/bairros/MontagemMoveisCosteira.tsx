import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCosteira = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Costeira Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Costeira em Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-costeira-araucaria" />
        <meta name="keywords" content="montagem móveis costeira araucária, montador móveis costeira, montar guarda-roupa costeira" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Costeira" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisCosteira;
