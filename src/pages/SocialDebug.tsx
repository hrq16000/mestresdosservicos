import { Helmet } from "@/lib/helmet-compat";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, ExternalLink } from "lucide-react";

/**
 * /social-debug
 * Inspeciona meta tags sociais (og:*, twitter:*, canonical, favicon)
 * da rota atual e lista rotas-chave para o usuário verificar uma a uma.
 * Útil para depurar previews em redes sociais, sem depender de scrapers externos.
 */

const ROUTES_TO_TEST = [
  "/",
  "/precos",
  "/servicos",
  "/eletrica",
  "/hidraulica",
  "/informatica",
  "/cftv",
  "/assistencia-tecnica",
  "/equipamentos/conserto-tv",
  "/curitiba",
  "/sao-jose-dos-pinhais",
  "/pinhais",
  "/colombo",
  "/araucaria",
  "/campo-largo",
  "/bairro/centro-curitiba",
];

type MetaSnapshot = {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  twitterCard: string;
  twitterImage: string;
  favicon: string;
  hasJsonLd: boolean;
};

const readMeta = (): MetaSnapshot => {
  const get = (sel: string, attr = "content") =>
    (document.head.querySelector(sel) as HTMLMetaElement | HTMLLinkElement | null)?.getAttribute(attr) || "";
  return {
    title: document.title,
    description: get('meta[name="description"]'),
    canonical: get('link[rel="canonical"]', "href"),
    ogTitle: get('meta[property="og:title"]'),
    ogDescription: get('meta[property="og:description"]'),
    ogImage: get('meta[property="og:image"]'),
    ogUrl: get('meta[property="og:url"]'),
    twitterCard: get('meta[name="twitter:card"]'),
    twitterImage: get('meta[name="twitter:image"]'),
    favicon:
      get('link[rel="icon"]', "href") ||
      get('link[rel="shortcut icon"]', "href") ||
      get('link[rel="apple-touch-icon"]', "href"),
    hasJsonLd: !!document.head.querySelector('script[type="application/ld+json"]'),
  };
};

const Field = ({
  label,
  value,
  ok,
  isImage,
}: {
  label: string;
  value: string;
  ok: boolean;
  isImage?: boolean;
}) => (
  <div className="flex items-start gap-3 py-2 border-b last:border-b-0">
    <div className="mt-0.5">
      {ok ? (
        <CheckCircle2 className="h-4 w-4 text-green-600" />
      ) : (
        <AlertTriangle className="h-4 w-4 text-amber-500" />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
      {value ? (
        <div className="text-sm break-all">{value}</div>
      ) : (
        <div className="text-sm italic text-muted-foreground">(ausente)</div>
      )}
      {isImage && value ? (
        <img
          src={value}
          alt={`Preview ${label}`}
          className="mt-2 max-h-32 rounded border"
          loading="lazy"
        />
      ) : null}
    </div>
  </div>
);

const SocialDebug = () => {
  const routeLocation = useLocation();
  const currentPath = routeLocation.pathname;
  const [snap, setSnap] = useState<MetaSnapshot | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    // pequeno delay para garantir que Helmet aplicou as tags
    const t = setTimeout(() => setSnap(readMeta()), 300);
    return () => clearTimeout(t);
  }, [tick]);

  const json = useMemo(() => (snap ? JSON.stringify(snap, null, 2) : ""), [snap]);

  const downloadJson = () => {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `social-debug-${currentPath.replace(/\//g, "_") || "root"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Helmet>
        <title>Social Debug | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-8 space-y-6">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Social Debug</h1>
              <p className="text-sm text-muted-foreground">
                Inspecione meta tags sociais (og:*, twitter:*, canonical, favicon)
                aplicadas pela rota atual. Abra cada rota da lista para validar
                individualmente.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTick((t) => t + 1)}
                className="text-sm px-3 py-1.5 rounded-md border hover:bg-muted"
              >
                Recarregar leitura
              </button>
              <button
                onClick={downloadJson}
                className="text-sm px-3 py-1.5 rounded-md border hover:bg-muted"
              >
                Exportar JSON
              </button>
            </div>
          </header>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold">Rota atual: {currentPath}</h2>
                <Badge variant={snap?.hasJsonLd ? "default" : "secondary"}>
                  {snap?.hasJsonLd ? "JSON-LD presente" : "Sem JSON-LD"}
                </Badge>
              </div>
              {snap && (
                <div>
                  <Field label="Title" value={snap.title} ok={!!snap.title && snap.title.length < 70} />
                  <Field label="Description" value={snap.description} ok={!!snap.description && snap.description.length < 170} />
                  <Field label="Canonical" value={snap.canonical} ok={!!snap.canonical} />
                  <Field label="og:title" value={snap.ogTitle} ok={!!snap.ogTitle} />
                  <Field label="og:description" value={snap.ogDescription} ok={!!snap.ogDescription} />
                  <Field label="og:url" value={snap.ogUrl} ok={!!snap.ogUrl} />
                  <Field label="og:image" value={snap.ogImage} ok={!!snap.ogImage} isImage />
                  <Field label="twitter:card" value={snap.twitterCard} ok={!!snap.twitterCard} />
                  <Field label="twitter:image" value={snap.twitterImage} ok={!!snap.twitterImage} isImage />
                  <Field label="favicon" value={snap.favicon} ok={!!snap.favicon} isImage />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h2 className="font-semibold mb-3">Rotas para verificar</h2>
              <p className="text-sm text-muted-foreground mb-3">
                Abra cada rota em uma nova aba e volte aqui (ou navegue dentro do site)
                para inspecionar. Para validação real do scraper externo, use o{" "}
                <a
                  href="https://www.opengraph.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  opengraph.xyz
                </a>
                .
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
                {ROUTES_TO_TEST.map((r) => (
                  <li key={r}>
                    <Link to={r} className="text-primary hover:underline inline-flex items-center gap-1">
                      {r} <ExternalLink className="h-3 w-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {snap && (
            <Card>
              <CardContent className="p-4">
                <h2 className="font-semibold mb-3">Snapshot JSON</h2>
                <pre className="text-xs bg-muted p-3 rounded overflow-x-auto">{json}</pre>
              </CardContent>
            </Card>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SocialDebug;