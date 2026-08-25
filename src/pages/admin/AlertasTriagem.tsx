import { Helmet } from "@/lib/helmet-compat";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, RefreshCw, ShieldAlert, ArrowLeft, AlertTriangle, CheckCircle2, Clock, Send, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { invokeFunction } from "@/lib/invokeFunction";
import type { Session } from "@supabase/supabase-js";

type AlertStatus = "pending" | "sent" | "error";

interface AlertRow {
  id: string;
  alert_type: string;
  service: string | null;
  symptom: string | null;
  locality: string | null;
  channel: string;
  status: AlertStatus;
  attempts: number;
  error_reason: string | null;
  last_attempt_at: string | null;
  created_at: string;
}

const STATUS_LABEL: Record<AlertStatus, string> = {
  pending: "Pendente",
  sent: "Enviado",
  error: "Erro",
};

const STATUS_STYLE: Record<AlertStatus, string> = {
  pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40",
  sent: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40",
  error: "bg-destructive/15 text-destructive border-destructive/40",
};

const StatusIcon = ({ status }: { status: AlertStatus }) =>
  status === "sent" ? (
    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
  ) : status === "error" ? (
    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
  ) : (
    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
  );

/**
 * Painel interno de leads da triagem.
 * Privacidade estrita: exibe apenas serviço, sintoma e localidade —
 * telefones e e-mails nunca são consultados nem renderizados aqui.
 */
const AlertasTriagem = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<AlertRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [testing, setTesting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      if (!s) navigate("/auth", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!session) return;
    (async () => {
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!!data);
    })();
  }, [session]);

  const load = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    let q = supabase
      .from("admin_alert_log")
      .select("id, alert_type, service, symptom, locality, channel, status, attempts, error_reason, last_attempt_at, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (statusFilter !== "all") q = q.eq("status", statusFilter as AlertStatus);
    const { data, error } = await q;
    setLoading(false);
    if (error) {
      toast.error("Erro ao carregar alertas");
      return;
    }
    setRows((data ?? []) as AlertRow[]);
  }, [isAdmin, statusFilter]);

  /** Diagnóstico do canal de WhatsApp e reprocessamento de alertas com erro. */
  const runSelfTest = useCallback(
    async (action: "test" | "retry") => {
      setTesting(true);
      const { data, error } = await invokeFunction("alert-selftest", { body: { action } });
      setTesting(false);
      if (error) {
        toast.error(`Falha ao executar: ${error.message}`);
        return;
      }
      const res = data as {
        ok?: boolean;
        reason?: string;
        processed?: number;
        recovered?: number;
        deduped?: number;
        whatsapp?: { status?: number; reason?: string };
      };
      if (res?.reason === "missing_secrets") {
        toast.error("Credenciais do canal ausentes — configure antes de testar.");
      } else if (action === "test") {
        res?.ok
          ? toast.success("Alerta de teste entregue.")
          : toast.error(`Gateway recusou: ${res?.whatsapp?.reason ?? "erro"}`);
      } else {
        toast.success(
          `Reprocessados ${res?.processed ?? 0} · recuperados ${res?.recovered ?? 0} · duplicados ${res?.deduped ?? 0}`,
        );
      }
      void load();
    },
    [load],
  );

  useEffect(() => {
    void load();
  }, [load]);

  if (isAdmin === null) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-dvh flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-20 text-center">
          <ShieldAlert className="h-10 w-10 text-destructive mx-auto mb-2" />
          <h1 className="text-xl font-bold">Acesso restrito a administradores.</h1>
        </main>
        <Footer />
      </div>
    );
  }

  const counts = rows.reduce<Record<string, number>>((acc, r) => {
    acc[r.status] = (acc[r.status] ?? 0) + 1;
    return acc;
  }, {});

  /** Métricas derivadas da amostra carregada (sem PII). */
  const metrics = (() => {
    const total = rows.length || 1;
    const sent = rows.filter((r) => r.status === "sent").length;
    const errors = rows.filter((r) => r.status === "error").length;
    const deliveries = rows
      .filter((r) => r.status === "sent" && r.last_attempt_at)
      .map((r) => new Date(r.last_attempt_at!).getTime() - new Date(r.created_at).getTime())
      .filter((ms) => ms >= 0 && ms < 30 * 60_000);
    const avgMs = deliveries.length
      ? deliveries.reduce((a, b) => a + b, 0) / deliveries.length
      : 0;
    const days: { day: string; total: number; errors: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const of = rows.filter((r) => r.created_at.slice(0, 10) === key);
      days.push({
        day: key.slice(8) + "/" + key.slice(5, 7),
        total: of.length,
        errors: of.filter((r) => r.status === "error").length,
      });
    }
    return {
      successRate: Math.round((sent / total) * 100),
      avgDelivery: avgMs ? `${(avgMs / 1000).toFixed(1)}s` : "—",
      errors,
      last7d: days.reduce((a, b) => a + b.total, 0),
      history: days,
    };
  })();

  return (
    <>
      <Helmet>
        <title>Alertas de triagem — Admin | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-dvh flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 py-8 bg-muted/20">
          <div className="container max-w-5xl">
            <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 mb-5 sm:flex sm:justify-between">
              <div className="min-w-0">
                <Link
                  to="/admin"
                  className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-1"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" /> Voltar ao painel
                </Link>
                <h1 className="truncate text-xl sm:text-2xl font-bold">Leads da triagem</h1>
                <p className="text-sm text-muted-foreground">
                  Serviço, sintoma e localidade. Sem telefone e sem e-mail (LGPD).
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button
                  variant="secondary"
                  onClick={() => void runSelfTest("test")}
                  disabled={testing}
                  className="gap-2 min-h-11"
                >
                  <Send className={`h-4 w-4 ${testing ? "animate-pulse" : ""}`} aria-hidden="true" />
                  <span className="hidden sm:inline">Testar canal</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => void runSelfTest("retry")}
                  disabled={testing}
                  className="gap-2 min-h-11"
                >
                  <RotateCcw className={`h-4 w-4 ${testing ? "animate-spin" : ""}`} aria-hidden="true" />
                  <span className="hidden sm:inline">Reprocessar erros</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => void load()}
                  disabled={loading}
                  className="gap-2 min-h-11"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
                  <span className="hidden sm:inline">Atualizar</span>
                </Button>
              </div>

            </header>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              {(["sent", "pending", "error"] as AlertStatus[]).map((s) => (
                <span
                  key={s}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[s]}`}
                >
                  <StatusIcon status={s} /> {STATUS_LABEL[s]}: {counts[s] ?? 0}
                </span>
              ))}
              <div className="ml-auto w-full sm:w-52">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger aria-label="Filtrar por status do alerta">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os status</SelectItem>
                    <SelectItem value="sent">Enviado</SelectItem>
                    <SelectItem value="pending">Pendente</SelectItem>
                    <SelectItem value="error">Erro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <section
              aria-label="Métricas de entrega dos alertas"
              className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {[
                { label: "Taxa de sucesso", value: `${metrics.successRate}%` },
                { label: "Tempo médio de entrega", value: metrics.avgDelivery },
                { label: "Falhas (amostra)", value: String(metrics.errors) },
                { label: "Últimos 7 dias", value: String(metrics.last7d) },
              ].map((m) => (
                <div
                  key={m.label}
                  className="animate-fade-in rounded-lg border bg-card p-3 transition-shadow hover:shadow-md"
                >
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className="mt-0.5 text-lg font-bold tabular-nums">{m.value}</p>
                </div>
              ))}
              <div className="col-span-2 rounded-lg border bg-card p-3 sm:col-span-4">
                <p className="mb-2 text-xs text-muted-foreground">Histórico por dia (7 dias)</p>
                <ul className="flex items-end gap-1.5" aria-label="Alertas por dia">
                  {metrics.history.map((d) => (
                    <li key={d.day} className="flex-1 text-center">
                      <div
                        className="mx-auto w-full rounded-t bg-primary/70 transition-[height] duration-500"
                        style={{ height: `${8 + d.total * 10}px` }}
                        title={`${d.day}: ${d.total} alerta(s), ${d.errors} erro(s)`}
                      />
                      <span className="mt-1 block text-[10px] text-muted-foreground">{d.day}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>



            <div aria-live="polite" className="space-y-2">
              {loading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full rounded-lg" />
                ))}

              {!loading && rows.length === 0 && (
                <p className="rounded-lg border bg-card p-6 text-center text-sm text-muted-foreground">
                  Nenhum alerta registrado ainda.
                </p>
              )}

              {!loading &&
                rows.map((r) => (
                  <article
                    key={r.id}
                    className="animate-fade-in rounded-lg border bg-card p-3 sm:p-4 transition-shadow hover:shadow-md"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-semibold">
                          {r.service || "Serviço não informado"}
                        </h2>
                        <p className="mt-0.5 text-sm text-muted-foreground break-words">
                          {r.symptom || "Sem descrição do sintoma."}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {r.locality || "Localidade não informada"} · {r.alert_type} · {r.channel}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium ${STATUS_STYLE[r.status]}`}
                      >
                        <StatusIcon status={r.status} /> {STATUS_LABEL[r.status]}
                      </span>
                    </div>
                    <footer className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span>{new Date(r.created_at).toLocaleString("pt-BR")}</span>
                      <span>{r.attempts} tentativa(s)</span>
                      {r.error_reason && (
                        <span className="text-destructive break-all">motivo: {r.error_reason}</span>
                      )}
                    </footer>
                  </article>
                ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AlertasTriagem;
