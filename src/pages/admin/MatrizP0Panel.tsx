import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { toast } from "sonner";
import { ArrowLeft, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const STORAGE_KEY = "mds:matriz-p0:v1";

export const P0_STATUS = ["Não iniciado", "Em andamento", "Bloqueado", "Em revisão", "Concluído"] as const;
export type P0Status = (typeof P0_STATUS)[number];

export interface P0Item {
  id: string;
  ordem: number;
  frente: string;
  etapa: string;
  entregavel: string;
  responsavel: string;
  prazo: string;
  status: P0Status;
  progresso: number;
  observacoes: string;
}

/** Backlog inicial do P0 da Matriz Mestre (editável na tela). */
export const P0_SEED: Omit<P0Item, "id">[] = [
  { ordem: 1, frente: "SEO técnico", etapa: "Reconciliação canônica do cluster de informática", entregavel: "Canônicas apontando para /informatica e redirects validados", responsavel: "Henrique", prazo: "", status: "Concluído", progresso: 100, observacoes: "Registrado em docs/rodada-4i-pr-reconciliacao-seo.md" },
  { ordem: 2, frente: "SEO técnico", etapa: "Schemas pendentes (FAQPage no hub Facilities)", entregavel: "0 pendências no relatório de schemas por URL", responsavel: "", prazo: "", status: "Em andamento", progresso: 40, observacoes: "19 pendências mapeadas em docs/relatorio-schemas-bairros-facilities.md" },
  { ordem: 3, frente: "Conteúdo", etapa: "Cluster de áudio (micro system, rádio, caixa de som, fontes)", entregavel: "Hub /conserto-som-audio + 5 páginas com FAQ e Service", responsavel: "", prazo: "", status: "Concluído", progresso: 100, observacoes: "Mão de obra a partir de R$ 99,99 padronizada" },
  { ordem: 4, frente: "Conversão", etapa: "Paridade de mensagem pré-preenchida em todos os CTAs", entregavel: "E2E verde em mobile e desktop por serviço e bairro", responsavel: "", prazo: "", status: "Em andamento", progresso: 60, observacoes: "Suite e2e/whatsapp-prefill.spec.ts" },
  { ordem: 5, frente: "Performance", etapa: "LCP mobile abaixo de 2,5 s nas rotas de maior tráfego", entregavel: "Lighthouse mobile ≥ 75 nas top 10 rotas", responsavel: "", prazo: "", status: "Não iniciado", progresso: 0, observacoes: "Baseline atual: mobile 60" },
  { ordem: 6, frente: "Confiabilidade", etapa: "Zero erros de runtime críticos em produção por 7 dias", entregavel: "Painel /admin/runtime-errors sem incidentes abertos", responsavel: "", prazo: "", status: "Não iniciado", progresso: 0, observacoes: "" },
  { ordem: 7, frente: "Prova social", etapa: "Manifesto de provas com mídia real por serviço", entregavel: "Mínimo de 3 provas reais por pilar de serviço", responsavel: "", prazo: "", status: "Em andamento", progresso: 25, observacoes: "Sem imagens geradas por IA" },
  { ordem: 8, frente: "B2B", etapa: "Funil de facilities com follow-up de leads", entregavel: "SLA de resposta registrado em b2b_leads", responsavel: "", prazo: "", status: "Não iniciado", progresso: 0, observacoes: "" },
];

const STATUS_CLASS: Record<P0Status, string> = {
  "Não iniciado": "bg-muted text-muted-foreground",
  "Em andamento": "bg-primary/10 text-primary",
  Bloqueado: "bg-destructive/10 text-destructive",
  "Em revisão": "bg-secondary/20 text-secondary-foreground",
  Concluído: "bg-primary text-primary-foreground",
};

const withIds = (rows: Omit<P0Item, "id">[]): P0Item[] =>
  rows.map((r) => ({ ...r, id: `p0-${r.ordem}` }));

const csvCell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

export function buildP0Csv(items: P0Item[]) {
  const head = ["ordem", "frente", "etapa", "entregavel", "responsavel", "prazo", "status", "progresso", "observacoes"];
  const rows = items.map((i) =>
    [i.ordem, i.frente, i.etapa, i.entregavel, i.responsavel, i.prazo, i.status, i.progresso, i.observacoes]
      .map(csvCell)
      .join(","),
  );
  return "\uFEFF" + [head.join(","), ...rows].join("\n");
}

/** Progresso geral ponderado pelas etapas do P0. */
export function overallProgress(items: P0Item[]) {
  if (!items.length) return 0;
  return Math.round(items.reduce((acc, i) => acc + i.progresso, 0) / items.length);
}

const MatrizP0Panel = () => {
  const [items, setItems] = useState<P0Item[]>(() => withIds(P0_SEED));
  const [filtroStatus, setFiltroStatus] = useState<"todos" | P0Status>("todos");
  const [filtroResp, setFiltroResp] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const update = (id: string, patch: Partial<P0Item>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const visiveis = useMemo(
    () =>
      items
        .filter((i) => filtroStatus === "todos" || i.status === filtroStatus)
        .filter((i) => !filtroResp.trim() || i.responsavel.toLowerCase().includes(filtroResp.trim().toLowerCase()))
        .sort((a, b) => a.ordem - b.ordem),
    [items, filtroStatus, filtroResp],
  );

  const geral = overallProgress(items);
  const concluidas = items.filter((i) => i.status === "Concluído").length;
  const bloqueadas = items.filter((i) => i.status === "Bloqueado").length;

  const exportCsv = () => {
    const blob = new Blob([buildP0Csv(items)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `matriz-p0-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV do P0 exportado.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Matriz Mestre — progresso do P0 | Painel</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="container mx-auto max-w-6xl px-4 py-8">
        <Link to="/admin" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar ao painel
        </Link>
        <h1 className="text-2xl font-bold">Matriz Mestre — P0</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acompanhe cada etapa do P0 por status, responsável e progresso. As alterações ficam salvas neste navegador e
          podem ser exportadas em CSV.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Progresso geral</CardTitle></CardHeader>
            <CardContent>
              <p className="text-3xl font-bold" data-testid="p0-progresso">{geral}%</p>
              <Progress value={geral} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Etapas concluídas</CardTitle></CardHeader>
            <CardContent><p className="text-3xl font-bold">{concluidas}/{items.length}</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Bloqueadas</CardTitle></CardHeader>
            <CardContent><p className="text-3xl font-bold">{bloqueadas}</p></CardContent>
          </Card>
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-3">
          <div>
            <Label htmlFor="f-status">Status</Label>
            <select
              id="f-status"
              className="mt-1 h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value as typeof filtroStatus)}
            >
              <option value="todos">Todos</option>
              {P0_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <Label htmlFor="f-resp">Responsável</Label>
            <Input id="f-resp" className="mt-1" value={filtroResp} onChange={(e) => setFiltroResp(e.target.value)} placeholder="Filtrar por nome" />
          </div>
          <Button variant="outline" onClick={exportCsv} className="gap-2"><Download className="h-4 w-4" /> Exportar CSV</Button>
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => { setItems(withIds(P0_SEED)); toast.success("Backlog do P0 restaurado."); }}
          >
            <RotateCcw className="h-4 w-4" /> Restaurar backlog
          </Button>
        </div>

        <Card className="mt-6">
          <CardContent className="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">#</TableHead>
                  <TableHead>Etapa</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-40">Progresso</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visiveis.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="align-top text-muted-foreground">{i.ordem}</TableCell>
                    <TableCell className="align-top">
                      <p className="font-medium text-foreground">{i.etapa}</p>
                      <p className="text-xs text-muted-foreground">{i.frente} · {i.entregavel}</p>
                      <Textarea
                        aria-label={`Observações da etapa ${i.ordem}`}
                        rows={2}
                        className="mt-2 text-xs"
                        value={i.observacoes}
                        onChange={(e) => update(i.id, { observacoes: e.target.value })}
                      />
                    </TableCell>
                    <TableCell className="align-top">
                      <Input
                        aria-label={`Responsável da etapa ${i.ordem}`}
                        value={i.responsavel}
                        onChange={(e) => update(i.id, { responsavel: e.target.value })}
                        placeholder="Nome"
                      />
                    </TableCell>
                    <TableCell className="align-top">
                      <Input
                        type="date"
                        aria-label={`Prazo da etapa ${i.ordem}`}
                        value={i.prazo}
                        onChange={(e) => update(i.id, { prazo: e.target.value })}
                      />
                    </TableCell>
                    <TableCell className="align-top">
                      <select
                        aria-label={`Status da etapa ${i.ordem}`}
                        className="h-10 w-full rounded-md border border-input bg-background px-2 text-sm"
                        value={i.status}
                        onChange={(e) => update(i.id, { status: e.target.value as P0Status })}
                      >
                        {P0_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] ${STATUS_CLASS[i.status]}`}>{i.status}</span>
                    </TableCell>
                    <TableCell className="align-top">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        aria-label={`Progresso da etapa ${i.ordem}`}
                        value={i.progresso}
                        onChange={(e) => update(i.id, { progresso: Number(e.target.value) })}
                        className="w-full"
                      />
                      <span className="text-xs text-muted-foreground">{i.progresso}%</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default MatrizP0Panel;
