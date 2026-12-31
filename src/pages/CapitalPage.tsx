import { Helmet } from "@/lib/helmet-compat";
import { useParams, Link, Navigate } from "@/lib/router-compat";
import { MapPin, Wrench, Zap, Droplet, Paintbrush, Hammer, Monitor, Camera, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import LocalServiceGallery from "@/components/LocalServiceGallery";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";
import { NAP } from "@/data/nap";

const SERVICOS = [
  { icon: Zap, nome: "Eletricista", desc: "Instalações, tomadas, disjuntores, curto-circuito." },
  { icon: Droplet, nome: "Encanador", desc: "Vazamentos, desentupimento, troca de registros." },
  { icon: Paintbrush, nome: "Pintor", desc: "Pintura interna/externa, texturas e reparos." },
  { icon: Hammer, nome: "Marido de Aluguel", desc: "Pequenos reparos, montagens e ajustes." },
  { icon: Monitor, nome: "Informática", desc: "Suporte técnico, formatação, redes e Wi-Fi." },
  { icon: Camera, nome: "CFTV / Câmeras", desc: "Instalação e manutenção de câmeras." },
];

const CapitalPage = () => {
  const { slug } = useParams();
  const all = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais.map((c) => ({ ...c, regiao: r.nome })));
  const capital = all.find((c) => c.slug === slug);
  if (!capital) return <Navigate to="/locais" replace />;
  // Curitiba já tem página própria de atendimento presencial.
  if (capital.slug === "curitiba") return <Navigate to="/curitiba" replace />;

  const url = `https://www.mestredosservicos.com.br/capital/${capital.slug}`;
  const title = `Serviços em ${capital.nome} (${capital.uf}) — Prestadores Parceiros | Mestre dos Serviços`;
  const description = `Eletricista, encanador, pintor, informática, montagem e CFTV em ${capital.nome}/${capital.uf} via prestadores parceiros credenciados. A partir de R$ 99,99 por até 20 minutos — valor varia por serviço, deslocamento, prestador e atividade.`;

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Mestre dos Serviços — ${capital.nome}/${capital.uf} (Parceiros)`,
    description,
    url,
    telephone: "+5541997452053",
    address: {
      "@type": "PostalAddress",
      addressLocality: capital.nome,
      addressRegion: capital.uf,
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: capital.nome, addressRegion: capital.uf, addressCountry: "BR" },
    serviceType: SERVICOS.map((s) => s.nome),
    priceRange: NAP.priceRange,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BRL",
      lowPrice: "99.99",
      description: "A partir de R$ 99,99 por até 20 minutos. O valor final depende do serviço, deslocamento, prestador e atividade. Atendimento via prestadores parceiros credenciados.",
    },
    disambiguatingDescription: "Atendimento via prestadores parceiros credenciados. Valores podem variar conforme o parceiro local e a atividade.",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Capitais", item: "https://www.mestredosservicos.com.br/locais" },
      { "@type": "ListItem", position: 3, name: capital.nome, item: url },
    ],
  };

  const faqs = getLocalFaqs({ city: capital.nome, uf: capital.uf, partnerNetwork: true });
  const faqSchema = buildLocalFaqSchema(faqs);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-12 md:py-16">
            <div className="container max-w-5xl">
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                <MapPin className="h-3.5 w-3.5" /> Capital — Região {capital.regiao}
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-3">
                Serviços em {capital.nome} <span className="opacity-80">/ {capital.uf}</span>
              </h1>
              <p className="text-base md:text-lg opacity-90 max-w-3xl">
                Atendimento via <strong>prestadores parceiros credenciados</strong> em {capital.nome}.
                Eletricista, encanador, pintor, informática, montagem de móveis e CFTV.
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                <span className="inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm">
                  <Clock className="h-4 w-4" /> A partir de R$ 99,99 — até 20 min
                </span>
                <span className="inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm">
                  <ShieldCheck className="h-4 w-4" /> Garantia 90 dias (CDC)
                </span>
              </div>
              <div className="mt-6">
                <WhatsAppCTAButton
                  defaultService="Outro"
                  defaultCity={capital.nome}
                  size="lg"
                  label={`Falar com parceiro em ${capital.nome}`}
                />
              </div>
            </div>
          </section>

          <section className="py-10 md:py-14 bg-muted/30">
            <div className="container max-w-5xl">
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 mb-8 text-sm text-foreground">
                <strong>Importante:</strong> em {capital.nome}/{capital.uf} o atendimento é feito por
                prestadores parceiros credenciados. O <strong>valor final depende do serviço,
                deslocamento, do prestador e da atividade</strong>. Você recebe orçamento pré-aprovado
                por WhatsApp antes de qualquer execução.
              </div>

              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                Serviços disponíveis em {capital.nome}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICOS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.nome} className="bg-card border border-border rounded-xl p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-primary/10 rounded-lg p-2"><Icon className="h-5 w-5 text-primary" /></div>
                        <h3 className="font-semibold text-foreground">{s.nome}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 bg-card border border-border rounded-xl p-6">
                <h2 className="font-display text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-primary" /> Como funciona
                </h2>
                <ol className="list-decimal pl-5 text-sm text-foreground space-y-2">
                  <li>Você descreve o problema no quiz e envia pelo WhatsApp.</li>
                  <li>Um parceiro credenciado em {capital.nome} retorna com orçamento.</li>
                  <li>Você aprova por WhatsApp antes do serviço começar — sem surpresas.</li>
                  <li>Garantia mínima de 90 dias conforme CDC.</li>
                </ol>
              </div>

              <div className="mt-10 text-center">
                <Link to="/locais" className="text-primary underline font-medium">← Ver todas as capitais</Link>
              </div>
            </div>
          </section>

          <LocalServiceGallery city={`${capital.nome}/${capital.uf}`} count={6} className="py-12 bg-background border-t border-border/40" />

          <section className="py-12 bg-muted/30 border-t border-border/40" aria-labelledby="faq-capital">
            <div className="container max-w-3xl">
              <h2 id="faq-capital" className="font-display text-2xl md:text-3xl font-bold text-center mb-6">
                Perguntas frequentes — {capital.nome}/{capital.uf}
              </h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <details key={f.q} className="bg-card rounded-lg border border-border/50 p-4">
                    <summary className="font-semibold cursor-pointer text-foreground">{f.q}</summary>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CapitalPage;