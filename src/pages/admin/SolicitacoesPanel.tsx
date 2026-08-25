import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  ArrowLeft, Loader2, RefreshCw, Search, Download, Eye, MessageCircle,
} from "lucide-react";
import type { Session } from "@supabase/supabase-js";

type Photo = { url: string; name?: string };

interface Submission {
  id: string;
  nome: string;
  telefone: string;
  servico: string | null;
  urgencia: string | null;
  descricao: string | null;
  cidade: string | null;
  bairro: string | null;
  endereco: string | null;
  custom_city: string | null;
  photos: Photo[] | null;
  detected_source: string | null;
  status: string;
  notes: string | null;
  user_agent: string | null;
  created_at: string;
}

const STATUSES = ["novo", "em_atendimento", "concluido", "descartado"] as const;

const STATUS_LABEL: Record<string, string> = {
  novo: "Novo",
  em_atendimento: "Em atendimento",
  concluido: "Concluído",
  descartado: "Descartado",
};

const SolicitacoesPanel = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [rows, setRows] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Submission | null>(null);
  const [editNotes, setEditNotes] = useState("");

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
        .from("user_roles").select("role")
        .eq("user_id", session.user.id).eq("role", "admin").maybeSingle();
      setIsAdmin(!!data);
    })();
  }, [session]);

  const load = async () => {
    if (!isAdmin) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("quiz_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) toast.error(`Erro ao carregar: ${error.message}`);
    else setRows((data || []) as any);
    setLoading(false);
  };

  useEffect(() => { if (isAdmin) load(); /* eslint-disable-next-line */ }, [isAdmin]);

  const services = useMemo(
    () => Array.from(new Set(rows.map((r) => r.servico).filter(Boolean))) as string[],
    [rows]
  );
  const cities = useMemo(
    () => Array.from(new Set(rows.map((r) => r.cidade).filter(Boolean))) as string[],
    [rows]
  );
  const sources = useMemo(
    () => Array.from(new Set(rows.map((r) => r.detected_source).filter(Boolean))) as string[],
    [rows]
  );

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (serviceFilter !== "all" && r.servico !== serviceFilter) return false;
      if (cityFilter !== "all" && r.cidade !== cityFilter) return false;
      if (sourceFilter !== "all" && (r.detected_source || "—") !== sourceFilter) return false;
      if (!s) return true;
      return [r.nome, r.telefone, r.bairro, r.endereco, r.descricao]
        .filter(Boolean).some((x) => String(x).toLowerCase().includes(s));
    });
  }, [rows, search, statusFilter, serviceFilter, cityFilter, sourceFilter]);

  const stats = useMemo(() => {
    const by = (k: string) => rows.filter((r) => r.status === k).length;
    return {
      total: rows.length,
      novo: by("novo"),
      em_atendimento: by("em_atendimento"),
      concluido: by("concluido"),
      descartado: by("descartado"),
    };
  }, [rows]);

  const updateStatus = async (id: string, status: string) => {
    const row = rows.find((x) => x.id === id);
    const { error } = await supabase
      .from("quiz_submissions").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    toast.success("Status atualizado");
    if (row) {
      invokeFunction("notify-admin", {
        body: {
          type: "quiz_status",
          data: {
            status, nome: row.nome, telefone: row.telefone,
            servico: (row as any).servico, cidade: (row as any).cidade, bairro: (row as any).bairro,
          },
        },
      }).catch(() => {});
    }
  };

  const saveNotes = async () => {
    if (!selected) return;
    const { error } = await supabase
      .from("quiz_submissions").update({ notes: editNotes }).eq("id", selected.id);
    if (error) return toast.error(error.message);
    setRows((r) => r.map((x) => (x.id === selected.id ? { ...x, notes: editNotes } : x)));
    setSelected({ ...selected, notes: editNotes });
    toast.success("Anotações salvas");
  };

  const exportCsv = () => {
    const header = [
      "criado_em","nome","telefone","servico","urgencia","cidade","bairro","endereco",
      "status","fotos","descricao",
    ];
    const rowsCsv = filtered.map((r) => [
      r.created_at, r.nome, r.telefone, r.servico ?? "", r.urgencia ?? "",
      r.cidade ?? "", r.bairro ?? "", r.endereco ?? "", r.status,
      (r.photos || []).map((p) => p.url).join(" | "),
      (r.descricao ?? "").replace(/[\r\n,;]+/g, " "),
    ]);
    const csv = [header, ...rowsCsv]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `solicitacoes_${new Date().toISOString().slice(0,10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  if (!session) return null;
  if (isAdmin === false) {
    return (
      <main id="main-content" className="container py-12 text-center">
        <p className="text-muted-foreground">Acesso restrito a administradores.</p>
        <Button asChild variant="outline" className="mt-4"><Link to="/admin">Voltar</Link></Button>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Helmet>
        <title>Solicitações do Quiz | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <section className="container py-8 max-w-7xl">
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to="/admin"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Solicitações do Quiz</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2" onClick={load} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              Atualizar
            </Button>
            <Button variant="outline" size="sm" className="gap-2" onClick={exportCsv}>
              <Download className="h-4 w-4" /> CSV
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          {[
            { label: "Total", value: stats.total },
            { label: "Novos", value: stats.novo },
            { label: "Em atendimento", value: stats.em_atendimento },
            { label: "Concluídos", value: stats.concluido },
            { label: "Descartados", value: stats.descartado },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-3">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold text-foreground tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome, telefone, bairro…"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[170px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={serviceFilter} onValueChange={setServiceFilter}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Serviço" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os serviços</SelectItem>
              {services.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={cityFilter} onValueChange={setCityFilter}>
            <SelectTrigger className="w-[170px]"><SelectValue placeholder="Cidade" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as cidades</SelectItem>
              {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="w-[170px]"><SelectValue placeholder="Canal" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os canais</SelectItem>
              {sources.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quando</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Serviço</TableHead>
                <TableHead>Local</TableHead>
                <TableHead className="text-center">Fotos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-10">
                    {loading ? "Carregando…" : "Nenhuma solicitação encontrada."}
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="text-xs whitespace-nowrap">
                    {new Date(r.created_at).toLocaleString("pt-BR")}
                  </TableCell>
                  <TableCell className="text-sm">
                    <div className="font-medium">{r.nome}</div>
                    <div className="text-xs text-muted-foreground">{r.telefone}</div>
                  </TableCell>
                  <TableCell className="text-xs">
                    <div>{r.servico || "—"}</div>
                    {r.urgencia && <div className="text-muted-foreground">{r.urgencia}</div>}
                  </TableCell>
                  <TableCell className="text-xs">
                    <div>{r.cidade || "—"}{r.bairro ? ` · ${r.bairro}` : ""}</div>
                    {r.endereco && <div className="text-muted-foreground line-clamp-1">{r.endereco}</div>}
                  </TableCell>
                  <TableCell className="text-center text-xs">
                    {r.photos?.length || 0}
                  </TableCell>
                  <TableCell>
                    <Select value={r.status} onValueChange={(v) => updateStatus(r.id, v)}>
                      <SelectTrigger className="h-8 w-[150px] text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {STATUSES.map((s) => (
                          <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost" size="sm" className="h-8 px-2"
                        onClick={() => { setSelected(r); setEditNotes(r.notes || ""); }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button asChild variant="ghost" size="sm" className="h-8 px-2">
                        <a
                          href={`https://wa.me/55${r.telefone.replace(/\D/g, "")}`}
                          target="_blank" rel="noopener noreferrer"
                          aria-label="Abrir WhatsApp"
                        >
                          <MessageCircle className="h-4 w-4 text-[#0d7a56]" />
                        </a>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Detail dialog */}
        <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <>
                <DialogHeader>
                  <DialogTitle>Solicitação de {selected.nome}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Telefone</p>
                      <p className="font-medium">{selected.telefone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Quando</p>
                      <p>{new Date(selected.created_at).toLocaleString("pt-BR")}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Serviço</p>
                      <p>{selected.servico || "—"}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Urgência</p>
                      <p>{selected.urgencia || "—"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-muted-foreground">Local</p>
                      <p>
                        {selected.cidade}
                        {selected.bairro ? ` · ${selected.bairro}` : ""}
                      </p>
                      {selected.endereco && (
                        <p className="text-muted-foreground">{selected.endereco}</p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Canal de origem</p>
                      <p>{selected.detected_source || "—"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-muted-foreground">Descrição</p>
                      <p className="whitespace-pre-wrap">{selected.descricao || "—"}</p>
                    </div>
                  </div>

                  {selected.photos && selected.photos.length > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Fotos enviadas</p>
                      <div className="grid grid-cols-3 gap-2">
                        {selected.photos.map((p, i) => (
                          <a key={i} href={p.url} target="_blank" rel="noopener noreferrer"
                             className="block aspect-square rounded-md overflow-hidden border border-border">
                            <img src={p.url} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Anotações internas</p>
                    <Textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      rows={3}
                      placeholder="Notas para a equipe…"
                    />
                    <div className="flex justify-end mt-2">
                      <Button size="sm" onClick={saveNotes}>Salvar anotações</Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </section>
    </main>
  );
};

export default SolicitacoesPanel;