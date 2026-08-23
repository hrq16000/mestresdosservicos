import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Search, Wrench, MapPin, Tag, BookOpen, Filter, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MACRO_NAV } from "@/data/macroNav";
import { locations } from "@/data/locations";
import { ALL_BRANDS } from "@/data/brandsByNiche";
import { ARTICLES } from "@/data/blogArticles";
import { trackSearch, trackWhatsApp } from "@/lib/track";
import { WHATSAPP_NUMBER } from "@/lib/triagemMessage";

const URL = "https://www.mestredosservicos.com.br/buscar";
const SITE = "https://www.mestredosservicos.com.br";

type Group = "Serviços" | "Bairros & Cidades" | "Marcas" | "Blog & FAQ";

interface Entry {
  id: string;
  label: string;
  href: string;
  group: Group;
  hint?: string;
  text: string;
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const buildIndex = (): Entry[] => {
  const out: Entry[] = [];
  MACRO_NAV.forEach((m) => {
    if (m.href) out.push({ id: `macro-${m.key}`, label: m.label, href: m.href, group: "Serviços", hint: "Categoria", text: m.label });
    m.items.forEach((it) =>
      out.push({
        id: `svc-${m.key}-${slugify(it.label)}`,
        label: it.label,
        href: it.href,
        group: "Serviços",
        hint: m.label,
        text: `${it.label} ${m.label} ${it.description ?? ""}`,
      }),
    );
  });
  Object.values(locations).forEach((loc) => {
    out.push({ id: `city-${loc.slug}`, label: loc.name, href: `/${loc.slug}`, group: "Bairros & Cidades", hint: "Cidade", text: loc.name });
    loc.neighborhoods.forEach((b, i) =>
      out.push({
        id: `bairro-${loc.slug}-${slugify(b)}-${i}`,
        label: `${b} — ${loc.name}`,
        href: `/bairros/${loc.slug}/${slugify(b)}`,
        group: "Bairros & Cidades",
        hint: "Bairro",
        text: `${b} ${loc.name}`,
      }),
    );
  });
  ALL_BRANDS.forEach((br) =>
    out.push({
      id: `brand-${slugify(br)}`,
      label: br,
      href: `/servicos?marca=${encodeURIComponent(br)}`,
      group: "Marcas",
      hint: "Marca atendida",
      text: br,
    }),
  );
  ARTICLES.forEach((a) =>
    out.push({
      id: `blog-${a.slug}`,
      label: a.title,
      href: `/blog/${a.slug}`,
      group: "Blog & FAQ",
      hint: a.category ? `Blog · ${a.category}` : "Blog",
      text: `${a.title} ${a.category ?? ""}`,
    }),
  );
  return out;
};

const GROUPS: { key: Group; icon: typeof Wrench }[] = [
  { key: "Serviços", icon: Wrench },
  { key: "Bairros & Cidades", icon: MapPin },
  { key: "Marcas", icon: Tag },
  { key: "Blog & FAQ", icon: BookOpen },
];

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const Buscar = () => {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cidade, setCidade] = useState(params.get("cidade") ?? "");
  const [bairro, setBairro] = useState(params.get("bairro") ?? "");
  const [servico, setServico] = useState(params.get("servico") ?? "");
  const [active, setActive] = useState<Group | "Todos">("Todos");
  const index = useMemo(buildIndex, []);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (q) next.set("q", q); else next.delete("q");
    if (cidade) next.set("cidade", cidade); else next.delete("cidade");
    if (bairro) next.set("bairro", bairro); else next.delete("bairro");
    if (servico) next.set("servico", servico); else next.delete("servico");
    setParams(next, { replace: true });
    if (q.trim().length >= 2) trackSearch({ surface: "buscar_page", label: q.slice(0, 80) });
  }, [q, cidade, bairro, servico]);

  const cities = useMemo(() => Object.values(locations).map((l) => ({ slug: l.slug, name: l.name })), []);
  const bairros = useMemo(() => {
    const loc = Object.values(locations).find((l) => l.slug === cidade);
    return loc ? Array.from(new Set(loc.neighborhoods)) : [];
  }, [cidade]);
  const servicos = useMemo(() => {
    const set = new Set<string>();
    MACRO_NAV.forEach((m) => m.items.forEach((it) => set.add(it.label)));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, []);

  const results = useMemo(() => {
    const terms = [q, cidade ? cities.find((c) => c.slug === cidade)?.name ?? "" : "", bairro, servico]
      .map((t) => norm(String(t).trim()))
      .filter(Boolean);
    if (!terms.length) return index;
    return index.filter((e) => terms.some((t) => norm(e.text).includes(t)));
  }, [q, cidade, bairro, servico, index, cities]);

  const cidadeNome = cities.find((c) => c.slug === cidade)?.name ?? "";
  const waText = [
    "Olá! Vim da busca do site Mestre dos Serviços.",
    servico ? `• Serviço: ${servico}` : null,
    cidadeNome ? `• Cidade: ${cidadeNome}` : null,
    bairro ? `• Bairro: ${bairro}` : null,
    q.trim() ? `• Busca: ${q.trim()}` : null,
    "",
    "Podem me passar orçamento e disponibilidade?",
  ]
    .filter(Boolean)
    .join("\n");
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
  const onWhatsApp = () =>
    trackWhatsApp({
      surface: "buscar_page",
      label: waText.slice(0, 100),
      service: servico || undefined,
      city: cidadeNome || undefined,
      neighborhood: bairro || undefined,
    });

  const suggestions = useMemo(() => (q.trim().length >= 2 ? results.slice(0, 6) : []), [q, results]);

  const filtered = active === "Todos" ? results : results.filter((e) => e.group === active);
  const counts = useMemo(() => {
    const c: Record<string, number> = { Todos: results.length };
    GROUPS.forEach((g) => (c[g.key] = results.filter((e) => e.group === g.key).length));
    return c;
  }, [results]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{q ? `Busca: ${q}` : "Busca inteligente"} | Mestre dos Serviços</title>
        <meta name="description" content="Busca inteligente: serviços, bairros, cidades, marcas e artigos do blog Mestre dos Serviços." />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Busca inteligente | Mestre dos Serviços" />
        <meta property="og:description" content="Busque serviços, bairros, cidades e marcas atendidas em Curitiba e região." />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        {q ? <meta name="robots" content="noindex,follow" /> : null}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Mestre dos Serviços",
            url: SITE,
            potentialAction: {
              "@type": "SearchAction",
              target: { "@type": "EntryPoint", urlTemplate: `${SITE}/buscar?q={search_term_string}` },
              "query-input": "required name=search_term_string",
            },
          })}
        </script>
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-10">
          <div className="container max-w-3xl text-center">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
              Busca inteligente
            </h1>
            <p className="text-primary-foreground/80 text-sm md:text-base mb-5">
              Encontre serviços, bairros, marcas e artigos em um só lugar.
            </p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
              <Input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Buscar serviços, bairros, cidades e marcas"
                placeholder="Ex.: interfone batel, intelbras, montagem ikea, drywall sjp…"
                className="pl-9 h-12 text-base bg-background"
              />
            </div>
            {suggestions.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2 justify-center" aria-label="Sugestões rápidas">
                {suggestions.map((s) => (
                  <li key={`sug-${s.id}`}>
                    <Link
                      to={s.href}
                      onClick={() => trackSearch({ surface: "buscar_suggestion", label: s.label })}
                      className="inline-flex items-center rounded-full bg-background/90 px-3 py-1 text-xs text-foreground hover:bg-background"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 grid gap-2 sm:grid-cols-3 text-left">
              <div>
                <label htmlFor="f-servico" className="block text-xs text-primary-foreground/80 mb-1">Serviço</label>
                <select
                  id="f-servico"
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                  className="w-full h-10 rounded-md border border-border bg-background px-2 text-sm"
                >
                  <option value="">Todos os serviços</option>
                  {servicos.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-cidade" className="block text-xs text-primary-foreground/80 mb-1">Cidade</label>
                <select
                  id="f-cidade"
                  value={cidade}
                  onChange={(e) => { setCidade(e.target.value); setBairro(""); }}
                  className="w-full h-10 rounded-md border border-border bg-background px-2 text-sm"
                >
                  <option value="">Todas as cidades</option>
                  {cities.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-bairro" className="block text-xs text-primary-foreground/80 mb-1">Bairro</label>
                <select
                  id="f-bairro"
                  value={bairro}
                  onChange={(e) => setBairro(e.target.value)}
                  disabled={!bairros.length}
                  className="w-full h-10 rounded-md border border-border bg-background px-2 text-sm disabled:opacity-60"
                >
                  <option value="">{bairros.length ? "Todos os bairros" : "Selecione a cidade"}</option>
                  {bairros.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp com estes filtros
            </a>
          </div>
        </section>

        <section className="py-6 bg-muted/30 sticky top-[148px] md:top-[164px] z-10 border-b border-border/40">
          <div className="container max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-foreground/60 mr-1" />
              {(["Todos", ...GROUPS.map((g) => g.key)] as (Group | "Todos")[]).map((g) => (
                <Button
                  key={g}
                  size="sm"
                  variant={active === g ? "default" : "outline"}
                  onClick={() => setActive(g)}
                >
                  {g} <span className="ml-1.5 text-xs opacity-70">({counts[g] ?? 0})</span>
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 bg-background">
          <div className="container max-w-4xl">
            {filtered.length === 0 ? (
              <div className="text-center py-12" role="status" aria-live="polite">
                <p className="text-foreground/70">
                  Nada encontrado{q ? <> para <strong>{q}</strong></> : null}. Tente outra palavra ou use os atalhos abaixo.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {["/servicos", "/areas-atendidas", "/precos", "/contato"].map((href) => (
                    <Link
                      key={href}
                      to={href}
                      onClick={() => trackSearch({ surface: "buscar_empty_fallback", label: href })}
                      className="rounded-full border border-border px-3 py-1.5 text-sm hover:bg-muted"
                    >
                      {href}
                    </Link>
                  ))}
                </div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsApp}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedir ajuda no WhatsApp
                </a>
              </div>
            ) : (
              <ul className="divide-y divide-border/50 rounded-xl border border-border/50 bg-card overflow-hidden">
                {filtered.slice(0, 200).map((e) => {
                  const Icon = GROUPS.find((g) => g.key === e.group)?.icon ?? Wrench;
                  return (
                    <li key={e.id}>
                      <Link
                        to={e.href}
                        onClick={() => trackSearch({ surface: "buscar_result", label: e.label })}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
                      >
                        <Icon className="h-4 w-4 text-secondary shrink-0" />
                        <span className="flex-1 truncate">{e.label}</span>
                        <span className="text-xs text-foreground/55 shrink-0">{e.hint}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            {filtered.length > 200 && (
              <p className="text-center text-xs text-foreground/55 mt-3">
                Mostrando os 200 primeiros resultados — refine sua busca.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Buscar;
