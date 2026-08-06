import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisEmilianoPerneta = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Emiliano Perneta Pinhais | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Emiliano Perneta em Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-emiliano-perneta-pinhais" />
        <meta name="keywords" content="montagem móveis emiliano perneta pinhais, montador móveis emiliano perneta, montar guarda-roupa pinhais" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Emiliano Perneta" city="Pinhais" citySlug="pinhais" />
    </>
  );
};

export default MontagemMoveisEmilianoPerneta;
