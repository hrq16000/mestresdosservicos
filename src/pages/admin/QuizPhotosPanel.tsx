import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, RefreshCw, Upload, ExternalLink, ImageOff, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import QuizPhotoThumb from "@/components/QuizPhotoThumb";

interface PhotoEntry {
  url: string;
  path?: string;
  signedUrl?: string;
  name?: string;
  submission_id: string;
  submission_at: string;
  submission_servico: string | null;
  submission_nome: string;
}

type Status = "checking" | "ok" | "404" | "error";

const extractPath = (u: string): string | null => {
  const m = u.match(/\/quiz-photos\/([^?]+)/);
  return m ? decodeURIComponent(m[1]) : null;
};

const checkUrl = async (url: string): Promise<Status> => {
  try {
    // HEAD primeiro; alguns CDNs respondem 405, então caímos para GET range.
    const head = await fetch(url, { method: "HEAD" });
    if (head.status === 404) return "404";
    if (head.ok) return "ok";
    const get = await fetch(url, { method: "GET", headers: { Range: "bytes=0-0" } });
    if (get.status === 404) return "404";
    if (get.ok || get.status === 206) return "ok";
    return "error";
  } catch {
    return "error";
  }
};

const QuizPhotosPanel = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<PhotoEntry[]>([]);
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [filter, setFilter] = useState<"all" | "ok" | "404" | "error">("all");
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("quiz_submissions")
      .select("id, created_at, servico, nome, photos")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) {
      toast.error("Falha ao carregar submissões: " + error.message);
      setLoading(false);
      return;
    }
    const flat: PhotoEntry[] = [];
    for (const row of data ?? []) {
      const photos = Array.isArray((row as any).photos) ? ((row as any).photos as any[]) : [];
      for (const p of photos) {
        if (typeof p?.url === "string") {
          flat.push({
            url: p.url,
            path: p.path ?? extractPath(p.url) ?? undefined,
            name: p.name,
            submission_id: (row as any).id,
            submission_at: (row as any).created_at,
            submission_servico: (row as any).servico ?? null,
            submission_nome: (row as any).nome ?? "",
          });
        }
      }
    }
    setItems(flat);
    setLoading(false);
    // Bucket agora é privado — geramos URL assinada por path e checamos.
    for (const it of flat) {
      setStatus((s) => ({ ...s, [it.url]: "checking" }));
      const path = it.path;
      if (!path) {
        setStatus((s) => ({ ...s, [it.url]: "error" }));
        continue;
      }
      supabase.storage
        .from("quiz-photos")
        .createSignedUrl(path, 60 * 60)
        .then(({ data: sd, error: se }) => {
          if (se || !sd?.signedUrl) {
            setStatus((s) => ({ ...s, [it.url]: "404" }));
            return;
          }
          setItems((arr) =>
            arr.map((x) => (x.url === it.url ? { ...x, signedUrl: sd.signedUrl } : x)),
          );
          checkUrl(sd.signedUrl).then((st) => setStatus((s) => ({ ...s, [it.url]: st })));
        });
    }
  };

  useEffect(() => { load(); }, []);

  const counts = useMemo(() => {
    const c = { total: items.length, ok: 0, n404: 0, error: 0, checking: 0 };
    for (const it of items) {
      const st = status[it.url];
      if (st === "ok") c.ok++;
      else if (st === "404") c.n404++;
      else if (st === "error") c.error++;
      else c.checking++;
    }
    return c;
  }, [items, status]);

  const visible = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((it) => {
      const st = status[it.url];
      if (filter === "ok") return st === "ok";
      if (filter === "404") return st === "404";
      if (filter === "error") return st === "error";
      return true;
    });
  }, [items, status, filter]);

  const reupload = async (entry: PhotoEntry, file: File) => {
    setUploadingFor(entry.url);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data, error } = await invokeFunction("quiz-upload", { body: fd });
      if (error || !data?.url) {
        toast.error("Falha no reupload: " + (error?.message || "sem URL"));
        return;
      }
      const newUrl = data.url as string;
      // Atualiza o JSON da submissão substituindo a URL antiga.
      const { data: row, error: rErr } = await supabase
        .from("quiz_submissions")
        .select("photos")
        .eq("id", entry.submission_id)
        .maybeSingle();
      if (rErr || !row) {
        toast.error("Não foi possível ler a submissão original.");
        return;
      }
      const photos = Array.isArray((row as any).photos) ? ((row as any).photos as any[]) : [];
      const updated = photos.map((p) =>
        p?.url === entry.url ? { ...p, url: newUrl, name: file.name, reuploaded_at: new Date().toISOString() } : p,
      );
      const { error: uErr } = await supabase
        .from("quiz_submissions")
        .update({ photos: updated })
        .eq("id", entry.submission_id);
      if (uErr) {
        toast.error("Falha ao atualizar a submissão: " + uErr.message);
        return;
      }
      toast.success("Foto reenviada e vinculada à submissão.");
      // Atualiza local
      setItems((arr) =>
        arr.map((it) => (it.url === entry.url ? { ...it, url: newUrl, name: file.name } : it)),
      );
      setStatus((s) => {
        const next = { ...s };
        delete next[entry.url];
        next[newUrl] = "checking";
        return next;
      });
      checkUrl(newUrl).then((st) => setStatus((s) => ({ ...s, [newUrl]: st })));
    } finally {
      setUploadingFor(null);
    }
  };

  const recheckAll = () => {
    items.forEach((it) => {
      setStatus((s) => ({ ...s, [it.url]: "checking" }));
      checkUrl(it.url).then((st) => setStatus((s) => ({ ...s, [it.url]: st })));
    });
  };

  const StatusBadge = ({ s }: { s: Status | undefined }) => {
    if (s === "ok")
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full">
          <CheckCircle2 className="h-3 w-3" /> OK (pública)
        </span>
      );
    if (s === "404")
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-500/10 px-2 py-0.5 rounded-full">
          <ImageOff className="h-3 w-3" /> 404
        </span>
      );
    if (s === "error")
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-full">
          <AlertTriangle className="h-3 w-3" /> erro
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin" /> checando
      </span>
    );
  };

  return (
    <>
      <Helmet>
        <title>Fotos do Quiz | Admin — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-8 max-w-6xl">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
            <div>
              <Link to="/admin" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" /> Voltar ao painel
              </Link>
              <h1 className="font-display text-2xl font-bold text-primary mt-1">Fotos do Quiz</h1>
              <p className="text-sm text-muted-foreground">
                {counts.total} foto(s) · <span className="text-emerald-700">{counts.ok} OK</span> ·{" "}
                <span className="text-red-700">{counts.n404} 404</span> ·{" "}
                <span className="text-amber-700">{counts.error} erro</span> · {counts.checking} checando
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={recheckAll} className="gap-1.5">
                <RefreshCw className="h-4 w-4" /> Rechecar tudo
              </Button>
              <Button variant="outline" size="sm" onClick={load} className="gap-1.5">
                <RefreshCw className="h-4 w-4" /> Recarregar
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {([
              ["all", "Todas"],
              ["ok", "Públicas OK"],
              ["404", "Quebradas (404)"],
              ["error", "Erro/CORS"],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`px-3 py-1 text-xs rounded-full border ${
                  filter === k ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border hover:bg-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : visible.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">Nenhuma foto encontrada para este filtro.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {visible.map((it) => {
                const st = status[it.url];
                return (
                  <div key={it.url} className="border border-border rounded-lg p-3 bg-card flex flex-col gap-2">
                    <QuizPhotoThumb
                      url={it.signedUrl ?? it.url}
                      alt={it.name}
                      className="w-full aspect-square rounded-md object-cover bg-muted"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge s={st} />
                      <a
                        href={it.signedUrl ?? it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary inline-flex items-center gap-1 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" /> URL
                      </a>
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-tight">
                      <div className="font-medium text-foreground truncate">{it.submission_nome || "—"}</div>
                      <div className="truncate">{it.submission_servico || "—"}</div>
                      <div>{new Date(it.submission_at).toLocaleString("pt-BR")}</div>
                    </div>
                    <label className="block">
                      <Input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/heic"
                        className="hidden"
                        disabled={uploadingFor === it.url}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) reupload(it, f);
                          e.currentTarget.value = "";
                        }}
                      />
                      <span
                        className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-md border px-2 py-1.5 cursor-pointer ${
                          uploadingFor === it.url
                            ? "bg-muted text-muted-foreground"
                            : "bg-primary/10 border-primary/30 text-primary hover:bg-primary/20"
                        }`}
                      >
                        {uploadingFor === it.url ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        Reenviar foto
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default QuizPhotosPanel;