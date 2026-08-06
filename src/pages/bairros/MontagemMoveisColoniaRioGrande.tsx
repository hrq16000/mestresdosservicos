import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisColoniaRioGrande = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Colônia Rio Grande | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Colônia Rio Grande em São José dos Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-colonia-rio-grande-sao-jose" />
        <meta name="keywords" content="montagem móveis colônia rio grande, montador móveis são josé, montar guarda-roupa colônia" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Colônia Rio Grande" city="São José dos Pinhais" citySlug="sao-jose-dos-pinhais" />
    </>
  );
};

export default MontagemMoveisColoniaRioGrande;
