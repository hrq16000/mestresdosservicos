import { Helmet } from "@/lib/helmet-compat";
import SsrJsonLd from "@/components/SsrJsonLd";
import { Link } from "@/lib/router-compat";
import { MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import InternalLinkHub from "@/components/InternalLinkHub";
import ServiceAreaMapCuritiba from "@/components/ServiceAreaMapCuritiba";
import BairroQuizChips from "@/components/BairroQuizChips";
import { locations } from "@/data/locations";
import { bairroInternalPath } from "@/data/areaLinks";

const CANONICAL = "https://www.mestredosservicos.com.br/areas-atendidas";

const CIDADES = [
  "curitiba",
  "sao-jose-dos-pinhais",
  "pinhais",
  "colombo",
  "araucaria",
  "campo-largo",
  "piraquara",
] as const;

type CityKey = (typeof CIDADES)[number];

const slugify = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cidades = CIDADES.map((key) => {
  const l = (locations as Record<string, { name: string; slug: string; neighborhoods: string[] }>)[key];
  if (!l) return l;
  // Dedupe por slug: a fonte tem bairros repetidos em algumas cidades.
  const seen = new Set<string>();
  const neighborhoods = l.neighborhoods.filter((b) => {
    const s = slugify(b);
    if (seen.has(s)) return false;
    seen.add(s);
    return true;
  });
  return { ...l, neighborhoods };
}).filter(Boolean);

const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=-49.55%2C-25.68%2C-48.95%2C-25.20&layer=mapnik&marker=-25.4284%2C-49.2733";

/** Estimativa operacional média de deslocamento por cidade (não é promessa contratual). */
const ETA_POR_CIDADE: Record<string, string> = {
  curitiba: "25 a 60 min",
  "sao-jose-dos-pinhais": "45 a 80 min",
  pinhais: "40 a 70 min",
  colombo: "45 a 80 min",
  araucaria: "50 a 90 min",
  "campo-largo": "60 a 100 min",
  piraquara: "60 a 100 min",
};

const FAQS = [
  {
    q: "Quais cidades e bairros vocês atendem em Curitiba e região?",
    a: "Atendemos Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. A lista de bairros por cidade está nesta página. Regiões limítrofes costumam ser atendidas mediante confirmação prévia.",
  },
  {
    q: "Meu bairro não aparece na lista. Vocês atendem mesmo assim?",
    a: "Em muitos casos sim. Envie o bairro e o CEP pelo WhatsApp que confirmamos a cobertura e a janela de atendimento disponível antes de qualquer deslocamento.",
  },
  {
    q: "Em quanto tempo consigo atendimento no meu bairro?",
    a: "O prazo depende da agenda do dia, do tipo de serviço e da distância. Após a triagem com fotos ou vídeos pelo WhatsApp, informamos a janela de atendimento possível antes de fechar o orçamento.",
  },
  {
    q: "Como confirmo que o atendimento no meu endereço está garantido?",
    a: "A confirmação é feita pelo WhatsApp: enviamos por escrito o endereço, a janela de atendimento, o escopo do serviço e o valor de referência. Só há deslocamento após esse aceite.",
  },
  {
    q: "Preciso enviar fotos ou vídeos antes do atendimento?",
    a: "Sim. A triagem com mídia é obrigatória em todos os pedidos. Ela evita visita desnecessária, reduz o tempo de diagnóstico e deixa o orçamento mais preciso.",
  },
  {
    q: "O deslocamento até bairros mais distantes tem custo adicional?",
    a: "Pode haver custo adicional conforme a distância e o horário. Qualquer acréscimo é informado por escrito no WhatsApp antes do agendamento — nunca depois do serviço.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: "Áreas atendidas | Mestre dos Serviços",
      description:
        "Mapa e lista completa de cidades e bairros atendidos pela Mestre dos Serviços em Curitiba e Região Metropolitana.",
      publisher: { "@id": "https://www.mestredosservicos.com.br/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Áreas atendidas", item: CANONICAL },
      ],
    },
    {
      "@type": "ItemList",
      name: "Cidades atendidas",
      itemListElement: cidades.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `https://www.mestredosservicos.com.br/${c.slug}`,
      })),
    },
    // ItemList exclusiva dos bairros COM página indexável. Não replica o
    // LocalBusiness/Service das páginas de bairro — cada rota emite o seu.
    {
      "@type": "ItemList",
      "@id": `${CANONICAL}#bairros`,
      name: "Bairros com página de atendimento",
      itemListElement: cidades
        .flatMap((c) =>
          c.neighborhoods
            .map((b) => {
              const p = bairroInternalPath(c.slug, b);
              return p ? { name: `${b}, ${c.name}`, item: `https://www.mestredosservicos.com.br${p}` } : null;
            })
            .filter(Boolean) as { name: string; item: string }[],
        )
        .map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const AreasAtendidas = () => (
  <>
    <Helmet>
      <title>Áreas atendidas: cidades e bairros | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Veja no mapa e na lista completa todas as cidades e bairros atendidos em Curitiba e Região Metropolitana: elétrica, hidráulica, pintura, TI, CFTV e assistência técnica."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Áreas atendidas | Mestre dos Serviços" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify({ ...schema, "@graph": schema["@graph"].filter((node) => node["@type"] === "FAQPage") })}</script>
    </Helmet>
    <SsrJsonLd data={{ ...schema, "@graph": schema["@graph"].filter((node) => node["@type"] !== "FAQPage") }} />

    <Header />

    <main id="main-content" className="bg-background">
      <section className="border-b border-border bg-muted/30">
        <div className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
          <PageBreadcrumbs
            className="mb-4"
            items={[{ name: "Início", href: "/" }, { name: "Áreas atendidas" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Cobertura</p>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-foreground md:text-4xl">
            Áreas atendidas em Curitiba e Região Metropolitana
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground md:text-base">
            Equipe própria com deslocamento diário por Curitiba e cidades vizinhas. Confira abaixo o mapa da área de
            atuação e a lista de bairros por cidade — se o seu bairro não aparecer, fale conosco: em muitos casos
            atendemos regiões limítrofes no mesmo dia.
          </p>
          <div className="mt-5">
            <WhatsAppCTAButton
              surface="areas_atendidas_hero"
              placement="hero"
              label="Confirmar atendimento no meu bairro"
              showNotice
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Mapa da área de atuação</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Se o mapa não carregar (conexão instável ou navegação sem JavaScript), a{" "}
          <a href="#cidades-e-bairros" className="underline font-semibold">
            lista completa de cidades e bairros
          </a>{" "}
          logo abaixo traz exatamente a mesma cobertura em texto.
        </p>
        <div className="mt-4 overflow-hidden rounded-lg border border-border">
          <iframe
            title="Mapa da área atendida pela Mestre dos Serviços em Curitiba e Região Metropolitana"
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[320px] w-full md:h-[420px]"
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Mapa base: OpenStreetMap. Raio aproximado de atendimento a partir de Curitiba.
        </p>
        <ServiceAreaMapCuritiba className="mt-8" />
      </section>

      <section className="border-t border-border bg-muted/20">
        <div className="container mx-auto max-w-5xl px-4 py-10" id="cidades-e-bairros">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">Cidades e bairros atendidos</h2>
          <div className="mt-6 space-y-8">
            {cidades.map((c) => (
              <article key={c.slug} id={c.slug}>
                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <Link to={`/${c.slug}`} className="underline-offset-2 hover:underline">
                    {c.name}
                  </Link>
                  <span className="text-xs font-normal text-muted-foreground">
                    ({c.neighborhoods.length} bairros listados)
                  </span>
                  <span className="inline-flex items-center rounded-full bg-secondary/15 px-2 py-0.5 text-[11px] font-medium text-foreground/80">
                    Deslocamento estimado: {ETA_POR_CIDADE[c.slug] ?? "sob consulta"}
                  </span>
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  Clique no seu bairro para abrir a triagem com a localidade já preenchida.
                </p>
                <BairroQuizChips
                  city={c.name}
                  citySlug={c.slug}
                  neighborhoods={c.neighborhoods}
                />
                <div className="mt-3">
                  <WhatsAppCTAButton
                    surface="areas_atendidas_cidade"
                    placement="mid"
                    size="sm"
                    variant="outline"
                    defaultCity={c.name}
                    label={`Confirmar atendimento em ${c.name}`}
                  />
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Veja também{" "}
            <Link to="/cidades-atendidas" className="underline font-semibold">
              cidades atendidas
            </Link>{" "}
            e{" "}
            <Link to="/bairros-atendidos" className="underline font-semibold">
              bairros atendidos
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container mx-auto max-w-5xl px-4 py-10">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">
            Perguntas frequentes sobre cobertura e atendimento
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Quer ver relatos de clientes atendidos em Curitiba e região antes de decidir? Confira a{" "}
            <Link to="/depoimentos" className="underline font-semibold">
              página de depoimentos verificados
            </Link>
            .
          </p>
          <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-4 py-3">
                <summary className="cursor-pointer list-none text-sm font-semibold text-card-foreground md:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-6">
            <WhatsAppCTAButton
              surface="areas_atendidas_faq"
              placement="final"
              label="Confirmar cobertura no meu endereço"
              showNotice
            />
          </div>
        </div>
      </section>

      <section className="py-8 border-t border-border/40">
        <div className="container max-w-4xl text-sm text-muted-foreground">
          Procurando a página exata do seu bairro e serviço? Consulte o{" "}
          <Link to="/diretorio-de-localidades" className="underline font-medium text-foreground">
            diretório completo de localidades
          </Link>{" "}
          — índice cidade → bairro → serviço.
        </div>
      </section>

      <InternalLinkHub
        title="Links úteis para decidir mais rápido"
        exclude={["/areas-atendidas"]}
      />
    </main>

    <Footer />
    <WhatsAppFloat />
  </>
);

export default AreasAtendidas;