import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisGuaraituba = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Guaraituba Colombo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Guaraituba em Colombo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-guaraituba-colombo" />
        <meta name="keywords" content="montagem móveis guaraituba colombo, montador móveis guaraituba, montar guarda-roupa colombo" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Guaraituba" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default MontagemMoveisGuaraituba;
