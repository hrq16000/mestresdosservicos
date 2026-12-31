import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, RefreshCw, Loader2, MessageCircle, CheckCircle2, XCircle, AlertTriangle, DollarSign } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Appt = {
  id: string;
  created_at: string;
  nome: string;
  telefone: string;
  servico: string;
  cidade: string;
  bairro: string | null;
  endereco: string | null;
  parking_info: string | null;
  observacoes: string | null;
  preferred_date: string;
  preferred_period: string;
  status: string;
  diagnostic_fee: number;
  quote_decision: "approved" | "declined" | null;
  fee_charged: boolean;
  admin_notes: string | null;
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pendente",
  confirmed: "Confirmado",
  done: "Concluído",
  canceled: "Cancelado",
  no_show: "Não compareceu",
};

const statusBadge = (s: string) => {
  const map: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    confirmed: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    done: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    canceled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    no_show: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };
  return map[s] ?? "bg-muted text-foreground";
};

/** Política: cobrar R$ 99,99 quando o cliente cancela, não comparece OU recusa o orçamento. */
const shouldChargeFee = (a: Appt) =>
  a.status === "canceled" || a.status === "no_show" || a.quote_decision === "declined";

const PHONE_DIGITS = (t: string) => t.replace(/\D/g, "");

const DiagnosticosPanel = () => {
  const [items, setItems] = useState<Appt[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    let q = supabase
      .from("diagnostic_appointments")
      .select("id,created_at,nome,telefone,servico,cidade,bairro,endereco,parking_info,observacoes,preferred_date,preferred_period,status,diagnostic_fee,quote_decision,fee_charged,admin_notes")
      .order("preferred_date", { ascending: false })
      .limit(500);
    if (statusFilter !== "all") q = q.eq("status", statusFilter);
    const { data, error } = await q;
    if (!error && data) setItems(data as Appt[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const filtered = useMemo(() => {
    const t = search.trim().toLowerCase();
    if (!t) return items;
    return items.filter(
      (i) =>
        i.nome.toLowerCase().includes(t) ||
        i.telefone.toLowerCase().includes(t) ||
        (i.bairro || "").toLowerCase().includes(t) ||
        (i.cidade || "").toLowerCase().includes(t) ||
        (i.servico || "").toLowerCase().includes(t),
    );
  }, [items, search]);

  const stats = useMemo(() => {
    const total = items.length;
    const pendentes = items.filter((i) => i.status === "pending").length;
    const confirmados = items.filter((i) => i.status === "confirmed").length;
    const concluidos = items.filter((i) => i.status === "done").length;
    const cancelados = items.filter((i) => i.status === "canceled" || i.status === "no_show").length;
    const cobrarPend = items.filter((i) => shouldChargeFee(i) && !i.fee_charged).length;
    const cobrado = items.filter((i) => i.fee_charged).reduce((s, i) => s + Number(i.diagnostic_fee), 0);
    return { total, pendentes, confirmados, concluidos, cancelados, cobrarPend, cobrado };
  }, [items]);

  const update = async (id: string, patch: Partial<Appt>) => {
    const { error } = await supabase.from("diagnostic_appointments").update(patch).eq("id", id);
    if (error) {
      toast.error("Falha ao atualizar.");
      return;
    }
    toast.success("Atualizado.");
    setItems((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  };

  const setStatus = (a: Appt, status: string) => update(a.id, { status });
  const setDecision = (a: Appt, decision: "approved" | "declined" | null) => {
    // Aprovou? marca como done. Recusou? mantém status mas registra.
    const patch: Partial<Appt> = { quote_decision: decision };
    if (decision === "approved") patch.status = "done";
    update(a.id, patch);
  };
  const toggleFee = (a: Appt) => update(a.id, { fee_charged: !a.fee_charged });

  const wppLink = (a: Appt, msg: string) =>
    `https://wa.me/55${PHONE_DIGITS(a.telefone)}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      <Helmet>
        <title>Diagnósticos — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="container py-8 max-w-6xl">
        <Link to="/admin" className="text-sm text-muted-foreground inline-flex items-center gap-1 mb-4 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Voltar ao admin
        </Link>

        <header className="mb-6 flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary">Diagnósticos agendados</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Confirme visitas, registre aprovação/recusa do orçamento e marque a cobrança de R$ 99,99 quando aplicável (cancelamento, no-show ou orçamento recusado).
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}`} /> Atualizar
          </Button>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
          <Card className="p-3"><div className="text-[10px] uppercase text-muted-foreground">Total</div><div className="text-2xl font-bold">{stats.total}</div></Card>
          <Card className="p-3"><div className="text-[10px] uppercase text-muted-foreground">Pendentes</div><div className="text-2xl font-bold text-amber-600">{stats.pendentes}</div></Card>
          <Card className="p-3"><div className="text-[10px] uppercase text-muted-foreground">Confirmados</div><div className="text-2xl font-bold text-sky-600">{stats.confirmados}</div></Card>
          <Card className="p-3"><div className="text-[10px] uppercase text-muted-foreground">Concluídos</div><div className="text-2xl font-bold text-emerald-600">{stats.concluidos}</div></Card>
          <Card className="p-3 border-amber-500/40"><div className="text-[10px] uppercase text-muted-foreground">Cobrar R$ 99,99</div><div className="text-2xl font-bold text-amber-700">{stats.cobrarPend}</div></Card>
          <Card className="p-3 border-emerald-500/40"><div className="text-[10px] uppercase text-muted-foreground">Já cobrado</div><div className="text-xl font-bold text-emerald-700">R$ {stats.cobrado.toFixed(2)}</div></Card>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 items-center">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="all">Todos os status</SelectItem>
              {Object.entries(STATUS_LABELS).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
          <Input placeholder="Buscar por nome, telefone, cidade…" value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
        </div>

        {loading ? (
          <div className="py-12 text-center text-muted-foreground"><Loader2 className="inline h-5 w-5 animate-spin mr-2" /> Carregando…</div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center border border-dashed rounded-lg">Nenhum agendamento encontrado.</p>
        ) : (
          <div className="overflow-x-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Serviço / Local</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Orçamento</TableHead>
                  <TableHead>Cobrança R$ 99,99</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((a) => {
                  const charge = shouldChargeFee(a);
                  return (
                    <TableRow key={a.id} className={charge && !a.fee_charged ? "bg-amber-50/40 dark:bg-amber-950/10" : ""}>
                      <TableCell className="align-top">
                        <div className="font-semibold text-sm">{a.nome}</div>
                        <div className="text-xs text-muted-foreground">{a.telefone}</div>
                      </TableCell>
                      <TableCell className="align-top">
                        <div className="text-sm">{a.servico}</div>
                        <div className="text-xs text-muted-foreground">{a.cidade}{a.bairro ? ` — ${a.bairro}` : ""}</div>
                        {a.observacoes && <div className="text-[11px] text-muted-foreground mt-1 line-clamp-2 max-w-xs">{a.observacoes}</div>}
                      </TableCell>
                      <TableCell className="align-top text-xs">
                        {new Date(a.preferred_date).toLocaleDateString("pt-BR")}<br />
                        <span className="text-muted-foreground">{a.preferred_period}</span>
                      </TableCell>
                      <TableCell className="align-top">
                        <Select value={a.status} onValueChange={(v) => setStatus(a, v)}>
                          <SelectTrigger className={`h-8 text-xs ${statusBadge(a.status)}`}><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-background z-50">
                            {Object.entries(STATUS_LABELS).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="align-top">
                        <div className="flex flex-col gap-1">
                          <Button size="sm" variant={a.quote_decision === "approved" ? "default" : "outline"} className="h-7 text-xs justify-start" onClick={() => setDecision(a, a.quote_decision === "approved" ? null : "approved")}>
                            <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" /> Aprovado
                          </Button>
                          <Button size="sm" variant={a.quote_decision === "declined" ? "default" : "outline"} className="h-7 text-xs justify-start" onClick={() => setDecision(a, a.quote_decision === "declined" ? null : "declined")}>
                            <XCircle className="h-3.5 w-3.5 mr-1 text-red-600" /> Recusado
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="align-top">
                        {charge ? (
                          <div className="space-y-1">
                            <div className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded inline-block ${a.fee_charged ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                              {a.fee_charged ? "Cobrado" : "A cobrar"}
                            </div>
                            <Button size="sm" variant={a.fee_charged ? "outline" : "default"} className="h-7 text-xs w-full" onClick={() => toggleFee(a)}>
                              <DollarSign className="h-3.5 w-3.5 mr-1" /> {a.fee_charged ? "Desfazer" : "Marcar cobrado"}
                            </Button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-muted-foreground">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="align-top">
                        <div className="flex flex-col gap-1">
                          <Button asChild size="sm" variant="outline" className="h-7 text-xs">
                            <a target="_blank" rel="noopener" href={wppLink(a, `Olá ${a.nome.split(" ")[0]}, é da Mestre dos Serviços. Confirmando seu diagnóstico de ${a.servico} em ${new Date(a.preferred_date).toLocaleDateString("pt-BR")}.`)}>
                              <MessageCircle className="h-3.5 w-3.5 mr-1" /> Confirmar
                            </a>
                          </Button>
                          {charge && !a.fee_charged && (
                            <Button asChild size="sm" variant="outline" className="h-7 text-xs">
                              <a target="_blank" rel="noopener" href={wppLink(a, `Olá ${a.nome.split(" ")[0]}, conforme combinado a taxa de diagnóstico R$ 99,99 será cobrada (cancelamento/não aprovação do orçamento). Posso te enviar a chave PIX?`)}>
                                <DollarSign className="h-3.5 w-3.5 mr-1" /> Cobrar
                              </a>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}

        <Card className="p-4 mt-6 text-xs text-muted-foreground flex gap-2">
          <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0 text-amber-600" />
          <div>
            <strong>Política aplicada:</strong> os R$ 99,99 do diagnóstico só são cobrados quando o status for <em>cancelado</em>, <em>não compareceu</em> ou quando o orçamento for marcado como <em>recusado</em>. Em todos os outros casos a cobrança fica como N/A. Se aprovado, o valor é abatido do total final.
          </div>
        </Card>
      </div>
    </>
  );
};

export default DiagnosticosPanel;