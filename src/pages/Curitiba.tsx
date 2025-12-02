import { Helmet } from "react-helmet-async";
import LocationPageTemplate from "@/components/LocationPageTemplate";

const Curitiba = () => {
  const neighborhoods = [
    "Centro", "Batel", "Água Verde", "Portão", "Santa Felicidade", "Boa Vista",
    "Cajuru", "Boqueirão", "Xaxim", "Pinheirinho", "Sítio Cercado", "CIC",
    "Alto da Glória", "Alto da XV", "Ahú", "Bacacheri", "Bigorrilho", "Cabral",
    "Campina do Siqueira", "Campo Comprido", "Capão Raso", "Cidade Industrial",
    "Cristo Rei", "Fazendinha", "Guabirotuba", "Hugo Lange", "Jardim Botânico",
    "Jardim das Américas", "Jardim Social", "Juvevê", "Mercês", "Mossunguê",
    "Novo Mundo", "Parolin", "Pilarzinho", "Rebouças", "Santa Quitéria",
    "São Braz", "São Francisco", "Seminário", "Tatuquara", "Tingui", "Uberaba",
    "Vila Izabel", "Vista Alegre",
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Curitiba. Serviços de elétrica, hidráulica, pintura, montagem de móveis e mais. A partir de R$ 99,99. WhatsApp: (41) 9745-2053"
        />
      </Helmet>
      <LocationPageTemplate city="Curitiba" neighborhoods={neighborhoods} />
    </>
  );
};

export default Curitiba;
