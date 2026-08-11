import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisBigorrilho = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Bigorrilho Curitiba | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Bigorrilho em Curitiba. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-bigorrilho-curitiba" />
        <meta name="keywords" content="montagem móveis bigorrilho curitiba, montador móveis bigorrilho, montar guarda-roupa bigorrilho" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Bigorrilho" city="Curitiba" citySlug="curitiba" />
    </>
  );
};

export default MontagemMoveisBigorrilho;
