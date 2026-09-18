import { useCallback, useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import {
  Loader2,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Inbox,
  Search,
  ChevronRight,
  MessageCircle,
  MapPin,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/useAccount";
import { signOutAccount } from "@/lib/accountAuth";
import { invokeFunction } from "@/lib/invokeFunction";
import OsStatusTimeline, { OS_STATUS_LABEL, OS_STEPS, osRank, type OsStatus } from "@/components/os/OsStatusTimeline";

interface Row {
  id: string;
  protocol: string;
  name: string;
  whatsapp: string;
  status: OsStatus;
  address: string | null;
  description: string | null;
  created_at: string;
  status_updated_at: string;
}

const SELECTABLE: OsStatus[] = [...OS_STEPS.map((s) => s.key), "cancelada"];

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

/** Próxima etapa natural da linha do tempo (para o botão de 1 toque). */
const nextStep = (status: OsStatus): OsStatus | null => {
  if (status === "cancelada" || status === "concluida") return null;
  const rank = osRank(status);
  const next = OS_STEPS[rank + 1];
  return next ? next.key : null;
};

/** Painel mobile-first do atendente: apenas as ordens atribuídas a ele. */
const PainelAtendente = () => {
  const { session, ready, isStaff, isAdmin } = useAccount();
  const navigate = useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [statusSheet, setStatusSheet] = useState<Row | null>(null);


  useEffect(() => {
    if (ready && !session) navigate("/auth?next=/atendente", { replace: true });
  }, [ready, session, navigate]);

  const load = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    let q = supabase
      .from("service_orders")
      .select("id, protocol, name, whatsapp, status, address, description, created_at, status_updated_at")

      .eq("assigned_to", session.user.id)
      .order("status_updated_at", { ascending: false });
    if (onlyOpen) q = q.not("status", "in", "(concluida,cancelada)");
    const { data, error } = await q;
    if (error) toast.error("Não foi possível carregar suas ordens.");
    setRows((data ?? []) as Row[]);
    setLoading(false);
  }, [session, onlyOpen]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!session) return;
    const channel = supabase
      .channel("atendente-os")
      .on("postgres_changes", { event: "*", schema: "public", table: "service_orders" }, () => void load())
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [session, load]);

  const updateStatus = async (row: Row, next: OsStatus) => {
    if (next === row.status || !session) return;
    setSaving(row.id);
    const { error } = await supabase.from("service_orders").update({ status: next }).eq("id", row.id);
    if (error) {
      setSaving(null);
      toast.error("Não foi possível atualizar o status.");
      return;
    }
    await supabase.from("service_order_status_log").insert({
      service_order_id: row.id,
      protocol: row.protocol,
      old_status: row.status,
      new_status: next,
      changed_by: session.user.id,
      changed_by_email: session.user.email ?? null,
    });
    void invokeFunction("notify-admin", {
      body: { type: "service_order_status", protocol: row.protocol, status: next, name: row.name },
    }).catch(() => undefined);
    setSaving(null);
    toast.success(`${row.protocol} agora está em "${OS_STATUS_LABEL[next]}".`);
    void load();
  };

  if (!ready || (session && loading && rows.length === 0)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Carregando" />
      </div>
    );
  }
  if (!session) return null;

  if (!isStaff && !isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main id="main-content" className="mx-auto max-w-md px-4 py-16 text-center">
          <ShieldAlert className="mx-auto mb-3 h-8 w-8 text-destructive" aria-hidden="true" />
          <h1 className="mb-2 text-xl font-bold">Acesso restrito</h1>
          <p className="mb-6 text-sm text-muted-foreground">
            Esta área é exclusiva para atendentes cadastrados pela administração.
          </p>
          <Button
            variant="outline"
            onClick={async () => {
              await signOutAccount();
              navigate("/auth?next=/atendente", { replace: true });
            }}
          >
            Entrar com outra conta
          </Button>
        </main>
      </div>
    );
  }

  const filtered = rows.filter((r) => {
    const t = query.trim().toLowerCase();
    if (!t) return true;
    return (
      r.protocol.toLowerCase().includes(t) ||
      r.name.toLowerCase().includes(t) ||
      (r.address ?? "").toLowerCase().includes(t)
    );
  });

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Painel do atendente | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-2xl px-4 py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xl font-bold">Minhas ordens</h1>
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
                navigate("/auth?next=/atendente", { replace: true });
              }}
            >
              <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
              Sair
            </Button>
          </div>
        </div>

        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              className="pl-9"
              placeholder="Buscar por protocolo, cliente ou endereço"
              aria-label="Buscar ordens"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant={onlyOpen ? "default" : "outline"} onClick={() => setOnlyOpen((v) => !v)}>
            {onlyOpen ? "Em aberto" : "Todas"}
          </Button>
        </div>

        {filtered.length === 0 ? (
          <Card className="p-8 text-center">
            <Inbox className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">Nenhuma ordem atribuída a você no momento.</p>
          </Card>
        ) : (
          <ul className="space-y-4">
            {filtered.map((r) => (
              <li key={r.id}>
                <Card className="p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold">{r.protocol}</span>
                    <Badge variant="secondary">{OS_STATUS_LABEL[r.status]}</Badge>
                  </div>
                  <p className="text-sm font-medium">{r.name}</p>
                  {r.address && <p className="text-sm text-muted-foreground">{r.address}</p>}
                  {r.description && <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>}
                  <div className="my-3">
                    <OsStatusTimeline status={r.status} compact />
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Select
                      value={r.status}
                      onValueChange={(v) => void updateStatus(r, v as OsStatus)}
                      disabled={saving === r.id}
                    >
                      <SelectTrigger aria-label={`Atualizar status de ${r.protocol}`} className="sm:w-64">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SELECTABLE.map((s) => (
                          <SelectItem key={s} value={s}>
                            {OS_STATUS_LABEL[s]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <span className="text-xs text-muted-foreground">Atualizada em {fmt(r.status_updated_at)}</span>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default PainelAtendente;
