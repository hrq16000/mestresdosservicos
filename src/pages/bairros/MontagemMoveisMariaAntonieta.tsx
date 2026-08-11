import { Helmet } from "react-helmet-async";
import FurnitureAssemblyPageTemplate from "@/components/FurnitureAssemblyPageTemplate";

const MontagemMoveisMariaAntonieta = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Maria Antonieta Pinhais | Montador Profissional</title>
        <meta name="description" content="Montagem de móveis no Maria Antonieta em Pinhais. Montador profissional para guarda-roupas, cozinhas, escritórios. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-maria-antonieta-pinhais" />
        <meta name="keywords" content="montagem móveis maria antonieta pinhais, montador móveis maria antonieta, montar guarda-roupa pinhais" />
      </Helmet>
      <FurnitureAssemblyPageTemplate neighborhood="Maria Antonieta" city="Pinhais" citySlug="pinhais" />
    </>
  );
};

export default MontagemMoveisMariaAntonieta;
