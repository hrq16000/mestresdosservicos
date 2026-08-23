import { useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Search, MapPin, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FacilitiesNav from "@/components/FacilitiesNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BAIRROS_TOP } from "@/data/bairroServicos";
import { trackClick } from "@/lib/track";
import {
  BAIRROS_FAQS,
  buildBairrosBreadcrumb,
  buildBairrosFaqSchema,
  buildBairrosItemList,
  dedupedBairros,
} from "@/lib/locationSchemas";

const CHIPS = ["Todas", "Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo", "Piraquara"];

const openQuiz = (placement: string, city?: string, neighborhood?: string) => {
  if (typeof window === "undefined") return;
  trackClick({
    event: "agendar_whatsapp_click",
    category: "conversion",
    label: neighborhood ? `${neighborhood} - ${city}` : city ?? "geral",
    placement,
    surface: "bairros_atendidos",
    city,
    neighborhood,
  });
  window.dispatchEvent(new CustomEvent("mds-open-quiz"));
};

const allBairros = dedupedBairros;

const BairrosAtendidos = () => {
  const [query, setQuery] = useState("");
  const [activeChip, setActiveChip] = useState("Todas");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allBairros.filter((b) => {
      if (activeChip !== "Todas" && b.cidade !== activeChip) return false;
      if (!q) return true;
      return b.bairro.toLowerCase().includes(q) || b.cidade.toLowerCase().includes(q);
    });
  }, [query, activeChip]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof allBairros>();
    for (const b of filtered) {
      const list = map.get(b.cidade) ?? [];
      list.push(b);
      map.set(b.cidade, list);
    }
    return [...map.entries()].sort(([a], [c]) => a.localeCompare(c, "pt-BR"));
  }, [filtered]);

  const canonical = "https://www.mestredosservicos.com.br/bairros-atendidos";

  const itemListSchema = buildBairrosItemList(allBairros);
  const breadcrumbSchema = buildBairrosBreadcrumb();
  const faqs = BAIRROS_FAQS;
  const faqSchema = buildBairrosFaqSchema();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Bairros Atendidos em Curitiba, SJP e Pinhais | Mestre dos Serviços</title>
        <meta
          name="description"
          content={`Lista completa de bairros atendidos pelo Mestre dos Serviços em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo (${allBairros.length}+ bairros). Eletricista, encanador, marido de aluguel, TI e CFTV a partir de R$ 99,99 — orçamento grátis pelo WhatsApp.`}
        />
        <meta name="keywords" content="bairros atendidos curitiba, bairros são josé dos pinhais, eletricista bairro, encanador bairro, marido de aluguel bairro, técnico curitiba e região" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Bairros atendidos — Curitiba e Região" />
        <meta property="og:description" content={`${allBairros.length}+ bairros cobertos. Orçamento grátis pelo WhatsApp.`} />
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
            <h1 className="font-display text-3xl md:text-5xl font-bold mb-3">Bairros atendidos</h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              {allBairros.length}+ bairros em Curitiba e Região — atendimento técnico a partir de <strong>R$ 99,99</strong> com orçamento grátis pelo WhatsApp.
            </p>
          </div>
        </section>

        <section className="py-8 bg-muted/40 border-b border-border">
          <div className="container max-w-3xl">
            <label htmlFor="bairro-search" className="sr-only">Buscar bairro</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" aria-hidden="true" />
              <Input
                id="bairro-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar bairro (ex.: Batel, Centro, Afonso Pena)…"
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
          <div className="container max-w-6xl">
            {grouped.length === 0 ? (
              <p className="text-center text-foreground/60">Nenhum bairro encontrado.</p>
            ) : (
              <div className="space-y-10">
                {grouped.map(([cidade, lista]) => (
                  <section key={cidade} aria-labelledby={`cidade-${cidade}`}>
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <h2 id={`cidade-${cidade}`} className="font-display text-xl md:text-2xl font-bold flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                        {cidade}
                        <span className="text-foreground/50 text-sm font-normal">({lista.length} bairros)</span>
                      </h2>
                      <Button size="sm" onClick={() => openQuiz("city_section", cidade)} className="bg-primary hover:bg-primary/90 text-primary-foreground min-h-11">
                        <MessageCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                        Agendar via WhatsApp
                      </Button>
                    </div>
                    <ul className="grid gap-1.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-sm">
                      {lista
                        .slice()
                        .sort((a, b) => a.bairro.localeCompare(b.bairro, "pt-BR"))
                        .map((b) => (
                          <li key={`${b.citySlug}-${b.bairroSlug}`}>
                            <Link
                              to={`/${b.citySlug}`}
                              className="block px-3 py-2 rounded-md border border-border bg-card hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {b.bairro}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-12 bg-muted/20" aria-labelledby="bairros-faq-title">
          <div className="container max-w-3xl">
            <h2 id="bairros-faq-title" className="font-display text-2xl md:text-3xl font-bold text-center mb-6">
              Perguntas frequentes — atendimento por bairro
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="rounded-lg border border-border bg-card p-4 open:shadow-sm">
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
            <h2 className="font-display text-xl md:text-2xl font-bold mb-3">Atendimento em todo seu bairro</h2>
            <p className="text-foreground/75 text-sm md:text-base mb-4">
              Eletricista, encanador, marido de aluguel, pintor, suporte de TI e CFTV em mais de {allBairros.length} bairros de Curitiba e Região. Orçamento grátis pelo WhatsApp, visita técnica R$ 99,99 (até 30 min) abatida 100% se o serviço for aprovado.
            </p>
            <Button size="lg" onClick={() => openQuiz("final_cta")} className="bg-primary hover:bg-primary/90 text-primary-foreground min-h-11">
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Agendar via WhatsApp
            </Button>
          </div>
        </section>

        <FacilitiesNav currentPath="/bairros-atendidos" />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default BairrosAtendidos;