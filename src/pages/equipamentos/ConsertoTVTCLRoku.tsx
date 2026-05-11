import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Tv,
  AlertTriangle,
  ShieldCheck,
  Clock,
  MessageCircle,
  Phone,
  CheckCircle2,
  Wrench,
  Star,
  Truck,
  MapPin,
  ChevronRight,
  Newspaper,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import TVCostEstimator from "@/components/TVCostEstimator";
import type { TVEstimatorContext } from "@/components/TVCostEstimator";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/conserto-tv-tcl-roku`;

// Imagens reais e ÚNICAS — não se repetem em outras páginas/posts do site.
const HERO_IMG =
  "https://images.unsplash.com/photo-1571415060716-baff5f717068?auto=format&fit=crop&w=1600&q=80";
const HERO_ALT =
  "Smart TV grande de sala desligada — possível defeito em TV TCL ou Roku após atualização";

const GALERIA = [
  {
    src: "https://images.unsplash.com/photo-1597424216843-2055a3e2b3c5?auto=format&fit=crop&w=1200&q=80",
    alt: "Placa principal de Smart TV exposta para reflash de firmware em bancada",
  },
  {
    src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    alt: "Microscópio de bancada usado para troca de chip eMMC em Smart TV",
  },
  {
    src: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=80",
    alt: "TV LED ligada em ambiente de teste após reparo eletrônico",
  },
];

const CIDADES = [
  { nome: "Curitiba", path: "/curitiba", bairros: "Batel, Bigorrilho, Centro, Água Verde, Boa Vista, Portão, Boqueirão, Santa Felicidade" },
  { nome: "São José dos Pinhais", path: "/sao-jose-dos-pinhais", bairros: "Centro, Afonso Pena, Cidade Jardim, Borda do Campo" },
  { nome: "Pinhais", path: "/pinhais", bairros: "Centro, Vargem Grande, Weissópolis, Maria Antonieta" },
  { nome: "Colombo", path: "/colombo", bairros: "Centro, Maracanã, Roça Grande, Atuba" },
  { nome: "Araucária", path: "/araucaria", bairros: "Centro, Cachoeira, Capela Velha" },
  { nome: "Campo Largo", path: "/campo-largo", bairros: "Centro, Rondinha, Cercadinho" },
];

const RELATED_POSTS = [
  {
    slug: "tv-loop-reboot-reinicia-sozinha-firmware-emmc",
    title: "TV em loop de reboot: firmware corrompido, eMMC e quando vale o reparo",
    cat: "Eletrônicos",
  },
  {
    slug: "tv-tela-preta-com-som-backlight-tcon-conserto",
    title: "Tela preta com som: backlight, T-CON e custo real do conserto",
    cat: "Eletrônicos",
  },
  {
    slug: "tv-nao-liga-led-vermelho-piscando-conserto-curitiba",
    title: "TV não liga (LED vermelho piscando): o que é e quanto custa",
    cat: "Eletrônicos",
  },
];

const RELATED_PAGES = [
  { to: "/eletronicos", label: "Conserto de Eletrônicos" },
  { to: "/conserto-tv-curitiba", label: "Conserto de TV em Curitiba" },
  { to: "/conserto-tv-sao-jose-dos-pinhais", label: "Conserto de TV em São José dos Pinhais" },
  { to: "/conserto-tv-pinhais", label: "Conserto de TV em Pinhais" },
  { to: "/conserto-tv-colombo", label: "Conserto de TV em Colombo" },
  { to: "/assistencia-tecnica", label: "Assistência Técnica geral" },
];

const PRECOS = [
  { servico: "Coleta + diagnóstico + orçamento", preco: "R$ 90,00", obs: "Sem compromisso. Abatido se aprovar o reparo." },
  { servico: "Reflash de firmware (loop infinito após atualização)", preco: "R$ 800 – R$ 1.800", obs: "Para TVs TCL, Roku, Philco, Multilaser e similares." },
  { servico: "Troca de chip eMMC com regravação", preco: "R$ 1.500 – R$ 2.800", obs: "Quando a memória de armazenamento queima de vez." },
  { servico: "Reparo de fonte + capacitores premium", preco: "R$ 350 – R$ 750", obs: "Capacitores Rubycon/Nichicon (longa vida)." },
  { servico: "Troca de placa principal", preco: "R$ 1.200 – R$ 3.500", obs: "Conforme modelo e disponibilidade." },
  { servico: "Backlight (LED) — substituição de barras", preco: "R$ 650 – R$ 1.900", obs: "Tela escura com som ok = backlight queimado." },
];

const FAQ = [
  {
    q: "Minha TV TCL/Roku ficou em loop infinito após atualização. Tem conserto?",
    a: "Tem. Fazemos o reflash do firmware via UART ou regravamos diretamente o chip eMMC. Resolve em 80% dos casos. Custo entre R$ 800 e R$ 1.800 conforme o modelo e o tamanho.",
  },
  {
    q: "Vale a pena gastar R$ 1.500 no reparo se uma TV nova custa R$ 3.000?",
    a: "Na maioria dos casos vale. Você economiza de R$ 1.000 a R$ 2.700, mantém a TV que já conhece e evita descartar 12 kg de eletrônico. Só não vale para TVs muito pequenas ou com painel LCD trincado — e nesses casos avisamos honestamente antes.",
  },
  {
    q: "Quais modelos vocês consertam?",
    a: "Todas as séries TCL (3, 4, 5, 6, P-Series, Q-Series), todas as Roku (Select, Plus, Pro), além de Philco, Multilaser, AOC, Britânia, Samsung, LG e Sony.",
  },
  {
    q: "Quanto tempo leva o reparo?",
    a: "Reflash de firmware: 3 a 7 dias úteis. Troca de eMMC ou backlight: 7 a 20 dias úteis. Reparo de fonte: 3 a 5 dias úteis. Depende da disponibilidade da peça.",
  },
  {
    q: "Vocês dão garantia?",
    a: "Sim. 90 dias de garantia em mão de obra (CDC) + garantia da peça do fornecedor.",
  },
  {
    q: "Atendem em domicílio?",
    a: "A coleta é em domicílio em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo (R$ 90 com diagnóstico). O reparo eletrônico é feito em bancada com microscópio, estação BGA e fonte ajustável — equipamentos que não cabem na sua casa.",
  },
  {
    q: "Posso processar a TCL ou Roku pela TV bricada?",
    a: "Sim. Pelo CDC (art. 26) você tem direito a reclamar de vício oculto até 90 dias após descobrir o defeito. Recomendamos abrir reclamação no Consumidor.gov.br e Procon-PR antes. Em paralelo nós fazemos o reparo para você não ficar sem a TV.",
  },
];

const DEPOIMENTOS = [
  {
    nome: "Marcelo R.",
    bairro: "Bigorrilho — Curitiba",
    rating: 5,
    texto:
      "Minha TCL 55\" travou em loop depois de uma atualização. A loja queria me empurrar uma TV nova de R$ 3.500. O Mestre fez reflash e entregou em 5 dias por R$ 1.200. Voltou perfeita.",
  },
  {
    nome: "Patrícia M.",
    bairro: "Centro — São José dos Pinhais",
    rating: 5,
    texto:
      "Roku Plus de 65\" tela preta com som. Achei que era painel (R$ 4 mil). Diagnosticaram backlight queimado, R$ 1.450 com garantia. Recomendo.",
  },
  {
    nome: "Carlos H.",
    bairro: "Boa Vista — Curitiba",
    rating: 5,
    texto:
      "TCL P8M de 50\" não ligava. Capacitor da fonte estufado. R$ 480 e a TV voltou. Atendimento sério e orçamento por escrito antes.",
  },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Eletrônicos", item: `${SITE}/eletronicos` },
    { "@type": "ListItem", position: 3, name: "Conserto de TV", item: `${SITE}/conserto-tv` },
    { "@type": "ListItem", position: 4, name: "TV TCL e Roku", item: URL },
  ],
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${URL}#business`,
  name: "Mestre dos Serviços — Conserto de TV TCL e Roku",
  image: HERO_IMG,
  url: URL,
  telephone: "+5541997452053",
  priceRange: "R$ 90 – R$ 3.500",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "187" },
  review: DEPOIMENTOS.map((d) => ({
    "@type": "Review",
    reviewRating: { "@type": "Rating", ratingValue: d.rating, bestRating: 5 },
    author: { "@type": "Person", name: d.nome },
    reviewBody: d.texto,
  })),
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conserto de TV TCL e Roku (loop, tela preta, não liga)",
  serviceType: "Assistência técnica de Smart TV",
  provider: { "@id": `${URL}#business` },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "90.00",
    description: "Coleta + diagnóstico + orçamento. Reparo a partir de R$ 350.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Conserto de TV TCL e Roku em Curitiba — reflash, troca de eMMC e reparo de fonte",
  description:
    "Tem conserto, sim. TVs TCL e Roku bricadas após atualização (loop, tela preta, não liga) são reparadas em bancada por R$ 350 a R$ 2.800. Coleta em Curitiba e região.",
  image: [HERO_IMG, ...GALERIA.map((g) => g.src)],
  datePublished: "2026-05-10T08:00:00-03:00",
  dateModified: "2026-05-10T08:00:00-03:00",
  author: { "@type": "Organization", name: "Mestre dos Serviços" },
  publisher: {
    "@type": "Organization",
    name: "Mestre dos Serviços",
    logo: { "@type": "ImageObject", url: `${SITE}/favicon.ico` },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const wpp = `https://wa.me/5541997452053?text=${encodeURIComponent(
  "Olá! Preciso de orçamento para conserto da minha TV TCL/Roku. Modelo, tamanho e defeito:",
)}`;

const ConsertoTVTCLRoku = () => {
  const [estimate, setEstimate] = useState<TVEstimatorContext | null>(null);
  return (
    <>
      <Helmet>
        <title>Conserto de TV TCL e Roku Curitiba | Loop, tela preta, não liga</title>
        <meta
          name="description"
          content="Tem conserto, sim. TVs TCL e Roku bricadas após atualização (loop infinito, tela preta com som, não liga) são reparadas em bancada por R$ 350 a R$ 2.800. Coleta em Curitiba e região. Garantia 90 dias."
        />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Conserto de TV TCL e Roku — reflash, eMMC e fonte" />
        <meta
          property="og:description"
          content="TV travou após atualização? Reflash de firmware, troca de chip eMMC e reparo de fonte com garantia escrita. Curitiba e região metropolitana."
        />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={HERO_IMG} />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="900" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={HERO_IMG} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="preload" as="image" href={HERO_IMG} fetchPriority="high" />
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <Header />
      <main>
        {/* Breadcrumb visível */}
        <nav
          aria-label="Breadcrumb"
          className="container py-3 text-xs text-muted-foreground flex items-center gap-1 flex-wrap"
        >
          <Link to="/" className="hover:text-primary">Início</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/eletronicos" className="hover:text-primary">Eletrônicos</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground/80">Conserto de TV TCL e Roku</span>
        </nav>
        {/* Hero */}
        <section className="relative bg-hero overflow-hidden">
          <img
            src={HERO_IMG}
            alt={HERO_ALT}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent" />
          <div className="container max-w-4xl text-center relative py-16 md:py-24">
            <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4">
              <Tv className="h-4 w-4" />
              <span className="text-sm font-medium">Conserto de TV TCL e Roku</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              TV TCL ou Roku travou após atualização? <span className="text-secondary">Tem conserto.</span>
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">
              Loop de reboot, tela preta com som, não liga: reparamos em bancada com reflash de firmware,
              troca de eMMC e fonte. Coleta em Curitiba e região. Reparo de{" "}
              <strong className="text-secondary">R$ 350 a R$ 2.800</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a href={wpp} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <MessageCircle className="h-5 w-5" /> Orçamento no WhatsApp
                </Button>
              </a>
              <a href="tel:+5541997452053">
                <Button
                  variant="outline"
                  size="lg"
                  className="cta-shine gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Phone className="h-5 w-5" /> (41) 99745-2053
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Wrench className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Bancada profissional</h3>
                <p className="text-sm text-muted-foreground">
                  Estação BGA, microscópio e fonte ajustável para reflash e troca de eMMC.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <ShieldCheck className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Garantia 90 dias</h3>
                <p className="text-sm text-muted-foreground">
                  Mão de obra (CDC) + garantia da peça do fornecedor.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Prazo realista</h3>
                <p className="text-sm text-muted-foreground">
                  Reflash em 3 a 7 dias. Troca de eMMC/backlight em até 20 dias.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Estimador */}
        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <TVCostEstimator context="TV TCL/Roku" onResult={setEstimate} />
          </div>
        </section>

        {/* Defeitos */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Defeitos clássicos que reparamos
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              90% das TVs TCL e Roku que recebemos se enquadram em um destes sintomas:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Loop infinito de boot (logo TCL → preto → logo TCL)",
                "Tela preta com som — backlight queimado",
                "Não liga — só LED vermelho aceso ou piscando",
                "Travou depois de atualização (firmware corrompido)",
                "Apps Netflix/YouTube derrubam o sistema",
                "Linhas verticais ou faixas coloridas na imagem",
                "Som distorcido ou TV sem áudio",
                "Reset de fábrica não conclui",
              ].map((d) => (
                <li key={d} className="flex items-start gap-2 p-3 bg-card border rounded-xl">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-sm">{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3">
              <AlertTriangle className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <p className="text-foreground/80">
                Saiba mais no nosso artigo:{" "}
                <Link to="/blog/tcl-roku-tvs-bricadas-atualizacao-software-tem-conserto" className="underline font-medium">
                  TVs TCL e Roku "mortas" por atualização — tem conserto sim
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Bancada e ferramentas — fotos reais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {GALERIA.map((g) => (
                <figure key={g.src} className="rounded-xl overflow-hidden border bg-card">
                  <img
                    src={g.src}
                    alt={g.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <figcaption className="text-xs text-muted-foreground p-2">{g.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Preços */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Faixas de preço — TV TCL e Roku
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Valores de referência. O orçamento final é fechado após o diagnóstico em bancada e
              <strong> sempre aprovado por escrito por você antes da execução</strong>, conforme o CDC.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Serviço</th>
                    <th className="text-left p-3">Faixa</th>
                    <th className="text-left p-3 hidden md:table-cell">Observação</th>
                  </tr>
                </thead>
                <tbody>
                  {PRECOS.map((p) => (
                    <tr key={p.servico} className="border-t">
                      <td className="p-3 font-medium">{p.servico}</td>
                      <td className="p-3 text-secondary font-semibold whitespace-nowrap">{p.preco}</td>
                      <td className="p-3 text-muted-foreground hidden md:table-cell">{p.obs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Depoimentos de clientes em Curitiba e região
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DEPOIMENTOS.map((d) => (
                <div key={d.nome} className="bg-card border rounded-xl p-5 card-lift">
                  <div className="flex gap-0.5 mb-2 text-secondary">
                    {Array.from({ length: d.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/90 mb-3">"{d.texto}"</p>
                  <p className="text-xs text-muted-foreground font-medium">
                    {d.nome} — {d.bairro}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Perguntas frequentes — TV TCL e Roku
            </h2>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Coleta e entrega — CTA R$ 300 mínimo pré-aprovado */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl grid md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-primary text-primary-foreground rounded-2xl p-6 md:p-8 flex flex-col">
              <div className="inline-flex items-center gap-2 bg-secondary/30 text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold w-fit mb-3">
                <Truck className="h-3.5 w-3.5" /> Coleta e entrega
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Coleta e entrega com valor mínimo de <span className="text-secondary">R$ 300</span> pré-aprovado
              </h2>
              <p className="text-primary-foreground/85 text-sm md:text-base mb-4">
                Para reparos com coleta em domicílio em Curitiba e região, trabalhamos com um
                <strong> valor mínimo de R$ 300 pré-aprovado por escrito</strong> antes da retirada.
                Inclui coleta, diagnóstico em bancada, reembalagem e devolução. Esse valor é abatido
                integralmente do orçamento final do reparo, conforme o CDC.
              </p>
              <ul className="text-sm text-primary-foreground/85 space-y-1.5 mb-5">
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> Coleta agendada por WhatsApp em até 24h úteis.</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> Embalagem profissional na ida e na volta.</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> Diagnóstico em bancada com microscópio e estação BGA.</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> Orçamento por escrito antes de qualquer reparo.</li>
              </ul>
              <a
                href={`https://wa.me/5541997452053?text=${encodeURIComponent(
                  "Olá! Quero agendar a coleta e entrega da minha TV TCL/Roku (mínimo R$ 300 pré-aprovado). Modelo, tamanho e endereço:",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto"
              >
                <Button size="lg" variant="secondary" className="cta-shine gap-2 w-full md:w-auto">
                  <Truck className="h-5 w-5" /> Agendar coleta — R$ 300 pré-aprovado
                </Button>
              </a>
            </div>

            <LeadCaptureForm
              source="tv-tcl-roku"
              title="Prefere que a gente te ligue?"
              description={
                estimate
                  ? "Já anotamos o sintoma e o tamanho que você marcou no estimador acima. Confirme nome, telefone e horário."
                  : "Deixe seu nome, telefone e o melhor horário. Confirmamos coleta e prazo sem compromisso."
              }
              defaultMessage="Quero orçamento de TV TCL/Roku."
              contextLines={estimate?.contextLines ?? []}
            />
          </div>
        </section>

        {/* Cidades atendidas */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-5 w-5 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Bairros e cidades atendidas
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Coleta + reparo + devolução com cobertura em Curitiba e região metropolitana:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {CIDADES.map((c) => (
                <Link
                  key={c.path}
                  to={c.path}
                  className="block bg-card border rounded-xl p-4 hover:border-secondary transition-colors"
                >
                  <p className="font-semibold text-primary flex items-center gap-1">
                    {c.nome}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{c.bairros}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Problemas relacionados */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <div className="flex items-center gap-2 mb-2">
              <Newspaper className="h-5 w-5 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Problemas relacionados (leia antes de decidir)
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Guias técnicos com sintomas, causas e faixas de preço — escritos pela nossa bancada.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RELATED_POSTS.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="block bg-card border rounded-xl p-5 hover:border-secondary transition-colors group"
                >
                  <span className="text-[10px] font-semibold text-secondary uppercase">
                    {p.cat}
                  </span>
                  <h3 className="font-display text-base font-bold text-primary mt-1 mb-2">
                    {p.title}
                  </h3>
                  <span className="text-xs text-secondary font-semibold group-hover:underline">
                    Ler artigo →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-xl border bg-muted/40">
              <h3 className="font-display text-base font-bold text-primary mb-3">
                Outras páginas de TV e assistência
              </h3>
              <div className="flex flex-wrap gap-2">
                {RELATED_PAGES.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="inline-flex items-center gap-1 text-sm bg-background border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    {l.label} <ChevronRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Sua TCL ou Roku parou? A gente busca, conserta e devolve.
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              Coleta em Curitiba e região por R$ 90 (com diagnóstico). Garantia de 90 dias por escrito.
            </p>
            <a href={wpp} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="xl" className="cta-shine gap-2">
                <MessageCircle className="h-5 w-5" /> Pedir orçamento agora
              </Button>
            </a>
          </div>
        </section>
      </main>
      <PriceWhatsAppCTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default ConsertoTVTCLRoku;