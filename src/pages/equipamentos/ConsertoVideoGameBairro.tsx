import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Gamepad2,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Wrench,
  Truck,
  Zap,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import VideoGameQuizDialog from "@/components/VideoGameQuizDialog";
import { videogameBairros } from "@/data/videogameBairros";
import NotFound from "@/pages/NotFound";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const HERO_IMG =
  "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1600&q=80";

const ConsertoVideoGameBairro = () => {
  const { bairroSlug } = useParams<{ bairroSlug: string }>();
  const b = videogameBairros.find((x) => x.slug === bairroSlug);
  const [quizOpen, setQuizOpen] = useState(false);

  if (!b) return <NotFound />;

  const URL = `${SITE}/conserto-video-game/${b.slug}`;
  const title = `Conserto de Videogame ${b.bairro}, ${b.cidade} | PS5, PS4, Xbox, Switch`;
  const desc = `Assistência técnica de videogame no ${b.bairro}, ${b.cidade}. Coleta em domicílio, diagnóstico R$ 90, reparo a partir de R$ 300. PS5, PS4, Xbox e Nintendo Switch.`;
  const ctxLabel = `Conserto de videogame no ${b.bairro}, ${b.cidade}`;

  const GALERIA = [
    {
      src: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=1200&q=80",
      alt: `Console PlayStation aberto na bancada para reparo no ${b.bairro}, ${b.cidade}`,
    },
    {
      src: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=80",
      alt: `Xbox em assistência técnica especializada — atendimento no ${b.bairro}`,
    },
    {
      src: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=80",
      alt: `Nintendo Switch em diagnóstico de joy-con drift — coleta no ${b.bairro}`,
    },
  ];

  const FAQ_BAIRRO = [
    {
      q: `Vocês atendem o bairro ${b.bairro} em ${b.cidade}?`,
      a: `Sim. Fazemos coleta em domicílio no ${b.bairro} e bairros vizinhos de ${b.cidade}, normalmente em até 30 minutos para casos urgentes dentro do nosso raio de cobertura.`,
    },
    {
      q: `Quanto custa o conserto de videogame no ${b.bairro}?`,
      a: `Coleta + diagnóstico + orçamento custa R$ 90,00 (sem compromisso). O reparo mínimo pré-aprovado começa em R$ 300,00 de mão de obra. Peças (leitor, HDMI, fonte, SSD) são orçadas à parte e só compradas após sua aprovação por escrito.`,
    },
    {
      q: `Em quanto tempo vocês chegam no ${b.bairro}?`,
      a: `Para casos urgentes dentro do raio de cobertura no ${b.bairro}, conseguimos chegar em até 30 minutos em horário comercial. Para coletas agendadas, marcamos no horário que for melhor para você.`,
    },
    {
      q: `Vocês atendem PS5 e Xbox Series X|S no ${b.bairro}?`,
      a: `Sim, atendemos toda a linha atual (PS5, PS5 Slim, Xbox Series X/S, Switch OLED) e retro (PS3, Xbox 360, Wii). Bancada equipada com estação BGA, microscópio e câmera térmica.`,
    },
    {
      q: `Tem garantia no serviço?`,
      a: `Sim. 90 dias de garantia em mão de obra (CDC) e a garantia da peça conforme o fornecedor. Tudo registrado por escrito no WhatsApp.`,
    },
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "Conserto de Videogame", item: `${SITE}/conserto-video-game` },
      { "@type": "ListItem", position: 3, name: `${b.bairro}, ${b.cidade}`, item: URL },
    ],
  };
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Mestre dos Serviços — Conserto de Videogame ${b.bairro}`,
    image: HERO_IMG,
    telephone: "+5541997452053",
    address: {
      "@type": "PostalAddress",
      addressLocality: b.cidade,
      addressRegion: "PR",
      addressCountry: "BR",
    },
    areaServed: [b.bairro, b.cidade],
    url: URL,
  };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `Conserto de Videogame no ${b.bairro}, ${b.cidade}`,
    description: desc,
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_BAIRRO.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const imageObjects = [
    {
      src: HERO_IMG,
      alt: `Conserto de videogame em ${b.bairro}, ${b.cidade} — bancada profissional`,
    },
    ...GALERIA,
  ].map((g, i) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: g.src,
    url: g.src,
    caption: g.alt,
    representativeOfPage: i === 0,
    width: 1600,
    height: 1066,
    license: "https://unsplash.com/license",
    acquireLicensePage: "https://unsplash.com/license",
    creditText: "Unsplash photographers (royalty-free)",
    copyrightNotice: "Unsplash License",
  }));

  const wppMsg = encodeURIComponent(
    `Olá! Preciso de orçamento para conserto de videogame no ${b.bairro}, ${b.cidade}. Modelo e defeito:`,
  );
  const wppUrl = `https://wa.me/5541997452053?text=${wppMsg}`;
  const wpp30min = `https://wa.me/5541997452053?text=${encodeURIComponent(
    `Olá! É urgente, preciso de atendimento de conserto de videogame em até 30 minutos no ${b.bairro}, ${b.cidade}. Console e defeito:`,
  )}`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={HERO_IMG} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={HERO_IMG} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="preload" as="image" href={HERO_IMG} fetchPriority="high" />
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
        <script type="application/ld+json">{JSON.stringify(article)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        {imageObjects.map((io, i) => (
          <script key={`io-${i}`} type="application/ld+json">{JSON.stringify(io)}</script>
        ))}
      </Helmet>

      <Header />
      <main>
        <section className="relative bg-hero overflow-hidden">
          <img
            src={HERO_IMG}
            alt={`Conserto de videogame em ${b.bairro}, ${b.cidade}`}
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
              <MapPin className="h-4 w-4" /> {b.bairro} • {b.cidade}
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Conserto de Videogame no {b.bairro}, {b.cidade}
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-2 max-w-2xl mx-auto">
              {b.vibe}
            </p>
            <p className="text-primary-foreground/80 text-base mb-6 max-w-2xl mx-auto">
              Coleta em domicílio, diagnóstico transparente por <strong className="text-secondary">R$ 90</strong> e reparo
              a partir de <strong className="text-secondary">R$ 300</strong>. PS5, PS4, PS3, Xbox Series, Xbox One, Xbox 360 e Nintendo Switch.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button
                size="lg"
                onClick={() => setQuizOpen(true)}
                className="cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <Gamepad2 className="h-5 w-5" /> Quiz rápido (3 passos)
              </Button>
              <a href={wppUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="lg"
                  className="cta-shine gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp direto
                </Button>
              </a>
              <a href="tel:+5541997452053">
                <Button
                  variant="ghost"
                  size="lg"
                  className="gap-2 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Phone className="h-5 w-5" /> (41) 99745-2053
                </Button>
              </a>
            </div>
          </div>
        </section>

        <section className="py-10 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Truck className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Coleta no {b.bairro}</h3>
                <p className="text-sm text-muted-foreground">
                  Vamos até você no {b.bairro}, {b.cidade}. Diagnóstico em até 24h.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Wrench className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Reparo a partir de R$ 300</h3>
                <p className="text-sm text-muted-foreground">Mínimo pré-aprovado de mão de obra.</p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Prazo: 15 a 60 dias úteis</h3>
                <p className="text-sm text-muted-foreground">Conforme disponibilidade da peça.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-3xl prose prose-sm md:prose-base max-w-none">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Por que escolher o Mestre dos Serviços no {b.bairro}
            </h2>
            <p>
              Atuamos com bancada equipada (estação BGA, microscópio, câmera térmica) e atendemos
              o {b.bairro} e bairros vizinhos de {b.cidade} com coleta em domicílio. Você não precisa
              sair de casa nem ficar sem console por semanas: damos prazo real após o diagnóstico e só
              compramos peça depois da sua aprovação por escrito no WhatsApp.
            </p>
            <h3 className="text-xl font-semibold mt-6 mb-2">Serviços mais pedidos no {b.bairro}</h3>
            <ul>
              <li>Limpeza profunda + pasta térmica em PS4, PS5 e Xbox</li>
              <li>Troca de leitor blu-ray (PS4, PS5, Xbox One)</li>
              <li>Reparo de HDMI / IC HDMI queimado por surto</li>
              <li>Reflow / reballing GPU para PS3 (YLOD) e Xbox 360 (RROD)</li>
              <li>Troca de analógico com drift (Switch / Dualsense)</li>
              <li>
                Upgrade <Link to="/troca-hd-ssd-videogame">HD por SSD com clonagem</Link>
              </li>
            </ul>
            <h3 className="text-xl font-semibold mt-6 mb-2">Como pedir orçamento</h3>
            <ol>
              <li>Use o <strong>quiz de 3 passos</strong> (modelo, defeito, prazo) — leva 30 segundos.</li>
              <li>A mensagem chega no WhatsApp já preenchida — você só revisa e envia.</li>
              <li>Combinamos a coleta no {b.bairro} no horário que for melhor para você.</li>
            </ol>
          </div>
        </section>

        {/* Atendimento em até 30 minutos */}
        <section className="py-10 bg-secondary/10 border-y">
          <div className="container max-w-4xl">
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div className="bg-secondary/30 p-4 rounded-full">
                <Zap className="h-10 w-10 text-secondary" />
              </div>
              <div className="flex-1">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-1">
                  Atendimento em até 30 minutos no {b.bairro}
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  Para casos urgentes em horário comercial, dentro do nosso raio de cobertura no
                  {" "}{b.bairro}, {b.cidade}, conseguimos chegar em até 30 minutos. Mande seu modelo
                  de console e o defeito que combinamos imediatamente.
                </p>
              </div>
              <a href={wpp30min} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <MessageCircle className="h-5 w-5" /> Pedir agora
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Galeria fotos reais */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Bancada e atendimento — fotos reais
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Imagens fotográficas profissionais (Unsplash License). Não utilizamos imagens geradas por IA.
            </p>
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

        {/* FAQ por bairro */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Perguntas frequentes — {b.bairro}
            </h2>
            <div className="space-y-3">
              {FAQ_BAIRRO.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Bairros e cidades atendidos
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Cobertura completa em Curitiba e São José dos Pinhais. Confira a lista:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {videogameBairros
                .filter((x) => x.slug !== b.slug)
                .map((x) => (
                  <Link
                    key={x.slug}
                    to={`/conserto-video-game/${x.slug}`}
                    className="px-3 py-1.5 bg-card hover:bg-secondary/30 transition-colors rounded-full text-sm border"
                  >
                    📍 {x.bairro} — {x.cidade}
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Console parou no {b.bairro}? A gente busca.
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              Diagnóstico em até 24h após a coleta. Orçamento sem compromisso por R$ 90,00.
            </p>
            <Button
              variant="default"
              size="xl"
              onClick={() => setQuizOpen(true)}
              className="cta-shine gap-2"
            >
              <Gamepad2 className="h-5 w-5" /> Iniciar quiz rápido
            </Button>
          </div>
        </section>
      </main>
      <PriceWhatsAppCTA />
      <Footer />
      <WhatsAppFloat />
      <VideoGameQuizDialog
        open={quizOpen}
        onOpenChange={setQuizOpen}
        contextLabel={ctxLabel}
      />
    </>
  );
};

export default ConsertoVideoGameBairro;