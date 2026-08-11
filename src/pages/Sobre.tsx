import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Building2, ShieldCheck, Users, FileText, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/sobre";
const WA =
  "https://wa.me/5541997452053?text=" +
  encodeURIComponent("Olá! Vim pela página Sobre e quero falar com a equipe.");

const blocos = [
  {
    icon: Building2,
    t: "Quem somos",
    d: "Mestre dos Serviços é uma operação de assistência técnica e manutenção predial sediada em Curitiba (PR), atuando na capital e na Região Metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Atendemos clientes residenciais e contratos B2B (condomínios, imobiliárias e facilities).",
  },
  {
    icon: Users,
    t: "Quem escreve e revisa o conteúdo",
    d: "Os conteúdos técnicos do site são escritos pela equipe operacional (técnicos de eletrônica, elétrica, hidráulica e TI que executam os atendimentos) e revisados pela coordenação antes da publicação. Fotos de bancada e de obra são registros dos próprios atendimentos, sem imagens geradas por inteligência artificial.",
  },
  {
    icon: ShieldCheck,
    t: "Como trabalhamos",
    d: "Todo chamado exige fotos ou vídeos do equipamento/ambiente para triagem. O orçamento é apresentado antes da execução, com valor inicial, tempo estimado, o que está incluso e o que não está. Serviços rápidos partem de R$ 99,99 por 30 minutos; pintura a partir de R$ 19,99/m².",
  },
  {
    icon: FileText,
    t: "Transparência editorial e comercial",
    d: "Não publicamos avaliações fictícias: depoimentos só entram no ar com autorização expressa do cliente. Conteúdos patrocinados ou espaços publicitários, quando existirem, são identificados como publicidade e ficam separados do conteúdo editorial.",
  },
];

const faqs = [
  {
    q: "Onde vocês atendem presencialmente?",
    a: "Curitiba e Região Metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Em outras cidades encaminhamos para parceiro local credenciado, informando isso antes do agendamento.",
  },
  {
    q: "Como falo com a empresa?",
    a: "O canal principal é o WhatsApp (41) 9 9745-2053, das 8h às 20h. Também é possível usar o formulário da página de Contato. Respondemos solicitações de dados pessoais (LGPD) em até 15 dias.",
  },
  {
    q: "O conteúdo do site é publicidade?",
    a: "O conteúdo técnico é editorial e produzido pela nossa equipe. Quando houver publicidade de terceiros ou conteúdo patrocinado, ele é identificado como tal na própria página, conforme nossa Política de Cookies e Anúncios.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${CANONICAL}#aboutpage`,
      url: CANONICAL,
      name: "Sobre a Mestre dos Serviços",
      description:
        "Quem somos, onde atuamos, quem produz o conteúdo do site e como garantimos transparência editorial e comercial.",
      publisher: { "@id": "https://www.mestredosservicos.com.br/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Sobre nós", item: CANONICAL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const Sobre = () => (
  <>
    <Helmet>
      <title>Sobre nós | Mestre dos Serviços — Curitiba e Região</title>
      <meta
        name="description"
        content="Conheça a Mestre dos Serviços: equipe técnica de Curitiba e Região Metropolitana, área de atuação, padrão editorial do conteúdo e regras de transparência comercial."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Sobre nós | Mestre dos Serviços" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-14">
          <div className="container max-w-4xl text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Sobre a Mestre dos Serviços
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Assistência técnica e manutenção predial em Curitiba e Região Metropolitana — com equipe própria,
              orçamento apresentado antes da execução e conteúdo técnico escrito por quem executa o serviço.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl grid md:grid-cols-2 gap-4">
            {blocos.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-xl border bg-card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-secondary" />
                  <h2 className="font-semibold">{t}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold">Identificação e contato</h2>
            </div>
            <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground space-y-2">
              <p><strong className="text-foreground">Nome:</strong> Mestre dos Serviços</p>
              <p><strong className="text-foreground">Base de operação:</strong> Curitiba — Paraná — Brasil</p>
              <p><strong className="text-foreground">Atendimento:</strong> WhatsApp (41) 9 9745-2053 — todos os dias, 8h às 20h</p>
              <p>
                <strong className="text-foreground">Canais:</strong>{" "}
                <Link to="/contato" className="underline">Página de contato</Link>
                {" · "}
                <Link to="/politica-de-privacidade" className="underline">Privacidade e LGPD</Link>
                {" · "}
                <Link to="/politica-de-cookies-e-anuncios" className="underline">Cookies e anúncios</Link>
                {" · "}
                <Link to="/termos-de-uso" className="underline">Termos de Uso</Link>
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Perguntas frequentes</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="whatsapp" size="lg">
                <a href={WA} target="_blank" rel="noopener">
                  <MessageCircle className="h-4 w-4 mr-2" /> Falar com a equipe no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default Sobre;