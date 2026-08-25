import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Loader2,
  Locate,
  Handshake,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { detectByGPS, getUserLocation } from "@/lib/userLocation";
import {
  trackPartner,
  trackCommunity,
  trackPartnerQuizOpen,
  trackPartnerQuizStep,
  trackPartnerCommunityClick,
} from "@/lib/track";

const COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";

const SPECIALTIES = [
  "Eletricista",
  "Encanador",
  "Pintor",
  "Marido de Aluguel",
  "Montador de Móveis",
  "TI / Informática",
  "Assistência Técnica",
  "CFTV / Câmeras",
  "Outro",
];

const EXPERIENCES = [
  "Menos de 1 ano",
  "1 a 3 anos",
  "3 a 5 anos",
  "Mais de 5 anos",
];

// Máscara BR
const formatPhoneBR = (raw: string) => {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};

const TOTAL_STEPS = 3;

const CadastroPrestador = () => {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [acceptedFinal, setAcceptedFinal] = useState(false);
  const [coverage, setCoverage] = useState<
    { cidade: string; uf: string; especialidade: string; total: number }[]
  >([]);
  const [coverageLoading, setCoverageLoading] = useState(false);

  // form
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [confirmedLoc, setConfirmedLoc] = useState(false);
  const [detectedSource, setDetectedSource] = useState<string | null>(null);

  useEffect(() => {
    const saved = getUserLocation();
    if (saved?.city) setCidade(saved.city);
    autoDetect();
    loadCoverage();
    trackPartnerQuizOpen({ surface: "cadastro_prestador" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCoverage = async () => {
    setCoverageLoading(true);
    try {
      const { data, error } = await (supabase as any).rpc("partner_coverage_stats");
      if (!error && Array.isArray(data)) setCoverage(data as any);
    } finally {
      setCoverageLoading(false);
    }
  };

  const autoDetect = async () => {
    setDetecting(true);
    try {
      const gps = await detectByGPS();
      if (gps?.city) {
        setCidade((c) => c || gps.city);
        setDetectedSource("GPS");
        return;
      }
      const ip = await fetch("https://ipapi.co/json/", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
      if (ip?.city) {
        setCidade((c) => c || ip.city);
        if (ip.region_code) setUf((u) => u || String(ip.region_code).toUpperCase());
        setDetectedSource("IP/operadora");
        return;
      }
      setDetectedSource(null);
    } finally {
      setDetecting(false);
    }
  };

  const valid1 = nome.trim().length >= 2 && telefone.replace(/\D/g, "").length >= 10;
  const valid2 = !!especialidade && !!experiencia;
  const valid3 =
    cidade.trim().length >= 2 &&
    /^[A-Z]{2}$/.test(uf) &&
    accepted &&
    confirmedLoc;

  const next = () => {
    if (step === 1 && !valid1) return toast.error("Preencha nome e WhatsApp.");
    if (step === 2 && !valid2) return toast.error("Escolha sua especialidade e experiência.");
    setStep((s) => {
      const nx = s + 1;
      trackPartnerQuizStep(nx, { surface: "cadastro_prestador", service: especialidade });
      return nx;
    });
  };

  const submit = async () => {
    if (!valid3) {
      toast.error("Confirme cidade, UF e o aceite dos termos.");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("partner_registrations").insert({
        nome: nome.trim(),
        telefone: telefone.trim(),
        cidade: cidade.trim(),
        uf: uf.trim().toUpperCase(),
        especialidade,
        experiencia,
        observacoes: observacoes.trim() || null,
        detected_source: detectedSource,
        confirmed_location: confirmedLoc,
        status: "pending",
      } as any);
      if (error) throw error;
      // Alerta imediato para o admin via WhatsApp
      invokeFunction("notify-admin", {
        body: {
          type: "partner",
          data: {
            nome: nome.trim(), telefone: telefone.trim(),
            cidade: cidade.trim(), uf: uf.trim().toUpperCase(),
            especialidade, experiencia,
          },
        },
      }).catch(() => {});
      trackPartner({
        city: cidade,
        neighborhood: uf,
        service: especialidade,
        surface: "cadastro_prestador_quiz",
        label: `partner_${uf.toLowerCase()}`,
      });
      setDone(true);
      toast.success("Cadastro recebido! Acesso liberado.");
    } catch (e: any) {
      toast.error(`Não foi possível salvar: ${e?.message || "tente novamente"}`);
    } finally {
      setSubmitting(false);
    }
  };

  const pct = Math.round(((step - (done ? 0 : 1) + (done ? 3 : 0)) / TOTAL_STEPS) * 100);

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Helmet>
        <title>Cadastro de Prestador Parceiro | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Cadastre-se como prestador parceiro do Mestre dos Serviços. Quiz rápido, sem mensalidade. Após o envio, libere o acesso à comunidade."
        />
        <meta name="robots" content="noindex,nofollow" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/cadastro-prestador" />
      </Helmet>

      <section className="container py-10 md:py-16 max-w-2xl">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
            <Handshake className="h-4 w-4" /> Cadastro de Parceiro
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-2">
            Quero ser prestador parceiro
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Quiz rápido (3 etapas). Ao concluir, você recebe o link da nossa comunidade no
            WhatsApp.
          </p>
        </div>

        {/* Aviso de regra fundamental */}
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <p className="font-semibold mb-1">Atenção — regra da parceria</p>
            <p className="leading-relaxed">
              <strong>Sair do grupo da comunidade</strong> equivale ao
              <strong> cancelamento automático da parceria</strong>. Enquanto você participa
              do grupo, sua conta de parceiro permanece ativa e elegível a receber chamados.
            </p>
          </div>
        </div>

        {!done ? (
          <div className="rounded-2xl border border-border bg-card p-5 md:p-6 space-y-5">
            {/* Progresso */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                <span>Etapa {step} de {TOTAL_STEPS}</span>
                <span className="font-semibold">{pct}%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="nome">Nome completo</Label>
                  <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={120} />
                </div>
                <div>
                  <Label htmlFor="tel">WhatsApp</Label>
                  <Input
                    id="tel"
                    type="tel"
                    inputMode="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(formatPhoneBR(e.target.value))}
                    placeholder="(41) 9 9999-9999"
                    maxLength={20}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block">Sua especialidade principal</Label>
                  <RadioGroup
                    value={especialidade}
                    onValueChange={setEspecialidade}
                    className="grid grid-cols-2 gap-2"
                  >
                    {SPECIALTIES.map((s) => (
                      <Label
                        key={s}
                        className="flex items-center gap-2 border border-border rounded-lg p-2 cursor-pointer hover:bg-muted text-sm"
                      >
                        <RadioGroupItem value={s} />
                        {s}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>
                <div>
                  <Label className="mb-2 block">Tempo de experiência</Label>
                  <RadioGroup
                    value={experiencia}
                    onValueChange={setExperiencia}
                    className="grid grid-cols-2 gap-2"
                  >
                    {EXPERIENCES.map((e) => (
                      <Label
                        key={e}
                        className="flex items-center gap-2 border border-border rounded-lg p-2 cursor-pointer hover:bg-muted text-sm"
                      >
                        <RadioGroupItem value={e} />
                        {e}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-3">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-2">
                      <Locate className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold">Sua região</p>
                        <p className="text-xs text-muted-foreground">
                          {detecting
                            ? "Detectando…"
                            : detectedSource
                            ? `Detectado via ${detectedSource}.`
                            : "Não detectado — preencha manualmente."}
                        </p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={autoDetect}
                      disabled={detecting}
                      className="h-8"
                    >
                      {detecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Detectar"}
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <Label htmlFor="cidade">Cidade</Label>
                    <Input id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} maxLength={120} />
                  </div>
                  <div>
                    <Label htmlFor="uf">UF</Label>
                    <Input
                      id="uf"
                      value={uf}
                      onChange={(e) => setUf(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2))}
                      placeholder="PR"
                      maxLength={2}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="obs">Observações (opcional)</Label>
                  <Textarea
                    id="obs"
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value.slice(0, 1000))}
                    placeholder="Bairros que atende, ferramentas próprias, veículo…"
                    rows={3}
                  />
                </div>

                <Label className="flex items-center gap-2 cursor-pointer text-sm">
                  <Checkbox checked={confirmedLoc} onCheckedChange={(v) => setConfirmedLoc(v === true)} />
                  Confirmo que cidade e UF acima estão corretas.
                </Label>

                {/* Análise de cobertura */}
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <p className="text-sm font-semibold">Análise de cobertura</p>
                    {coverageLoading && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
                  </div>
                  <p className="text-[11px] text-muted-foreground mb-2">
                    Ranking de parceiros já cadastrados por cidade/UF e especialidade.
                    Veja a disponibilidade antes de enviar.
                  </p>
                  {(() => {
                    const ufFilter = uf.trim().toUpperCase();
                    const cityFilter = cidade.trim().toLowerCase();
                    const filtered = coverage
                      .filter((c) => (ufFilter ? c.uf === ufFilter : true))
                      .filter((c) => (cityFilter ? c.cidade.toLowerCase().includes(cityFilter) : true))
                      .slice(0, 8);
                    if (coverage.length === 0 && !coverageLoading) {
                      return (
                        <p className="text-xs text-muted-foreground">
                          Ainda sem parceiros cadastrados — você pode ser o primeiro na sua região!
                        </p>
                      );
                    }
                    if (filtered.length === 0) {
                      return (
                        <p className="text-xs text-amber-700">
                          Nenhum parceiro na sua cidade/UF ainda. Excelente oportunidade de cobertura!
                        </p>
                      );
                    }
                    const max = filtered[0]?.total || 1;
                    return (
                      <div className="space-y-1.5">
                        {filtered.map((c, i) => (
                          <div key={i} className="space-y-0.5">
                            <div className="flex justify-between text-[11px]">
                              <span className="font-medium">
                                {c.cidade}/{c.uf} — {c.especialidade}
                              </span>
                              <span className="tabular-nums text-muted-foreground">{c.total}</span>
                            </div>
                            <div className="h-1.5 bg-muted rounded overflow-hidden">
                              <div
                                className="h-full bg-primary"
                                style={{ width: `${(c.total / max) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                <div className="rounded-lg bg-muted/50 border border-border p-3">
                  <div className="flex items-start gap-2 text-sm mb-2">
                    <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      Aceito os{" "}
                      <Link to="/termos-orcamento-pre-aprovado" target="_blank" className="underline text-primary">
                        Termos e Condições
                      </Link>{" "}
                      e entendo que <strong>sair da comunidade do WhatsApp encerra
                      automaticamente minha parceria</strong>.
                    </div>
                  </div>
                  <Label className="flex items-center gap-2 cursor-pointer text-sm">
                    <Checkbox checked={accepted} onCheckedChange={(v) => setAccepted(v === true)} />
                    Li e aceito os termos da parceria
                  </Label>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Voltar
                </Button>
              )}
              {step < TOTAL_STEPS && (
                <Button onClick={next} className="gap-2 sm:ml-auto">
                  Continuar <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              {step === TOTAL_STEPS && (
                <Button onClick={submit} disabled={submitting} className="gap-2 sm:ml-auto bg-[#0d7a56] hover:bg-[#075E54] text-white">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                  Enviar cadastro
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-green-500/40 bg-green-500/5 p-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
              Cadastro recebido!
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Sua candidatura foi salva. Para ativar sua parceria, entre na nossa
              comunidade no WhatsApp. <strong>Lembre-se:</strong> sair do grupo encerra
              automaticamente a parceria.
            </p>
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-3 text-left">
              <Label className="flex items-start gap-2 cursor-pointer text-xs leading-relaxed">
                <Checkbox
                  checked={acceptedFinal}
                  onCheckedChange={(v) => setAcceptedFinal(v === true)}
                  className="mt-0.5"
                />
                <span>
                  Confirmo que li e aceito as <strong>Regras da Comunidade</strong> e{" "}
                  <Link to="/termos-orcamento-pre-aprovado" target="_blank" className="underline text-primary">
                    Termos de Parceria
                  </Link>
                  . Entendo que sair do grupo encerra automaticamente minha parceria.
                </span>
              </Label>
            </div>
            <Button
              asChild
              size="lg"
              disabled={!acceptedFinal}
              className="gap-2 bg-[#0d7a56] hover:bg-[#075E54] text-white cta-shine"
            >
              <a
                href={COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!acceptedFinal) {
                    e.preventDefault();
                    toast.error("Marque o aceite das regras antes de entrar na comunidade.");
                    return;
                  }
                  trackPartnerCommunityClick({ surface: "cadastro_prestador_done", label: "partner_join", service: especialidade, city: cidade, neighborhood: uf });
                  trackCommunity({ surface: "cadastro_prestador_done", label: "partner_join" });
                }}
                aria-disabled={!acceptedFinal}
                className={!acceptedFinal ? "pointer-events-none opacity-60" : ""}
              >
                <MessageCircle className="h-5 w-5" /> Entrar na comunidade
              </a>
            </Button>
            <p className="text-[11px] text-muted-foreground">
              Ao entrar você concorda com as{" "}
              <Link to="/termos-orcamento-pre-aprovado" className="underline">
                regras da parceria e privacidade
              </Link>
              .
            </p>
            <p className="text-xs text-muted-foreground pt-2">
              Já é parceiro?{" "}
              <Link to="/meu-cadastro-prestador" className="underline text-primary">
                Acesse a área do parceiro
              </Link>{" "}
              para ver o status e atualizar seus dados.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default CadastroPrestador;