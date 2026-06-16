import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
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
}

type WaFilter = "all" | "sent" | "pending";
type StepFilter = "all" | "gate" | "upload" | "aceite" | "ok";

const fmt = (iso: string) => new Date(iso).toLocaleString("pt-BR");

const TriagemPanel = () => {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<TriagemRow[]>([]);
  const [q, setQ] = useState("");
  const [stepFilter, setStepFilter] = useState<StepFilter>("all");
  const [waFilter, setWaFilter] = useState<WaFilter>("all");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("terms_acceptance")
      .select(
        "id, nome, telefone, equipamento, defeito, step_reached, media_urls, whatsapp_sent_at, accepted_at, terms_version, servico",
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

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return rows.filter((r) => {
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
  }, [rows, q, stepFilter, waFilter]);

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
      <main className="min-h-screen bg-background">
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
            <Button onClick={load} variant="outline" disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Atualizar
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 mb-6">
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
            <ul className="space-y-3">
              {filtered.map((r) => {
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
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TriagemPanel;