import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Video,
  Loader2,
  ArrowRight,
  ArrowLeft,
  XCircle,
  Sparkles,
  Upload,
  Trash2,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { trackClick, trackWhatsApp } from "@/lib/track";
import {
  clearTriagemDraft,
  emptyTriagemDraft,
  loadTriagemDraft,
  saveTriagemDraft,
  type TriagemMedia,
  type TriagemStep,
} from "@/lib/triagemDraft";
import {
  buildTriagemMessage,
  hashTriagemPayload,
  TERMS_VERSION,
  WHATSAPP_NUMBER,
} from "@/lib/triagemMessage";
import { WhatsAppMessagePreview } from "@/components/triagem/WhatsAppMessagePreview";

/**
 * Fluxo de triagem premium:
 * 1. Gate de Coleta (R$ 300–500, modalidade coleta e entrega)
 * 2a. Aceito → Instruções de Upload de Mídia (com aviso vermelho)
 * 2b. Recusou → Tela de Abandono
 * 3. Dados + 3 checkboxes obrigatórios (persistidos em terms_acceptance)
 * 4. Redirecionamento WhatsApp com mensagem estruturada
 */

const MAX_MEDIA = 4;
const MAX_MEDIA_BYTES = 50 * 1024 * 1024;
const ALLOWED_MEDIA = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "video/3gpp",
];

type Step = TriagemStep;

const triageSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(120),
  telefone: z
    .string()
    .trim()
    .min(8, "Telefone inválido")
    .max(30, "Telefone inválido"),
  equipamento: z.string().trim().min(2, "Informe o equipamento").max(120),
  defeito: z.string().trim().min(10, "Descreva o defeito (mín. 10 caracteres)").max(800),
});

const StepBadge = ({ step, total }: { step: number; total: number }) => (
  <div className="flex items-center gap-1.5" aria-label={`Etapa ${step} de ${total}`}>
    {Array.from({ length: total }).map((_, i) => (
      <span
        key={i}
        className={`h-1.5 rounded-full transition-all duration-500 ${
          i + 1 === step
            ? "w-8 bg-primary"
            : i + 1 < step
              ? "w-4 bg-primary/60"
              : "w-4 bg-border"
        }`}
      />
    ))}
  </div>
);

const StepShell = ({
  children,
  step,
  total,
  eyebrow,
}: {
  children: React.ReactNode;
  step: number;
  total: number;
  eyebrow: string;
}) => (
  <div
    className="animate-in fade-in slide-in-from-bottom-2 duration-500"
    key={step}
  >
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" /> {eyebrow}
      </div>
      <StepBadge step={step} total={total} />
    </div>
    {children}
  </div>
);

export const TriagemFlow = () => {
  const { toast } = useToast();
  // O SSR e a primeira renderização do cliente precisam do mesmo estado.
  // localStorage só é lido após a hidratação, antes de habilitar a persistência.
  const initial = useMemo(() => emptyTriagemDraft(), []);
  const [draftReady, setDraftReady] = useState(false);
  const [step, setStep] = useState<Step>(initial.step);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(initial.form);
  const [accept1, setAccept1] = useState(initial.accept1);
  const [accept2, setAccept2] = useState(initial.accept2);
  const [accept3, setAccept3] = useState(initial.accept3);
  const [accept4, setAccept4] = useState(initial.accept4);
  const [media, setMedia] = useState<TriagemMedia[]>(initial.media);
  const [uploading, setUploading] = useState(false);
  const [resumed, setResumed] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const allAccepted = accept1 && accept2 && accept3 && accept4;

  // Prévia ao vivo da mensagem do WhatsApp (etapa de aceite).
  const livePreview = useMemo(
    () =>
      buildTriagemMessage({
        nome: form.nome,
        telefone: form.telefone,
        equipamento: form.equipamento,
        defeito: form.defeito,
        media,
      }),
    [form, media],
  );

  useEffect(() => {
    const draft = loadTriagemDraft();
    setStep(draft.step);
    setForm(draft.form);
    setAccept1(draft.accept1);
    setAccept2(draft.accept2);
    setAccept3(draft.accept3);
    setAccept4(draft.accept4);
    setMedia(draft.media);
    setResumed(draft.updatedAt > 0 && draft.step !== "gate");
    setDraftReady(true);
  }, []);

  // Scroll suave ao topo entre etapas (UX mobile)
  useEffect(() => {
    if (!draftReady) return;
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    trackClick({
      event: "triagem_step",
      category: "triage",
      label: step,
      surface: "triagem_preview",
    });
  }, [draftReady, step]);

  // Não sobrescrever um rascunho existente com o estado inicial do SSR.
  useEffect(() => {
    if (!draftReady || step === "ok") return;
    const t = window.setTimeout(() => {
      saveTriagemDraft({ step, form, accept1, accept2, accept3, accept4, media });
    }, 250);
    return () => window.clearTimeout(t);
  }, [draftReady, step, form, accept1, accept2, accept3, accept4, media]);

  const restart = () => {
    clearTriagemDraft();
    setStep("gate");
    setForm({ nome: "", telefone: "", equipamento: "", defeito: "" });
    setAccept1(false);
    setAccept2(false);
    setAccept3(false);
    setAccept4(false);
    setMedia([]);
    setResumed(false);
  };

  const handleAbandono = () => {
    trackClick({
      event: "triagem_exit",
      category: "triage",
      surface: "triagem_preview",
    });
    setStep("abandono");
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const pending = Array.from(files);
    if (media.length + pending.length > MAX_MEDIA) {
      toast({
        title: `Máximo de ${MAX_MEDIA} arquivos`,
        description: "Remova algum arquivo antes de enviar outro.",
        variant: "destructive",
      });
      return;
    }
    setUploading(true);
    try {
      for (const file of pending) {
        if (!ALLOWED_MEDIA.includes(file.type)) {
          toast({
            title: "Formato não suportado",
            description: `"${file.name}" — envie vídeo (MP4/MOV/WebM) ou imagem (JPG/PNG/WebP/HEIC).`,
            variant: "destructive",
          });
          continue;
        }
        if (file.size > MAX_MEDIA_BYTES) {
          toast({
            title: "Arquivo muito grande",
            description: `"${file.name}" excede 50 MB. Reduza o vídeo e tente novamente.`,
            variant: "destructive",
          });
          continue;
        }
        const fd = new FormData();
        fd.append("file", file);
        const { data, error } = await invokeFunction("quiz-upload", {
          body: fd,
        });
        const serverMsg =
          (data && typeof data === "object" && "error" in data
            ? String((data as { error?: string }).error ?? "")
            : "") || error?.message;
        if (error || !data?.url) {
          toast({
            title: "Falha no upload",
            description:
              serverMsg ||
              `"${file.name}" não pôde ser enviado. Tente novamente em instantes.`,
            variant: "destructive",
          });
          continue;
        }
        setMedia((m) => [
          ...m,
          {
            url: data.url as string,
            path: data.path as string | undefined,
            name: file.name,
            size: file.size,
            type: file.type,
          },
        ]);
      }
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const removeMedia = (url: string) =>
    setMedia((m) => m.filter((x) => x.url !== url));

  const handleSubmit = async () => {
    const parsed = triageSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Verifique os dados",
        description: parsed.error.errors[0]?.message ?? "Campos inválidos.",
        variant: "destructive",
      });
      return;
    }
    if (!allAccepted) {
      toast({
        title: "Aceite os 3 termos para continuar",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    setStep("enviando");
    try {
      const { data: inserted, error } = await supabase
        .from("terms_acceptance")
        .insert({
          nome: parsed.data.nome,
          telefone: parsed.data.telefone,
          servico: `[TRIAGEM] ${parsed.data.equipamento} — ${parsed.data.defeito.slice(0, 200)}`,
          equipamento: parsed.data.equipamento,
          defeito: parsed.data.defeito,
          step_reached: "ok",
          media_urls: media.map((m) => m.url),
          terms_version: TERMS_VERSION,
        } as never)
        .select("id")
        .single();
      if (error) throw error;

      trackClick({
        event: "triagem_submit",
        category: "conversion",
        surface: "triagem_preview",
        service: parsed.data.equipamento,
      });

      const built = buildTriagemMessage({
        nome: parsed.data.nome,
        telefone: parsed.data.telefone,
        equipamento: parsed.data.equipamento,
        defeito: parsed.data.defeito,
        media,
      });
      const payloadHash = await hashTriagemPayload(built.text);
      trackWhatsApp({
        surface: "triagem_preview",
        service: parsed.data.equipamento,
        label: "triagem_complete",
      });
      setStep("ok");
      // Marca envio do WhatsApp (best-effort) + hash/tamanho do payload p/ auditoria.
      if (inserted?.id) {
        // RPC controlada: só finaliza o próprio registro recém-criado.
        supabase
          .rpc("finalize_triage_whatsapp" as never, {
            _id: inserted.id,
            _payload_hash: payloadHash,
            _payload_length: built.text.length,
          } as never)
          .then(() => undefined);
      }
      clearTriagemDraft();
      // Pequeno delay para o usuário ver a confirmação
      setTimeout(() => {
        window.open(built.url, "_blank", "noopener,noreferrer");
      }, 600);
    } catch (e) {
      console.error("[triagem] submit failed", e);
      toast({
        title: "Não foi possível registrar agora",
        description: "Tente novamente ou fale direto pelo WhatsApp.",
        variant: "destructive",
      });
      setStep("aceite");
    } finally {
      setSubmitting(false);
    }
  };

  const totalSteps = 5;
  const stepIndex = useMemo(() => {
    switch (step) {
      case "gate":
        return 1;
      case "dados":
        return 2;
      case "upload":
        return 3;
      case "aceite":
      case "enviando":
        return 4;
      case "ok":
        return 5;
      default:
        return 1;
    }
  }, [step]);

  // Validação leve do passo "Dados" (nome, telefone, equipamento, defeito)
  const dadosValidos = useMemo(() => {
    return (
      form.nome.trim().length >= 2 &&
      form.telefone.trim().length >= 8 &&
      form.equipamento.trim().length >= 2 &&
      form.defeito.trim().length >= 10
    );
  }, [form]);

  return (
    <div ref={topRef} className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {resumed && step !== "gate" && step !== "ok" && (
        <div
          role="status"
          className="mb-4 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm"
        >
          <RotateCcw className="h-4 w-4 text-primary mt-0.5" />
          <div className="flex-1">
            <p className="font-medium text-foreground">Retomamos seu progresso</p>
            <p className="text-muted-foreground">
              Continue de onde parou ou recomece do zero.
            </p>
          </div>
          <Button size="sm" variant="ghost" onClick={restart}>
            Recomeçar
          </Button>
        </div>
      )}
      <Card className="overflow-hidden border-border/60 shadow-xl shadow-primary/5">
        <CardContent className="p-5 sm:p-8">
          <MediaRequiredNotice step="quiz" className="mb-5" />
          {step === "gate" && (
            <StepShell step={stepIndex} total={totalSteps} eyebrow="Diagnóstico Premium">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" /> Análise em laboratório
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                  Diagnóstico Transparente: Foco na Solução.
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Identificamos que o sintoma do seu equipamento requer{" "}
                  <strong className="text-foreground">análise profunda em laboratório</strong>. Não
                  trabalhamos com especulações rápidas ou achismos que não resolvem o problema.{" "}
                  <strong className="text-foreground">
                    Nosso compromisso é entregar o equipamento funcionando.
                  </strong>
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                    <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-1">
                      <Truck className="h-4 w-4" /> Modalidade exclusiva
                    </div>
                    <p className="text-sm font-semibold text-foreground">Coleta e Entrega</p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
                      <CheckCircle2 className="h-4 w-4" /> Orçamento pré-aprovado
                    </div>
                    <p className="text-sm font-semibold text-foreground">R$ 300 a R$ 500</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Só cobramos o reparo se houver solução.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm leading-relaxed">
                  <p className="font-semibold text-foreground mb-1">
                    💬 Orçamento por WhatsApp é 100% grátis
                  </p>
                  <p className="text-muted-foreground">
                    A <strong className="text-foreground">visita técnica presencial</strong>{" "}
                    tem taxa fixa de <strong className="text-foreground">R$ 99,99</strong> (até
                    30 min). Esse valor é{" "}
                    <strong className="text-foreground">100% abatido</strong> do orçamento final
                    se você aprovar o serviço — ou seja, fechando conosco a visita sai de graça.
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-2">
                  <Button
                    size="lg"
                    className="w-full h-14 text-base font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20"
                    onClick={() => setStep("dados")}
                  >
                    Entendi, quero uma solução definitiva
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="w-full h-12 text-muted-foreground hover:text-foreground"
                    onClick={handleAbandono}
                  >
                    Não tenho interesse no momento
                  </Button>
                </div>
              </div>
            </StepShell>
          )}

          {step === "abandono" && (
            <StepShell step={1} total={totalSteps} eyebrow="Até breve">
              <div className="space-y-5 text-center sm:text-left">
                <div className="mx-auto sm:mx-0 inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <XCircle className="h-6 w-6 text-muted-foreground" />
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  Agradecemos o seu tempo.
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Nosso foco é oferecer um serviço técnico{" "}
                  <strong className="text-foreground">
                    definitivo, transparente e de altíssima qualidade
                  </strong>
                  . Entendemos que este pode não ser o seu momento. Sempre que pensar{" "}
                  <em>"preciso de uma solução"</em> altamente qualificado para resolver problemas
                  sem dor de cabeça, acesse:{" "}
                  <a
                    href="https://www.mestredosservicos.com.br"
                    className="text-primary font-semibold underline-offset-4 hover:underline"
                  >
                    www.mestredosservicos.com.br
                  </a>
                  . Estaremos de portas abertas.
                </p>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => setStep("gate")}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                </Button>
              </div>
            </StepShell>
          )}

          {step === "dados" && (
            <StepShell step={stepIndex} total={totalSteps} eyebrow="Seus dados">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" /> Etapa rápida (1 min)
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Conte sobre você e o equipamento
                </h2>
                <p className="text-sm text-muted-foreground">
                  Com esses dados o técnico já chega na próxima etapa com o contexto certo
                  para você gravar o vídeo correto.
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="dados-nome">Nome completo</Label>
                    <Input
                      id="dados-nome"
                      autoComplete="name"
                      value={form.nome}
                      onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                      placeholder="Como podemos te chamar"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="dados-telefone">WhatsApp</Label>
                    <Input
                      id="dados-telefone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.telefone}
                      onChange={(e) => setForm((f) => ({ ...f, telefone: e.target.value }))}
                      placeholder="(41) 9 9999-9999"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="dados-equip">Equipamento</Label>
                  <Input
                    id="dados-equip"
                    value={form.equipamento}
                    onChange={(e) => setForm((f) => ({ ...f, equipamento: e.target.value }))}
                    placeholder="Ex.: TV Samsung 55'' QN90A"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="dados-defeito">Descrição do defeito (apenas texto)</Label>
                  <Textarea
                    id="dados-defeito"
                    rows={4}
                    value={form.defeito}
                    onChange={(e) => setForm((f) => ({ ...f, defeito: e.target.value }))}
                    placeholder="Descreva quando começou, o que acontece e se já tentou algo."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setStep("gate")}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 h-14 text-base font-semibold"
                    onClick={() => setStep("upload")}
                    disabled={!dadosValidos}
                    aria-disabled={!dadosValidos}
                  >
                    Continuar para o vídeo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </StepShell>
          )}

          {step === "upload" && (
            <StepShell step={stepIndex} total={totalSteps} eyebrow="Envio de mídia">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  <Video className="h-3.5 w-3.5" /> Vídeo obrigatório
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Como gravar o vídeo de diagnóstico
                </h2>

                <div className="rounded-xl border-2 border-destructive/40 bg-destructive/5 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div className="space-y-2 text-sm leading-relaxed">
                      <p className="font-bold text-destructive uppercase tracking-wide">
                        ⚠️ Atenção
                      </p>
                      <p className="text-foreground">
                        Faça um vídeo nítido mostrando o aparelho por completo, o dano e a{" "}
                        <strong>etiqueta traseira</strong>. Não envie vídeos com barulho de fundo.{" "}
                        <strong className="text-destructive">
                          ÁUDIOS SERÃO IGNORADOS E O ATENDIMENTO CANCELADO.
                        </strong>{" "}
                        Relate o problema apenas por escrito na próxima etapa.
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Boa iluminação — evite contraluz",
                    "Foco no defeito (tela, conector, marca de queda)",
                    "Plano fechado na etiqueta com modelo e número de série",
                    "Vídeo de até 60 segundos é suficiente",
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3">
                  <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4">
                    <label
                      htmlFor="triagem-media"
                      className="flex flex-col items-center justify-center gap-2 cursor-pointer text-center py-4"
                    >
                      <Upload className="h-6 w-6 text-primary" aria-hidden="true" />
                      <span className="text-sm font-semibold text-foreground">
                        {uploading ? "Enviando..." : "Anexar vídeo ou foto (opcional)"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        MP4, MOV, WebM ou JPG/PNG/HEIC — até 50 MB, máximo {MAX_MEDIA} arquivos
                      </span>
                      <input
                        id="triagem-media"
                        ref={fileRef}
                        type="file"
                        accept="video/*,image/*"
                        multiple
                        className="sr-only"
                        disabled={uploading || media.length >= MAX_MEDIA}
                        onChange={(e) => handleFiles(e.target.files)}
                      />
                    </label>
                  </div>
                  {media.length > 0 && (
                    <ul className="space-y-2" aria-label="Mídias anexadas">
                      {media.map((m) => (
                        <li
                          key={m.url}
                          className="flex items-center gap-3 rounded-lg border border-border bg-background p-2.5"
                        >
                          {m.type.startsWith("video") ? (
                            <Video className="h-4 w-4 text-primary" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {m.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {(m.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label={`Remover ${m.name}`}
                            onClick={() => removeMedia(m.url)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="sm:w-auto"
                    onClick={() => setStep("dados")}
                    disabled={uploading}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 h-14 text-base font-semibold"
                    onClick={() => setStep("aceite")}
                    disabled={uploading}
                  >
                    {media.length > 0 ? "Continuar" : "Já vou gravar — continuar"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </StepShell>
          )}

          {(step === "aceite" || step === "enviando") && (
            <StepShell step={stepIndex} total={totalSteps} eyebrow="Confirmação final">
              <div className="space-y-5">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Revise e confirme os termos
                </h2>

                <div className="rounded-xl border border-border/60 bg-muted/30 p-4 space-y-2 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                      Resumo da solicitação
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep("dados")}
                      className="text-xs font-semibold text-primary underline-offset-4 hover:underline rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      aria-label="Editar dados da solicitação"
                    >
                      Editar dados
                    </button>
                  </div>
                  <dl className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    <div>
                      <dt className="text-xs text-muted-foreground">Nome</dt>
                      <dd className="font-medium text-foreground">{form.nome || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">WhatsApp</dt>
                      <dd className="font-medium text-foreground">{form.telefone || "—"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Equipamento</dt>
                      <dd className="font-medium text-foreground">{form.equipamento || "—"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Defeito</dt>
                      <dd className="text-foreground whitespace-pre-line">{form.defeito || "—"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Mídias anexadas</dt>
                      <dd className="text-foreground">
                        {media.length === 0 ? "Nenhuma (enviarei pelo WhatsApp)" : `${media.length} arquivo(s)`}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3 rounded-xl bg-muted/40 border border-border/60 p-4">
                  {[
                    {
                      id: "c1",
                      checked: accept1,
                      set: setAccept1,
                      text: (
                        <>
                          Estou ciente de que o <strong>atendimento presencial sem compromisso</strong>{" "}
                          possui uma taxa de <strong>R$ 90 (bancada)</strong> ou{" "}
                          <strong>R$ 99,99 (visita técnica com laudo em até 30 min)</strong>.
                        </>
                      ),
                    },
                    {
                      id: "c2",
                      checked: accept2,
                      set: setAccept2,
                      text: (
                        <>
                          Compreendo e aceito os <strong>prazos técnicos</strong> estipulados para a
                          solução definitiva: <strong>1 a 3 dias úteis</strong> para celulares e{" "}
                          <strong>15 a 60 dias úteis</strong> para TVs, Som ou Placas.
                        </>
                      ),
                    },
                    {
                      id: "c3",
                      checked: accept3,
                      set: setAccept3,
                      text: (
                        <>
                          Li e concordo com os{" "}
                          <a
                            href="/termos-orcamento"
                            target="_blank"
                            rel="noopener"
                            className="text-primary underline-offset-4 hover:underline font-medium"
                          >
                            Termos e Condições de Serviço e Garantia
                          </a>
                          .
                        </>
                      ),
                    },
                    {
                      id: "c4",
                      checked: accept4,
                      set: setAccept4,
                      text: (
                        <>
                          Entendi que o <strong>orçamento por WhatsApp é gratuito</strong> e que
                          a <strong>visita técnica presencial custa R$ 99,99</strong>, valor{" "}
                          <strong>100% abatido</strong> do serviço caso eu aprove a execução.
                        </>
                      ),
                    },
                  ].map((c) => (
                    <label
                      key={c.id}
                      htmlFor={c.id}
                      className="flex items-start gap-3 cursor-pointer group"
                    >
                      <Checkbox
                        id={c.id}
                        checked={c.checked}
                        onCheckedChange={(v) => c.set(Boolean(v))}
                        className="mt-0.5"
                      />
                      <span className="text-sm leading-relaxed text-foreground/90 group-hover:text-foreground">
                        {c.text}
                      </span>
                    </label>
                  ))}
                </div>

                <WhatsAppMessagePreview built={livePreview} mediaCount={media.length} />

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setStep("upload")}
                    disabled={submitting}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 h-14 text-base font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20"
                    onClick={handleSubmit}
                    disabled={submitting || !allAccepted}
                    aria-busy={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Registrando…
                      </>
                    ) : (
                      <>
                        Confirmar e abrir WhatsApp
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </StepShell>
          )}

          {step === "ok" && (
            <StepShell step={4} total={totalSteps} eyebrow="Pronto">
              <div className="space-y-5 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  Triagem registrada com sucesso
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Estamos abrindo o WhatsApp com sua solicitação pré-preenchida. Se não abrir
                  automaticamente,{" "}
                  <button
                    onClick={() => {
                      const url = `https://wa.me/${WHATSAPP_NUMBER}`;
                      window.open(url, "_blank", "noopener,noreferrer");
                    }}
                    className="text-primary font-semibold underline-offset-4 hover:underline rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    toque aqui
                  </button>
                  .
                </p>
              </div>
            </StepShell>
          )}
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Atendimento conforme CDC. Termos versão{" "}
        <code className="text-[10px]">{TERMS_VERSION}</code>.
      </p>
    </div>
  );
};

export default TriagemFlow;