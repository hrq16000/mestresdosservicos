import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCachoeira = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Cachoeira Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Cachoeira em Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-cachoeira-araucaria" />
        <meta name="keywords" content="montagem móveis cachoeira araucária, montador móveis cachoeira, montar guarda-roupa araucária" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Cachoeira" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisCachoeira;
