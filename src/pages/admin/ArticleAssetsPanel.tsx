import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ARTICLES } from "@/data/blogArticles";
import { Loader2, Wand2, RefreshCw } from "lucide-react";

interface AssetRow {
  id: string;
  file_path: string;
  file_name: string;
  file_size: number | null;
  folder: string | null;
  matched_slug: string | null;
  match_score: number | null;
  status: string;
}

const INFORMATICA_SLUGS = () =>
  ARTICLES.filter((a) =>
    /inform|wifi|notebook|backup|virus|hardware|formata|recupera|suporte/i.test(`${a.category} ${a.slug}`)
  ).map((a) => a.slug);

const ArticleAssetsPanel = () => {
  const [rows, setRows] = useState<AssetRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [filter, setFilter] = useState("");
  const [prefix, setPrefix] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("article_assets")
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(500);
    if (error) toast.error(error.message);
    setRows((data as any) || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const runMatcher = async (dryRun = false) => {
    setRunning(true);
    try {
      const slugs = INFORMATICA_SLUGS();
      const { data, error } = await supabase.functions.invoke("match-article-assets", {
        body: { slugs, prefix: prefix || undefined, dryRun },
      });
      if (error) throw error;
      toast.success(`${(data as any)?.matched ?? 0}/${(data as any)?.total ?? 0} arquivos mapeados`);
      if (!dryRun) await load();
    } catch (e: any) {
      toast.error(e.message || "Erro ao executar matcher");
    } finally {
      setRunning(false);
    }
  };

  const filtered = useMemo(() => {
    const f = filter.toLowerCase();
    if (!f) return rows;
    return rows.filter((r) =>
      [r.file_path, r.matched_slug, r.status, r.folder].some((v) => (v || "").toLowerCase().includes(f))
    );
  }, [rows, filter]);

  const stats = useMemo(() => {
    const matched = rows.filter((r) => r.matched_slug).length;
    return { total: rows.length, matched, unmatched: rows.length - matched };
  }, [rows]);

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <Helmet><title>Anexos de Posts | Admin</title></Helmet>
      <h1 className="text-2xl font-bold mb-2">Mapeamento de Anexos → Posts (Informática)</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Lê o bucket <code>article-assets</code>, infere o post correto por nome do arquivo, pasta e tamanho.
      </p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border rounded p-4"><div className="text-xs text-muted-foreground">Total</div><div className="text-2xl font-bold">{stats.total}</div></div>
        <div className="border rounded p-4"><div className="text-xs text-muted-foreground">Mapeados</div><div className="text-2xl font-bold text-green-600">{stats.matched}</div></div>
        <div className="border rounded p-4"><div className="text-xs text-muted-foreground">Sem match</div><div className="text-2xl font-bold text-amber-600">{stats.unmatched}</div></div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4 items-center">
        <Input placeholder="Pasta (prefix opcional)" value={prefix} onChange={(e) => setPrefix(e.target.value)} className="max-w-xs" />
        <Button onClick={() => runMatcher(false)} disabled={running} className="gap-2">
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
          Escanear & mapear
        </Button>
        <Button variant="outline" onClick={() => runMatcher(true)} disabled={running} className="gap-2">
          Simular (dry-run)
        </Button>
        <Button variant="ghost" onClick={load} disabled={loading} className="gap-2">
          <RefreshCw className="h-4 w-4" /> Recarregar
        </Button>
        <Input placeholder="Filtrar..." value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-xs ml-auto" />
      </div>

      <div className="border rounded overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-2">Arquivo</th>
              <th className="text-left p-2">Pasta</th>
              <th className="text-left p-2">Tamanho</th>
              <th className="text-left p-2">Slug</th>
              <th className="text-left p-2">Score</th>
              <th className="text-left p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-2 font-mono text-xs">{r.file_name}</td>
                <td className="p-2 text-xs text-muted-foreground">{r.folder || "—"}</td>
                <td className="p-2 text-xs">{r.file_size ? `${(r.file_size / 1024).toFixed(1)} KB` : "—"}</td>
                <td className="p-2 text-xs">{r.matched_slug || <span className="text-amber-600">—</span>}</td>
                <td className="p-2 text-xs">{r.match_score ?? "—"}</td>
                <td className="p-2 text-xs">
                  <span className={`px-2 py-0.5 rounded text-[10px] ${r.matched_slug ? "bg-green-500/15 text-green-700" : "bg-amber-500/15 text-amber-700"}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && !loading && (
              <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">Nenhum registro. Envie arquivos ao bucket <code>article-assets</code> e clique em “Escanear & mapear”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ArticleAssetsPanel;