import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisVilaTaruma = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Vila Tarumã Pinhais | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Vila Tarumã em Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-vila-taruma-pinhais" />
        <meta name="keywords" content="montagem móveis vila tarumã pinhais, montador móveis vila tarumã, montar guarda-roupa pinhais" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Vila Tarumã" city="Pinhais" citySlug="pinhais" />
    </>
  );
};

export default MontagemMoveisVilaTaruma;
