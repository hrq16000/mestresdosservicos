import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, ArrowLeft, Trash2, Star, Save, Plus } from "lucide-react";
import { toast } from "sonner";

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

const TestimonialsPanel = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<T[]>([]);
  const [draft, setDraft] = useState(empty);
  const [savingNew, setSavingNew] = useState(false);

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

  const update = async (id: string, patch: Partial<T>) => {
    const { error } = await supabase.from("testimonials").update(patch as any).eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Atualizado.");
      load();
    }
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

  return (
    <>
      <Helmet>
        <title>Depoimentos — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main className="container py-8 max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link to="/admin" className="text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-primary">
              <ArrowLeft className="h-3.5 w-3.5" /> Voltar
            </Link>
            <h1 className="font-display text-2xl font-bold mt-1">Depoimentos / Prova social</h1>
          </div>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          </Button>
        </div>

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
              <Label>Foto (URL pública opcional)</Label>
              <Input value={draft.photo_url || ""} onChange={(e) => setDraft({ ...draft, photo_url: e.target.value })} placeholder="https://..." />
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

        <div className="space-y-3">
          {items.map((t) => (
            <Card key={t.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <strong>{t.author_name}</strong>
                    <span className="text-xs text-muted-foreground">{t.servico}</span>
                    <span className="text-xs text-muted-foreground">• {t.cidade || "—"} / {t.bairro || "—"}</span>
                    <span className="inline-flex items-center text-xs">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-secondary text-secondary" />)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{t.testimonial_text}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch checked={t.is_approved} onCheckedChange={(v) => update(t.id, { is_approved: v })} /> Aprovado
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch checked={t.is_featured} onCheckedChange={(v) => update(t.id, { is_featured: v })} /> Destaque
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch checked={t.is_published} onCheckedChange={(v) => update(t.id, { is_published: v })} /> Publicado
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <Switch checked={t.is_blocked} onCheckedChange={(v) => update(t.id, { is_blocked: v })} /> Bloqueado
                    </label>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => remove(t.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </Card>
          ))}
          {!loading && items.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">Nenhum depoimento cadastrado ainda.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TestimonialsPanel;
