import { invokeFunction } from "@/lib/invokeFunction";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import CtaQrCode from "@/components/CtaQrCode";
import { trackClick } from "@/lib/track";
import {
  Loader2, Search, MessageCircle, Phone, Copy, Share2, Clock,
  AlertTriangle, CheckCircle2, FlaskConical, Send, Truck, RefreshCw, ShieldCheck, FileDown,
} from "lucide-react";

type Media = { url: string; name: string; type: string };
type Order = {
  protocol: string;
  name: string;
  status: string;
  status_label: string;
  created_at: string;
  status_updated_at: string;
  description: string | null;
  address: string | null;
  admin_notes: string | null;
  media: Media[];
  progress: number;
  sla_hours: number | null;
  sla_ratio: number | null;
  sla_state: "none" | "on_track" | "due_soon" | "late";
  eta: string | null;
};

const STEPS = [
  { key: "recebida", label: "Recebida", icon: CheckCircle2 },
  { key: "em_diagnostico", label: "Em diagnóstico", icon: FlaskConical },
  { key: "enviada_parceiro", label: "Enviada ao parceiro", icon: Send },
  { key: "concluida", label: "Concluída", icon: Truck },
];

const WPP = "5541997452053";
const fmt = (iso: string) => new Date(iso).toLocaleString("pt-BR");

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};

const FAQ = [
  {
    q: "Preciso do número da OS para consultar?",
    a: "Não. Nesta página basta o WhatsApp usado na abertura do chamado: mostramos todas as ordens ligadas a esse número.",
  },
  {
    q: "As fotos e vídeos que enviei aparecem aqui?",
    a: "Sim. Todo atendimento exige envio de fotos ou vídeos, e os arquivos recebidos ficam visíveis na consulta por links temporários e seguros.",
  },
  {
    q: "Com que frequência o status atualiza?",
    a: "A página atualiza sozinha a cada 45 segundos enquanto estiver aberta, além do botão de atualizar manual.",
  },
  {
    q: "O prazo estourou. O que fazer?",
    a: "Quando uma etapa passa do SLA o indicador fica vermelho. Fale conosco no WhatsApp informando o protocolo.",
  },
  {
    q: "Como meus dados são tratados nesta consulta?",
    a: "A consulta só é feita após o seu aceite. Registramos data, hora, IP e quais informações foram exibidas para auditoria de segurança (LGPD). Os links das fotos são temporários e expiram em algumas horas. Você pode pedir a exclusão dos dados a qualquer momento na página Excluir meus dados.",
  },
];

const slaBadge = (o: Order) => {
  if (o.status === "cancelada") return { text: "Cancelada", cls: "bg-destructive/10 text-destructive" };
  if (o.status === "concluida") return { text: "Concluída", cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" };
  if (o.sla_state === "late") return { text: "Prazo estourado", cls: "bg-destructive/10 text-destructive" };
  if (o.sla_state === "due_soon") return { text: "Perto do prazo", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300" };
  return { text: "Dentro do prazo", cls: "bg-primary/10 text-primary" };
};

const StatusOS = () => {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [slow, setSlow] = useState(false);
  const [consent, setConsent] = useState(false);
  const [pdfFor, setPdfFor] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const lastPhone = useRef<string>("");

  const digits = phone.replace(/\D/g, "");
  const valid = digits.length >= 10 && digits.length <= 11;

  const runLookup = useCallback(async (raw: string, silent = false) => {
    if (!silent) {
      setLoading(true);
      setError(null);
    }
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    try {
      const { data, error: fnError } = await invokeFunction("os-status-lookup", {
        body: { phone: raw, consent: true },
      });
      if (fnError) throw fnError;
      if (data?.error) {
        if (!silent) setError(data.error as string);
        return;
      }
      setOrders((data?.orders ?? []) as Order[]);
      setLastSync(new Date());
      lastPhone.current = raw;
    } catch {
      if (!silent) {
        setError("Não conseguimos consultar agora. Tente novamente ou fale com a gente no WhatsApp.");
      }
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      if (!silent) setLoading(false);
    }
  }, []);

  // Atualização automática (polling leve) enquanto houver resultado na tela.
  useEffect(() => {
    if (!orders || orders.length === 0) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible" && lastPhone.current) {
        runLookup(lastPhone.current, true);
      }
    }, 45_000);
    return () => clearInterval(id);
  }, [orders, runLookup]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      setError("Informe o WhatsApp com DDD — exemplo: WhatsApp.");
      return;
    }
    if (!consent) {
      setError("Marque o aceite de privacidade para exibirmos os dados da sua OS.");
      return;
    }
    trackClick({ event: "os_status_lookup", category: "engagement", surface: "status_os" });
    runLookup(digits);
  };

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const u = new URL("/status-os", window.location.origin);
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (k.toLowerCase().startsWith("utm_") || k === "gclid") u.searchParams.set(k, v);
    });
    return u.toString();
  }, []);

  const copyLink = async (protocol?: string) => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      trackClick({ event: "os_status_copy_link", category: "engagement", surface: "status_os", label: protocol });
      toast.success("Link da consulta copiado.");
    } catch {
      toast.error("Não foi possível copiar. Copie da barra de endereço.");
    }
  };

  const shareWhats = (protocol: string) =>
    `https://wa.me/?text=${encodeURIComponent(`Acompanhe a ordem de serviço ${protocol}: ${shareUrl}`)}`;

  const talkWhats = (protocol: string) =>
    `https://wa.me/${WPP}?text=${encodeURIComponent(`Olá! Quero falar sobre a OS ${protocol}.`)}`;

  const faqLd = {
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
        <title>Status da Ordem de Serviço pelo WhatsApp | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Consulte o andamento da sua ordem de serviço informando apenas o WhatsApp cadastrado: etapas, prazos, fotos enviadas e descrição do problema."
        />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/status-os" />
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 py-8 md:py-10">
          <div className="container max-w-2xl">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
              Status da Ordem de Serviço
            </h1>
            <p className="text-muted-foreground text-sm mb-6">
              Informe apenas o WhatsApp usado na abertura do chamado. Mostramos as etapas, os prazos,
              a descrição registrada e as fotos que você enviou pelo portal.
            </p>

            <Card className="p-5 md:p-6 mb-6">
              <form onSubmit={onSubmit} className="space-y-3">
                <div>
                  <Label htmlFor="status-phone">WhatsApp com DDD</Label>
                  <Input
                    id="status-phone"
                    value={phone}
                    onChange={(e) => setPhone(maskPhone(e.target.value))}
                    placeholder="WhatsApp"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    required
                  />
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-3">
                  <p className="flex items-center gap-2 text-xs font-semibold text-foreground mb-1.5">
                    <ShieldCheck className="h-4 w-4 text-primary" aria-hidden /> Privacidade e LGPD
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                    Esta consulta exibe dados sensíveis do seu atendimento: descrição dos sintomas, observações
                    da equipe e as fotos/vídeos enviados. Os links dos arquivos são temporários e expiram em
                    poucas horas. Registramos data, hora, IP e quais informações foram exibidas apenas para
                    auditoria de segurança. Você pode solicitar o descarte dos dados em{" "}
                    <Link to="/excluir-meus-dados" className="underline">excluir meus dados</Link>.
                  </p>
                  <label htmlFor="status-consent" className="flex items-start gap-2 text-xs text-foreground cursor-pointer">
                    <Checkbox
                      id="status-consent"
                      checked={consent}
                      onCheckedChange={(v) => {
                        setConsent(v === true);
                        if (v === true) setError(null);
                      }}
                      className="mt-0.5"
                    />
                    <span>
                      Sou o titular deste número e autorizo a exibição das informações e anexos da minha ordem de serviço.
                    </span>
                  </label>
                </div>
                <Button type="submit" disabled={loading || !valid || !consent} className="min-h-11">
                  {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                  Consultar meus chamados
                </Button>
                {slow && (
                  <p className="text-xs text-muted-foreground" role="status">
                    A consulta está demorando mais que o normal…
                  </p>
                )}
              </form>
            </Card>

            {loading && (
              <Card className="p-5 md:p-6 mb-6 space-y-3" aria-hidden>
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-2 w-full" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-14 w-full" />)}
                </div>
                <Skeleton className="h-16 w-full" />
              </Card>
            )}

            {error && (
              <Card className="p-5 border-destructive/40 bg-destructive/5 text-sm mb-6" role="alert">
                <p className="font-medium text-destructive mb-2">{error}</p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="whatsapp">
                    <a href={`https://wa.me/${WPP}`} target="_blank" rel="noopener">
                      <MessageCircle className="h-4 w-4 mr-2" /> Falar no WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href="tel:+5541997452053">
                      <Phone className="h-4 w-4 mr-2" /> WhatsApp
                    </a>
                  </Button>
                </div>
              </Card>
            )}

            {orders && orders.length === 0 && !error && (
              <Card className="p-5 border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-sm mb-6">
                <p className="mb-2">
                  Não encontramos chamados para esse número. Confira o DDD e o número usado na abertura —
                  ou consulte pelo protocolo em{" "}
                  <Link className="underline" to="/acompanhar-os">acompanhar OS</Link>.
                </p>
                <Button asChild size="sm" variant="whatsapp">
                  <a href={`https://wa.me/${WPP}`} target="_blank" rel="noopener">
                    <MessageCircle className="h-4 w-4 mr-2" /> Falar no WhatsApp
                  </a>
                </Button>
              </Card>
            )}

            {orders && orders.length > 0 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>
                    {orders.length} chamado(s) encontrado(s)
                    {lastSync && ` · atualizado às ${lastSync.toLocaleTimeString("pt-BR")}`}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => runLookup(lastPhone.current)}
                    disabled={loading}
                  >
                    <RefreshCw className={`h-4 w-4 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Atualizar
                  </Button>
                </div>

                {orders.map((o) => {
                  const badge = slaBadge(o);
                  const idx = STEPS.findIndex((s) => s.key === o.status);
                  return (
                    <Card key={o.protocol} className="p-5 md:p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide">Protocolo</p>
                          <p className="font-display text-lg font-bold text-primary">{o.protocol}</p>
                          <p className="text-xs text-muted-foreground">Aberta em {fmt(o.created_at)}</p>
                        </div>
                        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${badge.cls}`}>
                          {badge.text}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-medium text-foreground">{o.status_label}</span>
                          <span className="text-muted-foreground">{o.progress}%</span>
                        </div>
                        <Progress value={o.progress} className="h-2" />
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          {o.eta && o.status !== "concluida" && o.status !== "cancelada" && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> Previsão desta etapa: {fmt(o.eta)}
                            </span>
                          )}
                          {o.sla_state === "late" && (
                            <span className="inline-flex items-center gap-1 text-destructive">
                              <AlertTriangle className="h-3.5 w-3.5" /> Etapa acima do prazo previsto
                            </span>
                          )}
                          <span>Última atualização: {fmt(o.status_updated_at)}</span>
                        </div>
                      </div>

                      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {STEPS.map((s, i) => {
                          const done = idx >= 0 && i <= idx;
                          const Icon = s.icon;
                          return (
                            <li
                              key={s.key}
                              className={`rounded-lg border p-2 text-center text-[11px] leading-tight ${
                                done ? "border-primary/40 bg-primary/5 text-foreground" : "border-border text-muted-foreground"
                              }`}
                            >
                              <Icon className={`h-4 w-4 mx-auto mb-1 ${done ? "text-primary" : ""}`} />
                              {s.label}
                            </li>
                          );
                        })}
                      </ol>

                      {o.description && (
                        <div className="rounded-lg border border-border bg-muted/40 p-3">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                            Sintomas informados
                          </p>
                          <p className="text-sm whitespace-pre-line">{o.description}</p>
                        </div>
                      )}

                      {o.admin_notes && (
                        <div className="rounded-lg border border-border bg-card p-3">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                            Observação da equipe
                          </p>
                          <p className="text-sm whitespace-pre-line">{o.admin_notes}</p>
                        </div>
                      )}

                      {o.media.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                            Fotos e vídeos enviados ({o.media.length})
                          </p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {o.media.map((m) => (
                              <a
                                key={m.url}
                                href={m.url}
                                target="_blank"
                                rel="noopener"
                                className="block rounded-lg overflow-hidden border border-border bg-muted"
                              >
                                {m.type?.startsWith("video") ? (
                                  <span className="flex h-20 items-center justify-center text-xs text-muted-foreground px-1 text-center">
                                    Vídeo
                                  </span>
                                ) : (
                                  <img
                                    src={m.url}
                                    alt={`Anexo enviado na OS ${o.protocol}`}
                                    width={160}
                                    height={80}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-20 w-full object-cover"
                                  />
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2">
                        <Button asChild variant="whatsapp" className="min-h-11">
                          <a
                            href={talkWhats(o.protocol)}
                            target="_blank"
                            rel="noopener"
                            data-cta-surface="status_os"
                          >
                            <MessageCircle className="h-4 w-4 mr-2" /> Falar sobre esta OS
                          </a>
                        </Button>
                        <Button type="button" variant="outline" className="min-h-11" onClick={() => copyLink(o.protocol)}>
                          <Copy className="h-4 w-4 mr-2" /> Copiar link
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="min-h-11"
                          disabled={pdfFor === o.protocol}
                          onClick={async () => {
                            setPdfFor(o.protocol);
                            const idxNow = STEPS.findIndex((s) => s.key === o.status);
                            try {
                              const { generateOsStatusPdf } = await import("@/lib/osStatusPdf");
                              await generateOsStatusPdf({
                                protocol: o.protocol,
                                statusLabel: o.status_label,
                                progress: o.progress,
                                createdAt: o.created_at,
                                statusUpdatedAt: o.status_updated_at,
                                eta: o.eta,
                                slaState: o.sla_state,
                                description: o.description,
                                address: o.address,
                                adminNotes: o.admin_notes,
                                steps: STEPS.map((s, i) => ({
                                  label: s.label,
                                  done: idxNow >= 0 && i <= idxNow,
                                  current: i === idxNow,
                                })),
                                photos: o.media.filter((m) => !m.type?.startsWith("video")).map((m) => m.url),
                              });
                              trackClick({
                                event: "os_status_pdf",
                                category: "engagement",
                                surface: "status_os",
                                label: o.protocol,
                              });
                            } catch (err) {
                              console.error("[status-os] pdf", err);
                              toast.error("Não foi possível gerar o PDF agora. Tente novamente em instantes.");
                            } finally {
                              setPdfFor(null);
                            }
                          }}
                        >
                          {pdfFor === o.protocol ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <FileDown className="h-4 w-4 mr-2" />
                          )}
                          Baixar PDF
                        </Button>
                        <Button asChild variant="outline" className="min-h-11">
                          <a
                            href={shareWhats(o.protocol)}
                            target="_blank"
                            rel="noopener"
                            data-cta-surface="status_os_share"
                            onClick={() =>
                              trackClick({
                                event: "os_status_share",
                                category: "engagement",
                                surface: "status_os",
                                label: o.protocol,
                              })
                            }
                          >
                            <Share2 className="h-4 w-4 mr-2" /> Compartilhar
                          </a>
                        </Button>
                        {shareUrl && <CtaQrCode value={shareUrl} kind="acompanhamento" surface="status-os" label="QR da consulta" />}
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}

            <section aria-labelledby="faq-status-os" className="mt-10">
              <h2 id="faq-status-os" className="font-display text-xl font-bold text-primary mb-3">
                Dúvidas sobre a consulta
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

export default StatusOS;
