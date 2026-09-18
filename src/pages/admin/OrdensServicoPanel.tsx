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
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  ArrowLeft, Loader2, RefreshCw, Search, Download, Eye, MessageCircle, MapPin, Save,
} from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { Star, BellRing } from "lucide-react";
import {
  buildReviewRequestVariant, buildReviewReminderText,
} from "@/lib/reviewLink";
import { trackReviewRequest } from "@/lib/track";
import { invokeFunction } from "@/lib/invokeFunction";

type Status =
  | "recebida"
  | "em_triagem"
  | "em_diagnostico"
  | "coleta_agendada"
  | "em_laboratorio"
  | "enviada_parceiro"
  | "concluida"
  | "cancelada";

const STATUSES: Status[] = [
  "recebida",
  "em_triagem",
  "em_diagnostico",
  "coleta_agendada",
  "em_laboratorio",
  "enviada_parceiro",
  "concluida",
  "cancelada",
];
const STATUS_LABEL: Record<Status, string> = {
  recebida: "Recebida",
  em_triagem: "Em triagem",
  em_diagnostico: "Em diagnóstico",
  coleta_agendada: "Coleta agendada",
  em_laboratorio: "Em laboratório",
  enviada_parceiro: "Enviada ao parceiro",
  concluida: "Concluída",
  cancelada: "Cancelada",
};


type Media = { url: string; path: string; name: string; type?: string; size?: number };

interface ServiceOrder {
  id: string;
  protocol: string;
  name: string;
  whatsapp: string;
  address: string | null;
  description: string | null;
  media_refs: Media[] | null;
  ip_address: string | null;
  geo: { lat: number; lng: number; accuracy?: number } | null;
  user_agent: string | null;
  device: string | null;
  viewport: string | null;
  route: string | null;
  terms_version: string;
  accepted_terms: boolean;
  accepted_no_refund: boolean;
  status: Status;
  admin_notes: string | null;
  status_updated_at: string;
  assigned_to: string | null;
  accepted_at: string;
  created_at: string;
}

const csvEscape = (v: unknown) => {
  const s = v == null ? "" : String(v);
  return `"${s.replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
};

const OrdensServicoPanel = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [rows, setRows] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [localityFilter, setLocalityFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [selected, setSelected] = useState<ServiceOrder | null>(null);
  const [editStatus, setEditStatus] = useState<Status>("recebida");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [staff, setStaff] = useState<{ user_id: string; nome: string; ativo: boolean }[]>([]);
  const [editAssignee, setEditAssignee] = useState<string>("none");
  const [page, setPage] = useState(0);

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
    setLoading(true);
    const { data, error } = await supabase
      .from("service_orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) toast.error(error.message);
    else setRows((data ?? []) as unknown as ServiceOrder[]);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  // Lista de atendentes para atribuição das ordens.
  useEffect(() => {
    if (!isAdmin) return;
    void invokeFunction<{ staff: { user_id: string; nome: string; ativo: boolean }[] }>("staff-admin", {
      body: { action: "list" },
    }).then(({ data }) => setStaff(data?.staff ?? []));
  }, [isAdmin]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const loc = localityFilter.trim().toLowerCase();
    const svc = serviceFilter.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (loc && !(r.address || "").toLowerCase().includes(loc)) return false;
      if (svc && !(r.description || "").toLowerCase().includes(svc)) return false;
      if (!q) return true;
      return (
        r.protocol.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        (r.whatsapp || "").toLowerCase().includes(q) ||
        (r.ip_address || "").toLowerCase().includes(q) ||
        (r.route || "").toLowerCase().includes(q)
      );
    });
  }, [rows, search, statusFilter, localityFilter, serviceFilter]);

  const PAGE_SIZE = 25;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const paged = useMemo(
    () => filtered.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE),
    [filtered, currentPage],
  );

  useEffect(() => {
    setPage(0);
  }, [search, statusFilter, localityFilter, serviceFilter]);

  const openDetails = (r: ServiceOrder) => {
    setSelected(r);
    setEditStatus(r.status);
    setEditNotes(r.admin_notes ?? "");
    setEditAssignee(r.assigned_to ?? "none");
  };

  const save = async () => {
    if (!selected) return;
    setSaving(true);
    const previous = selected.status;
    const { error } = await supabase
      .from("service_orders")
      .update({
        status: editStatus,
        admin_notes: editNotes.trim() || null,
        assigned_to: editAssignee === "none" ? null : editAssignee,
      })
      .eq("id", selected.id);
    if (error) {
      setSaving(false);
      toast.error(error.message);
      return;
    }

    if (previous !== editStatus) {
      // Auditoria: quem alterou, quando e a transição de status.
      const { error: logError } = await supabase.from("service_order_status_log").insert({
        service_order_id: selected.id,
        protocol: selected.protocol,
        old_status: previous,
        new_status: editStatus,
        changed_by: session?.user.id ?? null,
        changed_by_email: session?.user.email ?? null,
        note: editNotes.trim() || null,
      });
      if (logError) console.error("Falha ao registrar log de status:", logError.message);

      // Notificação automática (anti-spam e rate limit ficam no servidor).
      void invokeFunction("notify-admin", {
        body: {
          type: "service_order_status",
          data: {
            protocol: selected.protocol,
            status: editStatus,
            status_label: STATUS_LABEL[editStatus],
            anterior: STATUS_LABEL[previous],
            servico: (selected.description || "").slice(0, 120),
          },
        },
      }).catch(() => undefined);
    }

    setSaving(false);
    toast.success("Ordem de serviço atualizada.");
    setSelected(null);
    load();
  };


  const exportCsv = () => {
    const header = [
      "protocolo", "status", "nome", "whatsapp", "endereco", "descricao",
      "ip", "geo_lat", "geo_lng", "device", "viewport", "rota",
      "terms_version", "aceite_termos", "aceite_pos_24h",
      "midias_count", "criado_em", "status_atualizado_em",
    ];
    const lines = [header.join(",")];
    filtered.forEach((r) => {
      lines.push([
        r.protocol, r.status, r.name, r.whatsapp, r.address ?? "", r.description ?? "",
        r.ip_address ?? "", r.geo?.lat ?? "", r.geo?.lng ?? "",
        r.device ?? "", r.viewport ?? "", r.route ?? "",
        r.terms_version, r.accepted_terms, r.accepted_no_refund,
        (r.media_refs ?? []).length, r.created_at, r.status_updated_at,
      ].map(csvEscape).join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ordens-servico-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isAdmin === null) return <div className="p-8 text-center text-muted-foreground">Verificando permissões…</div>;
  if (!isAdmin) return <div className="p-8 text-center text-destructive">Acesso restrito a administradores.</div>;

  return (
    <>
      <Helmet>
        <title>Ordens de Serviço — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="min-h-screen bg-muted/20">
        <header className="border-b bg-background">
          <div className="container flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/leads"><ArrowLeft className="h-4 w-4 mr-1" /> Admin</Link>
              </Button>
              <h1 className="font-display text-lg font-bold">Ordens de Serviço</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={load} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}`} /> Recarregar
              </Button>
              <Button variant="outline" size="sm" onClick={exportCsv} disabled={!filtered.length}>
                <Download className="h-4 w-4 mr-1" /> CSV ({filtered.length})
              </Button>
            </div>
          </div>
        </header>

        <main id="main-content" className="container py-6 space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Protocolo, nome, WhatsApp, IP, rota…"
                className="pl-8"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="all">Todos os status</SelectItem>
                {STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input
              value={localityFilter}
              onChange={(e) => setLocalityFilter(e.target.value)}
              placeholder="Localidade (cidade/bairro)"
              className="w-56"
              aria-label="Filtrar por localidade"
            />
            <Input
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              placeholder="Tipo de serviço"
              className="w-52"
              aria-label="Filtrar por tipo de serviço"
            />
          </div>


          <div className="rounded-md border bg-background overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Protocolo</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Mídia</TableHead>
                  <TableHead>Origem</TableHead>
                  <TableHead>Atendente</TableHead>
                  <TableHead>Criado</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading && (
                  <TableRow><TableCell colSpan={9} className="text-center py-8"><Loader2 className="h-5 w-5 animate-spin inline" /></TableCell></TableRow>
                )}
                {!loading && filtered.length === 0 && (
                  <TableRow><TableCell colSpan={9} className="text-center py-8 text-muted-foreground">Nenhuma OS encontrada.</TableCell></TableRow>
                )}
                {paged.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs">{r.protocol}</TableCell>
                    <TableCell>{r.name}</TableCell>
                    <TableCell className="font-mono text-xs">{r.whatsapp}</TableCell>
                    <TableCell>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">{STATUS_LABEL[r.status]}</span>
                    </TableCell>
                    <TableCell>{(r.media_refs ?? []).length}</TableCell>
                    <TableCell className="text-xs text-muted-foreground truncate max-w-[160px]">{r.route ?? "—"}</TableCell>
                    <TableCell className="text-xs">
                      {staff.find((s) => s.user_id === r.assigned_to)?.nome ?? "—"}
                    </TableCell>
                    <TableCell className="text-xs">{new Date(r.created_at).toLocaleString("pt-BR")}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost" onClick={() => openDetails(r)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filtered.length > PAGE_SIZE && (
            <nav className="flex items-center justify-between gap-3" aria-label="Paginação das ordens">
              <span className="text-xs text-muted-foreground">
                {currentPage * PAGE_SIZE + 1}–{Math.min((currentPage + 1) * PAGE_SIZE, filtered.length)} de {filtered.length}
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={currentPage === 0}>
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                  disabled={currentPage >= pageCount - 1}
                >
                  Próxima
                </Button>
              </div>
            </nav>
          )}
        </main>

        <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-mono">{selected.protocol}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div><span className="text-muted-foreground text-xs">Nome</span><p>{selected.name}</p></div>
                    <div><span className="text-muted-foreground text-xs">WhatsApp</span><p className="font-mono">{selected.whatsapp}</p></div>
                    <div className="col-span-2"><span className="text-muted-foreground text-xs">Endereço</span><p>{selected.address || "—"}</p></div>
                    <div className="col-span-2"><span className="text-muted-foreground text-xs">Descrição</span><p className="whitespace-pre-line">{selected.description || "—"}</p></div>
                  </div>

                  <div className="rounded-lg border border-border p-3 grid grid-cols-2 gap-2 text-xs bg-muted/30">
                    <div><span className="text-muted-foreground">IP</span><p className="font-mono">{selected.ip_address || "—"}</p></div>
                    <div>
                      <span className="text-muted-foreground">Geo (opt-in)</span>
                      {selected.geo ? (
                        <a
                          className="flex items-center gap-1 text-primary underline"
                          href={`https://www.google.com/maps?q=${selected.geo.lat},${selected.geo.lng}`}
                          target="_blank" rel="noopener"
                        >
                          <MapPin className="h-3 w-3" />
                          {selected.geo.lat.toFixed(4)}, {selected.geo.lng.toFixed(4)}
                        </a>
                      ) : <p>—</p>}
                    </div>
                    <div><span className="text-muted-foreground">Device / Viewport</span><p>{selected.device} · {selected.viewport}</p></div>
                    <div><span className="text-muted-foreground">Rota</span><p className="font-mono truncate">{selected.route}</p></div>
                    <div className="col-span-2"><span className="text-muted-foreground">User-Agent</span><p className="break-all">{selected.user_agent}</p></div>
                    <div><span className="text-muted-foreground">Termos</span><p>{selected.terms_version} {selected.accepted_terms ? "✓" : "✗"}</p></div>
                    <div><span className="text-muted-foreground">Aceite pós-24h</span><p>{selected.accepted_no_refund ? "✓" : "✗"}</p></div>
                  </div>

                  {(selected.media_refs ?? []).length > 0 && (
                    <div>
                      <span className="text-muted-foreground text-xs">Mídias ({(selected.media_refs ?? []).length})</span>
                      <div className="grid grid-cols-3 gap-2 mt-1">
                        {(selected.media_refs ?? []).map((m) => (
                          <a key={m.path} href={m.url} target="_blank" rel="noopener" className="block aspect-square rounded overflow-hidden border border-border bg-muted">
                            {m.type?.startsWith("image/") || /\.(jpe?g|png|webp|heic)$/i.test(m.name) ? (
                              <img src={m.url} alt={m.name} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] p-1 text-center">{m.name}</div>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 pt-2 border-t">
                    <div>
                      <label className="text-xs text-muted-foreground">Atualizar status</label>
                      <Select value={editStatus} onValueChange={(v) => setEditStatus(v as Status)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-background z-50">
                          {STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground">Atendente responsável</label>
                      <Select value={editAssignee} onValueChange={setEditAssignee}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-background z-50">
                          <SelectItem value="none">Sem atendente</SelectItem>
                          {staff.filter((s) => s.ativo).map((s) => (
                            <SelectItem key={s.user_id} value={s.user_id}>{s.nome}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground">Nota visível ao cliente (opcional)</label>
                      <Textarea value={editNotes} onChange={(e) => setEditNotes(e.target.value)} rows={3} maxLength={1000} />
                    </div>
                    <div className="flex justify-between">
                      <Button asChild variant="outline">
                        <a href={`https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá ${selected.name}, atualização da sua OS ${selected.protocol}: `)}`} target="_blank" rel="noopener">
                          <MessageCircle className="h-4 w-4 mr-2" /> Contatar
                        </a>
                      </Button>
                      <Button onClick={save} disabled={saving}>
                        {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                        Salvar
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t">
                      <Button asChild variant="secondary" size="sm">
                        <a
                          href={`https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                            buildReviewRequestVariant({
                              protocol: selected.protocol,
                              nome: selected.name,
                              servico: selected.description || undefined,
                              source: "os_admin",
                            }),
                          )}`}
                          target="_blank"
                          rel="noopener"
                          onClick={() => trackReviewRequest({ label: selected.protocol, location: "admin_os" })}
                        >
                          <Star className="h-4 w-4 mr-2" /> Pedir avaliação
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={`https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                            buildReviewReminderText({
                              protocol: selected.protocol,
                              nome: selected.name,
                              servico: selected.description || undefined,
                            }),
                          )}`}
                          target="_blank"
                          rel="noopener"
                          onClick={() => trackReviewRequest({ label: `${selected.protocol}-lembrete`, location: "admin_os_lembrete" })}
                        >
                          <BellRing className="h-4 w-4 mr-2" /> Reenviar lembrete
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default OrdensServicoPanel;
