import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ExternalLink, AlertCircle, Search, BarChart3, Globe } from "lucide-react";
import { PRERENDER_ROUTES } from "@/seo/routesManifest";

const SITE = "https://mestredosservicos.com.br";
const GSC = `https://search.google.com/search-console?resource_id=sc-domain%3Amestredosservicos.com.br`;

const SITEMAPS = [
  "/sitemap-index.xml",
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-neighborhoods.xml",
  "/sitemap-blog.xml",
  "/sitemap-tecnicos.xml",
  "/sitemap-eletronicos.xml",
  "/sitemap-construcao.xml",
  "/sitemap-premium.xml",
];

const CHECKLIST: { label: string; gsc: string }[] = [
  { label: "Re-enviar sitemap-index.xml no Search Console", gsc: `${GSC}&id=sitemaps` },
  { label: "Verificar Cobertura: páginas indexadas vs descobertas", gsc: `${GSC}&id=indexing` },
  { label: "Conferir Core Web Vitals (LCP, INP, CLS)", gsc: `${GSC}&id=core-web-vitals` },
  { label: "Monitorar Discover - cliques e impressões", gsc: `${GSC}&id=discover` },
  { label: "Validar Rich Results: Article, FAQ, LocalBusiness", gsc: "https://search.google.com/test/rich-results?url=" + encodeURIComponent(SITE) },
  { label: "Conferir cobertura mobile (mobile-first index)", gsc: `${GSC}&id=mobile-usability` },
];

const SeoPanel = () => {
  const [sitemaps, setSitemaps] = useState<Record<string, "ok" | "fail" | "loading">>({});

  useEffect(() => {
    SITEMAPS.forEach((p) => {
      setSitemaps((s) => ({ ...s, [p]: "loading" }));
      fetch(p, { method: "HEAD" })
        .then((r) => setSitemaps((s) => ({ ...s, [p]: r.ok ? "ok" : "fail" })))
        .catch(() => setSitemaps((s) => ({ ...s, [p]: "fail" })));
    });
  }, []);

  const stats = useMemo(() => {
    const total = PRERENDER_ROUTES.length;
    const blog = PRERENDER_ROUTES.filter((r) => r.path.startsWith("/blog/")).length;
    const bairros = PRERENDER_ROUTES.filter((r) => r.path.startsWith("/bairro/") || r.path.includes("-curitiba") || r.path.includes("-sao-jose") || r.path.includes("-pinhais") || r.path.includes("-colombo") || r.path.includes("-araucaria") || r.path.includes("-campo-largo")).length;
    return { total, blog, bairros };
  }, []);

  return (
    <>
      <Helmet>
        <title>Painel SEO | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 py-10 space-y-8">
        <div>
          <Link to="/admin" className="text-sm text-muted-foreground hover:underline">← Voltar ao painel</Link>
          <h1 className="text-3xl font-bold mt-2">Painel SEO &amp; Discover</h1>
          <p className="text-muted-foreground">Cobertura SSG-lite, sitemaps, checklist do Search Console.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><BarChart3 className="h-4 w-4" />Rotas pré-renderizadas</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.total}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><Search className="h-4 w-4" />Artigos do blog</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.blog}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><Globe className="h-4 w-4" />Páginas locais (cidades/bairros)</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.bairros}</CardContent></Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Sitemaps publicados</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {SITEMAPS.map((p) => (
              <div key={p} className="flex items-center justify-between border-b py-2">
                <a href={p} target="_blank" rel="noreferrer" className="text-sm font-mono hover:underline flex items-center gap-2">
                  {SITE}{p} <ExternalLink className="h-3 w-3" />
                </a>
                <Badge variant={sitemaps[p] === "ok" ? "default" : sitemaps[p] === "fail" ? "destructive" : "secondary"}>
                  {sitemaps[p] === "ok" ? "OK" : sitemaps[p] === "fail" ? "Falha" : "Verificando..."}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Checklist Search Console</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {CHECKLIST.map((c) => (
              <a key={c.label} href={c.gsc} target="_blank" rel="noreferrer" className="flex items-center justify-between border rounded-lg p-3 hover:bg-accent transition">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm">{c.label}</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </a>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><AlertCircle className="h-5 w-5 text-amber-500" />Monitoramento automático</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Para alertas automáticos de cobertura/Core Web Vitals/Discover é necessário conectar a API do Search Console via OAuth (Google Cloud + edge function).</p>
            <p>Por ora, configure as <strong>notificações por e-mail</strong> direto no Search Console: <em>Configurações → Usuários e permissões → E-mails de status</em>.</p>
            <Button asChild variant="outline" size="sm" className="mt-2">
              <a href={GSC} target="_blank" rel="noreferrer">Abrir Search Console <ExternalLink className="h-3 w-3 ml-1" /></a>
            </Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
};

export default SeoPanel;