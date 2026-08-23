import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { toast } from "sonner";
import { ArrowLeft, Download, Plus, Trash2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const STORAGE_KEY = "mds:manifesto-provas:v1";

export const ETAPAS = [
  "Coleta / recebimento",
  "Inspeção visual",
  "Diagnóstico em bancada",
  "Execução do reparo",
  "Teste final",
  "Entrega / devolução",
] as const;

export interface ProvaItem {
  id: string;
  arquivo: string;
  tipo: "foto" | "video";
  data: string;
  etapa: string;
  equipamento: string;
  legenda: string;
  local: string;
  semDadosPessoais: boolean;
  autorizacaoCliente: boolean;
}

const EMPTY: Omit<ProvaItem, "id"> = {
  arquivo: "",
  tipo: "foto",
  data: new Date().toISOString().slice(0, 10),
  etapa: ETAPAS[2],
  equipamento: "",
  legenda: "",
  local: "Bancada — Curitiba/PR",
  semDadosPessoais: false,
  autorizacaoCliente: false,
};

const csvCell = (v: string | boolean) => `"${String(v).replace(/"/g, '""')}"`;

export function buildManifestoCsv(items: ProvaItem[]) {
  const head = [
    "arquivo",
    "tipo",
    "data",
    "etapa",
    "equipamento",
    "legenda_factual",
    "local",
    "sem_dados_pessoais",
    "autorizacao_cliente",
  ];
  const rows = items.map((i) =>
    [i.arquivo, i.tipo, i.data, i.etapa, i.equipamento, i.legenda, i.local, i.semDadosPessoais, i.autorizacaoCliente]
      .map(csvCell)
      .join(","),
  );
  return [head.join(","), ...rows].join("\n");
}

function download(name: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

const ManifestoProvasPanel = () => {
  const [items, setItems] = useState<ProvaItem[]>([]);
  const [form, setForm] = useState({ ...EMPTY });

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

  const pendentes = useMemo(
    () => items.filter((i) => !i.semDadosPessoais || !i.autorizacaoCliente).length,
    [items],
  );

  const add = () => {
    if (!form.arquivo.trim() || !form.equipamento.trim() || !form.legenda.trim()) {
      toast.error("Preencha arquivo, equipamento e legenda factual.");
      return;
    }
    setItems((prev) => [{ id: crypto.randomUUID(), ...form }, ...prev]);
    setForm({ ...EMPTY });
    toast.success("Prova adicionada ao manifesto.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Manifesto de provas (fotos e vídeos) | Painel</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="container mx-auto max-w-5xl px-4 py-8">
        <Link to="/admin" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar ao painel
        </Link>
        <h1 className="text-2xl font-bold">Manifesto de provas</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Registre cada foto/vídeo com etapa, data, equipamento e legenda factual antes de publicar. Exporte o
          manifesto para arquivo e revisão.
        </p>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-base">Nova prova</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="arquivo">Arquivo (nome ou link)</Label>
              <Input id="arquivo" value={form.arquivo} onChange={(e) => setForm({ ...form, arquivo: e.target.value })} placeholder="IMG_0421.jpg" />
            </div>
            <div>
              <Label htmlFor="tipo">Tipo</Label>
              <select
                id="tipo"
                className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value as ProvaItem["tipo"] })}
              >
                <option value="foto">Foto</option>
                <option value="video">Vídeo</option>
              </select>
            </div>
            <div>
              <Label htmlFor="data">Data</Label>
              <Input id="data" type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="etapa">Etapa</Label>
              <select
                id="etapa"
                className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={form.etapa}
                onChange={(e) => setForm({ ...form, etapa: e.target.value })}
              >
                {ETAPAS.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="equip">Equipamento</Label>
              <Input id="equip" value={form.equipamento} onChange={(e) => setForm({ ...form, equipamento: e.target.value })} placeholder="Notebook Dell Inspiron 15" />
            </div>
            <div>
              <Label htmlFor="local">Local</Label>
              <Input id="local" value={form.local} onChange={(e) => setForm({ ...form, local: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="legenda">Legenda factual (sem promessas)</Label>
              <Textarea
                id="legenda"
                rows={3}
                value={form.legenda}
                onChange={(e) => setForm({ ...form, legenda: e.target.value })}
                placeholder="Inspeção da placa-mãe em bancada com registro do ponto avaliado antes do teste final."
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={form.semDadosPessoais} onCheckedChange={(v) => setForm({ ...form, semDadosPessoais: Boolean(v) })} />
              Revisado: sem dados pessoais visíveis (etiquetas, telas, documentos)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={form.autorizacaoCliente} onCheckedChange={(v) => setForm({ ...form, autorizacaoCliente: Boolean(v) })} />
              Autorização do cliente registrada
            </label>
            <div className="md:col-span-2">
              <Button onClick={add} className="gap-2">
                <Plus className="h-4 w-4" /> Adicionar ao manifesto
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold">Manifesto ({items.length})</h2>
          {pendentes > 0 && (
            <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs text-destructive">
              {pendentes} sem revisão de privacidade completa
            </span>
          )}
          <div className="ml-auto flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => download(`manifesto-provas-${new Date().toISOString().slice(0, 10)}.csv`, buildManifestoCsv(items), "text/csv;charset=utf-8")}
            >
              <Download className="h-4 w-4" /> CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => download(`manifesto-provas-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(items, null, 2), "application/json")}
            >
              <Download className="h-4 w-4" /> JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => {
                navigator.clipboard.writeText(buildManifestoCsv(items));
                toast.success("Manifesto copiado.");
              }}
            >
              <Copy className="h-4 w-4" /> Copiar
            </Button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Arquivo</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Etapa</TableHead>
                <TableHead>Equipamento</TableHead>
                <TableHead>Legenda</TableHead>
                <TableHead>Privacidade</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-sm text-muted-foreground">
                    Nenhuma prova registrada ainda.
                  </TableCell>
                </TableRow>
              )}
              {items.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium">
                    {i.arquivo}
                    <span className="ml-2 text-xs text-muted-foreground">{i.tipo}</span>
                  </TableCell>
                  <TableCell>{i.data}</TableCell>
                  <TableCell>{i.etapa}</TableCell>
                  <TableCell>{i.equipamento}</TableCell>
                  <TableCell className="max-w-[22rem] text-sm">{i.legenda}</TableCell>
                  <TableCell className="text-sm">
                    {i.semDadosPessoais && i.autorizacaoCliente ? "OK" : "Pendente"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remover ${i.arquivo}`}
                      onClick={() => setItems((prev) => prev.filter((p) => p.id !== i.id))}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
};

export default ManifestoProvasPanel;