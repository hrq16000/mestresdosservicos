import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";

const neighborhoods = [
  "Centro", "Batel", "Água Verde", "Portão", "Bigorrilho", "Champagnat",
  "Cabral", "Juvevê", "Alto da XV", "Cristo Rei", "Jardim Social", "Tarumã",
  "Bacacheri", "Boa Vista", "Tingui", "Atuba", "Santa Felicidade", "Cascatinha",
  "Mercês", "São Francisco", "Centro Cívico", "Alto da Glória", "Rebouças",
  "Prado Velho", "Jardim Botânico", "Hauer", "Boqueirão", "Xaxim", "Pinheirinho",
  "Capão Raso", "Novo Mundo", "Fazendinha", "Santa Quitéria", "Campo Comprido",
  "Mossunguê", "Ecoville", "Campina do Siqueira", "Vila Izabel", "Seminário",
];

const services = [
  "Montagem de guarda-roupas",
  "Montagem de camas e beliches",
  "Montagem de estantes e racks",
  "Montagem de mesas e cadeiras",
  "Montagem de cômodas",
  "Montagem de escrivaninhas",
  "Desmontagem para mudança",
  "Remontagem pós-mudança",
  "Móveis planejados",
  "Móveis modulados",
  "Montagem de berços",
  "Montagem de painéis de TV",
];

const priceTable = [
  { item: "Guarda-roupa 2 portas", price: "R$ 149,99", note: "Montagem com nivelamento e fixação" },
  { item: "Guarda-roupa 6 portas / modulado", price: "R$ 299,99", note: "Inclui espelho e gavetas internas" },
  { item: "Cama box / cama de casal", price: "R$ 129,99", note: "Montagem em até 60 min" },
  { item: "Beliche / cama infantil", price: "R$ 179,99", note: "Com verificação de segurança" },
  { item: "Rack ou estante para sala", price: "R$ 149,99" },
  { item: "Painel de TV com fixação", price: "R$ 199,99", note: "Inclui suporte e nivelamento" },
  { item: "Escrivaninha / mesa de escritório", price: "R$ 129,99" },
  { item: "Cômoda / criado-mudo", price: "R$ 99,99", note: "Diagnóstico + montagem básica" },
  { item: "Berço / trocador", price: "R$ 149,99", note: "Checagem de encaixes e travas" },
  { item: "Desmontagem para mudança (por peça)", price: "R$ 99,99", note: "Etiquetagem de parafusos incluída" },
  { item: "Móveis planejados por m²", price: "R$ 89,99/m²", note: "Cozinha, dormitório, home office" },
];

const processSteps = [
  {
    title: "Envie fotos pelo WhatsApp",
    description:
      "Fotos do móvel embalado, manual e local de instalação. É obrigatório para orçamento e agendamento.",
  },
  {
    title: "Orçamento em minutos",
    description:
      "Confirmamos valor, prazo e janela de atendimento (30 min, 2h ou 24h) por escrito no WhatsApp.",
  },
  {
    title: "Montador vai até você",
    description:
      "Profissional verificado, uniformizado, com ferramentas próprias. Atendemos todos os bairros de Curitiba.",
  },
  {
    title: "Entrega com garantia",
    description:
      "Móvel nivelado, testado e limpo. Garantia escrita conforme CDC e recibo emitido no ato.",
  },
];

const differentials = [
  {
    title: "Montador com experiência em planejados",
    description:
      "Equipe treinada para móveis planejados, modulados e importados — não apenas kits de loja.",
  },
  {
    title: "Atendimento no mesmo dia",
    description:
      "Solicitações até 14h em dias úteis costumam ser atendidas no mesmo dia em Curitiba.",
  },
  {
    title: "Preço fechado antes de começar",
    description:
      "Sem surpresa: valor confirmado por escrito no WhatsApp. Cancelamento em até 24h por R$ 99,99.",
  },
  {
    title: "Sábado, domingo e feriados",
    description:
      "Agenda estendida para mudanças e entregas — ideal para quem recebeu o móvel fora de horário comercial.",
  },
  {
    title: "Kit completo do montador",
    description:
      "Parafusadeira, nível a laser, chaves, gabaritos e material de reposição básico já inclusos.",
  },
  {
    title: "Foto do móvel pronto",
    description:
      "Registro fotográfico enviado ao cliente ao final do serviço, junto com o termo de garantia.",
  },
];

const brands = [
  "Madesa", "Móveis Belo", "Tok&Stok", "Etna", "Mobly", "Casas Bahia",
  "Magazine Luiza", "Leroy Merlin", "IKEA", "Dell Anno", "Todeschini",
  "Kappesberg", "Politorno", "Henn", "Móveis Simonetti",
];

const testimonials = [
  {
    name: "Camila R.",
    neighborhood: "Ecoville",
    rating: 5,
    text:
      "Montaram meu guarda-roupa de 6 portas em 2h. Chegaram no horário, deixaram tudo limpo e ainda ajudaram a fixar o painel da TV.",
  },
  {
    name: "Rodrigo L.",
    neighborhood: "Batel",
    rating: 5,
    text:
      "Contratei para desmontar toda a casa para mudança. Etiquetaram cada parafuso, na remontagem no apartamento novo não faltou nada.",
  },
  {
    name: "Ana P.",
    neighborhood: "Água Verde",
    rating: 5,
    text:
      "Precisei da montagem no sábado à tarde. Atenderam rapidíssimo, valor exatamente igual ao combinado por WhatsApp.",
  },
];

const extraFaqs = [
  {
    q: "Vocês montam móveis comprados na IKEA, Mobly ou Tok&Stok?",
    a: "Sim. Trabalhamos com móveis de todas as principais lojas — Madesa, Móveis Belo, Tok&Stok, Etna, Mobly, Casas Bahia, Magazine Luiza, Leroy Merlin, IKEA e planejados Dell Anno/Todeschini. Basta enviar o manual ou a foto da caixa pelo WhatsApp.",
  },
  {
    q: "Qual a diferença entre montador de móveis e marceneiro?",
    a: "O montador é especializado em montar, desmontar e remontar móveis prontos (guarda-roupas, camas, estantes, planejados). O marceneiro fabrica móveis sob medida. Para montagem, remontagem pós-mudança e ajustes em planejados, o montador é o profissional certo — e é o que oferecemos em Curitiba.",
  },
  {
    q: "Preciso comprar alguma ferramenta ou material?",
    a: "Não. O montador leva parafusadeira, nível, chaves, brocas e material básico de reposição (buchas, parafusos comuns). Se o móvel exigir peças específicas do fabricante, avisamos antes de iniciar o serviço.",
  },
  {
    q: "Quanto tempo leva para montar um guarda-roupa em Curitiba?",
    a: "Um guarda-roupa de 2 a 4 portas leva em média 1h a 1h30. Modelos de 6 portas ou modulados levam de 2h a 3h. Móveis planejados dependem do projeto — informamos o prazo exato no orçamento pelo WhatsApp.",
  },
  {
    q: "Fazem desmontagem e remontagem para mudança?",
    a: "Sim. Cobrimos toda a Curitiba e Região Metropolitana. Desmontamos, etiquetamos cada parafuso e podemos remontar no destino no mesmo dia ou em outro agendamento. Ideal para quem contratou apenas o carreto.",
  },
  {
    q: "Emitem nota fiscal e dão garantia?",
    a: "Sim. Emitimos recibo/NFS-e e todo serviço tem garantia escrita conforme o Código de Defesa do Consumidor. Serviços de montagem têm garantia mínima de 90 dias contra defeitos de execução.",
  },
];

const MontagemMoveisCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Curitiba | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas. Atendemos todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/montagem-moveis-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Curitiba"
        citySlug="curitiba"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas, móveis planejados. Atendemos todos os bairros."
        services={services}
        neighborhoods={neighborhoods}
        priceTable={priceTable}
        processSteps={processSteps}
        brands={brands}
        differentials={differentials}
        testimonials={testimonials}
        extraFaqs={extraFaqs}
      />
    </>
  );
};

export default MontagemMoveisCuritiba;
