import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisCristoRei = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Cristo Rei Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Cristo Rei em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-cristo-rei-curitiba" />
        <meta name="keywords" content="montagem móveis cristo rei curitiba, montador móveis cristo rei, montar guarda-roupa cristo rei" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Cristo Rei" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisCristoRei;
