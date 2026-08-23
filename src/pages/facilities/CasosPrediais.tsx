import { Link } from "@/lib/router-compat";
import { MapPin, Clock, ShieldCheck, ArrowRight, Camera } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import { CASES_PREDIAIS } from "@/data/casesPrediais";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/cases";

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Cases prediais", item: `${SITE}${PATH}` },
  ],
};

const ITEMLIST = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: CASES_PREDIAIS.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE}/facilities/cases/${c.slug}`,
    name: c.titulo,
  })),
};

const CasosPrediais = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Cases de Manutenção Predial em Curitiba e São José dos Pinhais | Mestre dos Serviços"
    description="Cases reais (antes e depois) de manutenção predial, PMOC, impermeabilização, CFTV e reforma alto padrão em Curitiba e São José dos Pinhais. Veja escopo, prazo e garantia entregue ao síndico."
    keywords="cases manutenção predial curitiba, antes e depois condomínio, reforma cobertura alto padrão, PMOC SJP"
    schemas={[BREADCRUMB, ITEMLIST]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <Camera className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Cases de manutenção predial: antes e depois
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-5">
          Histórias reais de condomínios, imobiliárias e residências alto padrão em
          <strong> Curitiba</strong> e <strong>São José dos Pinhais</strong>. Escopo executado,
          prazo de obra e termo de garantia entregue ao síndico ou ao proprietário.
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="condominio" label="Quero uma proposta como esta" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 gap-5">
          {CASES_PREDIAIS.map((c) => (
            <article key={c.slug} className="rounded-xl border border-border/60 bg-card p-6 hover:shadow-md transition">
              <header className="mb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/70 mb-2">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {c.bairro}, {c.cidade}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.duracaoDias} dias</span>
                  <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> {c.garantiaAnos} anos</span>
                </div>
                <h2 className="font-display text-lg md:text-xl font-bold text-foreground mb-1">
                  <Link to={`/facilities/cases/${c.slug}`} className="hover:text-primary">{c.titulo}</Link>
                </h2>
                <p className="text-sm text-foreground/70">{c.resumo}</p>
              </header>
              <div className="grid sm:grid-cols-2 gap-3 mt-3 text-xs">
                <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3">
                  <div className="font-semibold text-destructive mb-1">Antes</div>
                  <ul className="space-y-1 text-foreground/80">{c.antes.slice(0, 2).map((a) => <li key={a}>• {a}</li>)}</ul>
                </div>
                <div className="rounded-lg border border-secondary/40 bg-secondary/10 p-3">
                  <div className="font-semibold text-secondary mb-1">Depois</div>
                  <ul className="space-y-1 text-foreground/80">{c.depois.slice(0, 2).map((a) => <li key={a}>• {a}</li>)}</ul>
                </div>
              </div>
              <div className="mt-4">
                <Link to={`/facilities/cases/${c.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Ver case completo <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
          Quer um case como estes no seu ativo?
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          Receba uma proposta de manutenção predial sob medida no WhatsApp B2B.
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="condominio" noticeClassName="text-secondary-foreground/80" />
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default CasosPrediais;