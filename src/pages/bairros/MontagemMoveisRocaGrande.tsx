import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisRocaGrande = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Roça Grande Colombo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Roça Grande em Colombo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-roca-grande-colombo" />
        <meta name="keywords" content="montagem móveis roça grande colombo, montador móveis roça grande, montar guarda-roupa colombo" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Roça Grande" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default MontagemMoveisRocaGrande;
