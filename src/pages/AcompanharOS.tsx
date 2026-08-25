import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Search, CheckCircle2, Truck, FlaskConical, XCircle, MessageCircle, Copy, Star } from "lucide-react";
import { toast } from "sonner";
import CtaQrCode from "@/components/CtaQrCode";

type Status =
  | "recebida"
  | "em_triagem"
  | "em_diagnostico"
  | "coleta_agendada"
  | "em_laboratorio"
  | "enviada_parceiro"
  | "concluida"
  | "cancelada";
type Result = {
  protocol: string;
  status: Status;
  status_label: string;
  created_at: string;
  status_updated_at: string;
  admin_notes: string | null;
};

const STEPS: { key: Status; label: string; icon: React.ElementType }[] = [
  { key: "recebida", label: "Recebida", icon: CheckCircle2 },
  { key: "em_triagem", label: "Em triagem", icon: Search },
  { key: "coleta_agendada", label: "Coleta agendada", icon: Truck },
  { key: "em_laboratorio", label: "Em laboratório", icon: FlaskConical },
  { key: "concluida", label: "Concluída", icon: CheckCircle2 },
];

/** Status legados mapeados para a etapa equivalente da nova linha do tempo. */
const LEGACY_RANK: Partial<Record<Status, number>> = {
  em_diagnostico: 1,
  enviada_parceiro: 3,
};

const rankOf = (s: Status) => {
  const i = STEPS.findIndex((x) => x.key === s);
  return i >= 0 ? i : LEGACY_RANK[s] ?? -1;
};


const PROTOCOL_RE = /^OS-\d{8}-[A-Z0-9]{4,8}$/;

const FAQ = [
  {
    q: "Onde encontro o número da minha OS?",
    a: "O protocolo é enviado pelo WhatsApp assim que a ordem de serviço é aberta, no formato OS-AAAAMMDD-XXXXX.",
  },
  {
    q: "Por que preciso informar os 4 últimos dígitos do WhatsApp?",
    a: "É a validação que protege seus dados: só quem abriu a OS consegue consultar o andamento.",
  },
  {
    q: "Com que frequência o status é atualizado?",
    a: "A cada mudança de etapa. A data e a hora da última atualização aparecem na linha do tempo da consulta.",
  },
  {
    q: "Não encontrei minha OS. O que fazer?",
    a: "Confira o formato do protocolo e os 4 dígitos do WhatsApp usados na abertura. Persistindo, fale conosco pelo WhatsApp.",
  },
];

const AcompanharOS = () => {
  const [protocol, setProtocol] = useState("");
  const [wpp, setWpp] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [formatError, setFormatError] = useState<string | null>(null);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = protocol.trim().toUpperCase();
    if (!PROTOCOL_RE.test(clean)) {
      setResult(null);
      setNotFound(false);
      setFormatError(
        "Formato inválido. Use OS-AAAAMMDD-XXXXX, por exemplo OS-20260718-A1B2C.",
      );
      return;
    }
    setFormatError(null);
    setLoading(true);
    setResult(null);
    setNotFound(false);
    try {
      const { data, error } = await supabase.rpc("lookup_service_order_status", {
        _protocol: clean,
        _wpp_last4: wpp.replace(/\D/g, "").slice(-4),
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) setNotFound(true);
      else setResult(row as Result);
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível consultar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // Tempo real: enquanto uma OS estiver aberta na tela, escutamos mudanças
  // de status da própria linha e atualizamos a timeline sem novo lookup.
  useEffect(() => {
    if (!result?.protocol) return;
    const channel = supabase
      .channel(`os-${result.protocol}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "service_orders", filter: `protocol=eq.${result.protocol}` },
        (payload) => {
          const row = payload.new as Partial<Result> & { status?: Status };
          if (!row?.status) return;
          setResult((prev) =>
            prev
              ? {
                  ...prev,
                  status: row.status as Status,
                  status_label: STEPS.find((s) => s.key === row.status)?.label ?? prev.status_label,
                  status_updated_at: row.status_updated_at ?? new Date().toISOString(),
                  admin_notes: row.admin_notes ?? prev.admin_notes,
                }
              : prev,
          );
          toast.info("Status da sua OS foi atualizado.");
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [result?.protocol]);

  const rank = result ? rankOf(result.status) : -1;

  const cancelled = result?.status === "cancelada";
  const waLink = result
    ? `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Quero saber sobre a OS ${result.protocol}.`)}`
    : "https://wa.me/5541997452053";

  /** Link público da consulta, preservando os UTMs de origem do usuário. */
  const shareLink = (() => {
    if (typeof window === "undefined" || !result) return "";
    const url = new URL("/acompanhar-os", window.location.origin);
    url.searchParams.set("os", result.protocol);
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (k.toLowerCase().startsWith("utm_")) url.searchParams.set(k, v);
    });
    return url.toString();
  })();

  const reviewResendLink = result
    ? `https://wa.me/5541997452053?text=${encodeURIComponent(
        `Olá! Meu link de avaliação expirou. Podem reenviar para a OS ${result.protocol}? ${shareLink}`,
      )}`
    : "";

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("Link da OS copiado.");
    } catch {
      toast.error("Não foi possível copiar. Copie manualmente da barra de endereço.");
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Acompanhar Ordem de Serviço — Mestre dos Serviços</title>
        <meta name="description" content="Consulte o status da sua Ordem de Serviço informando o protocolo e os últimos 4 dígitos do WhatsApp." />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/acompanhar-os" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 py-10">
          <div className="container max-w-2xl">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">Acompanhar Ordem de Serviço</h1>
            <p className="text-muted-foreground mb-6 text-sm">
              Informe o número da OS e os últimos 4 dígitos do WhatsApp usado na abertura para ver o status atual.
            </p>
            <p className="text-sm mb-6">
              Não tem o protocolo em mãos?{" "}
              <Link to="/status-os" className="text-primary underline font-medium">
                Consulte só pelo seu WhatsApp
              </Link>{" "}
              e veja etapas, prazos e as fotos enviadas.
            </p>

            <Card className="p-5 md:p-6 mb-6">
              <form onSubmit={lookup} className="space-y-3">
                <div>
                  <Label htmlFor="ac-protocol">Protocolo (ex.: OS-20260718-A1B2C)</Label>
                  <Input
                    id="ac-protocol"
                    value={protocol}
                    onChange={(e) => setProtocol(e.target.value.toUpperCase())}
                    placeholder="OS-YYYYMMDD-XXXXX"
                    maxLength={30}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ac-wpp">Últimos 4 dígitos do WhatsApp</Label>
                  <Input
                    id="ac-wpp"
                    value={wpp}
                    onChange={(e) => setWpp(e.target.value)}
                    placeholder="2053"
                    inputMode="numeric"
                    maxLength={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={loading || protocol.length < 8 || wpp.replace(/\D/g, "").length < 4}>
                  {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                  Consultar status
                </Button>
              </form>
            </Card>

            {formatError && (
              <Card className="p-5 border-destructive/40 bg-destructive/5 text-sm mb-6" role="alert">
                <p className="font-medium text-destructive mb-1">{formatError}</p>
                <p className="text-muted-foreground">
                  O protocolo é enviado pelo WhatsApp na abertura da ordem de serviço.
                </p>
              </Card>
            )}

            {notFound && (
              <Card className="p-5 border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100 text-sm">
                <p className="mb-2">
                  Não encontramos uma OS com esses dados. Confira o formato{" "}
                  <strong>OS-AAAAMMDD-XXXXX</strong> e os últimos 4 dígitos do WhatsApp usados na
                  abertura.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="whatsapp">
                    <a href={waLink} target="_blank" rel="noopener">
                      <MessageCircle className="h-4 w-4 mr-2" /> Falar no WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href="tel:+5541997452053">
                      <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
                    </a>
                  </Button>
                </div>
              </Card>
            )}

            {result && (
              <Card className="p-5 md:p-6 space-y-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Protocolo</p>
                    <p className="font-display text-lg font-bold text-primary">{result.protocol}</p>
                  </div>
                  <div className={`px-3 py-1.5 rounded-full text-xs font-semibold ${cancelled ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
                    {result.status_label}
                  </div>
                </div>

                {cancelled ? (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm flex gap-2">
                    <XCircle className="h-4 w-4 mt-0.5 text-destructive" />
                    <p>Esta ordem de serviço foi cancelada. Se acredita que houve um engano, entre em contato pelo WhatsApp.</p>
                  </div>
                ) : (
                  <ol className="space-y-3">
                    {STEPS.map((step, i) => {
                      const done = i <= rank;
                      const current = i === rank;
                      const Icon = step.icon;
                      return (
                        <li key={step.key} className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 pt-1">
                            <p className={`text-sm font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>
                              {step.label}
                            </p>
                            {i === 0 && (
                              <p className="text-xs text-muted-foreground mt-0.5">
                                <time dateTime={result.created_at}>
                                  Aberta em {new Date(result.created_at).toLocaleString("pt-BR")}
                                </time>
                              </p>
                            )}
                            {current && (
                              <p className="text-xs text-muted-foreground mt-0.5">
                                <time dateTime={result.status_updated_at}>
                                  Última atualização em{" "}
                                  {new Date(result.status_updated_at).toLocaleString("pt-BR")}
                                </time>
                              </p>
                            )}
                            {!done && (
                              <p className="text-xs text-muted-foreground mt-0.5">Etapa pendente</p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}

                {result.admin_notes && (
                  <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Observação da equipe</p>
                    <p className="text-foreground whitespace-pre-line">{result.admin_notes}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="whatsapp">
                    <a href={waLink} target="_blank" rel="noopener">
                      <MessageCircle className="h-4 w-4 mr-2" /> Falar no WhatsApp
                    </a>
                  </Button>
                  <Button type="button" variant="outline" onClick={copyShareLink}>
                    <Copy className="h-4 w-4 mr-2" /> Copiar link da OS
                  </Button>
                  {shareLink && (
                    <CtaQrCode value={shareLink} kind="acompanhamento" surface="acompanhar-os" label="QR da consulta" />
                  )}
                  <Button asChild variant="outline">
                    <a href={reviewResendLink} target="_blank" rel="noopener">
                      <Star className="h-4 w-4 mr-2" /> Reenviar link de avaliação
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/termos-orcamento-pre-aprovado">Ver termos</Link>
                  </Button>
                </div>

              </Card>
            )}

            <section aria-labelledby="faq-os" className="mt-10">
              <h2 id="faq-os" className="font-display text-xl font-bold text-primary mb-3">
                Dúvidas sobre o acompanhamento
              </h2>
              <dl className="space-y-3">
                {FAQ.map((f) => (
                  <div key={f.q} className="rounded-xl border border-border bg-card p-4">
                    <dt className="font-semibold text-foreground text-sm mb-1">{f.q}</dt>
                    <dd className="text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AcompanharOS;
