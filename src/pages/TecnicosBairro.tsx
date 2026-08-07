import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, MapPin, Wrench } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import LocalServiceGallery from "@/components/LocalServiceGallery";
import { getLocalFaqs } from "@/data/localFaqs";
import NotFound from "./NotFound";
import { TECNICOS_SERVICOS, TECNICOS_BAIRROS } from "@/data/tecnicosCombos";

const BASE = "https://www.mestredosservicos.com.br";

const TecnicosBairro = () => {
  const { servicoSlug, bairroCidadeSlug } = useParams<{ servicoSlug: string; bairroCidadeSlug: string }>();
  const servico = servicoSlug ? TECNICOS_SERVICOS[servicoSlug] : undefined;
  if (!servico || !bairroCidadeSlug) return <NotFound />;

  // bairroCidadeSlug = "{bairroSlug}-{citySlug}". Match by suffix.
  const bairro = TECNICOS_BAIRROS.find((b) => bairroCidadeSlug === `${b.slug}-${b.citySlug}`);
  if (!bairro) return <NotFound />;

  const where = `${bairro.name}, ${bairro.cityName}`;
  const url = `${BASE}/tecnicos/${servico.slug}/${bairroCidadeSlug}`;
  const title = `${servico.name} em ${bairro.name} (${bairro.cityName}) | Mestre dos Serviços`;
  const description = `${servico.name} em ${where}: ${servico.description} A partir de R$ 99,99 (até 30 min). Garantia CDC e nota fiscal. WhatsApp (41) 99745-2053.`;

  const baseFaqs = [
    {
      q: `Vocês atendem ${servico.name.toLowerCase()} no bairro ${bairro.name}?`,
      a: `Sim. Atendemos ${bairro.name}, ${bairro.cityName} todos os dias, com técnicos próximos da região para chegar mais rápido. Para emergências em horário comercial conseguimos visita no mesmo dia.`,
    },
    {
      q: `Quanto custa ${servico.name.toLowerCase()} em ${where}?`,
      a: `O atendimento começa em R$ 99,99 cobrindo a visita técnica + até 30 minutos de mão de obra. Serviços maiores recebem orçamento por escrito antes da execução, em conformidade com o Código de Defesa do Consumidor.`,
    },
    {
      q: `O técnico leva ferramenta e material?`,
      a: `Sim. O profissional chega uniformizado e identificado, com ferramenta própria e peças básicas de reposição. Materiais específicos (ex.: louça, fiação extensa, peças de marca) são cobrados à parte com nota.`,
    },
    {
      q: `Vocês emitem nota fiscal e dão garantia em ${bairro.name}?`,
      a: `Sim. Emitimos nota fiscal eletrônica enviada por e-mail/WhatsApp e damos garantia mínima de 90 dias para a mão de obra (Art. 26 do CDC). Peças seguem garantia do fabricante.`,
    },
  ];

  const faqs = [
    ...baseFaqs,
    ...getLocalFaqs({
      city: bairro.cityName,
      neighborhood: bairro.name,
      service: servico.name,
    }).filter((g) => !baseFaqs.some((b) => b.q === g.q)),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Técnicos", item: `${BASE}/tecnicos` },
      { "@type": "ListItem", position: 3, name: servico.name, item: `${BASE}${servico.pillarHref}` },
      { "@type": "ListItem", position: 4, name: where, item: url },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LocalBusinessSchema
        name={`${servico.name} em ${where} — Mestre dos Serviços`}
        description={description}
        city={bairro.cityName}
        url={url}
        service={servico.name}
      />
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <MapPin className="h-3 w-3" /> {where}
            </span>
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
              <Wrench className="h-8 w-8 text-secondary" />
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              {servico.name} em {bairro.name}
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg mb-6">
              {servico.description} Atendimento em {where} com garantia CDC e nota fiscal.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService={servico.name}
                defaultCity={bairro.cityName}
                defaultNeighborhood={bairro.name}
                surface={`tecnicos_${servico.slug}_bairro`}
                label={`Chamar ${servico.name} em ${bairro.name}`}
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              O que fazemos em {bairro.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {servico.bullets.map((b) => (
                <div key={b} className="flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50">
                  <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{b}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link to={servico.pillarHref} className="underline text-sm font-semibold">
                Ver todos os serviços de {servico.name} →
              </Link>
            </div>
          </div>
        </section>

        <LocalServiceGallery
          city={bairro.cityName}
          neighborhood={bairro.name}
          title={`${servico.name} em ${bairro.name}: fotos de atendimentos`}
        />

        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-4 text-center">
              {servico.name} em outros bairros de {bairro.cityName}
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {TECNICOS_BAIRROS.filter((b) => b.citySlug === bairro.citySlug && b.slug !== bairro.slug).map((b) => (
                <Link
                  key={`${b.slug}-${b.citySlug}`}
                  to={`/tecnicos/${servico.slug}/${b.slug}-${b.citySlug}`}
                  className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60"
                >
                  {servico.name} em {b.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              Perguntas frequentes — {servico.name} em {where}
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="bg-card rounded-lg border border-border/50 p-4">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container max-w-2xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Precisa de {servico.name.toLowerCase()} em {bairro.name}?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              A partir de <strong>R$ 99,99</strong> · garantia CDC · nota fiscal.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService={servico.name}
                defaultCity={bairro.cityName}
                defaultNeighborhood={bairro.name}
                surface={`tecnicos_${servico.slug}_bairro_final`}
                label="Agendar via WhatsApp"
                variant="default"
                size="xl"
                placement="final"
                noticeClassName="text-secondary-foreground/80"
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

export default TecnicosBairro;
