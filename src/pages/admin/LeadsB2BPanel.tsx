import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  ArrowLeft,
  Download,
  MessageCircle,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip as RTooltip,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
} from "recharts";

interface Lead {
  id: string;
  protocol: string | null;
  segmento: string;
  status: string;
  nome: string;
  email: string;
  telefone: string;
  cargo: string | null;
  organizacao: string | null;
  cidade: string | null;
  unidades: number | null;
  urgencia: string | null;
  sla_label: string | null;
  escopos: string[] | null;
  has_preventive_contract: boolean | null;
  mensagem: string | null;
  origem: string;
  internal_notes: string | null;
  contacted_at: string | null;
  created_at: string;
}

const STATUSES = ["novo", "em_analise", "contatado", "agendado", "concluido", "cancelado"] as const;
const SEGMENTS = ["condominio", "imobiliaria", "empresa", "alto_padrao", "outro"] as const;

const STATUS_LABEL: Record<string, string> = {
  novo: "Novo",
  em_analise: "Em análise",
  contatado: "Contatado",
  agendado: "Agendado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

const MSG_TEMPLATES: { id: string; label: string; body: (l: Lead) => string }[] = [
  {
    id: "primeiro_contato",
    label: "Primeiro contato",
    body: (l) =>
      `Olá ${l.nome.split(" ")[0]}, aqui é a Mestre dos Serviços. Recebemos seu chamado ${l.protocol ?? ""} (${l.segmento}) com urgência ${l.urgencia ?? "—"}. Podemos confirmar alguns detalhes para enviar a proposta?`,
  },
  {
    id: "agendar_visita",
    label: "Agendar visita técnica",
    body: (l) =>
      `Olá ${l.nome.split(" ")[0]}, sobre o chamado ${l.protocol ?? ""} — podemos agendar uma visita técnica essa semana? Temos disponibilidade pela manhã ou à tarde.`,
  },
  {
    id: "orcamento_pronto",
    label: "Orçamento pronto",
    body: (l) =>
      `Olá ${l.nome.split(" ")[0]}, seu orçamento para o chamado ${l.protocol ?? ""} está pronto. Posso enviar agora pelo WhatsApp ou prefere por e-mail (${l.email})?`,
  },
  {
    id: "garantia_recomendada",
    label: "Garantia recomendada (sem contrato preventivo)",
    body: (l) =>
      `Olá ${l.nome.split(" ")[0]}, sobre o chamado ${l.protocol ?? ""}: como ainda não há contrato de manutenção preventiva, vamos trabalhar com garantia padrão de 1, 3 ou 5 anos conforme o escopo. Posso explicar a matriz?`,
  },
];

const PAGE_SIZE = 25;

type Period = 7 | 14 | 30 | 90;

interface DailyPoint {
  date: string;
  whatsapp: number;
  intake_open: number;
  intake_submit: number;
  pmoc_signup: number;
  pmoc_download: number;
}

interface SurfacePoint {
  surface: string;
  total: number;
}

const LeadsB2BPanel = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [segmentFilter, setSegmentFilter] = useState("all");
  const [selected, setSelected] = useState<Lead | null>(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [eventsStats, setEventsStats] = useState<Record<string, number>>({});
  const [period, setPeriod] = useState<Period>(30);
  const [dailySeries, setDailySeries] = useState<DailyPoint[]>([]);
  const [surfaceBreakdown, setSurfaceBreakdown] = useState<SurfacePoint[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user?.id) {
      setIsAdmin(null);
      return;
    }
    supabase
      .rpc("has_role", { _user_id: session.user.id, _role: "admin" })
      .then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  const load = async () => {
    setLoading(true);
    try {
      let q = supabase.from("b2b_leads").select("*", { count: "exact" }).order("created_at", { ascending: false });
      if (statusFilter !== "all") q = q.eq("status", statusFilter);
      if (segmentFilter !== "all") q = q.eq("segmento", segmentFilter);
      if (search.trim()) {
        const s = `%${search.trim()}%`;
        q = q.or(`nome.ilike.${s},email.ilike.${s},telefone.ilike.${s},protocol.ilike.${s},organizacao.ilike.${s}`);
      }
      const from = page * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      const { data, count, error } = await q.range(from, to);
      if (error) throw error;
      setLeads((data ?? []) as Lead[]);
      setTotal(count ?? 0);
      // métricas de eventos B2B no período selecionado
      const sinceDate = new Date(Date.now() - period * 86400000);
      const since = sinceDate.toISOString();
      const { data: ev } = await supabase
        .from("b2b_events")
        .select("event_name, created_at, metadata")
        .gte("created_at", since);
      const counts: Record<string, number> = {};
      const dayMap = new Map<string, DailyPoint>();
      const surfaceMap = new Map<string, number>();
      // Inicializa cada dia do período com zeros
      for (let d = new Date(sinceDate); d <= new Date(); d.setDate(d.getDate() + 1)) {
        const key = d.toISOString().slice(0, 10);
        dayMap.set(key, {
          date: key,
          whatsapp: 0,
          intake_open: 0,
          intake_submit: 0,
          pmoc_signup: 0,
          pmoc_download: 0,
        });
      }
      (ev ?? []).forEach((r) => {
        counts[r.event_name] = (counts[r.event_name] ?? 0) + 1;
        const key = (r.created_at as string).slice(0, 10);
        const point = dayMap.get(key);
        if (point) {
          if (r.event_name === "b2b_whatsapp_click") point.whatsapp++;
          else if (r.event_name === "b2b_intake_open") point.intake_open++;
          else if (r.event_name === "b2b_intake_submit") point.intake_submit++;
          else if (r.event_name === "pmoc_signup") point.pmoc_signup++;
          else if (r.event_name === "pmoc_pdf_download") point.pmoc_download++;
        }
        // Breakdown por surface (origem)
        const meta = (r.metadata ?? {}) as Record<string, unknown>;
        const surface = (meta.surface as string) ?? (meta.stage as string) ?? "outro";
        if (r.event_name === "b2b_whatsapp_click" || r.event_name === "pmoc_signup") {
          surfaceMap.set(surface, (surfaceMap.get(surface) ?? 0) + 1);
        }
      });
      setEventsStats(counts);
      setDailySeries(Array.from(dayMap.values()));
      setSurfaceBreakdown(
        Array.from(surfaceMap.entries())
          .map(([surface, total]) => ({ surface, total }))
          .sort((a, b) => b.total - a.total)
          .slice(0, 8),
      );
    } catch (err) {
      console.error(err);
      toast.error("Falha ao carregar leads B2B");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, page, statusFilter, segmentFilter, period]);

  const markContacted = async (id: string) => {
    const { error } = await supabase
      .from("b2b_leads")
      .update({ status: "contatado", contacted_at: new Date().toISOString() })
      .eq("id", id);
    if (error) return toast.error("Não foi possível atualizar");
    toast.success("Marcado como contatado");
    setSelected((s) => (s && s.id === id ? { ...s, status: "contatado", contacted_at: new Date().toISOString() } : s));
    load();
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("b2b_leads").update({ status }).eq("id", id);
    if (error) return toast.error("Falha ao atualizar status");
    toast.success("Status atualizado");
    setSelected((s) => (s && s.id === id ? { ...s, status } : s));
    load();
  };

  const saveNotes = async (id: string, notes: string) => {
    const { error } = await supabase.from("b2b_leads").update({ internal_notes: notes }).eq("id", id);
    if (error) return toast.error("Não foi possível salvar notas");
    toast.success("Notas salvas");
  };

  const exportCsv = () => {
    const headers = [
      "protocol", "segmento", "status", "urgencia", "sla_label",
      "nome", "email", "telefone", "organizacao", "cidade", "unidades",
      "has_preventive_contract", "escopos", "origem", "created_at", "contacted_at",
    ];
    const rows = leads.map((l) =>
      headers
        .map((h) => {
          const v = (l as unknown as Record<string, unknown>)[h];
          const s = v === null || v === undefined ? "" : Array.isArray(v) ? v.join("; ") : String(v);
          return `"${s.replace(/"/g, '""')}"`;
        })
        .join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-b2b-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const waLink = (l: Lead, msg: string) =>
    `https://wa.me/${l.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (!session) {
    return (
      <>
        <Header />
        <main id="main-content" className="container py-16 text-center min-h-[60vh]">
          <ShieldAlert className="h-10 w-10 mx-auto text-destructive mb-3" />
          <h1 className="font-display text-2xl font-bold mb-2">Acesso restrito</h1>
          <p className="text-foreground/70 mb-4">Faça login para acessar o painel.</p>
          <Button onClick={() => navigate("/auth")}>Entrar</Button>
        </main>
        <Footer />
      </>
    );
  }

  if (isAdmin === false) {
    return (
      <>
        <Header />
        <main id="main-content" className="container py-16 text-center min-h-[60vh]">
          <ShieldAlert className="h-10 w-10 mx-auto text-destructive mb-3" />
          <h1 className="font-display text-2xl font-bold mb-2">Você não é admin</h1>
          <Button asChild variant="outline"><Link to="/admin"><ArrowLeft className="h-4 w-4 mr-2" />Voltar</Link></Button>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Leads B2B | Admin Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="bg-background min-h-[80vh]">
        <section className="container py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Leads B2B</h1>
              <p className="text-sm text-foreground/65">
                {total} chamado(s) · funil ServiceNow · /admin/leads-b2b
              </p>
            </div>
            <div className="flex gap-2">
              <Select value={String(period)} onValueChange={(v) => setPeriod(Number(v) as Period)}>
                <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Últimos 7 dias</SelectItem>
                  <SelectItem value="14">Últimos 14 dias</SelectItem>
                  <SelectItem value="30">Últimos 30 dias</SelectItem>
                  <SelectItem value="90">Últimos 90 dias</SelectItem>
                </SelectContent>
              </Select>
              <Button asChild variant="ghost" size="sm"><Link to="/admin"><ArrowLeft className="h-4 w-4 mr-1" /> Admin</Link></Button>
              <Button variant="outline" size="sm" onClick={load} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </Button>
              <Button variant="outline" size="sm" onClick={exportCsv}><Download className="h-4 w-4 mr-1" /> CSV</Button>
            </div>
          </div>

          {/* Métricas de eventos */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            {[
              { k: "b2b_whatsapp_click", l: "Cliques WhatsApp B2B" },
              { k: "b2b_intake_open", l: "Abertura do funil" },
              { k: "b2b_intake_submit", l: "Chamados abertos" },
              { k: "pmoc_signup", l: "Pré-cadastros PMOC" },
              { k: "pmoc_pdf_download", l: "Downloads PDF prévia" },
            ].map((m) => (
              <div key={m.k} className="rounded-lg border border-border bg-card p-3">
                <div className="text-xs text-foreground/60">{m.l} ({period}d)</div>
                <div className="text-xl font-bold text-primary">{eventsStats[m.k] ?? 0}</div>
              </div>
            ))}
          </div>

          {/* Gráficos */}
          <div className="grid lg:grid-cols-3 gap-3 mb-6">
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-sm font-bold">Eventos B2B por dia ({period}d)</h2>
                <span className="text-[11px] text-foreground/55">fonte: b2b_events (interno)</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailySeries} margin={{ top: 5, right: 8, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} fontSize={10} />
                    <YAxis fontSize={10} allowDecimals={false} />
                    <RTooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="whatsapp" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="WhatsApp B2B" />
                    <Line type="monotone" dataKey="intake_open" stroke="hsl(var(--secondary))" strokeWidth={2} dot={false} name="Abertura funil" />
                    <Line type="monotone" dataKey="intake_submit" stroke="#16a34a" strokeWidth={2} dot={false} name="Chamados" />
                    <Line type="monotone" dataKey="pmoc_signup" stroke="#f59e0b" strokeWidth={2} dot={false} name="PMOC signup" />
                    <Line type="monotone" dataKey="pmoc_download" stroke="#9333ea" strokeWidth={2} dot={false} name="PMOC PDF" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-sm font-bold">Origem (surface) — top 8</h2>
                <span className="text-[11px] text-foreground/55">{period}d</span>
              </div>
              <div className="h-64">
                {surfaceBreakdown.length === 0 ? (
                  <p className="text-xs text-foreground/55 text-center mt-20">Sem dados no período.</p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={surfaceBreakdown} layout="vertical" margin={{ top: 5, right: 8, left: 20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" fontSize={10} allowDecimals={false} />
                      <YAxis dataKey="surface" type="category" fontSize={10} width={90} />
                      <RTooltip />
                      <Bar dataKey="total" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
              <p className="text-[10px] text-foreground/55 mt-2">
                Para cross-check GA4, configure o Measurement ID e Service Account no painel de Integrações
                (próxima fase).
              </p>
            </div>
          </div>

          {/* Filtros */}
          <div className="grid md:grid-cols-4 gap-3 mb-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Buscar por nome, e-mail, telefone, protocolo ou organização…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (setPage(0), load())}
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
              <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os status</SelectItem>
                {STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={segmentFilter} onValueChange={(v) => { setSegmentFilter(v); setPage(0); }}>
              <SelectTrigger><SelectValue placeholder="Segmento" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os segmentos</SelectItem>
                {SEGMENTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Tabela */}
          <div className="rounded-xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs text-foreground/65">
                <tr>
                  <th className="text-left px-3 py-2">Protocolo</th>
                  <th className="text-left px-3 py-2">Segmento</th>
                  <th className="text-left px-3 py-2">Contato</th>
                  <th className="text-left px-3 py-2">Urgência</th>
                  <th className="text-left px-3 py-2">Status</th>
                  <th className="text-left px-3 py-2">Aberto</th>
                  <th className="text-left px-3 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id} className="border-t border-border hover:bg-muted/20">
                    <td className="px-3 py-2 font-mono text-xs">{l.protocol ?? "—"}</td>
                    <td className="px-3 py-2">{l.segmento}</td>
                    <td className="px-3 py-2">
                      <div className="font-medium">{l.nome}</div>
                      <div className="text-xs text-foreground/60">{l.organizacao ?? l.cidade ?? l.email}</div>
                    </td>
                    <td className="px-3 py-2 text-xs">{l.urgencia ?? "—"}</td>
                    <td className="px-3 py-2">
                      <span className="text-xs px-2 py-0.5 rounded-full border border-border bg-background">
                        {STATUS_LABEL[l.status] ?? l.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-xs">{new Date(l.created_at).toLocaleString("pt-BR")}</td>
                    <td className="px-3 py-2 text-right">
                      <Button size="sm" variant="outline" onClick={() => setSelected(l)}>Abrir</Button>
                    </td>
                  </tr>
                ))}
                {!leads.length && !loading && (
                  <tr><td colSpan={7} className="text-center py-10 text-foreground/60">Nenhum chamado encontrado.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Paginação */}
          <div className="flex justify-between items-center mt-4 text-sm">
            <span className="text-foreground/60">Página {page + 1} / {totalPages}</span>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Anterior</Button>
              <Button size="sm" variant="outline" disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)}>Próxima</Button>
            </div>
          </div>
        </section>

        {/* Drawer simples */}
        {selected && (
          <div className="fixed inset-0 bg-black/40 z-50 flex justify-end" onClick={() => setSelected(null)}>
            <aside
              className="bg-card w-full max-w-md h-full overflow-y-auto p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg font-bold">{selected.protocol ?? "Sem protocolo"}</h2>
                <Button size="sm" variant="ghost" onClick={() => setSelected(null)}>Fechar</Button>
              </div>
              <div className="space-y-2 text-sm mb-4">
                <div><b>{selected.nome}</b> · {selected.cargo ?? "—"}</div>
                <div className="text-xs text-foreground/65">{selected.organizacao ?? "—"}</div>
                <div>📞 {selected.telefone} · ✉️ {selected.email}</div>
                <div>📍 {selected.cidade ?? "—"} · Unidades: {selected.unidades ?? "—"}</div>
                <div className="text-xs">Urgência: <b>{selected.urgencia ?? "—"}</b> ({selected.sla_label ?? "—"})</div>
                <div className="text-xs">Contrato preventivo: <b>{selected.has_preventive_contract === null ? "não sei" : selected.has_preventive_contract ? "sim" : "não"}</b></div>
                <div className="text-xs">Escopos: {selected.escopos?.join(", ") || "—"}</div>
              </div>

              {selected.mensagem && (
                <pre className="text-xs bg-muted/40 rounded p-2 whitespace-pre-wrap mb-4">{selected.mensagem}</pre>
              )}

              {/* Mudar status */}
              <div className="mb-4">
                <label className="text-xs text-foreground/65">Status</label>
                <Select value={selected.status} onValueChange={(v) => updateStatus(selected.id, v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Notas */}
              <div className="mb-4">
                <label className="text-xs text-foreground/65">Notas internas</label>
                <Textarea
                  defaultValue={selected.internal_notes ?? ""}
                  rows={3}
                  onBlur={(e) => saveNotes(selected.id, e.target.value)}
                />
              </div>

              {/* Templates */}
              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold">Templates de mensagem</p>
                {MSG_TEMPLATES.map((t) => {
                  const body = t.body(selected);
                  return (
                    <div key={t.id} className="rounded border border-border p-2 text-xs">
                      <div className="font-medium mb-1">{t.label}</div>
                      <p className="text-foreground/70 mb-2 whitespace-pre-wrap">{body}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(body); toast.success("Copiado"); }}><Copy className="h-3 w-3 mr-1" />Copiar</Button>
                        <Button asChild size="sm" variant="whatsapp">
                          <a href={waLink(selected, body)} target="_blank" rel="noreferrer"><MessageCircle className="h-3 w-3 mr-1" />Enviar</a>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button onClick={() => markContacted(selected.id)} variant="hero" className="w-full gap-2">
                <CheckCircle2 className="h-4 w-4" /> Marcar como contatado
              </Button>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default LeadsB2BPanel;