import { Helmet } from "react-helmet-async";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCcw, Loader2, BellRing } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Check = { target: string; ok: boolean; status: number; detail: string; critical: boolean };

type StatusResponse = {
  status: "healthy" | "degraded" | "unhealthy";
  checkedAt: string;
  site: string;
  indexnow: { ok: boolean; status: number; file: string };
  checks: Check[];
  alerts: string[];
  channels: { slack: boolean; pagerduty: boolean; email: boolean };
};

const STATUS_UI = {
  healthy: { label: "Healthy", icon: CheckCircle2, cls: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" },
  degraded: { label: "Degraded", icon: AlertTriangle, cls: "bg-amber-500/15 text-amber-600 border-amber-500/30" },
  unhealthy: { label: "Unhealthy", icon: XCircle, cls: "bg-destructive/15 text-destructive border-destructive/30" },
} as const;

const SitemapStatusPanel = () => {
  const [data, setData] = useState<StatusResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const run = useCallback(async (silent: boolean) => {
    setLoading(true);
    try {
      const { data: res, error } = await supabase.functions.invoke("sitemap-status", {
        body: { silent },
      });
      if (error) throw error;
      setData(res as StatusResponse);
      if (!silent) toast.success("Verificação concluída");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Falha ao verificar status");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void run(true); }, [run]);

  const ui = data ? STATUS_UI[data.status] : null;
  const StatusIcon = ui?.icon ?? Loader2;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Sitemap Status | Painel</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-3xl font-bold">Sitemap Status</h1>
            <p className="text-muted-foreground text-sm">
              Saúde de sitemaps, robots e IndexNow com alerta em Slack, PagerDuty e e-mail/WhatsApp.
            </p>
          </div>
          <Button onClick={() => run(false)} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCcw className="h-4 w-4 mr-2" />}
            Verificar agora
          </Button>
        </div>

        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <StatusIcon className={`h-5 w-5 ${loading && !data ? "animate-spin" : ""}`} />
              Status geral
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data ? (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="outline" className={ui!.cls}>{ui!.label}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {new Date(data.checkedAt).toLocaleString("pt-BR")} · {data.site}
                  </span>
                </div>
                <p className="text-sm">
                  <strong>Gate IndexNow:</strong>{" "}
                  {data.indexnow.ok
                    ? `chave ${data.indexnow.file} respondendo 200 — gate liberado`
                    : `chave ${data.indexnow.file} indisponível (HTTP ${data.indexnow.status}) — status nunca fica healthy`}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {(["slack", "pagerduty", "email"] as const).map((k) => (
                    <Badge key={k} variant={data.channels[k] ? "default" : "secondary"}>
                      <BellRing className="h-3 w-3 mr-1" />
                      {k}: {data.channels[k] ? "ativo" : "não configurado"}
                    </Badge>
                  ))}
                </div>
                {data.alerts.length > 0 && (
                  <p className="text-xs text-muted-foreground">Alertas: {data.alerts.join(" · ")}</p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Carregando verificação…</p>
            )}
          </CardContent>
        </Card>

        {data && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Verificações</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recurso</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Resultado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.checks.map((c) => (
                    <TableRow key={c.target}>
                      <TableCell className="font-mono text-xs">{c.target}</TableCell>
                      <TableCell>
                        <Badge variant={c.critical ? "default" : "secondary"}>
                          {c.critical ? "crítico" : "secundário"}
                        </Badge>
                      </TableCell>
                      <TableCell className={c.ok ? "text-emerald-600" : "text-destructive"}>
                        {c.ok ? "OK" : "FALHA"} · {c.detail}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        <p className="text-xs text-muted-foreground mt-6">
          Configuração de canais: adicione os segredos <code>SLACK_ALERT_WEBHOOK_URL</code>,{" "}
          <code>PAGERDUTY_ROUTING_KEY</code> e <code>ADMIN_NOTIFICATION_EMAIL</code> no backend.{" "}
          <Link to="/admin/seo-status" className="underline">Ver painel de SEO</Link>
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default SitemapStatusPanel;
