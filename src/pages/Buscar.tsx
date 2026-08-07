import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Search, Wrench, MapPin, Tag, BookOpen, Filter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MACRO_NAV } from "@/data/macroNav";
import { locations } from "@/data/locations";
import { ALL_BRANDS } from "@/data/brandsByNiche";
import { ARTICLES } from "@/data/blogArticles";
import { trackSearch } from "@/lib/track";

const URL = "https://www.mestredosservicos.com.br/buscar";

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
    loc.neighborhoods.forEach((b) =>
      out.push({
        id: `bairro-${loc.slug}-${slugify(b)}`,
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
  const [active, setActive] = useState<Group | "Todos">("Todos");
  const index = useMemo(buildIndex, []);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (q) next.set("q", q); else next.delete("q");
    setParams(next, { replace: true });
    if (q.trim().length >= 2) trackSearch({ surface: "buscar_page", label: q.slice(0, 80) });
  }, [q]);

  const results = useMemo(() => {
    const needle = norm(q.trim());
    if (!needle) return index;
    return index.filter((e) => norm(e.text).includes(needle));
  }, [q, index]);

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
        <meta name="robots" content="noindex,follow" />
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
                placeholder="Ex.: interfone batel, intelbras, montagem ikea, drywall sjp…"
                className="pl-9 h-12 text-base bg-background"
              />
            </div>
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
              <p className="text-center text-foreground/60 py-12">
                Nada encontrado para <strong>{q}</strong>. Tente outra palavra.
              </p>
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
