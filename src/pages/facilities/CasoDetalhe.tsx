import { Link, useParams, Navigate } from "@/lib/router-compat";
import { MapPin, Clock, ShieldCheck, Check, X, ArrowRight, ClipboardList } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import GarantiaBadge from "@/components/GarantiaBadge";
import { Button } from "@/components/ui/button";
import { getCasoBySlug } from "@/data/casesPrediais";

const SITE = "https://www.mestredosservicos.com.br";

const CasoDetalhe = () => {
  const { slug = "" } = useParams();
  const caso = getCasoBySlug(slug);
  if (!caso) return <Navigate to="/facilities/cases" replace />;

  const path = `/facilities/cases/${caso.slug}`;
  const url = `${SITE}${path}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
      { "@type": "ListItem", position: 3, name: "Cases prediais", item: `${SITE}/facilities/cases` },
      { "@type": "ListItem", position: 4, name: caso.titulo, item: url },
    ],
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caso.titulo,
    description: caso.resumo,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Mestre dos Serviços" },
    publisher: { "@id": `${SITE}/#organization` },
    about: caso.servicosRelacionados.map((s) => ({ "@type": "Service", name: s.label, url: `${SITE}${s.to}` })),
    locationCreated: { "@type": "Place", name: `${caso.bairro}, ${caso.cidade}` },
  };

  return (
    <FacilitiesPageShell
      path={path}
      title={`${caso.titulo} | Case Mestre dos Serviços`}
      description={caso.resumo}
      keywords={`case ${caso.cidade.toLowerCase()}, manutenção predial ${caso.bairro.toLowerCase()}, ${caso.segmento.replace("_", " ")} ${caso.cidade.toLowerCase()}`}
      schemas={[breadcrumb, article]}
    >
      <section className="bg-hero py-12 md:py-16">
        <div className="container max-w-4xl">
          <nav aria-label="breadcrumb" className="text-xs text-primary-foreground/70 mb-3">
            <Link to="/facilities" className="hover:underline">Facilities</Link>
            <span className="mx-1">/</span>
            <Link to="/facilities/cases" className="hover:underline">Cases</Link>
          </nav>
          <div className="flex flex-wrap items-center gap-2 text-xs text-primary-foreground/80 mb-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary"><MapPin className="h-3.5 w-3.5" /> {caso.bairro}, {caso.cidade}</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary"><Clock className="h-3.5 w-3.5" /> {caso.duracaoDias} dias</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">{caso.segmentoLabel}</span>
          </div>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-primary-foreground mb-2">{caso.titulo}</h1>
          <p className="text-primary-foreground/85 text-base md:text-lg">{caso.resumo}</p>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-4xl grid md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
            <h2 className="font-display text-lg font-bold text-destructive mb-3 flex items-center gap-2"><X className="h-5 w-5" /> Antes</h2>
            <ul className="space-y-2 text-sm text-foreground/85">{caso.antes.map((a) => <li key={a} className="flex items-start gap-2"><span>•</span><span>{a}</span></li>)}</ul>
          </div>
          <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-5">
            <h2 className="font-display text-lg font-bold text-secondary mb-3 flex items-center gap-2"><Check className="h-5 w-5" /> Depois</h2>
            <ul className="space-y-2 text-sm text-foreground/85">{caso.depois.map((a) => <li key={a} className="flex items-start gap-2"><span>•</span><span>{a}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="font-display text-xl md:text-2xl font-bold text-center mb-5">Garantia entregue</h2>
          <div className="flex justify-center mb-4">
            <GarantiaBadge anos={caso.garantiaAnos} cobertura={caso.observacoes} />
          </div>
          <p className="text-center text-sm text-foreground/65 max-w-2xl mx-auto">
            <strong>Importante:</strong> garantias estendidas (5, 15 ou 30 anos) são válidas <strong>somente com contrato de manutenção preventiva</strong> contratado no mesmo escopo, conforme termo entregue ao gestor. <Link to="/garantias" className="underline text-primary">Veja todas as regras.</Link>
          </p>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-4xl">
          <h2 className="font-display text-xl md:text-2xl font-bold mb-4">Serviços envolvidos neste case</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {caso.servicosRelacionados.map((s) => (
              <Link key={s.to} to={s.to} className="rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition flex items-center justify-between">
                <span className="font-semibold text-foreground">{s.label}</span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-secondary">
        <div className="container text-center max-w-3xl">
          <h2 className="font-display text-xl md:text-2xl font-bold text-secondary-foreground mb-3">
            Tem um cenário parecido em {caso.cidade}?
          </h2>
          <p className="text-secondary-foreground/85 mb-5">
            Abra um chamado já pré-preenchido com base neste case (segmento, bairro e escopo) — geramos um protocolo e
            seguimos no WhatsApp B2B.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="hero" size="lg" className="gap-2">
              <Link
                to={`/facilities/abrir-chamado?${new URLSearchParams({
                  segment: caso.segmento === "alto_padrao" ? "alto_padrao" : caso.segmento === "imobiliaria" ? "imobiliaria" : "condominio",
                  city: `${caso.bairro}, ${caso.cidade}`,
                  fromCase: caso.slug,
                  scroll: "1",
                }).toString()}`}
              >
                <ClipboardList className="h-5 w-5" /> Abrir chamado com base neste case
              </Link>
            </Button>
            <B2BWhatsAppCTA
              segment={caso.segmento === "alto_padrao" ? "alto_padrao" : caso.segmento === "imobiliaria" ? "imobiliaria" : "condominio"}
              city={`${caso.bairro}, ${caso.cidade}`}
              noticeClassName="text-secondary-foreground/80"
            />
          </div>
        </div>
      </section>
    </FacilitiesPageShell>
  );
};

export default CasoDetalhe;