import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisAltoMaracana = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Alto Maracanã Colombo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Alto Maracanã em Colombo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-alto-maracana-colombo" />
        <meta name="keywords" content="montagem móveis alto maracanã colombo, montador móveis alto maracanã, montar guarda-roupa colombo" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Alto Maracanã" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default MontagemMoveisAltoMaracana;
