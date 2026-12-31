import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  Building2,
  ShieldCheck,
  MapPin,
  Wallet,
  FileText,
  Wrench,
  Hammer,
  Users,
  CheckCircle2,
  Clock,
  Star,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubQuoteForm from "@/components/HubQuoteForm";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";

const URL = "https://www.mestredosservicos.com.br/hub-prestadores";

const PILARES = [
  {
    icon: ShieldCheck,
    title: "Todo tipo de serviço",
    desc: "Reparo rápido, manutenção, reformas, obras, projetos comerciais e industriais — do simples ao complexo.",
  },
  {
    icon: MapPin,
    title: "Todo o Brasil",
    desc: "Capitais, regiões metropolitanas e cidades do interior, via rede de prestadores parceiros credenciados.",
  },
  {
    icon: FileText,
    title: "Pessoa física ou empresa — com ou sem NF",
    desc: "Atendemos pessoa física, comércios, condomínios e empresas. Nota fiscal sob demanda conforme o parceiro.",
  },
  {
    icon: Wallet,
    title: "À vista ou faturado",
    desc: "Pix, cartão, boleto e faturamento corporativo (mediante análise). Combine com o prestador no orçamento.",
  },
];

const SEGMENTOS = [
  { icon: Wrench, title: "Residencial", desc: "Casas e apartamentos: reparos, manutenções e pequenas reformas." },
  { icon: Building2, title: "Comercial e condomínios", desc: "Lojas, escritórios, salões e áreas comuns de condomínios." },
  { icon: Hammer, title: "Obras e empreitada", desc: "Pedreiros, mestres de obras, equipes para reforma completa ou construção." },
  { icon: Users, title: "Corporativo / Industrial", desc: "Manutenção predial, projetos elétricos, hidráulicos e CFTV em escala." },
];

const DEPOIMENTOS = [
  {
    nome: "Carla M.",
    cidade: "São Paulo / SP",
    nota: 5,
    texto:
      "Precisava de um eletricista urgente em SP e em poucas horas o parceiro chegou com NF. Recomendo demais.",
  },
  {
    nome: "Rodrigo A.",
    cidade: "Belo Horizonte / MG",
    nota: 5,
    texto:
      "Fizemos uma reforma do banheiro pelo Hub. Mestre de obras apresentou orçamento detalhado e cumpriu o prazo.",
  },
  {
    nome: "Bruna T.",
    cidade: "Recife / PE",
    nota: 5,
    texto:
      "Atendimento corporativo para condomínio: faturado em boleto, com NF e equipe credenciada. Excelente.",
  },
];

const FAQ = [
  {
    q: "Em quais cidades vocês atendem?",
    a: "Atendimento próprio em Curitiba e Região Metropolitana. Nas demais cidades do Brasil — capitais, RMs e interior — o serviço é executado por prestadores parceiros credenciados.",
  },
  {
    q: "Vocês emitem nota fiscal?",
    a: "Sim, sob demanda. A emissão de NF e o regime tributário variam conforme o prestador parceiro e o porte do serviço. Você indica no formulário se precisa de NF e isso entra na cotação.",
  },
  {
    q: "Aceitam faturamento corporativo?",
    a: "Sim. Atendemos pessoa física e empresas. Pagamento à vista (Pix, cartão, boleto) ou faturado para empresas e condomínios mediante análise.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "Você envia a solicitação pelo formulário/WhatsApp. Um parceiro credenciado retorna com orçamento pré-aprovado por escrito antes de qualquer execução. Sem surpresas.",
  },
  {
    q: "Que tipos de serviço vocês cobrem?",
    a: "Do reparo rápido (elétrica, hidráulica, marido de aluguel, montagem) à obra completa (pedreiro, drywall, telhado, pintura), passando por TI/CFTV, assistência técnica e projetos comerciais/industriais.",
  },
];

const HubPrestadores = () => {
  const title = "Hub Nacional de Prestadores | Serviços em todo o Brasil — Mestre dos Serviços";
  const description =
    "Hub de prestadores credenciados para todo tipo de serviço, em todas as cidades do Brasil. Pessoa física ou empresa, com ou sem NF, à vista ou faturado. Orçamento pré-aprovado por WhatsApp.";

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Mestre dos Serviços — Hub Nacional de Prestadores",
      url: URL,
      logo: "https://www.mestredosservicos.com.br/logo.jpg",
      description,
      telephone: "+5541997452053",
      areaServed: { "@type": "Country", name: "Brasil" },
      sameAs: ["https://www.mestredosservicos.com.br"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+5541997452053",
          contactType: "customer service",
          areaServed: "BR",
          availableLanguage: ["Portuguese"],
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Hub Nacional de Prestadores",
      serviceType: [
        "Elétrica",
        "Hidráulica",
        "Pintura",
        "Marido de Aluguel",
        "Montagem de Móveis",
        "Informática",
        "CFTV",
        "Assistência Técnica",
        "Reformas",
        "Empreitada",
        "Projetos comerciais e industriais",
      ],
      provider: {
        "@type": "Organization",
        name: "Mestre dos Serviços",
        url: "https://www.mestredosservicos.com.br",
        telephone: "+5541997452053",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BRL",
        lowPrice: "99.99",
        description:
          "A partir de R$ 99,99 por até 20 minutos. Atendimento via prestadores parceiros credenciados; valor final depende de serviço, deslocamento, cidade, prestador e atividade.",
      },
      disambiguatingDescription:
        "Atendimento via prestadores parceiros credenciados em todo o Brasil. Atendemos pessoa física e empresas, com ou sem nota fiscal, à vista ou faturado.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Hub Nacional", item: URL },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-12 md:py-20">
            <div className="container max-w-5xl">
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                <Building2 className="h-3.5 w-3.5" /> Hub Nacional de Prestadores
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-4 leading-tight">
                Todo tipo de serviço, em <span className="text-secondary">todo o Brasil</span>
              </h1>
              <p className="text-base md:text-lg opacity-90 max-w-3xl">
                Do reparo rápido ao projeto completo: técnicos, eletricistas, encanadores, pintores,
                montadores, empreiteiros, mestres de obras e equipes credenciadas em <strong>todas as cidades</strong>.
                Atendimento para pessoa física e empresas — com ou sem NF, à vista ou faturado.
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                <span className="inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm">
                  <Clock className="h-4 w-4" /> A partir de R$ 99,99 — até 20 min
                </span>
                <span className="inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm">
                  <ShieldCheck className="h-4 w-4" /> Garantia 90 dias (CDC)
                </span>
                <span className="inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm">
                  <FileText className="h-4 w-4" /> NF sob demanda
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <WhatsAppCTAButton
                  defaultService="Outro"
                  size="lg"
                  label="Falar agora no WhatsApp"
                />
                <a href="#solicitar" className="inline-flex items-center gap-2 bg-background text-primary font-semibold rounded-xl px-5 py-3 hover:bg-background/90 transition">
                  Preencher orçamento detalhado
                </a>
              </div>
            </div>
          </section>

          {/* Pilares */}
          <section className="py-12 md:py-16">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Por que o Hub Nacional?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PILARES.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="rounded-xl border border-border bg-card p-5">
                      <Icon className="h-6 w-6 text-primary mb-3" />
                      <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                      <p className="text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Segmentos */}
          <section className="py-12 md:py-16 bg-muted/40">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Atendemos do simples à obra completa
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SEGMENTOS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.title} className="rounded-xl bg-card border border-border p-5">
                      <Icon className="h-6 w-6 text-primary mb-3" />
                      <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
              <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto text-sm text-foreground">
                {[
                  "Elétrica, hidráulica, pintura, gesso, drywall, telhado",
                  "Reformas, empreitada e mestre de obras",
                  "TI, redes, CFTV e infra estrutura",
                  "Assistência técnica de eletrodomésticos",
                  "Reparo MacBook, iPhone e placas de vídeo",
                  "Montagem de móveis e marido de aluguel",
                ].map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 shrink-0" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Form */}
          <section id="solicitar" className="py-12 md:py-16 scroll-mt-24">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
                Solicite um orçamento
              </h2>
              <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                Preenchendo o formulário, sua mensagem chega ao WhatsApp já formatada com serviço,
                cidade, dados de cadastro, NF e forma de pagamento.
              </p>
              <HubQuoteForm />
            </div>
          </section>

          {/* Depoimentos */}
          <section className="py-12 md:py-16 bg-muted/40">
            <div className="container max-w-5xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Quem usou o Hub recomenda
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DEPOIMENTOS.map((d) => (
                  <div key={d.nome} className="rounded-xl bg-card border border-border p-5">
                    <div className="flex items-center gap-1 text-amber-500 mb-2">
                      {Array.from({ length: d.nota }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-foreground/90 mb-3">"{d.texto}"</p>
                    <p className="text-xs text-muted-foreground font-medium">{d.nome} — {d.cidade}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-12 md:py-16">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Perguntas frequentes
              </h2>
              <div className="space-y-3">
                {FAQ.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-border bg-card p-4">
                    <summary className="cursor-pointer font-semibold text-foreground flex justify-between items-center">
                      {f.q}
                      <span className="text-primary group-open:rotate-180 transition-transform">▾</span>
                    </summary>
                    <p className="text-sm text-muted-foreground mt-2">{f.a}</p>
                  </details>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-6">
                * Valores, prazos, emissão de NF e condições de pagamento variam conforme escopo,
                deslocamento, cidade e prestador parceiro. Confirmação no orçamento pré-aprovado.
                Veja os <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos</Link>.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HubPrestadores;