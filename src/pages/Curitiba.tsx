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
        <title>Mestre dos Serviços em Curitiba | Eletricista, Encanador, Pintor, CFTV e Marido de Aluguel</title>
        <meta
          name="description"
          content="Eletricista, encanador, pintor, instalação de CFTV/alarmes, marido de aluguel e montagem de móveis em Curitiba e todos os bairros. Profissionais qualificados, atendimento desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="serviços curitiba, eletricista curitiba, encanador curitiba, pintor curitiba, cftv curitiba, marido de aluguel curitiba, montagem de móveis curitiba" />
      </Helmet>
      <LocationPageTemplate city="Curitiba" neighborhoods={neighborhoods} />
    </>
  );
};

export default Curitiba;
