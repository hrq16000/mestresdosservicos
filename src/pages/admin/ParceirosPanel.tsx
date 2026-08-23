import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, RefreshCw, ShieldAlert, Download, CheckCircle2, XCircle, Clock } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

type Reg = {
  id: string;
  nome: string;
  telefone: string;
  cidade: string;
  uf: string;
  especialidade: string;
  experiencia: string | null;
  observacoes: string | null;
  detected_source: string | null;
  status: string;
  confirmed_location: boolean;
  created_at: string;
};

const STATUS = [
  { v: "pending", label: "Pendente", icon: Clock, color: "text-amber-700" },
  { v: "approved", label: "Aprovado", icon: CheckCircle2, color: "text-green-700" },
  { v: "rejected", label: "Recusado", icon: XCircle, color: "text-red-700" },
];

const ParceirosPanel = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<Reg[]>([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [uf, setUf] = useState("all");
  const [esp, setEsp] = useState("all");
  const [status, setStatus] = useState("all");
  const [confirmed, setConfirmed] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      if (!s) navigate("/auth", { replace: true });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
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
    let q = (supabase.from("partner_registrations") as any)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (uf !== "all") q = q.eq("uf", uf);
    if (esp !== "all") q = q.eq("especialidade", esp);
    if (status !== "all") q = q.eq("status", status);
    if (confirmed !== "all") q = q.eq("confirmed_location", confirmed === "yes");
    if (city.trim()) q = q.ilike("cidade", `%${city.trim()}%`);
    if (search.trim()) {
      const like = `%${search.trim()}%`;
      q = q.or(`nome.ilike.${like},telefone.ilike.${like}`);
    }
    const { data, error } = await q;
    if (!error && data) setRows(data as Reg[]);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, uf, esp, status, confirmed]);

  const updateStatus = async (id: string, next: string) => {
    const row = rows.find((r) => r.id === id);
    const { error } = await (supabase.from("partner_registrations") as any)
      .update({ status: next })
      .eq("id", id);
    if (error) return alert(`Erro: ${error.message}`);
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: next } : r)));
    if (row && (next === "approved" || next === "rejected")) {
      invokeFunction("notify-admin", {
        body: {
          type: "partner_status",
          data: {
            status: next, nome: row.nome, telefone: row.telefone,
            cidade: row.cidade, uf: row.uf, especialidade: row.especialidade,
          },
        },
      }).catch(() => {});
      // Abre WhatsApp para o parceiro com mensagem pronta
      const msg = next === "approved"
        ? `Olá ${row.nome}! Seu cadastro como parceiro Mestre dos Serviços foi *APROVADO* ✅. Em breve enviaremos as próximas instruções.`
        : `Olá ${row.nome}, agradecemos seu interesse. No momento não pudemos aprovar seu cadastro como parceiro. Você pode tentar novamente em breve.`;
      const phone = row.telefone.replace(/\D/g, "");
      window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    }
  };

  const ufs = useMemo(() => Array.from(new Set(rows.map((r) => r.uf))).sort(), [rows]);
  const esps = useMemo(
    () => Array.from(new Set(rows.map((r) => r.especialidade))).sort(),
    [rows]
  );

  const counts = useMemo(() => {
    const c = { total: rows.length, pending: 0, approved: 0, rejected: 0, confirmed: 0 };
    for (const r of rows) {
      if (r.status === "pending") c.pending++;
      else if (r.status === "approved") c.approved++;
      else if (r.status === "rejected") c.rejected++;
      if (r.confirmed_location) c.confirmed++;
    }
    return c;
  }, [rows]);

  const exportCSV = () => {
    const head =
      "created_at,status,confirmed_location,nome,telefone,cidade,uf,especialidade,experiencia,detected_source,observacoes\n";
    const csv = rows
      .map((r) =>
        [
          r.created_at,
          r.status,
          r.confirmed_location,
          r.nome,
          r.telefone,
          r.cidade,
          r.uf,
          r.especialidade,
          r.experiencia || "",
          r.detected_source || "",
          r.observacoes || "",
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([head + csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parceiros-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center bg-card border border-border rounded-xl p-8">
          <ShieldAlert className="h-10 w-10 text-destructive mx-auto mb-3" />
          <h1 className="text-lg font-bold mb-1">Acesso restrito</h1>
          <p className="text-sm text-muted-foreground">Apenas administradores podem acessar este painel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-6">
      <Helmet>
        <title>Parceiros | Admin — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Candidaturas de Parceiros</h1>
          <p className="text-sm text-muted-foreground">
            Filtre por cidade/UF, especialidade, status e confirmação de localização.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}`} /> Atualizar
          </Button>
          <Button variant="outline" size="sm" onClick={exportCSV} disabled={rows.length === 0}>
            <Download className="h-4 w-4 mr-1" /> CSV
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          ["Total", counts.total],
          ["Pendentes", counts.pending],
          ["Aprovados", counts.approved],
          ["Recusados", counts.rejected],
          ["Localização confirmada", counts.confirmed],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardContent className="p-3">
              <p className="text-[11px] text-muted-foreground">{label}</p>
              <p className="text-xl font-bold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Filtros</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-6 gap-2">
          <Input
            placeholder="Cidade contém…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
          <Select value={uf} onValueChange={setUf}>
            <SelectTrigger><SelectValue placeholder="UF" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas UFs</SelectItem>
              {ufs.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={esp} onValueChange={setEsp}>
            <SelectTrigger><SelectValue placeholder="Especialidade" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas especialidades</SelectItem>
              {esps.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos status</SelectItem>
              {STATUS.map((s) => <SelectItem key={s.v} value={s.v}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={confirmed} onValueChange={setConfirmed}>
            <SelectTrigger><SelectValue placeholder="Localização" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="yes">Confirmada</SelectItem>
              <SelectItem value="no">Não confirmada</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Input
              placeholder="Nome / telefone"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
            />
            <Button onClick={load}>Buscar</Button>
          </div>
        </CardContent>
      </Card>

      <div className="overflow-x-auto rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>WhatsApp</TableHead>
              <TableHead>Cidade/UF</TableHead>
              <TableHead>Especialidade</TableHead>
              <TableHead>Exp.</TableHead>
              <TableHead>Loc.</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-6 text-sm">
                  Nenhuma candidatura encontrada com esses filtros.
                </TableCell>
              </TableRow>
            )}
            {rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="text-xs whitespace-nowrap">
                  {new Date(r.created_at).toLocaleString("pt-BR")}
                </TableCell>
                <TableCell className="font-medium">{r.nome}</TableCell>
                <TableCell className="text-xs">{r.telefone}</TableCell>
                <TableCell className="text-xs">{r.cidade}/{r.uf}</TableCell>
                <TableCell className="text-xs">{r.especialidade}</TableCell>
                <TableCell className="text-xs">{r.experiencia || "—"}</TableCell>
                <TableCell className="text-xs">
                  {r.confirmed_location ? (
                    <span className="inline-flex items-center gap-1 text-green-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> sim
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700">
                      <Clock className="h-3.5 w-3.5" /> não
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <Select value={r.status} onValueChange={(v) => updateStatus(r.id, v)}>
                    <SelectTrigger className="h-8 w-[130px] text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {STATUS.map((s) => (
                        <SelectItem key={s.v} value={s.v}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ParceirosPanel;