import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const Colombo = () => {
  const neighborhoods = [
    "Centro", "Maracanã", "Roça Grande", "Atuba", "Santa Terezinha",
    "Alto Maracanã", "Osasco", "Guaraituba", "Campo Pequeno", "Mauá",
    "São Dimas", "Jardim das Graças", "Jardim Monza", "Jardim Guaraituba",
    "Jardim Cristina", "Jardim Adriana", "Jardim São Gabriel", "Vila Zumbi",
    "Vila Liberdade", "Palmital", "Arruda", "Colônia Faria", "Embu",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Colombo | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Colombo. Serviços de elétrica, hidráulica, pintura, montagem de móveis e mais. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="Colombo" neighborhoods={neighborhoods} />
    </>
  );
};

export default Colombo;
