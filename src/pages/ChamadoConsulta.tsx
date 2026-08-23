import { useEffect, useState } from "react";
import { useSearchParams, Link } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Search, ShieldCheck, Clock, CheckCircle2, AlertTriangle, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { trackB2B } from "@/lib/trackB2B";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/chamado/consulta";

interface StatusRow {
  protocol: string;
  status: string;
  segmento: string;
  urgencia: string | null;
  sla_label: string | null;
  created_at: string;
  contacted_at: string | null;
}

const STATUS_LABEL: Record<string, { l: string; color: string; Icon: typeof Clock }> = {
  novo: { l: "Recebido — aguardando análise", color: "text-primary border-primary/30 bg-primary/5", Icon: Clock },
  em_analise: { l: "Em análise pelo engenheiro de plantão", color: "text-primary border-primary/30 bg-primary/5", Icon: Clock },
  contatado: { l: "Já entramos em contato", color: "text-secondary border-secondary/40 bg-secondary/10", Icon: MessageCircle },
  agendado: { l: "Visita / orçamento agendado", color: "text-secondary border-secondary/40 bg-secondary/10", Icon: CheckCircle2 },
  concluido: { l: "Atendimento concluído", color: "text-emerald-700 border-emerald-300 bg-emerald-50", Icon: CheckCircle2 },
  cancelado: { l: "Chamado cancelado", color: "text-destructive border-destructive/30 bg-destructive/5", Icon: AlertTriangle },
};

const ChamadoConsulta = () => {
  const [params] = useSearchParams();
  const [protocol, setProtocol] = useState(params.get("protocol") ?? "");
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StatusRow | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (params.get("protocol") && params.get("email")) onLookup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onLookup = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!protocol.trim() || !email.trim()) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);
    try {
      const { data, error } = await supabase.rpc("lookup_b2b_lead_status", {
        _protocol: protocol.trim(),
        _email: email.trim(),
      });
      if (error) throw error;
      const row = (data && data[0]) as StatusRow | undefined;
      if (!row) {
        setNotFound(true);
      } else {
        setResult(row);
      }
      trackB2B({
        event: "b2b_status_lookup",
        protocol: protocol.trim().toUpperCase(),
        metadata: { found: !!row },
      });
    } catch (err) {
      console.error("[consulta] lookup failed", err);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const fmt = (d: string | null) =>
    d ? new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "—";

  return (
    <>
      <Helmet>
        <title>Consultar status do chamado B2B | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Consulte o status do seu chamado B2B com o número de protocolo e e-mail cadastrado. Mestre dos Serviços — Curitiba e RMC."
        />
        <link rel="canonical" href={`${SITE}${PATH}`} />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <Header />
      <main id="main-content" className="bg-background min-h-[60vh]">
        <section className="bg-hero py-12">
          <div className="container max-w-2xl text-center">
            <ShieldCheck className="h-10 w-10 text-secondary mx-auto mb-2" />
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-1">
              Consultar status do chamado B2B
            </h1>
            <p className="text-primary-foreground/80 text-sm md:text-base">
              Informe o <strong>protocolo</strong> e o <strong>e-mail cadastrado</strong> na abertura.
              Dados sigilosos não são exibidos.
            </p>
          </div>
        </section>

        <section className="py-10">
          <div className="container max-w-2xl">
            <form
              onSubmit={onLookup}
              className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4"
              noValidate
            >
              <div>
                <Label htmlFor="protocol">Protocolo *</Label>
                <Input
                  id="protocol"
                  value={protocol}
                  onChange={(e) => setProtocol(e.target.value.toUpperCase())}
                  placeholder="B2B-XXXXXX-XXX"
                  maxLength={32}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">E-mail cadastrado *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={160}
                  required
                />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full gap-2">
                <Search className="h-4 w-4" /> {loading ? "Consultando…" : "Consultar status"}
              </Button>
              <p className="text-[11px] text-foreground/60 text-center">
                Não tem protocolo?{" "}
                <Link to="/facilities/abrir-chamado" className="underline text-primary">
                  Abra um chamado
                </Link>
                .
              </p>
            </form>

            {notFound && (
              <div className="mt-5 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                Não encontramos um chamado com este protocolo + e-mail. Verifique os dados ou{" "}
                <Link to="/facilities/abrir-chamado" className="underline">abra um novo chamado</Link>.
              </div>
            )}

            {result && (() => {
              const info = STATUS_LABEL[result.status] ?? STATUS_LABEL.novo;
              const StatusIcon = info.Icon;
              return (
                <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-display text-lg font-bold">Protocolo {result.protocol}</h2>
                    <span className={`text-xs px-2 py-1 rounded-full border ${info.color}`}>
                      <StatusIcon className="inline-block h-3 w-3 mr-1" />
                      {info.l}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-foreground/60">Segmento</dt>
                      <dd className="font-medium">{result.segmento}</dd>
                    </div>
                    <div>
                      <dt className="text-foreground/60">Urgência</dt>
                      <dd className="font-medium">{result.urgencia ?? "—"}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-foreground/60">SLA estimado</dt>
                      <dd className="font-medium">{result.sla_label ?? "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-foreground/60">Aberto em</dt>
                      <dd className="font-medium">{fmt(result.created_at)}</dd>
                    </div>
                    <div>
                      <dt className="text-foreground/60">Último contato</dt>
                      <dd className="font-medium">{fmt(result.contacted_at)}</dd>
                    </div>
                  </dl>
                  <div className="mt-4">
                    <Button asChild variant="whatsapp" size="lg" className="gap-2 w-full sm:w-auto">
                      <a
                        href={`https://wa.me/5541997452053?text=${encodeURIComponent(
                          `Olá, sobre o protocolo ${result.protocol} — gostaria de atualização.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-5 w-5" /> Continuar no WhatsApp B2B
                      </a>
                    </Button>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ChamadoConsulta;