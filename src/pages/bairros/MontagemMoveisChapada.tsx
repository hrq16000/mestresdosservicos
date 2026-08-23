import { Helmet } from "@/lib/helmet-compat";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisChapada = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Chapada Araucária | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis na Chapada em Araucária. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-chapada-araucaria" />
        <meta name="keywords" content="montagem móveis chapada araucária, montador móveis chapada, montar guarda-roupa chapada" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Chapada" city="Araucária" citySlug="araucaria" />
    </>
  );
};

export default MontagemMoveisChapada;
