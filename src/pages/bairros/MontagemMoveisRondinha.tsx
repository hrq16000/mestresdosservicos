import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisRondinha = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Rondinha Campo Largo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Rondinha em Campo Largo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-rondinha-campo-largo" />
        <meta name="keywords" content="montagem móveis rondinha campo largo, montador móveis rondinha, montar guarda-roupa rondinha" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Rondinha" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default MontagemMoveisRondinha;
