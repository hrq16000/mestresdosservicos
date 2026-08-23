import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, Legend, PieChart, Pie, Cell,
} from "recharts";
import { ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

type Range = "7" | "30" | "90";

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "#10b981", "#f59e0b", "#ef4444", "#6366f1"];

const startOf = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days + 1);
  d.setHours(0, 0, 0, 0);
  return d;
};

const dayKey = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const labelDay = (key: string) => {
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
};

const buildSeries = (rows: { created_at: string }[], days: number) => {
  const counts = new Map<string, number>();
  const start = startOf(days);
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    counts.set(k, 0);
  }
  rows.forEach((r) => {
    const k = dayKey(r.created_at);
    if (counts.has(k)) counts.set(k, (counts.get(k) || 0) + 1);
  });
  return Array.from(counts.entries()).map(([k, v]) => ({ day: labelDay(k), value: v }));
};

const groupBy = <T extends Record<string, any>>(rows: T[], key: keyof T) => {
  const m = new Map<string, number>();
  rows.forEach((r) => {
    const k = String((r[key] ?? "—") || "—").trim() || "—";
    m.set(k, (m.get(k) || 0) + 1);
  });
  return Array.from(m.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

const MetricasPanel = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState<Range>("30");
  const [quiz, setQuiz] = useState<any[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [terms, setTerms] = useState<any[]>([]);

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
    const since = startOf(parseInt(range, 10)).toISOString();
    const [q, p, t] = await Promise.all([
      supabase.from("quiz_submissions").select("created_at,servico,cidade,status,urgencia").gte("created_at", since).limit(5000),
      supabase.from("partner_registrations").select("created_at,especialidade,cidade,uf,status,confirmed_location").gte("created_at", since).limit(5000),
      supabase.from("terms_acceptance").select("accepted_at,servico").gte("accepted_at", since).limit(5000),
    ]);
    setQuiz(q.data || []);
    setPartners(p.data || []);
    setTerms((t.data || []).map((x: any) => ({ ...x, created_at: x.accepted_at })));
    setLoading(false);
  };

  useEffect(() => { if (isAdmin) load(); /* eslint-disable-next-line */ }, [isAdmin, range]);

  const days = parseInt(range, 10);

  const seriesQuiz = useMemo(() => buildSeries(quiz, days), [quiz, days]);
  const seriesPartners = useMemo(() => buildSeries(partners, days), [partners, days]);
  const seriesTerms = useMemo(() => buildSeries(terms, days), [terms, days]);

  const combinedSeries = useMemo(
    () => seriesQuiz.map((q, i) => ({
      day: q.day,
      Solicitações: q.value,
      Parceiros: seriesPartners[i]?.value ?? 0,
      Aceites: seriesTerms[i]?.value ?? 0,
    })),
    [seriesQuiz, seriesPartners, seriesTerms]
  );

  const topServicos = useMemo(() => groupBy(quiz, "servico").slice(0, 6), [quiz]);
  const topCidades = useMemo(() => groupBy(quiz, "cidade").slice(0, 6), [quiz]);
  const statusQuiz = useMemo(() => groupBy(quiz, "status"), [quiz]);
  const statusPartners = useMemo(() => groupBy(partners, "status"), [partners]);
  const topEspecialidades = useMemo(() => groupBy(partners, "especialidade").slice(0, 6), [partners]);

  const totals = {
    quiz: quiz.length,
    partners: partners.length,
    terms: terms.length,
    conversao: terms.length > 0 && quiz.length > 0
      ? `${Math.round((quiz.length / terms.length) * 100)}%`
      : "—",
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
        <title>Métricas | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <section className="container py-8 max-w-7xl">
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to="/admin"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Métricas</h1>
          </div>
          <div className="flex gap-2">
            <Select value={range} onValueChange={(v) => setRange(v as Range)}>
              <SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Últimos 7 dias</SelectItem>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-2" onClick={load} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              Atualizar
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Solicitações do quiz", value: totals.quiz },
            { label: "Cadastros de parceiros", value: totals.partners },
            { label: "Aceites de termos", value: totals.terms },
            { label: "Quiz / Aceites", value: totals.conversao },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-3xl font-bold text-foreground tabular-nums mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Time series */}
        <div className="rounded-xl border border-border bg-card p-4 mb-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Evolução diária</h2>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={combinedSeries}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Solicitações" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Parceiros" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Aceites" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold text-foreground mb-3">Top serviços (quiz)</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topServicos} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold text-foreground mb-3">Top cidades (quiz)</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topCidades} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold text-foreground mb-3">Status das solicitações</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusQuiz} dataKey="value" nameKey="name" outerRadius={90} label>
                    {statusQuiz.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold text-foreground mb-3">Status dos parceiros</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusPartners} dataKey="value" nameKey="name" outerRadius={90} label>
                    {statusPartners.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 lg:col-span-2">
            <h2 className="text-sm font-semibold text-foreground mb-3">Top especialidades de parceiros</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topEspecialidades}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MetricasPanel;