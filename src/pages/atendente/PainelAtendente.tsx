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
    <div className="min-h-screen bg-muted/30 pb-10">
      <Helmet>
        <title>Painel do atendente | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      {/* Barra fixa: tudo ao alcance do polegar, sem depender do painel admin. */}
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto w-full max-w-2xl px-4 py-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold">Minhas ordens</h1>
              <p className="truncate text-xs text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "atendimento" : "atendimentos"}
                {onlyOpen ? " em aberto" : " no total"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Atualizar lista" onClick={() => void load()}>
                <RefreshCw className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Sair da conta"
                onClick={async () => {
                  await signOutAccount();
                  navigate("/auth?next=/atendente", { replace: true });
                }}
              >
                <LogOut className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                className="h-11 pl-9"
                inputMode="search"
                placeholder="Protocolo, cliente ou endereço"
                aria-label="Buscar ordens"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button
              className="h-11 shrink-0 gap-2"
              variant={onlyOpen ? "default" : "outline"}
              onClick={() => setOnlyOpen((v) => !v)}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {onlyOpen ? "Em aberto" : "Todas"}
            </Button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-2xl px-4 py-4">
        {filtered.length === 0 ? (
          <Card className="p-8 text-center">
            <Inbox className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">Nenhuma ordem atribuída a você no momento.</p>
          </Card>
        ) : (
          <ul className="space-y-3">
            {filtered.map((r) => {
              const next = nextStep(r.status);
              const busy = saving === r.id;
              return (
                <li key={r.id}>
                  <Card className="p-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm font-semibold">{r.protocol}</p>
                        <p className="truncate text-base font-medium">{r.name}</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {OS_STATUS_LABEL[r.status]}
                      </Badge>
                    </div>

                    {r.address && (
                      <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">{r.address}</span>
                      </p>
                    )}
                    {r.description && <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{r.description}</p>}

                    <div className="my-3">
                      <OsStatusTimeline status={r.status} compact />
                    </div>

                    {/* Ação principal: um toque avança para a próxima etapa. */}
                    <div className="flex flex-col gap-2">
                      {next && (
                        <Button
                          className="h-12 w-full justify-between text-base"
                          disabled={busy}
                          onClick={() => void updateStatus(r, next)}
                        >
                          <span className="truncate">
                            {busy ? "Salvando…" : `Avançar para ${OS_STATUS_LABEL[next]}`}
                          </span>
                          {busy ? (
                            <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                          )}
                        </Button>
                      )}
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          className="h-11"
                          disabled={busy}
                          onClick={() => setStatusSheet(r)}
                        >
                          Outro status
                        </Button>
                        <Button asChild variant="outline" className="h-11">
                          <a
                            href={`https://wa.me/${r.whatsapp.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                            Cliente
                          </a>
                        </Button>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-muted-foreground">
                      Atualizada em {fmt(r.status_updated_at)}
                    </p>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      {/* Gaveta de status: alvos grandes, fácil de tocar com uma mão. */}
      <Drawer open={!!statusSheet} onOpenChange={(o) => !o && setStatusSheet(null)}>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle>
              {statusSheet ? `Status de ${statusSheet.protocol}` : "Status"}
            </DrawerTitle>
          </DrawerHeader>
          <div className="grid gap-2 px-4">
            {SELECTABLE.map((s) => {
              const current = statusSheet?.status === s;
              return (
                <Button
                  key={s}
                  variant={current ? "default" : "outline"}
                  className="h-12 w-full justify-start text-base"
                  onClick={() => {
                    const row = statusSheet;
                    setStatusSheet(null);
                    if (row) void updateStatus(row, s);
                  }}
                >
                  {OS_STATUS_LABEL[s]}
                  {current && <span className="ml-auto text-xs opacity-80">atual</span>}
                </Button>
              );
            })}
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="ghost" className="h-11">
                Fechar
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default PainelAtendente;

