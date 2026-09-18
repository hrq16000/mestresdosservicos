import { useCallback, useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShieldAlert, RefreshCw, Search, Users } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/useAccount";
import { formatPhone, normalizePhone } from "@/lib/accountAuth";
import { OS_STATUS_LABEL, type OsStatus } from "@/components/os/OsStatusTimeline";

interface OrderRow {
  id: string;
  protocol: string;
  name: string;
  whatsapp: string;
  address: string | null;
  status: OsStatus;
  created_at: string;
}

interface CustomerSummary {
  phone: string;
  nome: string;
  total: number;
  abertas: number;
  ultimo: string;
  protocolos: { protocol: string; status: OsStatus }[];
  bairro: string | null;
}

/** Visão consolidada de quem já abriu ordem de serviço, agrupada por WhatsApp. */
const ClientesPanel = () => {
  const { session, ready, isAdmin } = useAccount();
  const navigate = useNavigate();
  const [rows, setRows] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (ready && !session) navigate("/auth?next=/admin/clientes", { replace: true });
  }, [ready, session, navigate]);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("service_orders")
      .select("id, protocol, name, whatsapp, address, status, created_at")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) toast.error("Não foi possível carregar os clientes.");
    setRows((data ?? []) as OrderRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAdmin) void load();
  }, [isAdmin, load]);

  const customers = useMemo<CustomerSummary[]>(() => {
    const map = new Map<string, CustomerSummary>();
    for (const r of rows) {
      const phone = normalizePhone(r.whatsapp);
      const entry = map.get(phone) ?? {
        phone,
        nome: r.name,
        total: 0,
        abertas: 0,
        ultimo: r.created_at,
        protocolos: [],
        bairro: r.address,
      };
      entry.total += 1;
      if (r.status !== "concluida" && r.status !== "cancelada") entry.abertas += 1;
      if (entry.protocolos.length < 6) entry.protocolos.push({ protocol: r.protocol, status: r.status });
      if (r.created_at > entry.ultimo) entry.ultimo = r.created_at;
      map.set(phone, entry);
    }
    return [...map.values()].sort((a, b) => b.ultimo.localeCompare(a.ultimo));
  }, [rows]);

  const filtered = customers.filter((c) => {
    const t = query.trim().toLowerCase();
    if (!t) return true;
    return (
      c.nome.toLowerCase().includes(t) ||
      c.phone.includes(t.replace(/\D/g, "")) ||
      c.protocolos.some((p) => p.protocol.toLowerCase().includes(t))
    );
  });

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Carregando" />
      </div>
    );
  }
  if (!session) return null;
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main id="main-content" className="mx-auto max-w-md px-4 py-16 text-center">
          <ShieldAlert className="mx-auto mb-3 h-8 w-8 text-destructive" aria-hidden="true" />
          <h1 className="text-xl font-bold">Acesso restrito</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Clientes | Painel</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Clientes</h1>
            <p className="text-sm text-muted-foreground">
              {customers.length} pessoas já abriram ordem de serviço.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Atualizar
          </Button>
        </div>

        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            className="pl-9"
            placeholder="Buscar por nome, WhatsApp ou protocolo"
            aria-label="Buscar clientes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" aria-label="Carregando" />
        ) : filtered.length === 0 ? (
          <Card className="p-8 text-center">
            <Users className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">Nenhum cliente encontrado.</p>
          </Card>
        ) : (
          <ul className="space-y-3">
            {filtered.map((c) => (
              <li key={c.phone}>
                <Card className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium">{c.nome}</p>
                      <p className="text-sm text-muted-foreground">{formatPhone(c.phone)}</p>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <p>{c.total} ordens · {c.abertas} em aberto</p>
                      <p>Última em {new Date(c.ultimo).toLocaleDateString("pt-BR")}</p>
                    </div>
                  </div>
                  {c.bairro && <p className="mt-1 text-xs text-muted-foreground">{c.bairro}</p>}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.protocolos.map((p) => (
                      <Badge key={p.protocol} variant="secondary" className="font-mono text-[11px]">
                        {p.protocol} · {OS_STATUS_LABEL[p.status]}
                      </Badge>
                    ))}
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

export default ClientesPanel;
