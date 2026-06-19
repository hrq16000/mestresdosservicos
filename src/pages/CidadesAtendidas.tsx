import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Search, MapPin, MessageCircle, Clock, Wallet, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { trackClick } from "@/lib/track";

type CityCard = {
  name: string;
  slug: string;
  href: string;
  state: string;
  population: string;
  seo: string;
  highlights: string[];
  topNeighborhoods: string[];
  faq?: { q: string; a: string }[];
};

const CITIES: CityCard[] = [
  {
    name: "Curitiba",
    slug: "curitiba",
    href: "/curitiba",
    state: "PR",
    population: "~1,8 milhão de habitantes",
    seo:
      "Atendimento técnico em Curitiba desde 1999: eletricista, encanador, marido de aluguel, pintor, TI e CFTV nos 75 bairros oficiais, do Centro ao Tatuquara, do Batel ao CIC, da Santa Felicidade ao Boqueirão. Equipe própria com nota fiscal, garantia de 90 dias e atendimento no mesmo dia para emergências (vazamento, queda de energia, porta travada).",
    highlights: ["75 bairros oficiais", "Plantão 24h em emergências", "Convênio com condomínios"],
    topNeighborhoods: ["Batel", "Água Verde", "Centro", "Boqueirão", "Santa Felicidade", "Portão", "Cajuru", "Bigorrilho"],
    faq: [
      { q: "Vocês atendem em quais bairros de Curitiba?", a: "Atendemos todos os 75 bairros oficiais de Curitiba, com prioridade para Batel, Água Verde, Centro, Boqueirão, Santa Felicidade, Portão e CIC." },
      { q: "Qual o tempo de atendimento em Curitiba?", a: "Para emergências (vazamento, queda de energia) atendemos no mesmo dia. Para serviços agendados, normalmente em até 24 horas." },
    ],
  },
  {
    name: "São José dos Pinhais",
    slug: "sao-jose-dos-pinhais",
    href: "/sao-jose-dos-pinhais",
    state: "PR",
    population: "~330 mil habitantes",
    seo:
      "Serviços técnicos em São José dos Pinhais (SJP) com atendimento rápido no Centro, Afonso Pena, Guatupê, Cidade Jardim, Borda do Campo, Aeroporto e bairros próximos ao Contorno Sul. Eletricista, encanador, marido de aluguel, pintor, suporte de TI e instalação de CFTV com orçamento sem custo pelo WhatsApp e visita técnica abatida 100% se o serviço for aprovado.",
    highlights: ["Cobertura SJP + região do Aeroporto", "Atendimento empresarial e residencial", "Rota integrada com Curitiba"],
    topNeighborhoods: ["Centro SJP", "Afonso Pena", "Guatupê", "Cidade Jardim", "Borda do Campo", "Boqueirão SJP"],
    faq: [
      { q: "Atendem o entorno do Aeroporto Afonso Pena?", a: "Sim. Cobrimos Afonso Pena, Cidade Jardim, Borda do Campo e bairros próximos ao Contorno Sul e ao Aeroporto." },
    ],
  },
  {
    name: "Pinhais",
    slug: "pinhais",
    href: "/pinhais",
    state: "PR",
    population: "~135 mil habitantes",
    seo:
      "Em Pinhais atendemos Centro, Weissópolis, Atuba, Jardim Karla, Maria Antonieta e Vila Amélia com a mesma equipe que cobre Curitiba e Colombo. Reparos elétricos, hidráulica, instalação de chuveiros, troca de disjuntores, CFTV e pequenos serviços residenciais (marido de aluguel) para casas, sobrados e condomínios, com garantia de 90 dias.",
    highlights: ["Resposta em até 24h", "Equipe que cobre toda a região", "Pacotes para condomínios"],
    topNeighborhoods: ["Centro Pinhais", "Weissópolis", "Atuba", "Jardim Karla", "Maria Antonieta"],
    faq: [
      { q: "O atendimento em Pinhais é o mesmo de Curitiba?", a: "Sim, a mesma equipe atende Curitiba, Pinhais e Colombo — sem cobrança adicional de deslocamento para os bairros centrais." },
    ],
  },
  {
    name: "Colombo",
    slug: "colombo",
    href: "/colombo",
    state: "PR",
    population: "~245 mil habitantes",
    seo:
      "Atendemos Colombo (Centro, Maracanã, Atuba, Osasco, Guaraituba e São Gabriel) com técnicos que já atuam diariamente na divisa com Curitiba. Serviços de eletricista, encanador, pintor, marido de aluguel, montagem de móveis e suporte de TI com orçamento gratuito pelo WhatsApp e visita técnica de R$ 99,99 — totalmente abatida se o serviço for aprovado.",
    highlights: ["Cobertura Centro e Maracanã", "Atendimento rápido na divisa com Curitiba"],
    topNeighborhoods: ["Centro", "Maracanã", "Atuba", "Osasco", "Guaraituba"],
  },
  {
    name: "Araucária",
    slug: "araucaria",
    href: "/araucaria",
    state: "PR",
    population: "~140 mil habitantes",
    seo:
      "Em Araucária atendemos Centro, Iguaçu, Capela Velha, Costeira e Tindiquera, com foco em residencial, indústria leve e comércio. Manutenção elétrica, hidráulica, CFTV, suporte de TI e marido de aluguel com nota fiscal e atendimento no mesmo dia para urgências.",
    highlights: ["Atendimento industrial e residencial", "Rota próxima ao CIC"],
    topNeighborhoods: ["Centro", "Iguaçu", "Capela Velha", "Costeira", "Tindiquera"],
  },
  {
    name: "Campo Largo",
    slug: "campo-largo",
    href: "/campo-largo",
    state: "PR",
    population: "~135 mil habitantes",
    seo:
      "Campo Largo conta com atendimento de eletricista, encanador, pintor e técnico de informática nos bairros Centro, Cercadinho, Cohapar, Jardim Alvorada e Rondinha. Ideal para casas, chácaras e pequenos comércios — orçamento gratuito pelo WhatsApp e visita técnica R$ 99,99 abatida do serviço.",
    highlights: ["Atendimento em chácaras e residências", "Equipe integrada à Curitiba"],
    topNeighborhoods: ["Centro", "Cercadinho", "Cohapar", "Jardim Alvorada"],
  },
  {
    name: "Piraquara",
    slug: "piraquara",
    href: "/piraquara",
    state: "PR",
    population: "~115 mil habitantes",
    seo:
      "Piraquara é atendida em rotas conjuntas com Pinhais e São José dos Pinhais — Centro, Vila Macedo, Guarituba e Roça Velha — para serviços de elétrica, hidráulica, marido de aluguel e instalação de câmeras CFTV.",
    highlights: ["Rota integrada com Pinhais e SJP", "Atendimento residencial e condomínios"],
    topNeighborhoods: ["Centro", "Vila Macedo", "Guarituba", "Roça Velha"],
  },
];

const openQuiz = (cityName: string, placement: string) => {
  if (typeof window === "undefined") return;
  trackClick({
    event: "agendar_whatsapp_click",
    category: "conversion",
    label: cityName,
    placement,
    surface: "cidades_atendidas",
    city: cityName,
  });
  window.dispatchEvent(new CustomEvent("mds-open-quiz"));
};

const CHIPS = ["Todas", "Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"];

const CidadesAtendidas = () => {
  const [query, setQuery] = useState("");
  const [activeChip, setActiveChip] = useState("Todas");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CITIES.filter((c) => {
      if (activeChip !== "Todas" && c.name !== activeChip) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.topNeighborhoods.some((b) => b.toLowerCase().includes(q));
    });
  }, [query, activeChip]);

  const canonical = "https://www.mestredosservicos.com.br/cidades-atendidas";

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cidades atendidas — Mestre dos Serviços",
    itemListElement: CITIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://www.mestredosservicos.com.br${c.href}`,
      name: `${c.name} — ${c.state}`,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Atendimento", item: "https://www.mestredosservicos.com.br/locais" },
      { "@type": "ListItem", position: 3, name: "Cidades atendidas", item: canonical },
    ],
  };

  const allFaqs = CITIES.flatMap((c) =>
    (c.faq ?? []).map((f) => ({
      q: `${f.q.replace(/\?$/, "")} (${c.name})?`,
      a: f.a,
    })),
  );
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Cidades Atendidas em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Veja todas as cidades atendidas pelo Mestre dos Serviços: Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Eletricista, encanador, marido de aluguel, TI e CFTV a partir de R$ 99,99 — orçamento grátis pelo WhatsApp."
        />
        <meta name="keywords" content="cidades atendidas curitiba, mestre dos serviços, eletricista são josé dos pinhais, encanador pinhais, marido de aluguel colombo, técnico curitiba e região" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Cidades atendidas — Curitiba e Região Metropolitana" />
        <meta property="og:description" content="Atendimento técnico em 7 cidades do PR. Orçamento grátis pelo WhatsApp." />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />

      <main className="flex-1">
        <section className="bg-hero py-12 md:py-16">
          <div className="container text-center text-primary-foreground">
            <h1 className="font-display text-3xl md:text-5xl font-bold mb-3">Cidades atendidas</h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              Atendimento técnico em Curitiba e toda a Região Metropolitana — serviços a partir de <strong>R$ 99,99</strong> com orçamento grátis pelo WhatsApp.
            </p>
          </div>
        </section>

        <section className="py-8 bg-muted/40 border-b border-border">
          <div className="container max-w-3xl">
            <label htmlFor="city-search" className="sr-only">Buscar cidade ou bairro</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" aria-hidden="true" />
              <Input
                id="city-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar cidade ou bairro (ex.: Batel, Afonso Pena, Colombo)…"
                className="pl-10 h-12 text-base"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Filtrar por cidade">
              {CHIPS.map((chip) => {
                const active = chip === activeChip;
                return (
                  <button
                    key={chip}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveChip(chip)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"}`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container">
            {filtered.length === 0 ? (
              <p className="text-center text-foreground/60">Nenhuma cidade encontrada para essa busca.</p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto">
                {filtered.map((c) => (
                  <article key={c.slug} className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col">
                    <header className="flex items-start gap-3 mb-3">
                      <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <h2 className="font-display text-xl md:text-2xl font-bold">
                          <Link to={c.href} className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                            {c.name} <span className="text-foreground/50 text-base font-normal">/ {c.state}</span>
                          </Link>
                        </h2>
                        <p className="text-foreground/60 text-sm">{c.population}</p>
                      </div>
                    </header>

                    <p className="text-foreground/80 text-sm leading-relaxed mb-4">{c.seo}</p>

                    <ul className="text-xs text-foreground/70 mb-4 space-y-1">
                      {c.highlights.map((h) => (
                        <li key={h} className="flex gap-2"><Check className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" aria-hidden="true" />{h}</li>
                      ))}
                    </ul>

                    {c.topNeighborhoods.length > 0 && (
                      <p className="text-xs text-foreground/60 mb-4">
                        <strong>Bairros:</strong> {c.topNeighborhoods.join(" · ")}
                      </p>
                    )}

                    <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                      <div className="rounded-md bg-muted/60 p-2 text-center">
                        <MessageCircle className="w-4 h-4 mx-auto text-primary" aria-hidden="true" />
                        <span className="block mt-1">Orçamento grátis</span>
                      </div>
                      <div className="rounded-md bg-muted/60 p-2 text-center">
                        <Wallet className="w-4 h-4 mx-auto text-primary" aria-hidden="true" />
                        <span className="block mt-1">Visita R$ 99,99</span>
                      </div>
                      <div className="rounded-md bg-muted/60 p-2 text-center">
                        <Clock className="w-4 h-4 mx-auto text-primary" aria-hidden="true" />
                        <span className="block mt-1">Até 30 min</span>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2">
                      <Button onClick={() => openQuiz(c.name, "city_card")} className="bg-primary hover:bg-primary/90 text-primary-foreground min-h-11">
                        <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                        Agendar via WhatsApp
                      </Button>
                      <Button asChild variant="outline">
                        <Link to={c.href} aria-label={`Abrir página da cidade de ${c.name}`}>Ver página de {c.name}</Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-12 bg-muted/20" aria-labelledby="faq-title">
          <div className="container max-w-3xl">
            <h2 id="faq-title" className="font-display text-2xl md:text-3xl font-bold text-center mb-6">
              Perguntas frequentes por cidade
            </h2>
            <div className="space-y-3">
              {allFaqs.map((f, i) => (
                <details
                  key={i}
                  className="rounded-lg border border-border bg-card p-4 group open:shadow-sm"
                >
                  <summary className="cursor-pointer font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-muted/30">
          <div className="container max-w-3xl text-center">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-3">Por que escolher o Mestre dos Serviços</h2>
            <p className="text-foreground/75 text-sm md:text-base">
              Equipe própria desde 1999, atuando em Curitiba e Região Metropolitana com nota fiscal, garantia mínima de 90 dias e atendimento no mesmo dia para emergências. Solicite seu orçamento sem custo pelo WhatsApp — a visita técnica é abatida 100% do valor final quando o serviço é aprovado.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default CidadesAtendidas;