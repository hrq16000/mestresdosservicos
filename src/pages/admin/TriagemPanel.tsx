import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Loader2,
  RefreshCw,
  ExternalLink,
  MessageCircle,
  Image as ImageIcon,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import { toast } from "sonner";

interface TriagemRow {
  id: string;
  nome: string;
  telefone: string;
  equipamento: string | null;
  defeito: string | null;
  step_reached: string | null;
  media_urls: string[] | null;
  whatsapp_sent_at: string | null;
  accepted_at: string;
  terms_version: string;
  servico: string | null;
  whatsapp_payload_hash?: string | null;
  whatsapp_payload_length?: number | null;
}

type WaFilter = "all" | "sent" | "pending";
type StepFilter = "all" | "gate" | "upload" | "aceite" | "ok";
type SortKey = "accepted_at" | "nome" | "equipamento" | "step_reached" | "whatsapp_sent_at";
type SortDir = "asc" | "desc";

const PAGE_SIZE = 20;

const fmt = (iso: string) => new Date(iso).toLocaleString("pt-BR");

const csvEscape = (val: unknown) => {
  const s = val == null ? "" : String(val);
  if (/[",\n;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
};

const downloadCsv = (rows: TriagemRow[]) => {
  const header = [
    "id",
    "accepted_at",
    "nome",
    "telefone",
    "equipamento",
    "defeito",
    "step_reached",
    "whatsapp_sent_at",
    "whatsapp_payload_hash",
    "whatsapp_payload_length",
    "terms_version",
    "media_urls",
  ];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.accepted_at,
        r.nome,
        r.telefone,
        r.equipamento,
        r.defeito,
        r.step_reached,
        r.whatsapp_sent_at,
        r.whatsapp_payload_hash ?? "",
        r.whatsapp_payload_length ?? "",
        r.terms_version,
        (r.media_urls ?? []).join(" | "),
      ]
        .map(csvEscape)
        .join(","),
    );
  }
  const blob = new Blob(["\uFEFF" + lines.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `triagens-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const TriagemPanel = () => {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<TriagemRow[]>([]);
  const [q, setQ] = useState("");
  const [stepFilter, setStepFilter] = useState<StepFilter>("all");
  const [waFilter, setWaFilter] = useState<WaFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("accepted_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("terms_acceptance")
      .select(
        "id, nome, telefone, equipamento, defeito, step_reached, media_urls, whatsapp_sent_at, accepted_at, terms_version, servico, whatsapp_payload_hash, whatsapp_payload_length",
      )
      .like("terms_version", "triage-%")
      .order("accepted_at", { ascending: false })
      .limit(500);
    if (error) {
      toast.error("Falha ao carregar triagens: " + error.message);
      setLoading(false);
      return;
    }
    setRows((data ?? []) as unknown as TriagemRow[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  // Novas triagens aparecem sozinhas, sem precisar recarregar a página.
  useEffect(() => {
    const channel = supabase
      .channel("admin-triagens")
      .on("postgres_changes", { event: "*", schema: "public", table: "terms_acceptance" }, () => {
        void load();
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = rows.filter((r) => {
      if (stepFilter !== "all" && (r.step_reached ?? "") !== stepFilter) return false;
      if (waFilter === "sent" && !r.whatsapp_sent_at) return false;
      if (waFilter === "pending" && r.whatsapp_sent_at) return false;
      if (!term) return true;
      const hay = [
        r.nome,
        r.telefone,
        r.equipamento ?? "",
        r.defeito ?? "",
        r.servico ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(term);
    });
    const dir = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      const av = (a[sortKey] ?? "") as string;
      const bv = (b[sortKey] ?? "") as string;
      if (av === bv) return 0;
      return av > bv ? dir : -dir;
    });
  }, [rows, q, stepFilter, waFilter, sortKey, sortDir]);

  // Reset paginação ao mudar filtros/ordem
  useEffect(() => {
    setPage(1);
  }, [q, stepFilter, waFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page],
  );

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const counts = useMemo(() => {
    const total = rows.length;
    const sent = rows.filter((r) => r.whatsapp_sent_at).length;
    return { total, sent, pending: total - sent };
  }, [rows]);

  return (
    <>
      <Helmet>
        <title>Painel de Triagem Premium — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <div>
              <Link
                to="/admin"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-1" /> Voltar ao admin
              </Link>
              <h1 className="text-2xl sm:text-3xl font-bold mt-2">Triagens Premium</h1>
              <p className="text-sm text-muted-foreground">
                Aceites registrados no fluxo <code>/triagem-preview</code> ({counts.total}{" "}
                no total · {counts.sent} enviadas ao WhatsApp · {counts.pending} pendentes).
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => downloadCsv(filtered)}
                variant="outline"
                disabled={loading || filtered.length === 0}
                aria-label={`Exportar ${filtered.length} triagens para CSV`}
              >
                <Download className="h-4 w-4 mr-2" /> CSV ({filtered.length})
              </Button>
              <Button onClick={load} variant="outline" disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                Atualizar
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-4 gap-3 mb-4">
            <Input
              placeholder="Buscar por nome, equipamento ou defeito..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Buscar triagem"
            />
            <Select value={stepFilter} onValueChange={(v) => setStepFilter(v as StepFilter)}>
              <SelectTrigger aria-label="Filtrar por etapa">
                <SelectValue placeholder="Etapa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as etapas</SelectItem>
                <SelectItem value="gate">Gate</SelectItem>
                <SelectItem value="upload">Upload</SelectItem>
                <SelectItem value="aceite">Aceite</SelectItem>
                <SelectItem value="ok">Concluída</SelectItem>
              </SelectContent>
            </Select>
            <Select value={waFilter} onValueChange={(v) => setWaFilter(v as WaFilter)}>
              <SelectTrigger aria-label="Filtrar por envio do WhatsApp">
                <SelectValue placeholder="WhatsApp" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="sent">WhatsApp enviado</SelectItem>
                <SelectItem value="pending">Pendente WhatsApp</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={`${sortKey}:${sortDir}`}
              onValueChange={(v) => {
                const [k, d] = v.split(":") as [SortKey, SortDir];
                setSortKey(k);
                setSortDir(d);
              }}
            >
              <SelectTrigger aria-label="Ordenar por">
                <SelectValue placeholder="Ordenar" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="accepted_at:desc">Mais recentes</SelectItem>
                <SelectItem value="accepted_at:asc">Mais antigas</SelectItem>
                <SelectItem value="nome:asc">Nome (A→Z)</SelectItem>
                <SelectItem value="nome:desc">Nome (Z→A)</SelectItem>
                <SelectItem value="equipamento:asc">Equipamento (A→Z)</SelectItem>
                <SelectItem value="step_reached:asc">Etapa</SelectItem>
                <SelectItem value="whatsapp_sent_at:desc">WhatsApp (recente)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-muted-foreground">
            <ArrowUpDown className="h-3 w-3" />
            <span>
              Ordenado por <strong className="text-foreground">{sortKey}</strong> ({sortDir})
            </span>
            <span>·</span>
            <span>
              Página {page} de {totalPages} · {filtered.length} resultado(s)
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              Nenhuma triagem encontrada com os filtros atuais.
            </div>
          ) : (
            <>
            <ul className="space-y-3">
              {pageRows.map((r) => {
                const phone = r.telefone.replace(/\D/g, "");
                const wa = `https://wa.me/${phone.startsWith("55") ? phone : "55" + phone}`;
                return (
                  <li
                    key={r.id}
                    className="rounded-xl border border-border bg-card p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground truncate">
                          {r.nome} ·{" "}
                          <span className="font-normal text-muted-foreground">
                            {r.telefone}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {fmt(r.accepted_at)} · versão {r.terms_version}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary">{r.step_reached ?? "—"}</Badge>
                        {r.whatsapp_sent_at ? (
                          <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white">
                            WhatsApp enviado
                          </Badge>
                        ) : (
                          <Badge variant="outline">Pendente</Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 mt-3 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Equipamento
                        </p>
                        <p className="text-foreground">{r.equipamento ?? "—"}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Defeito
                        </p>
                        <p className="text-foreground line-clamp-3">{r.defeito ?? "—"}</p>
                      </div>
                    </div>

                    {Array.isArray(r.media_urls) && r.media_urls.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {r.media_urls.map((url, i) => (
                          <a
                            key={url}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-primary underline-offset-4 hover:underline"
                          >
                            <ImageIcon className="h-3.5 w-3.5" /> Mídia {i + 1}
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={wa} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4 mr-1" /> Abrir WhatsApp
                        </Button>
                      </a>
                      {r.whatsapp_sent_at && (
                        <span className="inline-flex items-center text-xs text-muted-foreground">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          enviado em {fmt(r.whatsapp_sent_at)}
                        </span>
                      )}
                    </div>

                    {(r.whatsapp_payload_hash || r.whatsapp_payload_length) && (
                      <div
                        className="mt-3 rounded-lg border border-border/60 bg-muted/30 p-2.5 text-[11px] font-mono text-muted-foreground"
                        aria-label="Auditoria do payload WhatsApp"
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {r.whatsapp_payload_hash && (
                            <span>
                              <span className="text-foreground/70">sha256:</span>{" "}
                              <span title={r.whatsapp_payload_hash}>
                                {r.whatsapp_payload_hash.slice(0, 16)}…
                                {r.whatsapp_payload_hash.slice(-8)}
                              </span>
                            </span>
                          )}
                          {typeof r.whatsapp_payload_length === "number" && (
                            <span>
                              <span className="text-foreground/70">len:</span>{" "}
                              {r.whatsapp_payload_length} chars
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between gap-3 mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                aria-label="Página anterior"
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Anterior
              </Button>
              <span className="text-xs text-muted-foreground" aria-live="polite">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                aria-label="Próxima página"
              >
                Próxima <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TriagemPanel;