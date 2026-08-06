import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisOsasco = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Osasco Colombo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Osasco em Colombo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-osasco-colombo" />
        <meta name="keywords" content="montagem móveis osasco colombo, montador móveis osasco, montar guarda-roupa osasco" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Osasco" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default MontagemMoveisOsasco;
