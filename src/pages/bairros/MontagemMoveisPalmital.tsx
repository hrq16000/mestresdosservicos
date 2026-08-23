import { Helmet } from "@/lib/helmet-compat";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisPalmital = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Palmital Colombo | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Palmital em Colombo. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-palmital-colombo" />
        <meta name="keywords" content="montagem móveis palmital colombo, montador móveis palmital, montar guarda-roupa palmital" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Palmital" city="Colombo" citySlug="colombo" />
    </>
  );
};

export default MontagemMoveisPalmital;
