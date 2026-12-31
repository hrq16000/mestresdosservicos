import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { CheckCircle2, Wrench, ShieldCheck, Music4 } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import { AUDIO_LABOR_LINE, AUDIO_TOPICS, type AudioRepairTopic } from "@/data/audioRepair";
import { getImageCredit } from "@/data/imageCredits";
import assistenciaTecnicaImg from "@/assets/services/assistencia-tecnica.jpg";
import assistenciaPremiumImg from "@/assets/services/assistencia-premium.jpg";
import informaticaImg from "@/assets/services/informatica.jpg";

const SITE = "https://www.mestredosservicos.com.br";

const PHOTOS: Record<AudioRepairTopic["photo"], string> = {
  "assistencia-tecnica.jpg": assistenciaTecnicaImg,
  "assistencia-premium.jpg": assistenciaPremiumImg,
  "informatica.jpg": informaticaImg,
};

interface Props {
  topic: AudioRepairTopic;
}

/**
 * Página de conteúdo do cluster de áudio (micro-system, rádio, caixa de som,
 * amplificador e fontes de scooter). FAQ visível mantém paridade 1:1 com o
 * JSON-LD de FAQPage e o Service declara a mão de obra inicial.
 */
const AudioRepairPageTemplate = ({ topic }: Props) => {
  const url = `${SITE}/${topic.slug}`;
  const credit = getImageCredit(topic.photo);
  const outros = AUDIO_TOPICS.filter((t) => t.slug !== topic.slug);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: topic.name,
      serviceType: topic.name,
      url,
      description: topic.description,
      areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"].map((n) => ({ "@type": "City", name: n })),
      provider: { "@type": "LocalBusiness", name: "Mestre dos Serviços", url: SITE },
      offers: {
        "@type": "Offer",
        priceCurrency: "BRL",
        price: "99.99",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "BRL",
          minPrice: "99.99",
          description: "Diagnóstico de bancada: R$ 99,99 para item simples; R$ 299,99 para equipamento aberto, com tentativa de reparo ou acima de R$ 300. Peças à parte.",
        },
        availability: "https://schema.org/InStock",
        url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: topic.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        { "@type": "ListItem", position: 2, name: "Conserto de som e áudio", item: `${SITE}/conserto-som-audio` },
        { "@type": "ListItem", position: 3, name: topic.name, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{topic.title}</title>
        <meta name="description" content={topic.description} />
        <link rel="canonical" href={url} />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-14">
          <div className="container">
            <nav aria-label="Trilha de navegação" className="mb-6 text-sm text-primary-foreground/70">
              <ol className="flex flex-wrap gap-2">
                <li><Link to="/" className="hover:underline">Início</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/conserto-som-audio" className="hover:underline">Conserto de som e áudio</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-primary-foreground">{topic.short}</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-2xl mb-5">
                <Music4 className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                {topic.name} em Curitiba e Região
              </h1>
              <p className="text-primary-foreground/80 text-lg mb-6">{topic.description}</p>
              <p className="text-primary-foreground/70 text-sm mb-8">{AUDIO_LABOR_LINE}</p>
              <WhatsAppCTAButton
                defaultService="Assistência Técnica (eletrodomésticos)"
                defaultCity="Curitiba"
                equipmentType={topic.short}
                placement="hero"
                variant="hero"
                size="xl"
                label={`Falar sobre ${topic.short.toLowerCase()} no WhatsApp`}
                noticeClassName="text-primary-foreground/70"
                priceHintClassName="text-primary-foreground/80"
                showNotice
              />
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container grid gap-10 lg:grid-cols-2 items-start">
            <div className="space-y-4">
              {topic.intro.map((p) => (
                <p key={p.slice(0, 40)} className="text-muted-foreground leading-relaxed">{p}</p>
              ))}
            </div>
            <figure className="rounded-2xl overflow-hidden border border-border/50 bg-card">
              <img
                src={PHOTOS[topic.photo]}
                alt={topic.photoAlt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
              <figcaption className="p-3 text-xs text-muted-foreground">
                Foto real de atendimento — {credit?.credit ?? "Acervo Mestre dos Serviços"} · {credit?.license ?? "Uso proprietário autorizado"}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
              Sintomas que atendemos — {topic.short}
            </h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {topic.symptoms.map((s) => (
                <li key={s} className="flex items-start gap-3 bg-background rounded-xl p-4 border border-border/50">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-foreground">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
              Como funciona o reparo em bancada
            </h2>
            <ol className="space-y-4">
              {topic.bench.map((b, i) => (
                <li key={b.step} className="flex gap-4 rounded-xl border border-border/50 p-4 bg-card">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">{b.step}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{b.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <MidPriceCTA service="Assistência Técnica (eletrodomésticos)" city="Curitiba" />

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold mb-5 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-secondary" /> Peças e componentes que substituímos
              </h2>
              <ul className="space-y-2">
                {topic.parts.map((p) => (
                  <li key={p} className="text-muted-foreground text-sm flex gap-2">
                    <span aria-hidden="true" className="text-secondary">•</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold mb-5 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-secondary" /> Marcas atendidas
              </h2>
              <div className="flex flex-wrap gap-2">
                {topic.brands.map((b) => (
                  <span key={b} className="bg-background border border-border/50 rounded-full px-3 py-1.5 text-sm">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl font-bold mb-6 text-center">Outros reparos de áudio</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {outros.map((t) => (
                <Link
                  key={t.slug}
                  to={`/${t.slug}`}
                  className="rounded-xl border border-border/50 p-4 hover:border-secondary transition-colors"
                >
                  <span className="font-semibold text-foreground">{t.name}</span>
                  <span className="block text-sm text-muted-foreground mt-1">{t.description}</span>
                </Link>
              ))}
              <Link to="/conserto-som-audio" className="rounded-xl border border-border/50 p-4 hover:border-secondary transition-colors">
                <span className="font-semibold text-foreground">Central de conserto de som e áudio</span>
                <span className="block text-sm text-muted-foreground mt-1">Veja todos os tipos de equipamento de áudio que reparamos em Curitiba e região.</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" className="py-14 bg-muted/30 scroll-mt-20" aria-labelledby="faq-audio">
          <div className="container max-w-3xl">
            <h2 id="faq-audio" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Perguntas frequentes — {topic.short}
            </h2>
            <div className="space-y-3">
              {topic.faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-border/60 bg-card p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-hero">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Precisa de {topic.name.toLowerCase()}?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Envie fotos e um vídeo do defeito pelo WhatsApp: avaliamos antes e você recebe o orçamento com prazo e valor de peças.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService="Assistência Técnica (eletrodomésticos)"
                defaultCity="Curitiba"
                equipmentType={topic.short}
                placement="final"
                variant="hero"
                size="xl"
                noticeClassName="text-primary-foreground/70"
                priceHintClassName="text-primary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default AudioRepairPageTemplate;
