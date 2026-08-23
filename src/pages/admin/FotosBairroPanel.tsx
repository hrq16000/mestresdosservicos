import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { supabase } from "@/integrations/supabase/client";
import { BAIRRO_SERVICOS } from "@/data/bairroServicos";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Image as ImageIcon, Upload, Save, ExternalLink } from "lucide-react";

interface Override {
  path: string;
  og_image: string | null;
}

const FotosBairroPanel = () => {
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const load = async () => {
    const { data, error } = await supabase
      .from("seo_overrides")
      .select("path, og_image")
      .like("path", "/local/%");
    if (error) return toast.error(error.message);
    const map: Record<string, string> = {};
    for (const o of (data ?? []) as Override[]) {
      if (o.og_image) map[o.path] = o.og_image;
    }
    setOverrides(map);
  };
  useEffect(() => { load(); }, []);

  const rows = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return BAIRRO_SERVICOS.filter((b) =>
      !q || b.path.includes(q) || b.bairro.toLowerCase().includes(q) ||
      b.servicoLabel.toLowerCase().includes(q) || b.cidade.toLowerCase().includes(q)
    );
  }, [filter]);

  const setUrl = (p: string, url: string) =>
    setOverrides((o) => ({ ...o, [p]: url }));

  const save = async (path: string) => {
    setBusy(path);
    try {
      const og = overrides[path]?.trim() || null;
      // Upsert: tenta update; se nada, insert.
      const { data: existing } = await supabase.from("seo_overrides").select("id").eq("path", path).maybeSingle();
      if (existing) {
        const { error } = await supabase.from("seo_overrides").update({ og_image: og }).eq("path", path);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("seo_overrides").insert({ path, og_image: og });
        if (error) throw error;
      }
      toast.success("Imagem salva — será usada no og:image e schemas no próximo build");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const upload = async (path: string, file: File) => {
    setBusy(path);
    try {
      const slug = path.replace(/^\/local\//, "");
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const key = `bairro-servico/${slug}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("article-assets").upload(key, file, {
        cacheControl: "31536000", upsert: true, contentType: file.type,
      });
      if (error) throw error;
      const { data } = supabase.storage.from("article-assets").getPublicUrl(key);
      setUrl(path, data.publicUrl);
      await save(path);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const filled = Object.values(overrides).filter(Boolean).length;

  return (
    <div className="container py-8 space-y-6">
      <Helmet>
        <title>Fotos por bairro×serviço | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <ImageIcon className="h-6 w-6" /> Fotos por bairro × serviço
          </h1>
          <p className="text-sm text-muted-foreground">
            {filled} / {BAIRRO_SERVICOS.length} rotas com imagem dedicada (og:image + LocalBusiness schema).
          </p>
        </div>
        <Input placeholder="Filtrar por bairro, serviço, cidade…" value={filter}
               onChange={(e) => setFilter(e.target.value)} className="max-w-xs" />
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {rows.map((bs) => {
          const url = overrides[bs.path] || "";
          return (
            <Card key={bs.path}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center justify-between gap-2">
                  <span>{bs.servicoLabel} — {bs.bairro}</span>
                  {url ? <Badge variant="default">✓</Badge> : <Badge variant="secondary">vazio</Badge>}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{bs.cidade} · <code>{bs.path}</code></p>
              </CardHeader>
              <CardContent className="space-y-2">
                {url && (
                  <div className="aspect-[1200/630] bg-muted rounded overflow-hidden">
                    <img src={url} alt={`${bs.servicoLabel} ${bs.bairro}`} className="w-full h-full object-cover"
                         onError={(e) => ((e.currentTarget.style.display = "none"))} />
                  </div>
                )}
                <Input placeholder="https://… (1200×630 recomendado)" value={url}
                       onChange={(e) => setUrl(bs.path, e.target.value)} />
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex">
                    <input type="file" accept="image/*" className="hidden"
                           onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(bs.path, f); }} />
                    <Button size="sm" variant="outline" asChild disabled={busy === bs.path}>
                      <span><Upload className="h-3 w-3 mr-1" /> Upload</span>
                    </Button>
                  </label>
                  <Button size="sm" onClick={() => save(bs.path)} disabled={busy === bs.path}>
                    <Save className="h-3 w-3 mr-1" /> Salvar
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <a href={bs.path} target="_blank" rel="noreferrer">
                      Ver <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default FotosBairroPanel;
