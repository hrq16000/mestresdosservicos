import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { PRERENDER_ROUTES } from "@/seo/routesManifest";

const SITE = "https://www.mestredosservicos.com.br";

const GROUPS: { id: string; label: string; match: (p: string) => boolean }[] = [
  { id: "servicos", label: "Serviços", match: (p) => p.startsWith("/servicos") },
  { id: "bairros", label: "Bairros atendidos", match: (p) => p.startsWith("/bairro") || p.startsWith("/local") },
  { id: "cidades", label: "Cidades e regiões", match: (p) => /-(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara)$/.test(p) },
  { id: "tecnicos", label: "Técnicos por especialidade", match: (p) => p.startsWith("/tecnicos") },
  { id: "eletronicos", label: "Eletrônicos", match: (p) => p.startsWith("/eletronicos") || p.startsWith("/conserto") || p.startsWith("/reparo") },
  { id: "construcao", label: "Construção e reformas", match: (p) => p.startsWith("/construcao") },
  { id: "facilities", label: "Facilities e B2B", match: (p) => p.startsWith("/facilities") },
  { id: "conteudo", label: "Conteúdo e guias", match: (p) => p.startsWith("/blog") || p.startsWith("/guias") || p.startsWith("/problemas") || p.startsWith("/faq") || p.startsWith("/sobre") },
];

const MapaDoSite = () => {
  const routes = PRERENDER_ROUTES.filter(
    (r) => r.path !== "/" && !r.path.includes(":") && !r.path.includes("*") && !r.path.startsWith("/admin"),
  );

  const grouped = GROUPS.map((g) => ({
    ...g,
    items: routes.filter((r) => g.match(r.path)),
  }));
  const claimed = new Set(grouped.flatMap((g) => g.items.map((r) => r.path)));
  const others = routes.filter((r) => !claimed.has(r.path));

  const sections = [...grouped.filter((g) => g.items.length > 0), { id: "outras", label: "Outras páginas", items: others }];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mapa do site — Mestre dos Serviços",
    url: `${SITE}/mapa-do-site`,
    description: "Índice completo de todas as páginas públicas do Mestre dos Serviços.",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Mapa do site | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Índice completo das páginas do Mestre dos Serviços: serviços, bairros de Curitiba e região, técnicos, eletrônicos, construção, facilities e conteúdo."
        />
        <link rel="canonical" href={`${SITE}/mapa-do-site`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="py-10 md:py-14 border-b border-border/40">
          <div className="container max-w-5xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">Mapa do site</h1>
            <p className="text-muted-foreground max-w-2xl">
              Todas as {routes.length} páginas públicas do Mestre dos Serviços, organizadas por tema. Use este índice
              para chegar direto ao serviço, bairro ou cidade que você procura.
            </p>
            <nav aria-label="Seções do mapa do site" className="mt-6 flex flex-wrap gap-2">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-xs font-medium rounded-full border border-border px-3 py-1.5 hover:bg-muted"
                >
                  {s.label} ({s.items.length})
                </a>
              ))}
            </nav>
          </div>
        </section>

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="py-8 border-b border-border/30 scroll-mt-20">
            <div className="container max-w-5xl">
              <h2 className="font-display text-xl md:text-2xl font-bold mb-4">{s.label}</h2>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                {s.items.map((r) => (
                  <li key={r.path} className="text-sm">
                    <Link to={r.path} className="text-muted-foreground hover:text-primary hover:underline break-words">
                      {r.title.split("|")[0].trim()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default MapaDoSite;
