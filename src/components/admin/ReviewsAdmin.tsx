import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Trash2, Loader2, RefreshCw, Plus, Pencil, Save, X, Search } from "lucide-react";
import { electronicsCategories } from "@/data/electronicsCategories";
import { constructionCategories } from "@/data/constructionCategories";
import { constructionBairros } from "@/data/constructionBairros";
import { toast } from "sonner";

interface Review {
  id: string;
  author_name: string;
  rating: number;
  review_text: string;
  categoria_slug: string;
  bairro_slug: string | null;
  cidade: string | null;
  is_published: boolean;
  is_approved: boolean;
  is_blocked: boolean;
  report_count: number;
  created_at: string;
}

const allCategories = [
  ...electronicsCategories.map((c) => ({ slug: c.slug, label: `[Eletrônicos] ${c.serviceName}` })),
  ...constructionCategories.map((c) => ({ slug: c.slug, label: `[Construção] ${c.serviceName}` })),
];

const ReviewsAdmin = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterCat, setFilterCat] = useState<string>("all");
  const [filterBairro, setFilterBairro] = useState<string>("all");
  const [filterCidade, setFilterCidade] = useState<string>("all");
  const [searchText, setSearchText] = useState("");
  const [tab, setTab] = useState<"all" | "pending" | "reported" | "blocked">("all");
  const [form, setForm] = useState({
    author_name: "", rating: 5, review_text: "", categoria_slug: "", bairro_slug: "none",
  });
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{ review_text: string; rating: number; author_name: string }>({ review_text: "", rating: 5, author_name: "" });

  const cidades = Array.from(new Set(constructionBairros.map((b) => b.cidade))).sort();

  const load = async () => {
    setLoading(true);
    let q = supabase.from("construction_reviews").select("*").order("created_at", { ascending: false }).limit(200);
    if (filterCat !== "all") q = q.eq("categoria_slug", filterCat);
    if (filterBairro !== "all") q = q.eq("bairro_slug", filterBairro);
    if (filterCidade !== "all") q = q.eq("cidade", filterCidade);
    if (searchText.trim()) q = q.ilike("review_text", `%${searchText.trim()}%`);
    if (tab === "pending") q = q.eq("is_approved", false).eq("is_blocked", false);
    if (tab === "reported") q = q.gt("report_count", 0);
    if (tab === "blocked") q = q.eq("is_blocked", true);
    const { data, error } = await q;
    setLoading(false);
    if (error) return toast.error("Erro ao carregar avaliações");
    setReviews((data ?? []) as Review[]);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [filterCat, filterBairro, filterCidade, tab]);

  const handleSave = async () => {
    if (!form.author_name || !form.review_text || !form.categoria_slug) {
      return toast.error("Preencha nome, categoria e texto.");
    }
    setSaving(true);
    const bairro = form.bairro_slug === "none" ? null : constructionBairros.find((b) => b.slug === form.bairro_slug);
    const { error } = await supabase.from("construction_reviews").insert({
      author_name: form.author_name,
      rating: form.rating,
      review_text: form.review_text,
      categoria_slug: form.categoria_slug,
      bairro_slug: bairro?.slug ?? null,
      cidade: bairro?.cidade ?? null,
      is_published: true,
      is_approved: true, // criada pelo admin → já aprovada
    });
    setSaving(false);
    if (error) return toast.error(`Erro ao salvar: ${error.message}`);
    toast.success("Avaliação cadastrada!");
    setForm({ author_name: "", rating: 5, review_text: "", categoria_slug: "", bairro_slug: "none" });
    load();
  };

  const togglePublish = async (r: Review) => {
    const { error } = await supabase.from("construction_reviews").update({ is_published: !r.is_published }).eq("id", r.id);
    if (error) return toast.error(error.message);
    load();
  };

  const approve = async (r: Review) => {
    const { error } = await supabase.from("construction_reviews")
      .update({ is_approved: !r.is_approved, is_blocked: false }).eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success(r.is_approved ? "Aprovação removida" : "Avaliação aprovada");
    load();
  };

  const block = async (r: Review) => {
    const { error } = await supabase.from("construction_reviews")
      .update({ is_blocked: !r.is_blocked, is_approved: false }).eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success(r.is_blocked ? "Avaliação desbloqueada" : "Avaliação bloqueada");
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Excluir esta avaliação?")) return;
    const { error } = await supabase.from("construction_reviews").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Avaliação removida");
    load();
  };

  const startEdit = (r: Review) => {
    setEditingId(r.id);
    setEditDraft({ review_text: r.review_text, rating: r.rating, author_name: r.author_name });
  };
  const cancelEdit = () => { setEditingId(null); };
  const saveEdit = async (id: string) => {
    if (!editDraft.review_text.trim() || !editDraft.author_name.trim()) {
      return toast.error("Nome e texto são obrigatórios");
    }
    if (editDraft.rating < 1 || editDraft.rating > 5) {
      return toast.error("Rating deve estar entre 1 e 5");
    }
    const { error } = await supabase.from("construction_reviews")
      .update({
        review_text: editDraft.review_text.trim(),
        rating: editDraft.rating,
        author_name: editDraft.author_name.trim(),
      }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Avaliação atualizada");
    setEditingId(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="bg-muted/30 border border-border/60 rounded-xl p-5">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Plus className="h-4 w-4" /> Nova avaliação
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input placeholder="Nome do cliente" value={form.author_name}
            onChange={(e) => setForm({ ...form, author_name: e.target.value })} />
          <Select value={String(form.rating)} onValueChange={(v) => setForm({ ...form, rating: Number(v) })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {[5, 4, 3, 2, 1].map((n) => (
                <SelectItem key={n} value={String(n)}>{n} estrela{n > 1 ? "s" : ""}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={form.categoria_slug} onValueChange={(v) => setForm({ ...form, categoria_slug: v })}>
            <SelectTrigger><SelectValue placeholder="Categoria" /></SelectTrigger>
            <SelectContent className="max-h-64">
              {allCategories.map((c) => (<SelectItem key={c.slug} value={c.slug}>{c.label}</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={form.bairro_slug} onValueChange={(v) => setForm({ ...form, bairro_slug: v })}>
            <SelectTrigger><SelectValue placeholder="Bairro (opcional)" /></SelectTrigger>
            <SelectContent className="max-h-64">
              <SelectItem value="none">— Sem bairro (geral) —</SelectItem>
              {constructionBairros.map((b) => (
                <SelectItem key={b.slug} value={b.slug}>{b.bairro} — {b.cidade}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Textarea className="md:col-span-2" rows={3} placeholder="Texto da avaliação"
            value={form.review_text} onChange={(e) => setForm({ ...form, review_text: e.target.value })} />
        </div>
        <Button onClick={handleSave} disabled={saving} className="mt-4 gap-2">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Salvar avaliação
        </Button>
      </div>

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-1 flex-wrap">
          {(["all","pending","reported","blocked"] as const).map((t) => (
            <Button key={t} size="sm" variant={tab === t ? "default" : "outline"} onClick={() => setTab(t)}>
              {t === "all" ? "Todas" : t === "pending" ? "Pendentes" : t === "reported" ? "Denunciadas" : "Bloqueadas"}
            </Button>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading} className="gap-2">
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Atualizar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <Select value={filterCat} onValueChange={setFilterCat}>
          <SelectTrigger><SelectValue placeholder="Categoria" /></SelectTrigger>
          <SelectContent className="max-h-64">
            <SelectItem value="all">Todas as categorias</SelectItem>
            {allCategories.map((c) => (<SelectItem key={c.slug} value={c.slug}>{c.label}</SelectItem>))}
          </SelectContent>
        </Select>
        <Select value={filterCidade} onValueChange={setFilterCidade}>
          <SelectTrigger><SelectValue placeholder="Cidade" /></SelectTrigger>
          <SelectContent className="max-h-64">
            <SelectItem value="all">Todas as cidades</SelectItem>
            {cidades.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
          </SelectContent>
        </Select>
        <Select value={filterBairro} onValueChange={setFilterBairro}>
          <SelectTrigger><SelectValue placeholder="Bairro" /></SelectTrigger>
          <SelectContent className="max-h-64">
            <SelectItem value="all">Todos os bairros</SelectItem>
            {constructionBairros
              .filter((b) => filterCidade === "all" || b.cidade === filterCidade)
              .map((b) => (<SelectItem key={b.slug} value={b.slug}>{b.bairro} — {b.cidade}</SelectItem>))}
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-8" placeholder="Buscar no texto..." value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()} />
          </div>
          <Button size="sm" variant="outline" onClick={load}>Buscar</Button>
        </div>
      </div>

      <div className="space-y-2">
        {reviews.length === 0 && !loading && (
          <p className="text-sm text-muted-foreground text-center py-6">
            Nenhuma avaliação cadastrada ainda.
          </p>
        )}
        {reviews.map((r) => (
          <div key={r.id} className="bg-card border border-border/60 rounded-xl p-4 flex items-start gap-3">
            <div className="flex-1 min-w-0">
              {editingId === r.id ? (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input value={editDraft.author_name}
                      onChange={(e) => setEditDraft({ ...editDraft, author_name: e.target.value })} placeholder="Nome" />
                    <Select value={String(editDraft.rating)} onValueChange={(v) => setEditDraft({ ...editDraft, rating: Number(v) })}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {[5,4,3,2,1].map((n) => (<SelectItem key={n} value={String(n)}>{n} ★</SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea rows={3} value={editDraft.review_text}
                    onChange={(e) => setEditDraft({ ...editDraft, review_text: e.target.value })} />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => saveEdit(r.id)} className="gap-1"><Save className="h-3 w-3" /> Salvar</Button>
                    <Button size="sm" variant="outline" onClick={cancelEdit} className="gap-1"><X className="h-3 w-3" /> Cancelar</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <div className="flex">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">{r.author_name}</span>
                    {!r.is_published && (<span className="text-[10px] uppercase bg-muted px-2 py-0.5 rounded">oculto</span>)}
                    {!r.is_approved && (<span className="text-[10px] uppercase bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded">pendente</span>)}
                    {r.is_blocked && (<span className="text-[10px] uppercase bg-destructive/15 text-destructive px-2 py-0.5 rounded">bloqueada</span>)}
                    {r.report_count > 0 && (<span className="text-[10px] uppercase bg-orange-500/15 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded">{r.report_count} denúncia{r.report_count > 1 ? "s" : ""}</span>)}
                  </div>
                  <p className="text-sm text-foreground mb-1">"{r.review_text}"</p>
                  <p className="text-xs text-muted-foreground">
                    {r.categoria_slug}{r.bairro_slug ? ` • ${r.bairro_slug}` : ""}{r.cidade ? ` • ${r.cidade}` : ""} • {new Date(r.created_at).toLocaleDateString("pt-BR")}
                  </p>
                </>
              )}
            </div>
            <div className="flex flex-col gap-1">
              {editingId !== r.id && (
                <Button size="sm" variant="outline" onClick={() => startEdit(r)} className="gap-1">
                  <Pencil className="h-3 w-3" /> Editar
                </Button>
              )}
              <Button size="sm" variant={r.is_approved ? "outline" : "default"} onClick={() => approve(r)}>
                {r.is_approved ? "Despublicar" : "Aprovar"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => block(r)} className={r.is_blocked ? "" : "text-destructive"}>
                {r.is_blocked ? "Desbloquear" : "Bloquear"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => togglePublish(r)}>
                {r.is_published ? "Ocultar" : "Publicar"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => remove(r.id)} className="text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsAdmin;
