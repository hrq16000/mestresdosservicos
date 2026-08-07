import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, MapPin, Droplets } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import NotFound from "./NotFound";

const CITIES: Record<string, { name: string; slug: string; bairros: { slug: string; name: string }[] }> = {
  curitiba: {
    name: "Curitiba",
    slug: "curitiba",
    bairros: [
      { slug: "batel", name: "Batel" },
      { slug: "agua-verde", name: "Água Verde" },
      { slug: "centro", name: "Centro" },
      { slug: "cabral", name: "Cabral" },
      { slug: "boa-vista", name: "Boa Vista" },
      { slug: "bigorrilho", name: "Bigorrilho" },
      { slug: "champagnat", name: "Champagnat" },
      { slug: "jardim-botanico", name: "Jardim Botânico" },
      { slug: "juveve", name: "Juvevê" },
      { slug: "portao", name: "Portão" },
      { slug: "santa-felicidade", name: "Santa Felicidade" },
      { slug: "ecoville", name: "Ecoville" },
    ],
  },
  "sao-jose-dos-pinhais": {
    name: "São José dos Pinhais", slug: "sao-jose-dos-pinhais", bairros: [
      { slug: "centro", name: "Centro" },
      { slug: "afonso-pena", name: "Afonso Pena" },
      { slug: "cidade-jardim", name: "Cidade Jardim" },
      { slug: "boneca-do-iguacu", name: "Boneca do Iguaçu" },
    ],
  },
  pinhais: {
    name: "Pinhais", slug: "pinhais", bairros: [
      { slug: "centro", name: "Centro" },
      { slug: "weissopolis", name: "Weissópolis" },
      { slug: "maria-antonieta", name: "Maria Antonieta" },
      { slug: "emiliano-perneta", name: "Emiliano Perneta" },
    ],
  },
  colombo: { name: "Colombo", slug: "colombo", bairros: [{ slug: "centro", name: "Centro" }, { slug: "maracana", name: "Maracanã" }] },
  araucaria: { name: "Araucária", slug: "araucaria", bairros: [{ slug: "centro", name: "Centro" }, { slug: "costeira", name: "Costeira" }] },
  "campo-largo": { name: "Campo Largo", slug: "campo-largo", bairros: [{ slug: "centro", name: "Centro" }] },
};

const SERVICES = [
  "Conserto de vazamento em torneira, registro e descarga",
  "Desentupimento de pia, ralo, vaso e esgoto (cabo e máquina)",
  "Detecção não-destrutiva de vazamento (geofone) com mínimo de quebra",
  "Troca de torneiras, misturadores e metais Docol, Deca, Lorenzetti",
  "Instalação de vasos sanitários, cubas e louças Deca, Roca, Celite",
  "Instalação e troca de chuveiros, duchas e aquecedores Lorenzetti, Cardal",
  "Instalação de aquecedor a gás Bosch, Rinnai, Komeco e Inova",
  "Reparo e troca de caixa d'água, boia, tubulação e prumada",
  "Reparo de sifão, válvula, vedação e adaptação de pias",
  "Plantão emergencial 24h para vazamentos e entupimentos críticos",
];

const HidraulicaLocal = () => {
  const { citySlug, bairroSlug } = useParams();
  const city = citySlug ? CITIES[citySlug] : undefined;
  if (!city) return <NotFound />;
  const bairro = bairroSlug ? city.bairros.find((b) => b.slug === bairroSlug) : undefined;
  if (bairroSlug && !bairro) return <NotFound />;

  const where = bairro ? `${bairro.name}, ${city.name}` : city.name;
  const url = bairro
    ? `https://www.mestredosservicos.com.br/hidraulica/${city.slug}/${bairro.slug}`
    : `https://www.mestredosservicos.com.br/hidraulica/${city.slug}`;
  const title = bairro
    ? `Encanador em ${bairro.name} (${city.name}): Vazamento, Desentupimento e Aquecedor | Mestre dos Serviços`
    : `Encanador em ${city.name}: Vazamento, Desentupimento e Aquecedor 24h | Mestre dos Serviços`;
  const description = bairro
    ? `Encanador em ${bairro.name}, ${city.name}: vazamento, desentupimento, troca de torneira, chuveiro e instalação de aquecedor Bosch/Rinnai. A partir de R$ 99,99. WhatsApp (41) 99745-2053.`
    : `Encanador em ${city.name}: vazamento, desentupimento, troca de louças e metais Deca/Docol, instalação de aquecedor Bosch/Rinnai. Plantão 24h. A partir de R$ 99,99. WhatsApp (41) 99745-2053.`;

  const faqs = [
    {
      q: `Quanto custa um encanador em ${where}?`,
      a: `O atendimento começa em R$ 99,99 (visita + até 30 min de mão de obra). Reparos rápidos como troca de vedação, torneira ou registro ficam entre R$ 130 e R$ 280. Desentupimento simples de pia/ralo entre R$ 180 e R$ 350; com máquina elétrica ou esgoto, R$ 350 a R$ 690. Instalação de aquecedor a gás varia de R$ 480 a R$ 1.200 conforme o modelo (Bosch, Rinnai, Komeco). Orçamento por escrito antes da execução, conforme o CDC.`,
    },
    {
      q: `Atendem emergência de vazamento ou entupimento em ${where}?`,
      a: `Sim. Temos plantão 24h para vazamentos com risco de alagamento, infiltração no vizinho de baixo e entupimentos de esgoto em ${where}. Chegada em até 60-90 minutos no horário comercial e mesmo dia/noite em emergências.`,
    },
    {
      q: `Vocês fazem detecção de vazamento sem quebrar parede em ${where}?`,
      a: `Sim. Trabalhamos com geofone, gás traçador e câmera para localizar o ponto exato do vazamento, reduzindo drasticamente o serviço de pedreiro depois. Ideal para vazamentos em prumada, laje, piso aquecido e área molhada de apartamento.`,
    },
    {
      q: `Instalam aquecedor a gás novo em ${where}?`,
      a: `Sim. Instalamos aquecedores Bosch, Rinnai, Komeco, Inova e Lorenzetti, tanto a gás natural quanto GLP. Fazemos dimensionamento, tubulação, exaustão e teste de estanqueidade conforme NBR 13103. Emitimos relatório técnico para o síndico/condomínio.`,
    },
    {
      q: `Trocam louças e metais (Deca, Docol, Roca) em ${where}?`,
      a: `Sim. Substituímos vasos sanitários, cubas, bacias com caixa acoplada, misturadores, registros e chuveiros das principais marcas. Levamos as peças se preferir ou instalamos as que você já comprou. Garantia CDC no serviço executado.`,
    },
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
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Hidráulica", item: "https://www.mestredosservicos.com.br/hidraulica" },
      { "@type": "ListItem", position: 3, name: city.name, item: `https://www.mestredosservicos.com.br/hidraulica/${city.slug}` },
      ...(bairro
        ? [{ "@type": "ListItem", position: 4, name: bairro.name, item: url }]
        : []),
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
        name={`Encanador em ${where} — Mestre dos Serviços`}
        description={description}
        city={city.name}
        url={url}
        service="Hidráulica"
        niche="hidraulica"
      />
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <MapPin className="h-3 w-3" /> {where}
            </span>
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
              <Droplets className="h-8 w-8 text-secondary" />
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Encanador em {where}
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg mb-6">
              Vazamento, desentupimento, troca de louças e metais, instalação de aquecedor e plantão 24h
              em {where}. Atendimento técnico com peças, garantia CDC e nota fiscal.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService="Hidráulica"
                defaultCity={city.name}
                defaultNeighborhood={bairro?.name}
                surface={bairro ? "hidraulica_bairro" : "hidraulica_cidade"}
                label={`Chamar encanador em ${bairro ? bairro.name : city.name}`}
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
              O que fazemos em {where}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <div key={s} className="flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50">
                  <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {!bairro && city.bairros.length > 0 && (
          <section className="py-12 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="font-display text-xl md:text-2xl font-bold mb-4 text-center">
                Encanador por bairro em {city.name}
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {city.bairros.map((b) => (
                  <Link
                    key={b.slug}
                    to={`/hidraulica/${city.slug}/${b.slug}`}
                    className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60"
                  >
                    Encanador em {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              Perguntas frequentes — {where}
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
              Vazamento, entupimento ou aquecedor pifou em {where}?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              A partir de <strong>R$ 99,99</strong> · diagnóstico no mesmo dia · garantia CDC.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService="Hidráulica"
                defaultCity={city.name}
                defaultNeighborhood={bairro?.name}
                surface={bairro ? "hidraulica_bairro_final" : "hidraulica_cidade_final"}
                label="Agendar via WhatsApp"
                variant="default"
                size="xl"
                placement="final"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </div>
        </section>

        <section className="py-10 bg-muted/30">
          <div className="container max-w-3xl text-center text-sm">
            <Link to="/hidraulica" className="underline font-semibold">
              ← Voltar para o hub de Hidráulica
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default HidraulicaLocal;
