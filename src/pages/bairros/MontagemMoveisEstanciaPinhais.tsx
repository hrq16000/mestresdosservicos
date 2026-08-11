import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisEstanciaPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Estância Pinhais | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Estância Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-estancia-pinhais" />
        <meta name="keywords" content="montagem móveis estância pinhais, montador móveis estância, montar guarda-roupa estância pinhais" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Estância Pinhais" city="Pinhais" citySlug="pinhais" />
    </>
  );
};

export default MontagemMoveisEstanciaPinhais;
