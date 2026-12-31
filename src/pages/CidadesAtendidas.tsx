import { useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Search, MapPin, MessageCircle, Clock, Wallet, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FacilitiesNav from "@/components/FacilitiesNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { trackClick } from "@/lib/track";
import {
  buildCidadesBreadcrumb,
  buildCidadesFaqSchema,
  buildCidadesFaqs,
  buildCidadesItemList,
} from "@/lib/locationSchemas";
import { CIDADES_ATENDIDAS, type CidadeAtendida } from "@/data/cidadesAtendidas";

type CityCard = CidadeAtendida;
const CITIES: CityCard[] = CIDADES_ATENDIDAS;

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

  const itemListSchema = buildCidadesItemList(CITIES);
  const breadcrumbSchema = buildCidadesBreadcrumb();
  const allFaqs = buildCidadesFaqs(CITIES);
  const faqSchema = buildCidadesFaqSchema(CITIES);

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

      <main id="main-content" className="flex-1">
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
                    className={`px-3 py-1.5 rounded-full text-sm border transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"}`}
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
                          <Link to={c.href} className="hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded">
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
                        <span className="block mt-1">Até 20 min</span>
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
                  <summary className="cursor-pointer font-medium text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded">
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

        <FacilitiesNav currentPath="/cidades-atendidas" />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default CidadesAtendidas;