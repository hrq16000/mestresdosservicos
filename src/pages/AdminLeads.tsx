import { Helmet } from "@/lib/helmet-compat";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Loader2,
  RefreshCw,
  ShieldAlert,
  Phone,
  MessageCircle,
  ChevronLeft,
  Search,
  ArrowLeft,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";

interface Lead {
  id: string;
  name: string;
  phone: string;
  best_time: string;
  source: string | null;
  message: string | null;
  page_url: string | null;
  status: "new" | "contacted" | "converted" | "discarded";
  created_at: string;
}

const PAGE_SIZE = 25;
const STATUSES: Lead["status"][] = ["new", "contacted", "converted", "discarded"];
const STATUS_LABEL: Record<Lead["status"], string> = {
  new: "Novo",
  contacted: "Contatado",
  converted: "Convertido",
  discarded: "Descartado",
};

const AdminLeads = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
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

  const load = async () => {
    if (!isAdmin) return;
    setLoading(true);
    let q = supabase
      .from("leads")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });
    if (statusFilter !== "all") q = q.eq("status", statusFilter);
    if (sourceFilter !== "all") q = q.eq("source", sourceFilter);
    const term = search.trim();
    if (term) {
      const like = `%${term}%`;
      q = q.or(`name.ilike.${like},phone.ilike.${like},message.ilike.${like}`);
    }
    const from = page * PAGE_SIZE;
    q = q.range(from, from + PAGE_SIZE - 1);
    const { data, error, count } = await q;
    setLoading(false);
    if (error) return toast.error("Erro ao carregar leads");
    setLeads((data ?? []) as Lead[]);
    setTotal(count ?? 0);
  };

  useEffect(() => {
    if (isAdmin) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, statusFilter, sourceFilter, page]);

  const updateStatus = async (id: string, status: Lead["status"]) => {
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Status atualizado");
    load();
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-20 text-center">
          <ShieldAlert className="h-10 w-10 text-destructive mx-auto mb-2" />
          <h1 className="text-xl font-bold">Acesso restrito a administradores.</h1>
        </main>
        <Footer />
      </div>
    );
  }

  const sources = Array.from(new Set(leads.map((l) => l.source).filter(Boolean))) as string[];
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <Helmet>
        <title>Leads — Admin | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 py-10 bg-muted/20">
          <div className="container max-w-6xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <Link to="/admin" className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-1">
                  <ArrowLeft className="h-3 w-3" /> Voltar ao painel
                </Link>
                <h1 className="text-2xl font-bold">Leads ({total})</h1>
                <p className="text-sm text-muted-foreground">
                  Pedidos de retorno do formulário "coleta e entrega" e fallback do WhatsApp.
                </p>
              </div>
              <Button variant="outline" onClick={load} disabled={loading} className="gap-2">
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Atualizar
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-4">
              <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
                <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  {STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sourceFilter} onValueChange={(v) => { setSourceFilter(v); setPage(0); }}>
                <SelectTrigger><SelectValue placeholder="Origem" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as origens</SelectItem>
                  {sources.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}
                </SelectContent>
              </Select>
              <div className="md:col-span-2 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    className="pl-8"
                    placeholder="Buscar nome, telefone ou mensagem..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && load()}
                  />
                </div>
                <Button variant="outline" onClick={load}>Buscar</Button>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
            ) : leads.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">Nenhum lead com esse filtro.</div>
            ) : (
              <div className="space-y-3">
                {leads.map((l) => {
                  const wa = `https://wa.me/55${l.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Olá ${l.name.split(" ")[0]}, aqui é do Mestre dos Serviços. Vi seu pedido de retorno (${l.source ?? "site"}). Posso te ajudar agora?`,
                  )}`;
                  return (
                    <div key={l.id} className="bg-card border rounded-xl p-4 flex flex-col md:flex-row md:items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="font-semibold">{l.name}</span>
                          <span className={`text-[10px] uppercase px-2 py-0.5 rounded ${
                            l.status === "new" ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                            : l.status === "contacted" ? "bg-blue-500/20 text-blue-700 dark:text-blue-300"
                            : l.status === "converted" ? "bg-green-500/20 text-green-700 dark:text-green-300"
                            : "bg-muted text-muted-foreground"
                          }`}>{STATUS_LABEL[l.status]}</span>
                          {l.source && <span className="text-[10px] uppercase bg-muted px-2 py-0.5 rounded">{l.source}</span>}
                        </div>
                        <p className="text-sm">
                          <Phone className="inline h-3 w-3 mr-1" /> {l.phone} • Melhor horário: <strong>{l.best_time}</strong>
                        </p>
                        {l.message && (
                          <p className="text-sm text-muted-foreground mt-1 whitespace-pre-line">{l.message}</p>
                        )}
                        <p className="text-[11px] text-muted-foreground mt-1">
                          {new Date(l.created_at).toLocaleString("pt-BR")}
                          {l.page_url && <> • <a href={l.page_url} target="_blank" rel="noopener" className="underline">página</a></>}
                        </p>
                      </div>
                      <div className="flex md:flex-col gap-2 md:w-44 shrink-0">
                        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <Button variant="whatsapp" size="sm" className="w-full gap-1">
                            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                          </Button>
                        </a>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full gap-1"
                          onClick={async () => {
                            const msg = `Olá ${l.name.split(" ")[0]}, aqui é do Mestre dos Serviços. Vi seu pedido de retorno (${l.source ?? "site"}). Posso te ajudar agora?`;
                            try {
                              await navigator.clipboard.writeText(msg);
                              toast.success("Mensagem copiada");
                            } catch {
                              toast.error("Não foi possível copiar");
                            }
                          }}
                        >
                          <Copy className="h-3.5 w-3.5" /> Copiar msg
                        </Button>
                        <a href={`tel:+55${l.phone.replace(/\D/g, "")}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full gap-1">
                            <Phone className="h-3.5 w-3.5" /> Ligar
                          </Button>
                        </a>
                        <Select value={l.status} onValueChange={(v) => updateStatus(l.id, v as Lead["status"])}>
                          <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {STATUSES.map((s) => (<SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                  <ChevronLeft className="h-4 w-4" /> Anterior
                </Button>
                <span className="text-sm self-center text-muted-foreground">Página {page + 1} de {totalPages}</span>
                <Button variant="outline" size="sm" disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)}>
                  Próxima
                </Button>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AdminLeads;
