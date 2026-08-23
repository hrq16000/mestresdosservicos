import { useRef, useState } from "react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Loader2, MessageCircle, ShieldCheck, Camera, Trash2, Upload, Truck } from "lucide-react";
import { submitServiceOrder } from "@/lib/serviceOrder";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import { supabase } from "@/integrations/supabase/client";
import { uploadQuizMedia } from "@/lib/quizUpload";
import CtaQrCode from "@/components/CtaQrCode";
import { buildReviewUrl, buildReviewWhatsAppText } from "@/lib/reviewLink";
import { trackReviewRequest } from "@/lib/track";

const PHONE = "5541997452053";

type Step = 1 | 2 | 3 | 4 | 5;

type UploadedMedia = { url: string; path: string; name: string; type: string; size: number; previewUrl?: string };

const ALLOWED_TYPES = [
  "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif",
  "video/mp4", "video/quicktime", "video/webm",
];
const MAX_IMG_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VID_BYTES = 50 * 1024 * 1024; // 50 MB
const humanSize = (b: number) => `${(b / 1024 / 1024).toFixed(1)} MB`;

const validateFile = (file: File): string | null => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return `Formato "${file.type || "desconhecido"}" não suportado. Aceitos: JPG, PNG, WebP, HEIC, MP4, MOV, WebM.`;
  }
  const isVideo = file.type.startsWith("video/");
  const limit = isVideo ? MAX_VID_BYTES : MAX_IMG_BYTES;
  if (file.size > limit) {
    return `${file.name} tem ${humanSize(file.size)} — acima do limite de ${humanSize(limit)} para ${isVideo ? "vídeos" : "imagens"}.`;
  }
  if (file.size < 5 * 1024) {
    return `${file.name} parece corrompido (menos de 5 KB).`;
  }
  return null;
};

/**
 * Formulário de Ordem de Serviço formal.
 * Cinco etapas: dados → foto obrigatória do equipamento → ciência de valores + logística
 * → aceite/assinatura → confirmação.
 * Grava em `service_orders` (IP, geo, device, rota, versão dos termos).
 */
const ServiceOrderForm = ({ onCompleted }: { onCompleted?: (protocol: string) => void }) => {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [media, setMedia] = useState<UploadedMedia[]>([]);
  const [uploading, setUploading] = useState(false);
  const [acceptedValues, setAcceptedValues] = useState(false);
  const [acceptedNoRefund, setAcceptedNoRefund] = useState(false);
  const [declaredValue, setDeclaredValue] = useState("");
  const [acceptedDepreciation, setAcceptedDepreciation] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedTelemetry, setAcceptedTelemetry] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [protocol, setProtocol] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const goNext = () => setStep((s) => (Math.min(5, s + 1) as Step));
  const goBack = () => setStep((s) => (Math.max(1, s - 1) as Step));

  const canStep1 = name.trim().length >= 3 && whatsapp.replace(/\D/g, "").length >= 10;
  const canStep2 = media.length >= 1 && description.trim().length >= 10;
  const declaredValueNumber = Number(declaredValue.replace(/[^\d,]/g, "").replace(",", "."));
  const hasDeclaredValue = declaredValue.trim().length > 0 && declaredValueNumber > 0;
  const canStep3 = acceptedValues && acceptedNoRefund && hasDeclaredValue && acceptedDepreciation;
  const canStep4 = acceptedTerms && acceptedTelemetry;

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files).slice(0, 6)) {
        const err = validateFile(file);
        if (err) {
          toast.error(err);
          continue;
        }
        let uploaded: { url: string; path?: string };
        try {
          uploaded = await uploadQuizMedia(file);
        } catch (e) {
          toast.error((e as Error).message || `Falha ao enviar ${file.name}`);
          continue;
        }
        const previewUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
        setMedia((prev) => [
          ...prev,
          {
            url: uploaded.url,
            path: uploaded.path ?? uploaded.url,
            name: file.name,
            type: file.type,
            size: file.size,
            previewUrl,
          },
        ]);
        toast.success(`${file.name} enviado (${humanSize(file.size)})`);
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeMedia = (path: string) =>
    setMedia((prev) => {
      const item = prev.find((m) => m.path === path);
      if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((m) => m.path !== path);
    });

  const submit = async () => {
    setSubmitting(true);
    try {
      const valueLine = hasDeclaredValue
        ? `\n\n[Valor declarado do equipamento: R$ ${declaredValueNumber.toFixed(2)} — cliente ciente de que, em sinistro, dano ou venda no estado, o valor apurado pode ser inferior a 1/3 do declarado.]`
        : "";
      const { protocol } = await submitServiceOrder({
        name,
        whatsapp,
        address,
        description: `${description}${valueLine}`,
        mediaRefs: media,
        acceptedTerms: acceptedTerms && acceptedValues,
        acceptedNoRefund,
      });
      setProtocol(protocol);
      setStep(5);
      onCompleted?.(protocol);
    } catch (e) {
      console.error(e);
      toast.error("Não foi possível registrar a Ordem de Serviço. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const waLink = protocol
    ? `https://wa.me/${PHONE}?text=${encodeURIComponent(
        `Olá! Confirmo a Ordem de Serviço *${protocol}*. Cliente: ${name}. Segue descrição e mídias em anexo.`,
      )}`
    : `https://wa.me/${PHONE}`;

  const reviewUrl = buildReviewUrl({ protocol: protocol || undefined, nome: name, source: "os_confirmacao" });
  const reviewWaLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(
    buildReviewWhatsAppText({ protocol: protocol || undefined, nome: name, source: "os_confirmacao" }),
  )}`;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Etapa {step} de 5</span>
        <div className="h-1.5 flex-1 mx-3 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${(step / 5) * 100}%` }} />
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-foreground">Seus dados</h3>
          <div>
            <Label htmlFor="os-name">Nome completo</Label>
            <Input id="os-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} placeholder="Como devemos te chamar" />
          </div>
          <div>
            <Label htmlFor="os-wpp">WhatsApp (com DDD)</Label>
            <Input id="os-wpp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} maxLength={20} placeholder="(41) 99999-9999" inputMode="tel" />
          </div>
          <div>
            <Label htmlFor="os-addr">Endereço para coleta (opcional se for atendimento presencial)</Label>
            <Input id="os-addr" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={200} placeholder="Rua, número, bairro, cidade" />
          </div>
          <div className="flex justify-end">
            <Button disabled={!canStep1} onClick={goNext}>Continuar</Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-foreground">Foto do equipamento + descrição</h3>
          <MediaRequiredNotice />
          <div>
            <Label htmlFor="os-desc">Descreva o problema</Label>
            <Textarea id="os-desc" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} rows={4} placeholder="O que está acontecendo? Marca, modelo, quando começou…" />
            <p className="text-[11px] text-muted-foreground mt-1">Mínimo 10 caracteres.</p>
          </div>
          <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-4 space-y-3">
            <div className="flex items-start gap-2 text-sm">
              <Camera className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
              <p className="leading-snug">
                <strong>Anexe pelo menos 1 foto do equipamento</strong> (obrigatório). A imagem serve como termo de
                responsabilidade — registra o estado do bem no momento da abertura da OS.
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
              {media.length === 0 ? "Anexar foto/vídeo" : "Anexar mais"}
            </Button>
            {media.length > 0 && (
              <ul className="grid grid-cols-3 gap-2">
                {media.map((m) => (
                  <li key={m.path} className="relative aspect-square rounded-md overflow-hidden border border-border bg-muted group">
                    {m.previewUrl ? (
                      <img src={m.previewUrl} alt={m.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-1 text-[10px] text-center text-muted-foreground">
                        <Camera className="h-5 w-5 mb-1" />
                        <span className="truncate w-full">{m.name}</span>
                      </div>
                    )}
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] px-1 py-0.5 truncate">
                      {humanSize(m.size)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMedia(m.path)}
                      className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-90 hover:opacity-100"
                      aria-label={`Remover ${m.name}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-[10px] text-muted-foreground">
              Aceitos: JPG, PNG, WebP, HEIC, MP4, MOV, WebM. Máx. 10 MB por imagem, 50 MB por vídeo. Até 6 arquivos.
            </p>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={goBack}>Voltar</Button>
            <Button disabled={!canStep2} onClick={goNext}>Continuar</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-foreground">Ciência de valores e logística</h3>
          <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-100 space-y-2">
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span><strong>R$ 99,99</strong> cobre <em>apenas</em> coleta OU diagnóstico OU entrega, isoladamente — ou visita técnica presencial até 30 min. Válido para cancelamento em até <strong>24 horas após a coleta</strong>.</span></p>
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span>Após 24h da coleta, o valor mínimo é <strong>R$ 299,99</strong> — diagnóstico + coleta + tentativa de reparo compatível + entrega inclusos. Peças <strong>não</strong> inclusas.</span></p>
            <p className="flex gap-2"><MessageCircle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span>Conversar e pedir orçamento pelo <strong>WhatsApp é 100% gratuito</strong> — nenhum valor é cobrado só para tirar dúvidas.</span></p>
          </div>
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm text-foreground space-y-2">
            <p className="flex gap-2"><Truck className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" /><span><strong>Logística nacional:</strong> não temos unidade única. Trabalhamos com uma <strong>rede de mais de 5 mil prestadores parceiros</strong> em todo o Brasil.</span></p>
            <p className="flex gap-2"><Truck className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" /><span>Dependendo do defeito e da disponibilidade técnica, o equipamento pode ser <strong>enviado para outra cidade ou estado</strong> do parceiro responsável pelo diagnóstico e reparo. O rastreio é informado por WhatsApp.</span></p>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-values" checked={acceptedValues} onCheckedChange={(v) => setAcceptedValues(v === true)} />
              <Label htmlFor="os-values" className="text-sm leading-snug">
                Li e concordo com a tabela de valores e com a política de logística nacional descritas acima.
              </Label>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-nr" checked={acceptedNoRefund} onCheckedChange={(v) => setAcceptedNoRefund(v === true)} />
              <Label htmlFor="os-nr" className="text-sm leading-snug">
                Estou ciente de que, <strong>a partir de 24h após a coleta</strong>, o valor mínimo cobrado passa a ser <strong>R$ 299,99</strong>, mesmo em caso de desistência posterior — isso remunera o diagnóstico, a coleta e a tentativa de reparo já executados.
              </Label>
            </div>
          </div>
          <div className="rounded-lg border border-border p-4 space-y-3">
            <h4 className="font-semibold text-sm text-foreground">Declaração de valor do equipamento</h4>
            <p className="text-xs text-muted-foreground">
              Para eletrônicos, informática, som, placas e componentes eletrônicos, informe quanto você considera que o
              equipamento vale hoje. Serve como referência para transporte, seguro e eventual sinistro.
            </p>
            <div>
              <Label htmlFor="os-valor">Valor declarado (R$)</Label>
              <Input
                id="os-valor"
                value={declaredValue}
                onChange={(e) => setDeclaredValue(e.target.value)}
                inputMode="decimal"
                maxLength={12}
                placeholder="Ex.: 3500,00"
              />
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3">
              <Checkbox id="os-depr" checked={acceptedDepreciation} onCheckedChange={(v) => setAcceptedDepreciation(v === true)} />
              <Label htmlFor="os-depr" className="text-sm leading-snug text-amber-900 dark:text-amber-100">
                Entendo, aceito e concordo, estando ciente de que em caso de eventual <strong>sinistro, dano ou venda do
                equipamento no estado</strong>, o valor pago pela seguradora ou apurado em avaliação técnica{" "}
                <strong>poderá ser inferior a 1/3 do valor declarado</strong>, conforme idade, desgaste e cotação de
                mercado do bem usado.
              </Label>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Regras completas na{" "}
              <Link to="/politica-pecas-do-cliente" target="_blank" rel="noopener" className="underline text-primary">
                política de peças e valoração
              </Link>
              {" "}e nos{" "}
              <Link to="/termos-eletronicos-e-informatica" target="_blank" rel="noopener" className="underline text-primary">
                termos para eletrônicos e informática
              </Link>
              .
            </p>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={goBack}>Voltar</Button>
            <Button disabled={!canStep3} onClick={goNext}>Continuar</Button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-foreground">Assinatura da Ordem de Serviço</h3>
          <p className="text-sm text-muted-foreground">
            Ao confirmar, você declara aceite formal dos{" "}
            <Link to="/termos-orcamento-pre-aprovado" target="_blank" rel="noopener" className="underline text-primary">
              Termos, Condições, Valores e Prazos
            </Link>{" "}
            e autoriza, com base no seu consentimento (LGPD, art. 7º, I), o registro dos dados abaixo, usados
            <strong> exclusivamente</strong> para: (i) comprovar o local de coleta declarado, (ii) prevenir fraude e
            uso indevido, (iii) rastrear e auditar esta Ordem de Serviço.
          </p>
          <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1">
            <div><strong>Dados coletados</strong> (você pode revogar o consentimento a qualquer momento pelo WhatsApp):</div>
            <div>• Endereço IP público (comprovação do local de coleta e prevenção a fraude)</div>
            <div>• Geolocalização aproximada — <em>somente se autorizada pelo navegador</em></div>
            <div>• Dispositivo, viewport e navegador (user-agent) — auditoria da OS</div>
            <div>• Rota atual do site e versão dos termos aceitos</div>
            <div>• Data/hora do aceite</div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-terms" checked={acceptedTerms} onCheckedChange={(v) => setAcceptedTerms(v === true)} />
              <Label htmlFor="os-terms" className="text-sm leading-snug">
                Li e aceito os <strong>Termos, Condições, Valores e Prazos</strong> e assino esta Ordem de Serviço.
              </Label>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-tel" checked={acceptedTelemetry} onCheckedChange={(v) => setAcceptedTelemetry(v === true)} />
              <Label htmlFor="os-tel" className="text-sm leading-snug">
                <strong>Consinto</strong> com a coleta e o registro dos dados listados acima para as finalidades descritas
                (comprovação de local, prevenção a fraude e rastreabilidade da OS).
              </Label>
            </div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={goBack} disabled={submitting}>Voltar</Button>
            <Button variant="hero" disabled={!canStep4 || submitting} onClick={submit}>
              {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
              Confirmar Ordem de Serviço
            </Button>
          </div>
        </div>
      )}

      {step === 5 && protocol && (
        <div className="space-y-4 text-center py-4">
          <CheckCircle2 className="h-12 w-12 text-primary mx-auto" />
          <div>
            <p className="text-sm text-muted-foreground">Sua Ordem de Serviço foi registrada</p>
            <p className="font-display text-2xl font-bold text-primary tracking-wide">{protocol}</p>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Envie agora as fotos e vídeos pelo WhatsApp mencionando o número da OS. Sem as mídias o atendimento não pode ser iniciado.
          </p>
          <Button asChild variant="whatsapp" size="lg">
            <a href={waLink} target="_blank" rel="noopener">
              <MessageCircle className="h-4 w-4 mr-2" /> Continuar no WhatsApp
            </a>
          </Button>

          <div className="mx-auto max-w-md rounded-lg border border-border bg-muted/40 p-4 text-left space-y-3">
            <p className="text-sm font-semibold text-foreground">Depois do atendimento: avaliação em estrelas</p>
            <p className="text-xs text-muted-foreground">
              Ao finalizar o serviço, enviamos este link pelo WhatsApp para você dar a nota e decidir se autoriza a
              publicação do depoimento no site. Ele já vem com o protocolo <strong>{protocol}</strong>.
            </p>
            <div className="flex items-center gap-2">
              <Button
                asChild
                variant="outline"
                className="min-h-11 flex-1"
                onClick={() => trackReviewRequest({ label: protocol, surface: "os_confirmacao" })}
              >
                <a href={reviewWaLink} target="_blank" rel="noopener">
                  <MessageCircle className="h-4 w-4 mr-2" /> Enviar link de avaliação
                </a>
              </Button>
              <CtaQrCode value={reviewUrl} kind="avaliacao" label="QR code da avaliação" surface="os_confirmacao" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceOrderForm;
