import { useCallback, useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Loader2, LogOut, Inbox, Copy, FileText, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/useAccount";
import { signOutAccount, formatPhone } from "@/lib/accountAuth";
import OsStatusTimeline, { OS_STATUS_LABEL, type OsStatus } from "@/components/os/OsStatusTimeline";

interface OrderRow {
  id: string;
  protocol: string;
  status: OsStatus;
  description: string | null;
  address: string | null;
  created_at: string;
  status_updated_at: string;
  admin_notes: string | null;
}

interface TriageRow {
  id: string;
  servico: string | null;
  equipamento: string | null;
  defeito: string | null;
  accepted_at: string;
  whatsapp_sent_at: string | null;
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

const MinhaArea = () => {
  const { session, ready, customerPhone } = useAccount();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [triages, setTriages] = useState<TriageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [notify, setNotify] = useState(true);

  useEffect(() => {
    if (ready && !session) navigate("/cliente/entrar", { replace: true });
  }, [ready, session, navigate]);

  const load = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    const [{ data: os }, { data: tri }, { data: profile }] = await Promise.all([
      supabase
        .from("service_orders")
        .select("id, protocol, status, description, address, created_at, status_updated_at, admin_notes")
        .order("created_at", { ascending: false }),
      supabase
        .from("terms_acceptance")
        .select("id, servico, equipamento, defeito, accepted_at, whatsapp_sent_at")
        .order("accepted_at", { ascending: false })
        .limit(20),
      supabase.from("customer_profiles").select("notify_status").eq("user_id", session.user.id).maybeSingle(),
    ]);
    setOrders((os ?? []) as OrderRow[]);
    setTriages((tri ?? []) as TriageRow[]);
    if (profile) setNotify(profile.notify_status);
    setLoading(false);
  }, [session]);

  useEffect(() => {
    void load();
  }, [load]);

  // Atualização em tempo real das ordens visíveis para este cliente.
  useEffect(() => {
    if (!session) return;
    const channel = supabase
      .channel("cliente-os")
      .on("postgres_changes", { event: "*", schema: "public", table: "service_orders" }, () => {
        void load();
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [session, load]);

  const toggleNotify = async (value: boolean) => {
    if (!session) return;
    setNotify(value);
    const { error } = await supabase
      .from("customer_profiles")
      .update({ notify_status: value })
      .eq("user_id", session.user.id);
    if (error) {
      setNotify(!value);
      toast.error("Não foi possível salvar a preferência.");
      return;
    }
    toast.success(value ? "Você receberá avisos de cada mudança." : "Avisos desativados.");
  };

  const activeCount = useMemo(
    () => orders.filter((o) => o.status !== "concluida" && o.status !== "cancelada").length,
    [orders],
  );

  if (!ready || (session && loading)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Carregando" />
      </div>
    );
  }
  if (!session) return null;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Minhas ordens de serviço | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-3xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Meus atendimentos</h1>
            <p className="text-sm text-muted-foreground">
              {customerPhone ? formatPhone(customerPhone) : ""} · {activeCount} em andamento
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => void load()}>
              <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
              Atualizar
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                await signOutAccount();
                navigate("/cliente/entrar", { replace: true });
              }}
            >
              <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
              Sair
            </Button>
          </div>
        </div>

        <Card className="mb-6 flex items-center justify-between gap-4 p-4">
          <div>
            <Label htmlFor="notify-status" className="text-sm font-medium">
              Avisos automáticos no WhatsApp
            </Label>
            <p className="text-xs text-muted-foreground">Receba uma mensagem a cada mudança de etapa.</p>
          </div>
          <Switch id="notify-status" checked={notify} onCheckedChange={toggleNotify} />
        </Card>

        {orders.length === 0 ? (
          <Card className="p-8 text-center">
            <Inbox className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mb-4 text-sm text-muted-foreground">
              Nenhuma ordem de serviço vinculada a este WhatsApp ainda.
            </p>
            <Button asChild>
              <Link to="/ordem-de-servico">Abrir ordem de serviço</Link>
            </Button>
          </Card>
        ) : (
          <ul className="space-y-4">
            {orders.map((o) => (
              <li key={o.id}>
                <Card className="p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold">{o.protocol}</span>
                      <button
                        type="button"
                        aria-label={`Copiar protocolo ${o.protocol}`}
                        onClick={() => {
                          void navigator.clipboard.writeText(o.protocol);
                          toast.success("Protocolo copiado.");
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <Badge variant={o.status === "concluida" ? "default" : "secondary"}>
                      {OS_STATUS_LABEL[o.status]}
                    </Badge>
                  </div>
                  <OsStatusTimeline status={o.status} compact />
                  {o.description && <p className="mt-3 text-sm text-muted-foreground">{o.description}</p>}
                  {o.admin_notes && (
                    <p className="mt-2 rounded-md bg-muted p-2 text-sm">
                      <strong>Observação da equipe:</strong> {o.admin_notes}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-muted-foreground">
                    Aberta em {fmt(o.created_at)} · Atualizada em {fmt(o.status_updated_at)}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}

        <h2 className="mb-3 mt-10 text-lg font-semibold">Minhas triagens</h2>
        {triages.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma triagem registrada com este WhatsApp.</p>
        ) : (
          <ul className="space-y-3">
            {triages.map((t) => (
              <li key={t.id}>
                <Card className="flex items-start gap-3 p-4">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{t.servico ?? t.equipamento ?? "Atendimento"}</p>
                    {t.defeito && <p className="text-sm text-muted-foreground">{t.defeito}</p>}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {fmt(t.accepted_at)} · {t.whatsapp_sent_at ? "enviada para a equipe" : "aguardando envio"}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MinhaArea;
