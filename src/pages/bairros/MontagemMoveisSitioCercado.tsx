import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisSitioCercado = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Sítio Cercado Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Sítio Cercado em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-sitio-cercado-curitiba" />
        <meta name="keywords" content="montagem móveis sítio cercado, montador móveis sítio cercado, montar guarda-roupa curitiba" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Sítio Cercado" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisSitioCercado;
