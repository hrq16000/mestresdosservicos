import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisFerraria = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Ferraria Campo Largo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Ferraria em Campo Largo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-ferraria-campo-largo" />
        <meta name="keywords" content="montagem móveis ferraria campo largo, montador móveis ferraria, montar guarda-roupa ferraria" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Ferraria" city="Campo Largo" citySlug="campo-largo" />
    </>
  );
};

export default MontagemMoveisFerraria;
