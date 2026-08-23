import { Helmet } from "@/lib/helmet-compat";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const Piraquara = () => {
  const neighborhoods = [
    "Centro", "Vila Macedo", "Planta Araçatuba", "Jardim Esmeralda",
    "Vila Fuck", "Guarituba", "Planta Deodoro", "Jardim Primavera",
    "Vila Franca", "São Cristóvão", "Recanto Bom Jesus", "Jardim Bandeirantes",
    "Borda do Campo", "Roça Velha", "Planta Suburbana", "Vila Rosa",
    "Jardim Iguaçu", "Vila Juliana", "Jardim Liane", "Jardim Esperança",
    "Capoeira dos Dinos", "Vila Marumbi",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Piraquara | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Piraquara. Elétrica, hidráulica, pintura, montagem de móveis, TI e CFTV. Atendimento rápido em todos os bairros. A partir de R$ 99,99."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/piraquara" />
      </Helmet>
      <LocationPageTemplate city="Piraquara" neighborhoods={neighborhoods} />
    </>
  );
};

export default Piraquara;