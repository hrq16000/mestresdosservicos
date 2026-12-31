import { Helmet } from "@/lib/helmet-compat";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SocialProofControl } from "@/components/SocialProofNotifications";
import { Settings, Bell, Info, FileText, LogOut, Loader2, RefreshCw, Search, ShieldAlert, ChevronLeft, ChevronRight, ArrowDownWideNarrow, ArrowUpWideNarrow, Download, Inbox, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Session } from "@supabase/supabase-js";
import ReviewsAdmin from "@/components/admin/ReviewsAdmin";
import TermsStats from "@/components/admin/TermsStats";
import FrontendErrorsPanel from "@/components/admin/FrontendErrorsPanel";
import WeeklyRequestsSummary from "@/components/admin/WeeklyRequestsSummary";
import SpecPreviewDialog from "@/components/admin/SpecPreviewDialog";
import { Star } from "lucide-react";

interface TermRecord {
  id: string;
  nome: string;
  telefone: string;
  email: string | null;
  servico: string | null;
  accepted_at: string;
  terms_version: string;
}

const PAGE_SIZE = 25;
const SERVICE_OPTIONS = [
  "Elétrica", "Hidráulica", "Marido de Aluguel", "Pintura", "Reparos",
  "Assistência Premium", "Refrigeração", "Marcenaria", "Pedreiro", "Jardinagem"
];

const AdminPanel = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [records, setRecords] = useState<TermRecord[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [periodFilter, setPeriodFilter] = useState<string>("all");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState(0);
  const [pendingReviews, setPendingReviews] = useState<number>(0);
  const [newLeads, setNewLeads] = useState<number>(0);
  const navigate = useNavigate();
  const [specOpen, setSpecOpen] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setAuthChecked(true);
    });
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setAuthChecked(true);
      if (!s) navigate("/auth", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  // Check admin role
  useEffect(() => {
    if (!session) return;
    (async () => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!error && !!data);
    })();
  }, [session]);

  const loadRecords = async () => {
    if (!isAdmin) return;
    setLoadingRecords(true);
    let q = supabase
      .from("terms_acceptance")
      .select("*", { count: "exact" })
      .order("accepted_at", { ascending: sortDir === "asc" });

    if (serviceFilter !== "all") {
      q = q.ilike("servico", `%${serviceFilter}%`);
    }
    if (periodFilter !== "all") {
      const days = parseInt(periodFilter, 10);
      const since = new Date(Date.now() - days * 86400000).toISOString();
      q = q.gte("accepted_at", since);
    }
    const term = search.trim();
    if (term) {
      const like = `%${term}%`;
      q = q.or(`nome.ilike.${like},telefone.ilike.${like},email.ilike.${like}`);
    }

    const from = page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    q = q.range(from, to);

    const { data, error, count } = await q;
    if (!error && data) {
      setRecords(data as TermRecord[]);
      setTotalCount(count ?? 0);
    }
    setLoadingRecords(false);
  };

  useEffect(() => {
    if (isAdmin) loadRecords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, serviceFilter, periodFilter, page, sortDir]);

  // Carrega contadores de notificações (avaliações pendentes + leads novos).
  useEffect(() => {
    if (!isAdmin) return;
    const loadCounts = async () => {
      const [{ count: pr }, { count: nl }] = await Promise.all([
        supabase
          .from("construction_reviews")
          .select("id", { count: "exact", head: true })
          .eq("is_approved", false)
          .eq("is_blocked", false),
        supabase
          .from("leads")
          .select("id", { count: "exact", head: true })
          .eq("status", "new"),
      ]);
      setPendingReviews(pr ?? 0);
      setNewLeads(nl ?? 0);
    };
    loadCounts();
    const interval = setInterval(loadCounts, 30000);
    return () => clearInterval(interval);
  }, [isAdmin]);

  const handleSearch = () => {
    setPage(0);
    loadRecords();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  const exportCsv = async () => {
    if (!isAdmin) return;
    let q = supabase
      .from("terms_acceptance")
      .select("accepted_at, nome, telefone, email, servico, terms_version, ip_address")
      .order("accepted_at", { ascending: sortDir === "asc" });
    if (serviceFilter !== "all") q = q.ilike("servico", `%${serviceFilter}%`);
    if (periodFilter !== "all") {
      const days = parseInt(periodFilter, 10);
      const since = new Date(Date.now() - days * 86400000).toISOString();
      q = q.gte("accepted_at", since);
    }
    const term = search.trim();
    if (term) {
      const like = `%${term}%`;
      q = q.or(`nome.ilike.${like},telefone.ilike.${like},email.ilike.${like}`);
    }
    const { data, error } = await q.limit(10000);
    if (error || !data) return;
    const head = "data_hora,nome,telefone,email,servico,terms_version,ip_address\n";
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const body = data
      .map((r: any) =>
        [
          new Date(r.accepted_at).toISOString(),
          r.nome,
          r.telefone,
          r.email,
          r.servico,
          r.terms_version,
          r.ip_address,
        ].map(esc).join(",")
      )
      .join("\n");
    const blob = new Blob(["\uFEFF" + head + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    const suffix = [
      serviceFilter !== "all" ? serviceFilter.toLowerCase().replace(/\s+/g, "-") : null,
      periodFilter !== "all" ? `${periodFilter}d` : null,
    ].filter(Boolean).join("_");
    a.href = url;
    a.download = `aceites-termos_${stamp}${suffix ? "_" + suffix : ""}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <Helmet><title>Acesso Restrito</title><meta name="robots" content="noindex" /></Helmet>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main id="main-content" className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-card border border-border rounded-xl p-8 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
                <ShieldAlert className="h-7 w-7 text-destructive" />
              </div>
              <h1 className="text-xl font-bold text-foreground mb-2">Acesso negado</h1>
              <p className="text-sm text-muted-foreground mb-6">
                Esta área é restrita a administradores. Sua conta ({session.user.email}) não possui permissão.
              </p>
              <Button variant="outline" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" /> Sair
              </Button>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Painel Administrativo | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 py-12 bg-muted/20">
          <div className="container max-w-6xl">
            <div className="flex items-center justify-between gap-3 mb-8 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Painel Administrativo</h1>
                  <p className="text-muted-foreground text-sm">Logado como {session.user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/seo"><Search className="h-4 w-4" /> SEO</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/matriz-p0"><FileText className="h-4 w-4" /> Matriz Mestre — P0</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/parceiros"><FileText className="h-4 w-4" /> Parceiros</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/conversoes"><FileText className="h-4 w-4" /> Conversões</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/solicitacoes"><FileText className="h-4 w-4" /> Solicitações</a>
                </Button>
                <Button asChild variant={newLeads > 0 ? "default" : "outline"} size="sm" className="gap-2 relative">
                  <a href="/admin/leads">
                    <Inbox className="h-4 w-4" /> Leads
                    {newLeads > 0 && (
                      <span className="ml-1 inline-flex items-center justify-center text-[10px] font-bold bg-destructive text-destructive-foreground rounded-full min-w-[1.25rem] h-5 px-1.5">
                        {newLeads}
                      </span>
                    )}
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/metricas"><FileText className="h-4 w-4" /> Métricas</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/web-vitals"><FileText className="h-4 w-4" /> Web Vitals</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/diagnosticos"><FileText className="h-4 w-4" /> Diagnósticos</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/localizacao"><FileText className="h-4 w-4" /> Localização</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/article-assets"><FileText className="h-4 w-4" /> Anexos de Posts</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/quiz-photos"><FileText className="h-4 w-4" /> Fotos do Quiz</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/fotos-bairro"><FileText className="h-4 w-4" /> Fotos por Bairro×Serviço</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/depoimentos"><Star className="h-4 w-4" /> Depoimentos</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/triagem"><FileText className="h-4 w-4" /> Triagens Premium</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/leads-b2b"><Inbox className="h-4 w-4" /> Leads B2B</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/ordens-servico"><FileText className="h-4 w-4" /> Ordens de Serviço</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/clientes"><Inbox className="h-4 w-4" /> Clientes</a>
                </Button>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="/admin/atendentes"><Settings className="h-4 w-4" /> Atendentes</a>
                </Button>
                <Button variant="outline" size="sm" onClick={() => setSpecOpen(true)} className="gap-2" title="Pré-visualizar e baixar spec do projeto em Markdown">
                  <Download className="h-4 w-4" /> Exportar Spec (.md)
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                  <LogOut className="h-4 w-4" /> Sair
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              {(pendingReviews > 0 || newLeads > 0) && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                  <Bell className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">Pendências de moderação</p>
                    <ul className="text-sm text-muted-foreground mt-1 space-y-0.5">
                      {pendingReviews > 0 && (
                        <li>
                          • <strong className="text-foreground">{pendingReviews}</strong> avaliação(ões) aguardando aprovação —{" "}
                          <a href="#avaliacoes" className="underline">moderar agora</a>
                        </li>
                      )}
                      {newLeads > 0 && (
                        <li>
                          • <strong className="text-foreground">{newLeads}</strong> lead(s) novo(s) sem contato —{" "}
                          <a href="/admin/leads" className="underline">ver leads</a>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              )}
              {/* Resumo com gráficos */}
              <TermsStats />

              {/* Resumo operacional da semana, gerado sob demanda com IA */}
              <WeeklyRequestsSummary />

              {/* Monitoramento de erros do frontend */}
              <FrontendErrorsPanel />

              {/* Registros de Aceite */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">
                      Aceites de Termos ({totalCount})
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={exportCsv} className="gap-2">
                      <Download className="h-4 w-4" /> Exportar CSV
                    </Button>
                    <Button variant="outline" size="sm" onClick={loadRecords} disabled={loadingRecords} className="gap-2">
                      <RefreshCw className={`h-4 w-4 ${loadingRecords ? "animate-spin" : ""}`} /> Atualizar
                    </Button>
                  </div>
                </div>

                {/* Filtros */}
                {/* Quick filter chips */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {["all", ...SERVICE_OPTIONS].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => { setPage(0); setServiceFilter(s); }}
                      className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                        serviceFilter === s
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-muted/40 text-foreground border-border hover:bg-muted"
                      }`}
                    >
                      {s === "all" ? "Todos" : s}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                  <div className="md:col-span-1">
                    <Select value={serviceFilter} onValueChange={(v) => { setPage(0); setServiceFilter(v); }}>
                      <SelectTrigger><SelectValue placeholder="Serviço" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos os serviços</SelectItem>
                        {SERVICE_OPTIONS.map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-1">
                    <Select value={periodFilter} onValueChange={(v) => { setPage(0); setPeriodFilter(v); }}>
                      <SelectTrigger><SelectValue placeholder="Período" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todo o período</SelectItem>
                        <SelectItem value="7">Últimos 7 dias</SelectItem>
                        <SelectItem value="30">Últimos 30 dias</SelectItem>
                        <SelectItem value="90">Últimos 90 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-1 flex gap-2">
                    <div className="relative flex-1">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Nome, telefone ou e-mail"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        className="pl-9"
                      />
                    </div>
                    <Button onClick={handleSearch} variant="default">Buscar</Button>
                  </div>
                </div>

                {/* Ordenação */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-muted-foreground">Ordenar:</span>
                  <Button
                    variant={sortDir === "desc" ? "default" : "outline"}
                    size="sm"
                    className="gap-1 h-8 text-xs"
                    onClick={() => { setPage(0); setSortDir("desc"); }}
                  >
                    <ArrowDownWideNarrow className="h-3.5 w-3.5" /> Mais recentes
                  </Button>
                  <Button
                    variant={sortDir === "asc" ? "default" : "outline"}
                    size="sm"
                    className="gap-1 h-8 text-xs"
                    onClick={() => { setPage(0); setSortDir("asc"); }}
                  >
                    <ArrowUpWideNarrow className="h-3.5 w-3.5" /> Mais antigos
                  </Button>
                </div>

                <div className="overflow-x-auto rounded-lg border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Data/Hora</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Telefone</TableHead>
                        <TableHead>E-mail</TableHead>
                        <TableHead>Serviço</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {records.length === 0 && !loadingRecords && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-6 text-sm">
                            Nenhum aceite encontrado.
                          </TableCell>
                        </TableRow>
                      )}
                      {records.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell className="text-xs whitespace-nowrap">
                            {new Date(r.accepted_at).toLocaleString("pt-BR")}
                          </TableCell>
                          <TableCell className="font-medium">{r.nome}</TableCell>
                          <TableCell className="text-xs">{r.telefone}</TableCell>
                          <TableCell className="text-xs">{r.email || "—"}</TableCell>
                          <TableCell className="text-xs">{r.servico || "—"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Paginação */}
                <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
                  <p className="text-xs text-muted-foreground">
                    Página {page + 1} de {totalPages} • {totalCount} registros
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={page === 0 || loadingRecords}
                      onClick={() => setPage(p => Math.max(0, p - 1))} className="gap-1">
                      <ChevronLeft className="h-4 w-4" /> Anterior
                    </Button>
                    <Button variant="outline" size="sm" disabled={page + 1 >= totalPages || loadingRecords}
                      onClick={() => setPage(p => p + 1)} className="gap-1">
                      Próxima <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Seção de Notificações */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">Notificações</h2>
                </div>
                <div className="space-y-4">
                  <SocialProofControl />
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground mb-1">Sobre os avisos de atividade</p>
                        <p>
                          Os avisos são exibidos de forma informativa, baseados em dados agregados
                          de atividade recente. Não utilizam nomes reais de clientes e não fazem
                          afirmações específicas sobre contratações, em conformidade com o CDC.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Avaliações reais (depoimentos visíveis, sem JSON-LD de nota) */}
              <div id="avaliacoes" className="bg-card border border-border rounded-xl p-6 scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Avaliações de clientes
                    {pendingReviews > 0 && (
                      <span className="ml-2 inline-flex items-center text-[10px] font-bold bg-amber-500 text-white rounded-full px-2 py-0.5">
                        {pendingReviews} pendente{pendingReviews > 1 ? "s" : ""}
                      </span>
                    )}
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  Cadastre avaliações reais por categoria e (opcionalmente) por bairro. Elas aparecem
                  como depoimentos nas páginas de Eletrônicos e Construção, sem nota ou contagem agregada.
                </p>
                <ReviewsAdmin />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
      <SpecPreviewDialog open={specOpen} onOpenChange={setSpecOpen} />
    </>
  );
};

export default AdminPanel;
