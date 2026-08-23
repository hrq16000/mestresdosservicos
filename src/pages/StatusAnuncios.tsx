import { Helmet } from "@/lib/helmet-compat";
import { useCallback, useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import { ADSENSE_CLIENT, hasAdsConsent, readConsentPreferences, resetAdsConsent } from "@/lib/ads";

const PUBLISHER = "pub-3762170279587706";

type Check = { label: string; ok: boolean; detail: string };
type DeployReport = { generatedAt: string; status: string; checks: Array<{ id: string; ok: boolean; detail: string }> };

const Row = ({ label, ok, detail }: Check) => (
  <div className="flex items-start gap-3 py-3 border-b last:border-b-0">
    {ok ? (
      <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600 shrink-0" aria-hidden />
    ) : (
      <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-500 shrink-0" aria-hidden />
    )}
    <div className="min-w-0">
      <div className="text-sm font-medium">{label}</div>
      <div className="text-sm text-muted-foreground break-all">{detail}</div>
    </div>
  </div>
);

const StatusAnuncios = () => {
  const [checks, setChecks] = useState<Check[] | null>(null);
  const [checkedAt, setCheckedAt] = useState<string>("");

  const run = useCallback(async () => {
    setChecks(null);
    const result: Check[] = [];

    // 1) ads.txt acessível e com a linha do publisher
    try {
      const res = await fetch("/ads.txt", { cache: "no-store" });
      const txt = res.ok ? await res.text() : "";
      const line = txt
        .split("\n")
        .map((l) => l.trim())
        .find((l) => !l.startsWith("#") && l.includes(PUBLISHER));
      const parts = (line || "").split(",").map((s) => s.trim());
      const valid =
        !!line &&
        parts[0] === "google.com" &&
        parts[2] === "DIRECT" &&
        parts[3] === "f08c47fec0942fa0";
      result.push({
        label: "/ads.txt publicado",
        ok: res.ok && valid,
        detail: res.ok
          ? valid
            ? line!
            : "Arquivo encontrado, mas sem a linha válida do publisher."
          : `HTTP ${res.status} ao buscar /ads.txt`,
      });
    } catch (e) {
      result.push({
        label: "/ads.txt publicado",
        ok: false,
        detail: `Falha na requisição: ${(e as Error).message}`,
      });
    }

    // 2) meta google-adsense-account
    const meta = document.head
      .querySelector('meta[name="google-adsense-account"]')
      ?.getAttribute("content");
    result.push({
      label: "Metatag google-adsense-account",
      ok: meta === ADSENSE_CLIENT,
      detail: meta ? meta : "Metatag ausente no <head>.",
    });

    try {
      const reportResponse = await fetch("/relatorios/ads-seo-status.json", { cache: "no-store" });
      const report = reportResponse.ok ? await reportResponse.json() as DeployReport : null;
      result.push({
        label: "Gate do último deploy",
        ok: report?.status === "ok",
        detail: report
          ? `${report.checks.filter((check) => check.ok).length}/${report.checks.length} verificações aprovadas em ${new Date(report.generatedAt).toLocaleString("pt-BR")}.`
          : "Relatório do deploy ainda não publicado.",
      });
    } catch {
      result.push({ label: "Gate do último deploy", ok: false, detail: "Relatório do deploy indisponível." });
    }

    // 3) consentimento e carregamento do script
    const granted = hasAdsConsent();
    const preferences = readConsentPreferences();
    result.push({
      label: "Consentimento de anúncios (LGPD)",
      ok: true,
      detail: granted
        ? "Aceito — personalização liberada (Consent Mode v2: granted)."
        : `Bloqueado — anúncios personalizados denied; analytics ${preferences.analytics ? "granted" : "denied"}.`,
    });
    result.push({
      label: "Script adsbygoogle carregado",
      ok: granted === !!document.querySelector('script[data-mds-adsense="1"]'),
      detail: document.querySelector('script[data-mds-adsense="1"]')
        ? "Carregado após o aceite."
        : "Não carregado (comportamento esperado sem consentimento).",
    });

    setChecks(result);
    setCheckedAt(new Date().toLocaleString("pt-BR"));
  }, []);

  useEffect(() => {
    void run();
  }, [run]);

  return (
    <>
      <Helmet>
        <title>Status de anúncios e privacidade | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Verificação pública do ads.txt, da metatag do AdSense e do estado do consentimento de anúncios do site Mestre dos Serviços."
        />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/status-anuncios" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-8 space-y-6">
          <header className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold">Status de anúncios e privacidade</h1>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Verificação em tempo real do arquivo <code>/ads.txt</code>, da metatag de
              verificação do AdSense e do estado atual do consentimento de anúncios neste
              navegador.
            </p>
          </header>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-3 mb-2">
                <h2 className="font-semibold">Verificações</h2>
                <Button size="sm" variant="outline" onClick={() => void run()}>
                  <RefreshCw className="h-4 w-4 mr-1.5" aria-hidden /> Reexecutar
                </Button>
              </div>
              {checks ? (
                <div>
                  {checks.map((c) => (
                    <Row key={c.label} {...c} />
                  ))}
                  <p className="pt-3 text-xs text-muted-foreground">
                    Última verificação: {checkedAt}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground py-4">Verificando…</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-3">
              <h2 className="font-semibold">Documentos e preferências</h2>
              <ul className="text-sm space-y-1.5">
                <li>
                  <a href="/ads.txt" className="text-primary underline" target="_blank" rel="noopener noreferrer">
                    Ver /ads.txt
                  </a>
                </li>
                <li>
                  <Link to="/politica-de-cookies-e-anuncios" className="text-primary underline">
                    Política de Cookies e Anúncios
                  </Link>
                </li>
                <li>
                  <Link to="/politica-de-privacidade" className="text-primary underline">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link to="/termos-de-uso" className="text-primary underline">
                    Termos de Uso
                  </Link>
                </li>
              </ul>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  resetAdsConsent();
                  window.dispatchEvent(new CustomEvent("mds-consent-reopen"));
                  void run();
                }}
              >
                Gerenciar preferências de cookies
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default StatusAnuncios;
