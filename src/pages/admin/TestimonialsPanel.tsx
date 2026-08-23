import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, ArrowLeft, Trash2, Star, Save, Plus, Upload, FileUp, History, Download } from "lucide-react";
import { toast } from "sonner";
import { buildReviewPublishedText } from "@/lib/reviewLink";

interface T {
  id: string;
  author_name: string;
  photo_url: string | null;
  servico: string;
  cidade: string | null;
  bairro: string | null;
  bairro_slug: string | null;
  rating: number;
  testimonial_text: string;
  is_featured: boolean;
  is_approved: boolean;
  is_published: boolean;
  is_blocked: boolean;
  display_order: number;
  created_at: string;
  protocol?: string | null;
  publish_authorized?: boolean | null;
  source?: string | null;
}

const empty: Omit<T, "id" | "created_at"> = {
  author_name: "",
  photo_url: "",
  servico: "",
  cidade: "Curitiba",
  bairro: "",
  bairro_slug: "",
  rating: 5,
  testimonial_text: "",
  is_featured: false,
  is_approved: true,
  is_published: true,
  is_blocked: false,
  display_order: 0,
};

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

interface ModLog {
  id: string;
  action: string;
  reason: string | null;
  actor_email: string | null;
  created_at: string;
}

const ACTION_LABEL: Record<string, string> = {
  is_approved_on: "Aprovado",
  is_approved_off: "Aprovação removida",
  is_published_on: "Publicado",
  is_published_off: "Despublicado",
  is_blocked_on: "Bloqueado",
  is_blocked_off: "Desbloqueado",
  is_featured_on: "Marcado como destaque",
  is_featured_off: "Destaque removido",
};

const TestimonialsPanel = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<T[]>([]);
  const [draft, setDraft] = useState(empty);
  const [savingNew, setSavingNew] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "blocked">("all");
  const [search, setSearch] = useState("");
  const [bairroFilter, setBairroFilter] = useState("all");
  const [servicoFilter, setServicoFilter] = useState("all");
  const [uploading, setUploading] = useState(false);
  const [csvBusy, setCsvBusy] = useState(false);
  const [logs, setLogs] = useState<Record<string, ModLog[]>>({});
  const [openLog, setOpenLog] = useState<string | null>(null);

  const exportApprovedCsv = () => {
    const rows = items.filter((t) => t.is_approved && !t.is_blocked);
    if (rows.length === 0) {
      toast.error("Nenhum depoimento aprovado para exportar.");
      return;
    }
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["nome", "bairro", "cidade", "servico", "os", "nota", "data", "publicado", "link_publico", "texto"];
    const body = rows.map((t) =>
      [
        t.author_name,
        t.bairro || "",
        t.cidade || "",
        t.servico,
        t.protocol || "",
        t.rating,
        new Date(t.created_at).toLocaleDateString("pt-BR"),
        t.is_published ? "sim" : "nao",
        t.is_published && t.publish_authorized
          ? `https://www.mestredosservicos.com.br/depoimentos#${t.id}`
          : "",
        t.testimonial_text,
      ]
        .map(esc)
        .join(",")
    );
    const csv = "\uFEFF" + [header.join(","), ...body].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `depoimentos-aprovados-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`${rows.length} depoimento(s) exportado(s).`);
  };

  const uploadPhoto = async (file: File): Promise<string | null> => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from("testimonial-photos").upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || "image/jpeg",
      });
      if (error) throw error;
      const { data } = supabase.storage.from("testimonial-photos").getPublicUrl(path);
      return data.publicUrl;
    } catch (e: any) {
      toast.error("Falha no upload: " + (e.message || e));
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleDraftFile = async (f?: File | null) => {
    if (!f) return;
    const url = await uploadPhoto(f);
    if (url) setDraft((d) => ({ ...d, photo_url: url }));
  };

  const handleRowFile = async (id: string, f?: File | null) => {
    if (!f) return;
    const url = await uploadPhoto(f);
    if (url) update(id, { photo_url: url });
  };

  const importCsv = async (file: File) => {
    setCsvBusy(true);
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        toast.error("CSV vazio.");
        return;
      }
      const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const idx = (k: string) => header.indexOf(k);
      const required = ["nome", "servico", "nota", "texto"];
      for (const r of required) {
        if (idx(r) < 0) {
          toast.error(`CSV sem coluna obrigatória: ${r}`);
          return;
        }
      }
      const rows: any[] = [];
      // Parser CSV simples respeitando aspas duplas.
      const parseLine = (line: string): string[] => {
        const out: string[] = [];
        let cur = "";
        let inQ = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"') {
            if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ;
          } else if (ch === "," && !inQ) {
            out.push(cur); cur = "";
          } else cur += ch;
        }
        out.push(cur);
        return out.map((s) => s.trim());
      };
      for (let i = 1; i < lines.length; i++) {
        const cols = parseLine(lines[i]);
        if (cols.length < required.length) continue;
        const bairro = idx("bairro") >= 0 ? cols[idx("bairro")] : "";
        rows.push({
          author_name: cols[idx("nome")] || "",
          servico: cols[idx("servico")] || "",
          cidade: idx("cidade") >= 0 ? cols[idx("cidade")] || null : null,
          bairro: bairro || null,
          bairro_slug: bairro ? slugify(bairro) : null,
          rating: Math.max(1, Math.min(5, Number(cols[idx("nota")]) || 5)),
          testimonial_text: cols[idx("texto")] || "",
          photo_url: idx("foto") >= 0 ? cols[idx("foto")] || null : null,
          is_approved: false,
          is_published: true,
          is_featured: false,
          is_blocked: false,
        });
      }
      const valid = rows.filter((r) => r.author_name && r.servico && r.testimonial_text);
      if (valid.length === 0) {
        toast.error("Nenhuma linha válida.");
        return;
      }
      const { error } = await supabase.from("testimonials").insert(valid as any);
      if (error) throw error;
      toast.success(`${valid.length} depoimentos importados (pendentes de aprovação).`);
      load();
    } catch (e: any) {
      toast.error("Falha CSV: " + (e.message || e));
    } finally {
      setCsvBusy(false);
    }
  };

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) toast.error("Erro: " + error.message);
    setItems((data as any) || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    if (!draft.author_name.trim() || !draft.testimonial_text.trim() || !draft.servico.trim()) {
      toast.error("Nome, serviço e texto são obrigatórios.");
      return;
    }
    setSavingNew(true);
    const payload = {
      ...draft,
      bairro_slug: draft.bairro_slug || (draft.bairro ? slugify(draft.bairro) : null),
      photo_url: draft.photo_url?.trim() || null,
      cidade: draft.cidade?.trim() || null,
      bairro: draft.bairro?.trim() || null,
    };
    const { error } = await supabase.from("testimonials").insert(payload as any);
    setSavingNew(false);
    if (error) {
      toast.error("Falha: " + error.message);
      return;
    }
    toast.success("Depoimento criado.");
    setDraft(empty);
    load();
  };

  const loadLogs = async (id: string) => {
    const { data, error } = await supabase
      .from("testimonial_moderation_log")
      .select("id, action, reason, actor_email, created_at")
      .eq("testimonial_id", id)
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) {
      toast.error("Erro ao carregar histórico: " + error.message);
      return;
    }
    setLogs((prev) => ({ ...prev, [id]: (data as ModLog[]) || [] }));
  };

  const toggleLog = (id: string) => {
    // noop guard
    if (openLog === id) {
      setOpenLog(null);
      return;
    }
    setOpenLog(id);
    if (!logs[id]) void loadLogs(id);
  };

  /** Avisa o cliente no WhatsApp que a avaliação foi publicada (busca o telefone pela OS). */
  const notifyPublished = async (t: T) => {
    if (!t.protocol) {
      toast.error("Depoimento sem número de OS.");
      return;
    }
    const { data, error } = await supabase
      .from("service_orders")
      .select("whatsapp, name")
      .eq("protocol", t.protocol)
      .maybeSingle();
    if (error || !data?.whatsapp) {
      toast.error("Não encontrei o WhatsApp desta OS.");
      return;
    }
    const text = buildReviewPublishedText({ protocol: t.protocol, nome: data.name || t.author_name });
    window.open(`https://wa.me/${data.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  /** Grava a auditoria da moderação (quem, quando e por quê). */
  const logModeration = async (id: string, action: string, reason: string | null) => {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return;
    const { error } = await supabase.from("testimonial_moderation_log").insert({
      testimonial_id: id,
      action,
      reason: reason?.trim() || null,
      actor_id: auth.user.id,
      actor_email: auth.user.email ?? null,
    } as any);
    if (error) {
      toast.error("Ação salva, mas o histórico falhou: " + error.message);
      return;
    }
    setLogs((prev) => ({ ...prev, [id]: [] }));
    if (openLog === id) void loadLogs(id);
  };

  const update = async (id: string, patch: Partial<T>, action?: string) => {
    let reason: string | null = null;
    if (action) {
      reason = window.prompt("Motivo desta moderação (opcional, fica no histórico):", "") ?? "";
    }
    const { error } = await supabase.from("testimonials").update(patch as any).eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Atualizado.");
    if (action) await logModeration(id, action, reason);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Excluir este depoimento?")) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Excluído.");
      load();
    }
  };

  const filteredItems = items.filter((t) => {
    if (statusFilter === "pending" && (t.is_approved || t.is_blocked)) return false;
    if (statusFilter === "approved" && (!t.is_approved || t.is_blocked)) return false;
    if (statusFilter === "blocked" && !t.is_blocked) return false;
    if (bairroFilter !== "all" && (t.bairro || "—") !== bairroFilter) return false;
    if (servicoFilter !== "all" && (t.servico || "—") !== servicoFilter) return false;
    const q = search.trim().toLowerCase();
    if (q) {
      const hay = [t.author_name, t.protocol, t.servico, t.cidade, t.bairro, t.testimonial_text]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const bairroOptions = Array.from(new Set(items.map((t) => t.bairro || "—"))).sort();
  const servicoOptions = Array.from(new Set(items.map((t) => t.servico || "—"))).sort();
  const pendingCount = items.filter((t) => !t.is_approved && !t.is_blocked).length;

  return (
    <>
      <Helmet>
        <title>Depoimentos — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container py-8 max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link to="/admin" className="text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-primary">
              <ArrowLeft className="h-3.5 w-3.5" /> Voltar
            </Link>
            <h1 className="font-display text-2xl font-bold mt-1">Depoimentos / Prova social</h1>
          </div>
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer border border-border rounded-md px-2.5 py-1.5 hover:bg-muted">
              {csvBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileUp className="h-3.5 w-3.5" />}
              Importar CSV
              <input
                type="file"
                accept=".csv,text/csv"
                hidden
                onChange={(e) => e.target.files?.[0] && importCsv(e.target.files[0])}
              />
            </label>
            <Button variant="outline" size="sm" onClick={exportApprovedCsv}>
              <Download className="h-3.5 w-3.5 mr-1.5" /> Exportar aprovados
            </Button>
            <Button variant="outline" size="sm" onClick={load} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground -mt-4 mb-4">
          CSV esperado: <code>nome,servico,cidade,bairro,nota,texto,foto</code> (cabeçalho obrigatório). Importados ficam <strong>pendentes de aprovação</strong>.
        </p>

        <Card className="p-4 mb-6">
          <h2 className="font-semibold mb-3 flex items-center gap-2"><Plus className="h-4 w-4" /> Novo depoimento</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <Label>Nome do cliente *</Label>
              <Input value={draft.author_name} onChange={(e) => setDraft({ ...draft, author_name: e.target.value })} maxLength={120} />
            </div>
            <div>
              <Label>Serviço *</Label>
              <Input value={draft.servico} onChange={(e) => setDraft({ ...draft, servico: e.target.value })} maxLength={120} placeholder="Ex: Reparo TV LED 50''" />
            </div>
            <div>
              <Label>Cidade</Label>
              <Input value={draft.cidade || ""} onChange={(e) => setDraft({ ...draft, cidade: e.target.value })} />
            </div>
            <div>
              <Label>Bairro</Label>
              <Input value={draft.bairro || ""} onChange={(e) => setDraft({ ...draft, bairro: e.target.value, bairro_slug: slugify(e.target.value) })} />
            </div>
            <div>
              <Label>Foto do cliente (opcional)</Label>
              <div className="flex items-center gap-2">
                <Input
                  value={draft.photo_url || ""}
                  onChange={(e) => setDraft({ ...draft, photo_url: e.target.value })}
                  placeholder="URL ou envie um arquivo →"
                  className="flex-1"
                />
                <label className="inline-flex items-center gap-1 text-xs cursor-pointer border border-border rounded-md px-2 py-1.5 hover:bg-muted shrink-0">
                  {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  Enviar
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handleDraftFile(e.target.files?.[0])}
                  />
                </label>
              </div>
              {draft.photo_url && (
                <img src={draft.photo_url} alt="Pré-visualização" className="mt-2 w-16 h-16 rounded-full object-cover border border-border/50" />
              )}
            </div>
            <div>
              <Label>Nota (1-5)</Label>
              <Input type="number" min={1} max={5} value={draft.rating} onChange={(e) => setDraft({ ...draft, rating: Math.max(1, Math.min(5, Number(e.target.value) || 5)) })} />
            </div>
            <div className="sm:col-span-2">
              <Label>Texto do depoimento *</Label>
              <Textarea rows={3} value={draft.testimonial_text} onChange={(e) => setDraft({ ...draft, testimonial_text: e.target.value })} maxLength={600} />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={draft.is_featured} onCheckedChange={(v) => setDraft({ ...draft, is_featured: v })} />
              <span className="text-sm">Destaque</span>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={draft.is_approved} onCheckedChange={(v) => setDraft({ ...draft, is_approved: v })} />
              <span className="text-sm">Aprovado (público)</span>
            </div>
          </div>
          <Button className="mt-4" onClick={create} disabled={savingNew}>
            {savingNew ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Criar depoimento
          </Button>
        </Card>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {(["all", "pending", "approved", "blocked"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setStatusFilter(k)}
              className={`text-xs rounded-full px-3 py-1 border transition-colors ${
                statusFilter === k ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"
              }`}
            >
              {k === "all" && `Todos (${items.length})`}
              {k === "pending" && `Pendentes (${pendingCount})`}
              {k === "approved" && `Aprovados (${items.filter((x) => x.is_approved && !x.is_blocked).length})`}
              {k === "blocked" && `Bloqueados (${items.filter((x) => x.is_blocked).length})`}
            </button>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-3 mb-3">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por cliente, OS ou texto…"
            className="h-9 text-sm"
          />
          <select
            value={bairroFilter}
            onChange={(e) => setBairroFilter(e.target.value)}
            className="h-9 rounded-md border border-border bg-background px-2 text-sm"
          >
            <option value="all">Todos os bairros</option>
            {bairroOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select
            value={servicoFilter}
            onChange={(e) => setServicoFilter(e.target.value)}
            className="h-9 rounded-md border border-border bg-background px-2 text-sm"
          >
            <option value="all">Todos os serviços</option>
            {servicoOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <p className="text-[11px] text-muted-foreground mb-3">{filteredItems.length} de {items.length} depoimentos</p>

        <div className="space-y-3">
          {filteredItems.map((t) => (
            <Card key={t.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                {t.photo_url && (
                  <img src={t.photo_url} alt={t.author_name} className="w-12 h-12 rounded-full object-cover border border-border/50 shrink-0" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <strong>{t.author_name}</strong>
                    <span className="text-xs text-muted-foreground">{t.servico}</span>
                    <span className="text-xs text-muted-foreground">• {t.cidade || "—"} / {t.bairro || "—"}</span>
                    {t.protocol && (
                      <span className="text-xs rounded bg-muted px-1.5 py-0.5 font-mono">{t.protocol}</span>
                    )}
                    {t.source === "avaliacao_pos_atendimento" && (
                      <span
                        className={`text-xs rounded px-1.5 py-0.5 ${
                          t.publish_authorized
                            ? "bg-primary/10 text-primary"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {t.publish_authorized ? "Publicação autorizada" : "Sem autorização de publicação"}
                      </span>
                    )}
                    <span className="inline-flex items-center text-xs">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-secondary text-secondary" />)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{t.testimonial_text}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch
                        checked={t.is_approved}
                        onCheckedChange={(v) => update(t.id, { is_approved: v }, v ? "is_approved_on" : "is_approved_off")}
                      /> Aprovado
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch checked={t.is_featured} onCheckedChange={(v) => update(t.id, { is_featured: v })} /> Destaque
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch
                        checked={t.is_published}
                        onCheckedChange={(v) => update(t.id, { is_published: v }, v ? "is_published_on" : "is_published_off")}
                      /> Publicado
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch
                        checked={t.is_blocked}
                        onCheckedChange={(v) => update(t.id, { is_blocked: v }, v ? "is_blocked_on" : "is_blocked_off")}
                      /> Bloqueado
                    </label>
                    <label className="inline-flex items-center gap-1 text-xs cursor-pointer border border-border rounded px-1.5 py-0.5 hover:bg-muted">
                      <Upload className="h-3 w-3" /> Foto
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handleRowFile(t.id, e.target.files?.[0])}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => toggleLog(t.id)}
                      className="inline-flex items-center gap-1 border border-border rounded px-1.5 py-0.5 hover:bg-muted"
                    >
                      <History className="h-3 w-3" /> Histórico
                    </button>
                    {t.protocol && t.is_published && t.is_approved && !t.is_blocked && (
                      <button
                        type="button"
                        onClick={() => notifyPublished(t)}
                        className="inline-flex items-center gap-1 border border-border rounded px-1.5 py-0.5 hover:bg-muted"
                      >
                        <Star className="h-3 w-3" /> Avisar cliente
                      </button>
                    )}
                  </div>
                  {openLog === t.id && (
                    <div className="mt-2 rounded-lg border border-border/60 bg-muted/30 p-2 text-xs space-y-1">
                      {!logs[t.id] && <p className="text-muted-foreground">Carregando histórico…</p>}
                      {logs[t.id]?.length === 0 && (
                        <p className="text-muted-foreground">Sem moderações registradas para este depoimento.</p>
                      )}
                      {logs[t.id]?.map((l) => (
                        <p key={l.id}>
                          <strong>{ACTION_LABEL[l.action] || l.action}</strong> ·{" "}
                          {new Date(l.created_at).toLocaleString("pt-BR")} · {l.actor_email || "admin"}
                          {l.reason ? ` · motivo: ${l.reason}` : ""}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <Button variant="ghost" size="icon" onClick={() => remove(t.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </Card>
          ))}
          {!loading && filteredItems.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">Nenhum depoimento neste filtro.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TestimonialsPanel;
