import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const SaoJoseDosPinhais = () => {
  const neighborhoods = [
    "Centro", "Afonso Pena", "Aristocrata", "Boneca do Iguaçu", "Pedro Moro",
    "Cidade Jardim", "Cruzeiro", "Colônia Rio Grande", "Dom Rodrigo",
    "Guatupê", "Ipê", "Itália", "Jardim Américas", "Ouro Fino", "Quissisana",
    "Rio Pequeno", "Roseira de São Sebastião", "São Cristóvão", "São Domingos",
    "São Marcos", "São Pedro", "Vila Mariana", "Academia", "Aeroporto",
    "Águas Belas", "Barro Preto", "Borda do Campo", "Campo Largo da Roseira",
    "Costeira", "Cristal", "Del Rey", "Independência", "Jurema", "Miringuava",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em São José dos Pinhais | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em São José dos Pinhais. Serviços de elétrica, hidráulica, pintura, montagem de móveis. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="São José dos Pinhais" neighborhoods={neighborhoods} />
    </>
  );
};

export default SaoJoseDosPinhais;
