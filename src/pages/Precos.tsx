import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Check, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubFAQSection from "@/components/HubFAQSection";
import { HUB_FAQS } from "@/data/hubFaqs";
import FacilitiesNav from "@/components/FacilitiesNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceSection from "@/components/PriceSection";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Card, CardContent } from "@/components/ui/card";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import QuickPriceEstimator from "@/components/QuickPriceEstimator";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import InternalLinkHub from "@/components/InternalLinkHub";
import ContextualServiceLinks from "@/components/ContextualServiceLinks";

const TOC = [
  { id: "estimativa-rapida", label: "Estimativa rápida em 3 perguntas" },
  { id: "modalidades", label: "Modalidades e valores" },
  { id: "condicoes", label: "Condições e políticas" },
  { id: "tabela-servicos", label: "Preços por serviço" },
  { id: "perguntas-frequentes", label: "Perguntas frequentes sobre preços" },
];

const SITE = "https://www.mestredosservicos.com.br";

const FAQ = [
  {
    q: "A estimativa em 3 perguntas já é o valor final?",
    a: "Não. É uma faixa de referência com base na modalidade e no escopo informados. O valor final é confirmado após a triagem com fotos ou vídeo e depende do diagnóstico, sempre com aprovação prévia antes de qualquer execução.",
  },
  {
    q: "Como funciona o valor a partir de R$ 99,99?",
    a: "Esse é o valor de referência da janela de Serviço Rápido, de até 20 minutos, com diagnóstico inicial incluso. Serviços que exigem mais tempo entram na modalidade estendida, com orçamento por escrito antes de começar.",
  },
  {
    q: "Peças e materiais estão inclusos?",
    a: "Não. Peças, materiais e eventuais taxas de deslocamento são cotados à parte e informados antes da aprovação, conforme o Código de Defesa do Consumidor.",
  },
  {
    q: "Em quanto tempo consigo o atendimento?",
    a: "A janela é definida na triagem, conforme a agenda do dia, o bairro e a disponibilidade de peças. Casos urgentes são avaliados por prioridade — não trabalhamos com promessa de horário antes da confirmação.",
  },
  {
    q: "Vocês atendem meu bairro?",
    a: "Atendemos Curitiba e região metropolitana. A lista de bairros e cidades confirmadas está na página de áreas atendidas.",
  },
  {
    q: "Como é a garantia?",
    a: "O serviço executado tem garantia de mão de obra; peças seguem a garantia do fabricante. As condições completas estão na página de garantias.",
  },
];

const RELATED_LINKS = [
  {
    to: "/tabela-de-precos",
    anchor: "Tabela de preços completa por serviço",
    hint: "Referências item a item, atualizadas pelo painel.",
  },
  {
    to: "/como-funciona",
    anchor: "Como funciona o atendimento passo a passo",
    hint: "Do WhatsApp à triagem, diagnóstico e execução.",
  },
  {
    to: "/modelos-whatsapp",
    anchor: "Mensagens prontas para pedir orçamento",
    hint: "Copie o modelo do seu serviço e agilize a triagem.",
  },
  {
    to: "/areas-atendidas",
    anchor: "Bairros e cidades atendidas",
    hint: "Confirme a cobertura antes de agendar.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Preços", item: `${SITE}/precos` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const tiers = [
  {
    name: "Serviço Rápido",
    price: "R$ 99,99",
    window: "até 20 minutos",
    desc: "Ideal para pequenos reparos, ajustes e instalações simples já com diagnóstico inicial incluso.",
    features: [
      "Diagnóstico inicial incluso",
      "Profissional qualificado",
      "Ferramentas básicas inclusas",
      "Garantia no serviço executado",
    ],
  },
  {
    name: "Serviço Estendido",
    price: "Avaliação técnica",
    window: "acima de 20 minutos",
    desc: "Para serviços mais demorados, projetos ou reparos técnicos. Orçamento transparente antes de iniciar.",
    features: [
      "Orçamento detalhado por escrito",
      "Aprovação prévia obrigatória",
      "Materiais cotados separadamente",
      "Garantia conforme escopo",
    ],
    highlight: true,
  },
  {
    name: "Assistência Premium",
    price: "Sob diagnóstico",
    window: "Apple, GPU e placas",
    desc: "Reparos avançados em eletrônicos como MacBook, iPhone, GPU e placas-mãe com técnicos especializados.",
    features: [
      "Diagnóstico técnico avançado",
      "Microsoldagem quando necessário",
      "Peças com procedência",
      "Garantia em peça e mão de obra",
    ],
  },
];

const Precos = () => {
  return (
    <>
      <Helmet>
        <title>Tabela de Preços a partir de R$ 99,99 | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Tabela de preços de serviços em Curitiba e região: a partir de R$ 99,99 para janelas de até 20 minutos. Orçamento transparente pelo WhatsApp."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/precos" />
        <meta property="og:title" content="Tabela de Preços | Mestre dos Serviços" />
        <meta
          property="og:description"
          content="Serviços a partir de R$ 99,99 com até 20 minutos. Orçamento sem compromisso pelo WhatsApp."
        />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/precos" />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="container py-10 md:py-16">
            <PageBreadcrumbs
              className="mb-4"
              items={[{ name: "Início", href: "/" }, { name: "Preços" }]}
            />
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-sm font-semibold text-primary mb-4">
                <Clock className="h-4 w-4" /> Atendimento rápido em Curitiba e região
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
                Tabela de preços a partir de <span className="text-primary">R$ 99,99</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Janelas de até 20 minutos para pequenos reparos. Para serviços maiores,
                orçamento sob medida com aprovação prévia. Tudo em conformidade com o CDC.
              </p>
              <div className="mt-6 flex justify-center">
                <WhatsAppCTAButton
                  placement="hero"
                  size="xl"
                  label="Descrever meu atendimento"
                  defaultService="orcamento-precos"
                  equipmentType="geral"
                />
              </div>
            </div>

            <div className="max-w-3xl mx-auto mt-8 space-y-4">
              <TrustStrip />
              <PageTableOfContents items={TOC} />
              <QuickPriceEstimator />
            </div>

            <h2 id="modalidades" className="sr-only scroll-mt-24">
              Modalidades e valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
              {tiers.map((t) => (
                <Card
                  key={t.name}
                  className={
                    t.highlight
                      ? "border-primary shadow-lg ring-1 ring-primary/30"
                      : ""
                  }
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <h3 className="font-display text-xl font-bold mb-1">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{t.window}</p>
                    <p className="font-display text-3xl font-bold text-primary mb-3">
                      {t.price}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">{t.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <WhatsAppCTAButton
                        defaultService="orcamento-precos"
                        equipmentType="geral"
                        placement="mid"
                        variant={t.highlight ? "whatsapp" : "outline"}
                        label="Pedir orçamento"
                        className="w-full gap-2"
                        fullWidth
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div id="condicoes" className="scroll-mt-24 mt-10 max-w-3xl mx-auto bg-muted/40 rounded-lg p-5 text-sm text-muted-foreground space-y-2">
              <h2 className="font-display text-lg font-bold text-foreground">
                Condições e políticas
              </h2>
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>
                  Todos os atendimentos seguem o{" "}
                  <Link to="/termos-orcamento-pre-aprovado" className="underline">
                    orçamento pré-aprovado
                  </Link>{" "}
                  e o Código de Defesa do Consumidor.
                </span>
              </p>
              <p>
                * Taxa de deslocamento pode variar conforme a região. Materiais e peças
                não estão inclusos no valor mínimo. Coleta e entrega para TV, som e
                placas pode ser cotada separadamente.
              </p>
            </div>
          </section>

          <div id="tabela-servicos" className="scroll-mt-24">
            <PriceSection />
          </div>

          <section id="perguntas-frequentes" className="scroll-mt-24 container py-10 md:py-14">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">
                Perguntas frequentes sobre preços e prazos
              </h2>
              <dl className="space-y-4">
                {FAQ.map((f) => (
                  <div key={f.q} className="rounded-lg border border-border/60 p-4">
                    <dt className="font-semibold">{f.q}</dt>
                    <dd className="text-sm text-muted-foreground mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <ContextualServiceLinks title="Continue pelo seu cenário" links={RELATED_LINKS} />
          <InternalLinkHub title="Páginas úteis antes de decidir" exclude={["/precos", "/tabela-de-precos", "/areas-atendidas"]} />
                <HubFAQSection faqs={HUB_FAQS.precos} subtitle="Como funciona a tabela de preços e o que altera o valor final." />
</main>
        <FacilitiesNav currentPath="/precos" />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Precos;