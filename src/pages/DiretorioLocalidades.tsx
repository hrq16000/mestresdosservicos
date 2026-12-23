import { useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import SsrJsonLd from "@/components/SsrJsonLd";
import { Link } from "@/lib/router-compat";
import { Input } from "@/components/ui/input";
import { startingCopyFor } from "@/config/serviceStartingCopy";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { SERVICOS_BAIRRO, BAIRROS_TOP } from "@/data/bairroServicos";
import { CURATED_BAIRRO_PAGES } from "@/data/areaLinks";

const SITE = "https://www.mestredosservicos.com.br";
const CANONICAL = `${SITE}/diretorio-de-localidades`;

/**
 * Hub de arquitetura da informação (diretório).
 *
 * Diferenciação editorial obrigatória (evita canibalização):
 *  - /areas-atendidas  → mapa, ETA de deslocamento e conversão direta no WhatsApp.
 *  - /diretorio-de-localidades (esta) → índice navegável cidade → bairro → serviço,
 *    sem mapa, sem FAQ e sem CTA de orçamento no corpo. Só links internos.
 *
 * Schemas: apenas BreadcrumbList + CollectionPage/ItemList de navegação. Não
 * emite LocalBusiness/FAQPage — essas entidades já existem nas rotas de destino.
 */

const CIDADES = [
  { name: "Curitiba", slug: "curitiba" },
  { name: "São José dos Pinhais", slug: "sao-jose-dos-pinhais" },
  { name: "Pinhais", slug: "pinhais" },
  { name: "Colombo", slug: "colombo" },
  { name: "Araucária", slug: "araucaria" },
  { name: "Campo Largo", slug: "campo-largo" },
  { name: "Piraquara", slug: "piraquara" },
];

const bairrosPorCidade = (citySlug: string) =>
  BAIRROS_TOP.filter((b) => b.citySlug === citySlug);

const curatedFor = (citySlug: string, bairroSlug: string) =>
  Object.entries(CURATED_BAIRRO_PAGES).find(([key]) => {
    const [c, b] = key.split(":");
    return c === citySlug && (b === bairroSlug || `${b}-${citySlug}` === bairroSlug || bairroSlug.startsWith(b));
  })?.[1];

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

/** Valor inicial (numérico, para ordenação) e janela de atendimento por serviço. */
const SERVICE_META: Record<string, { price: number; priceLabel: string; window: string; speed: number }> = {
  eletricista: { price: 99.99, priceLabel: "a partir de R$ 99,99", window: "rápidos em 30 min · plantão 24h", speed: 1 },
  encanador: { price: 99.99, priceLabel: "a partir de R$ 99,99", window: "vazamento ativo em até 2h", speed: 1 },
  marido: { price: 99.99, priceLabel: "a partir de R$ 99,99", window: "agendamento em até 24h", speed: 3 },
  informatica: { price: 99.99, priceLabel: "a partir de R$ 99,99", window: "diagnóstico em 30 min · laudo 24h", speed: 2 },
  cftv: { price: 149.99, priceLabel: "a partir de R$ 149,99", window: "agendamento em até 24h", speed: 3 },
  pintor: { price: 19.99, priceLabel: "a partir de R$ 19,99/m²", window: "retoque em 2h · ambiente em 24h", speed: 2 },
};

const metaFor = (key: string) =>
  SERVICE_META[key] ?? {
    price: 99.99,
    priceLabel: startingCopyFor(key)?.from ?? "a partir de R$ 99,99",
    window: startingCopyFor(key)?.window ?? "agendamento em até 24h",
    speed: 3,
  };

type SortKey = "alfabetica" | "preco" | "disponibilidade";

const DiretorioLocalidades = () => {
  const [query, setQuery] = useState("");
  const [servico, setServico] = useState<string>("todos");
  const [sort, setSort] = useState<SortKey>("alfabetica");

  const cidades = CIDADES.map((c) => ({ ...c, bairros: bairrosPorCidade(c.slug) })).filter(
    (c) => c.bairros.length > 0,
  );
  const totalRotas = cidades.reduce((acc, c) => acc + c.bairros.length * SERVICOS_BAIRRO.length, 0);

  /** Serviços exibidos por bairro, filtrados e ordenados conforme os controles. */
  const servicosVisiveis = useMemo(() => {
    const base = servico === "todos" ? SERVICOS_BAIRRO : SERVICOS_BAIRRO.filter((s) => s.key === servico);
    const list = [...base];
    if (sort === "preco") list.sort((a, b) => metaFor(a.key).price - metaFor(b.key).price);
    else if (sort === "disponibilidade") list.sort((a, b) => metaFor(a.key).speed - metaFor(b.key).speed);
    else list.sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
    return list;
  }, [servico, sort]);

  /** Cidades/bairros filtrados pela busca textual (bairro ou cidade). */
  const cidadesFiltradas = useMemo(() => {
    const q = normalize(query);
    if (!q) return cidades;
    return cidades
      .map((c) => ({
        ...c,
        bairros: normalize(c.name).includes(q)
          ? c.bairros
          : c.bairros.filter((b) => normalize(b.bairro).includes(q)),
      }))
      .filter((c) => c.bairros.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const totalBairrosFiltrados = cidadesFiltradas.reduce((a, c) => a + c.bairros.length, 0);


  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Diretório de localidades", item: CANONICAL },
    ],
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${CANONICAL}#collection`,
    name: "Diretório de localidades — cidades, bairros e serviços",
    url: CANONICAL,
    description:
      "Índice de navegação por cidade, bairro e serviço técnico atendido em Curitiba e Região Metropolitana.",
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: cidades.length,
      itemListElement: cidades.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        url: `${SITE}/${c.slug}`,
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Diretório de localidades: cidades e bairros | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Diretório de navegação do Mestre dos Serviços: encontre a página do seu bairro e do serviço técnico em Curitiba, São José dos Pinhais, Pinhais, Colombo e região."
        />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content="Diretório de localidades | Mestre dos Serviços" />
        <meta
          property="og:description"
          content="Índice completo de cidades, bairros e serviços técnicos atendidos em Curitiba e Região Metropolitana."
        />
        <meta property="og:url" content={CANONICAL} />
      </Helmet>
      <SsrJsonLd data={{ "@graph": [breadcrumb, collection].map(({ "@context": _c, ...n }) => n), "@context": "https://schema.org" }} />
      <Header />
      <main id="main-content" className="flex-1">
        <section className="border-b border-border/40 py-10 md:py-14">
          <div className="container max-w-5xl">
            <PageBreadcrumbs items={[{ name: "Início", href: "/" }, { name: "Diretório de localidades" }]} />
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Diretório de localidades atendidas
            </h1>
            <p className="text-muted-foreground max-w-3xl">
              Este é o índice de navegação do site: {cidades.length} cidades,{" "}
              {cidades.reduce((a, c) => a + c.bairros.length, 0)} bairros e {totalRotas} páginas de
              serviço por localidade. Para ver o mapa de cobertura e os tempos estimados de
              deslocamento, use a página{" "}
              <Link to="/areas-atendidas" className="underline font-medium">
                áreas atendidas
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-8">
          <div className="container max-w-5xl">
            <nav aria-label="Índice de cidades" className="mb-8 flex flex-wrap gap-2">
              {cidades.map((c) => (
                <a
                  key={c.slug}
                  href={`#${c.slug}`}
                  className="rounded-full border border-border px-3 py-1.5 text-sm hover:border-primary hover:text-primary"
                >
                  {c.name}
                </a>
              ))}
            </nav>

            {/* Busca + filtros do diretório (client-side, sem afetar o SSR/SEO da lista) */}
            <div className="mb-8 rounded-xl border border-border/60 bg-card p-4 md:p-5">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="md:col-span-1">
                  <label htmlFor="dir-busca" className="text-xs uppercase tracking-wide text-muted-foreground">
                    Buscar bairro ou cidade
                  </label>
                  <Input
                    id="dir-busca"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex.: Batel, Pinhais…"
                    className="mt-1"
                    data-testid="diretorio-busca"
                  />
                </div>
                <div>
                  <label htmlFor="dir-servico" className="text-xs uppercase tracking-wide text-muted-foreground">
                    Tipo de serviço
                  </label>
                  <select
                    id="dir-servico"
                    value={servico}
                    onChange={(e) => setServico(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    data-testid="diretorio-servico"
                  >
                    <option value="todos">Todos os serviços</option>
                    {SERVICOS_BAIRRO.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dir-sort" className="text-xs uppercase tracking-wide text-muted-foreground">
                    Ordenar por
                  </label>
                  <select
                    id="dir-sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    data-testid="diretorio-ordem"
                  >
                    <option value="alfabetica">Ordem alfabética</option>
                    <option value="preco">Valor inicial (a partir de R$ 99,99)</option>
                    <option value="disponibilidade">Disponibilidade mais rápida</option>
                  </select>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground" aria-live="polite" data-testid="diretorio-contagem">
                {totalBairrosFiltrados} bairros encontrados · {servicosVisiveis.length} serviços por bairro. Valores
                iniciais a partir de R$ 99,99 (R$ 19,99/m² em pintura); o valor final varia conforme complexidade,
                deslocamento e materiais.
              </p>
            </div>

            {totalBairrosFiltrados === 0 && (
              <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                Nenhum bairro encontrado para “{query}”. Tente outro termo ou consulte a página de{" "}
                <Link to="/areas-atendidas" className="underline font-medium">
                  áreas atendidas
                </Link>
                .
              </p>
            )}

            {cidadesFiltradas.map((c) => (
              <section key={c.slug} id={c.slug} className="mb-12 scroll-mt-24 animate-fade-in">
                <h2 className="font-display text-2xl font-semibold mb-1">
                  <Link to={`/${c.slug}`} className="hover:text-primary">
                    {c.name}
                  </Link>
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  {c.bairros.length} bairros mapeados · {servicosVisiveis.length} serviços por bairro
                </p>
                <ul className="grid gap-6 md:grid-cols-2">
                  {c.bairros.map((b) => {
                    const curated = curatedFor(c.slug, b.bairroSlug);
                    return (
                      <li
                        key={`${c.slug}-${b.bairroSlug}`}
                        className="rounded-lg border border-border/60 p-4 transition-colors duration-200 hover:border-primary/50"
                      >
                        <h3 className="font-semibold mb-2">
                          {curated ? (
                            <Link to={curated} className="hover:text-primary">
                              {b.bairro}
                            </Link>
                          ) : (
                            b.bairro
                          )}
                        </h3>
                        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                          {servicosVisiveis.map((s) => {
                            const meta = metaFor(s.key);
                            return (
                              <li key={s.key}>
                                <Link
                                  to={`/local/${s.key}-${b.bairroSlug}-${c.slug}`}
                                  title={`${s.label} — ${meta.priceLabel} · ${meta.window}`}
                                  className="text-muted-foreground underline-offset-2 transition-colors hover:text-primary hover:underline"
                                >
                                  {s.label}
                                  {servico !== "todos" && (
                                    <span className="ml-1 text-xs text-muted-foreground/80">({meta.priceLabel})</span>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default DiretorioLocalidades;
