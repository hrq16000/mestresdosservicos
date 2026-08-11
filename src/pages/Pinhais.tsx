import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const Pinhais = () => {
  const neighborhoods = [
    "Centro", "Estância Pinhais", "Vargem Grande", "Emiliano Perneta",
    "Weissópolis", "Maria Antonieta", "Palmital", "Vila Amélia",
    "Jardim Claudia", "Jardim Pedro Demeterco", "Jardim Karla",
    "Vila Tarumã", "Alto Tarumã", "Vila Maria Antonieta", "Sete Vilas",
    "Jardim Cláudia", "Vale das Águas", "Planta Miro", "Planta Deodoro",
    "Vila Esplanada", "Vila Dona Zulmira", "Jardim Leopoldina",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Pinhais | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Pinhais. Serviços de elétrica, hidráulica, pintura, montagem de móveis e mais. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="Pinhais" neighborhoods={neighborhoods} />
    </>
  );
};

export default Pinhais;
