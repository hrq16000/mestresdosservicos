import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCIC = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis CIC Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Cidade Industrial de Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-cic-curitiba" />
        <meta name="keywords" content="montagem móveis cic curitiba, montador móveis cidade industrial, montar guarda-roupa cic" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="CIC" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisCIC;
