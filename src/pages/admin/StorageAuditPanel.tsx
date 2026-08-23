import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw, Loader2, Trash2, Upload, Download } from "lucide-react";

interface AuditRow {
  id: string;
  bucket: string;
  object_path: string;
  action: "upload" | "delete" | "sign" | "move";
  actor_role: string;
  actor_id: string | null;
  ip_address: string | null;
  user_agent: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

const ACTIONS: Array<AuditRow["action"] | "all"> = ["all", "upload", "delete", "sign", "move"];

const iconFor = (a: AuditRow["action"]) =>
  a === "delete" ? <Trash2 className="h-3 w-3" /> : a === "upload" ? <Upload className="h-3 w-3" /> : <Download className="h-3 w-3" />;

const StorageAuditPanel = () => {
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState<AuditRow["action"] | "all">("all");

  const load = async () => {
    setLoading(true);
    const q = supabase
      .from("storage_audit_log")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    const { data, error } = action === "all" ? await q : await q.eq("action", action);
    setRows((data as AuditRow[]) ?? []);
    setLoading(false);
    if (error) console.error(error);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action]);

  return (
    <>
      <Helmet>
        <title>Audit — Storage · Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center gap-2 mb-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/admin"><ArrowLeft className="h-4 w-4 mr-1" /> Admin</Link>
          </Button>
          <Button onClick={load} variant="outline" size="sm" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="ml-1">Recarregar</span>
          </Button>
        </div>

        <h1 className="text-2xl font-bold mb-1">Storage audit log</h1>
        <p className="text-sm text-muted-foreground mb-4">
          Todas as ações em buckets sensíveis (upload/delete/sign). Alimentado pelas edge functions
          <code className="mx-1 text-xs">quiz-upload</code> e <code className="text-xs">quiz-delete</code>.
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {ACTIONS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAction(a)}
              className={`text-xs px-3 py-1 rounded-full border ${
                action === a ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-2">Quando</th>
                <th className="text-left p-2">Ação</th>
                <th className="text-left p-2">Bucket / path</th>
                <th className="text-left p-2">Actor</th>
                <th className="text-left p-2">IP</th>
                <th className="text-left p-2">Meta</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-2 whitespace-nowrap">{new Date(r.created_at).toLocaleString("pt-BR")}</td>
                  <td className="p-2"><span className="inline-flex items-center gap-1">{iconFor(r.action)} {r.action}</span></td>
                  <td className="p-2"><code className="text-[10px]">{r.bucket}/{r.object_path}</code></td>
                  <td className="p-2 whitespace-nowrap">{r.actor_role}{r.actor_id ? ` · ${r.actor_id.slice(0, 8)}` : ""}</td>
                  <td className="p-2">{r.ip_address ?? "—"}</td>
                  <td className="p-2 max-w-[200px] truncate" title={JSON.stringify(r.metadata)}>
                    {r.metadata ? JSON.stringify(r.metadata).slice(0, 60) : "—"}
                  </td>
                </tr>
              ))}
              {!rows.length && !loading && (
                <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">Sem registros.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default StorageAuditPanel;