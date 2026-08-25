import { useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Camera, MapPin, ShieldCheck, ArrowRight, ClipboardList, Filter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import { Button } from "@/components/ui/button";
import { CASES_PREDIAIS } from "@/data/casesPrediais";
import { CASE_BAIRROS, CASE_SEGMENTS, CASE_SERVICES, SEGMENT_LABEL } from "@/data/casesByService";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/cases-b2b`;

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Cases B2B Mestre dos Serviços — Condomínios, Imobiliárias e Alto Padrão",
  url: URL,
  hasPart: CASES_PREDIAIS.map((c) => ({
    "@type": "CreativeWork",
    name: c.titulo,
    url: `${SITE}/facilities/cases/${c.slug}`,
  })),
};

const CasosB2B = () => {
  const [segment, setSegment] = useState<"all" | (typeof CASE_SEGMENTS)[number]>("all");
  const [bairro, setBairro] = useState<string>("all");
  const [service, setService] = useState<string>("all");

  const items = useMemo(
    () =>
      CASES_PREDIAIS.filter((c) => {
        if (segment !== "all" && c.segmento !== segment) return false;
        if (bairro !== "all" && `${c.bairro} — ${c.cidade}` !== bairro) return false;
        if (service !== "all" && !c.servicosRelacionados.some((s) => s.to === service))
          return false;
        return true;
      }),
    [segment, bairro, service],
  );

  return (
    <>
      <Helmet>
        <title>Cases B2B Anonimizados | Condomínios, Imobiliárias e Alto Padrão — Curitiba e SJP</title>
        <meta
          name="description"
          content="Cases B2B reais (anonimizados por bairro e tipo de ativo) de manutenção predial, PMOC, impermeabilização e reforma alto padrão em Curitiba e São José dos Pinhais. Filtre por segmento e abra um chamado pré-preenchido."
        />
        <meta
          name="keywords"
          content="cases b2b curitiba, manutenção predial condomínio, imobiliária reforma curitiba, alto padrão ecoville, PMOC cases"
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Cases B2B Mestre dos Serviços — Condomínios e Imobiliárias" />
        <meta property="og:url" content={URL} />
        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-hero py-14 md:py-20">
            <div className="container max-w-4xl text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Camera className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
                Cases B2B — anonimizados por bairro e tipo de ativo
              </h1>
              <p className="text-primary-foreground/85 text-lg mb-5">
                Histórias reais de <strong>condomínios</strong>, <strong>imobiliárias</strong> e residências{" "}
                <strong>alto padrão</strong> em Curitiba e São José dos Pinhais. Cada case já carrega o
                <strong> escopo</strong>, a <strong>garantia</strong> entregue e o botão de abertura de
                chamado pré-preenchido.
              </p>
              <div className="flex justify-center">
                <B2BWhatsAppCTA
                  segment="condominio"
                  label="Quero um case como estes"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </section>

          <section className="py-8 bg-background border-b border-border/50">
            <div className="container max-w-5xl">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 text-foreground/70">
                  <Filter className="h-4 w-4" /> Filtros:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSegment("all")}
                    className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                      segment === "all"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border text-foreground/70 hover:border-primary/40"
                    }`}
                  >
                    Todos os segmentos
                  </button>
                  {CASE_SEGMENTS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSegment(s)}
                      className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                        segment === s
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card border-border text-foreground/70 hover:border-primary/40"
                      }`}
                    >
                      {SEGMENT_LABEL[s]}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setBairro("all")}
                    className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                      bairro === "all"
                        ? "bg-secondary text-secondary-foreground border-secondary"
                        : "bg-card border-border text-foreground/70 hover:border-secondary/40"
                    }`}
                  >
                    Todos os bairros
                  </button>
                  {CASE_BAIRROS.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBairro(b)}
                      className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                        bairro === b
                          ? "bg-secondary text-secondary-foreground border-secondary"
                          : "bg-card border-border text-foreground/70 hover:border-secondary/40"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setService("all")}
                    className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                      service === "all"
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-card border-border text-foreground/70 hover:border-accent/40"
                    }`}
                  >
                    Todos os serviços
                  </button>
                  {CASE_SERVICES.map((s) => (
                    <button
                      key={s.to}
                      onClick={() => setService(s.to)}
                      className={`px-3 py-1 rounded-full border text-xs font-semibold transition ${
                        service === s.to
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-card border-border text-foreground/70 hover:border-accent/40"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container max-w-6xl">
              {items.length === 0 ? (
                <p className="text-center text-foreground/80">
                  Nenhum case com esses filtros — ajuste o segmento, bairro ou serviço acima.
                </p>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((c) => {
                    const segmentFunnel =
                      c.segmento === "alto_padrao"
                        ? "alto_padrao"
                        : c.segmento === "imobiliaria"
                          ? "imobiliaria"
                          : "condominio";
                    const funnelHref = `/facilities/abrir-chamado?${new URLSearchParams({
                      segment: segmentFunnel,
                      city: `${c.bairro}, ${c.cidade}`,
                      fromCase: c.slug,
                      service: c.servicosRelacionados[0]?.label ?? "",
                      scroll: "1",
                    }).toString()}`;
                    return (
                      <article
                        key={c.slug}
                        className="rounded-xl border border-border/60 bg-card p-5 flex flex-col hover:shadow-md transition"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/80 mb-2">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" /> {c.bairro}, {c.cidade}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5" /> {c.garantiaAnos} anos
                          </span>
                          <span className="inline-flex items-center gap-1">
                            {SEGMENT_LABEL[c.segmento]}
                          </span>
                        </div>
                        <h2 className="font-display text-base md:text-lg font-bold text-foreground leading-snug mb-1">
                          <Link
                            to={`/facilities/cases/${c.slug}`}
                            className="hover:text-primary"
                          >
                            {c.titulo}
                          </Link>
                        </h2>
                        <p className="text-sm text-foreground/70 mb-3 line-clamp-3">{c.resumo}</p>
                        <div className="text-xs text-foreground/80 mb-3">
                          <strong className="text-foreground/80">Serviços:</strong>{" "}
                          {c.servicosRelacionados.map((s, i) => (
                            <span key={s.to}>
                              <Link to={s.to} className="underline text-primary">
                                {s.label}
                              </Link>
                              {i < c.servicosRelacionados.length - 1 ? " · " : ""}
                            </span>
                          ))}
                        </div>
                        <div className="mt-auto flex flex-col gap-2">
                          <Button asChild variant="hero" size="sm" className="gap-1">
                            <Link to={funnelHref}>
                              <ClipboardList className="h-4 w-4" /> Abrir chamado com base neste case
                            </Link>
                          </Button>
                          <Link
                            to={`/facilities/cases/${c.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline self-start"
                          >
                            Ver case completo <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="py-12 bg-secondary">
            <div className="container text-center max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
                Tem um cenário parecido?
              </h2>
              <p className="text-secondary-foreground/85 mb-5">
                Abra um chamado B2B e seguimos pelo WhatsApp dedicado com SLA e protocolo.
              </p>
              <div className="flex justify-center">
                <B2BWhatsAppCTA segment="condominio" noticeClassName="text-secondary-foreground/80" />
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default CasosB2B;