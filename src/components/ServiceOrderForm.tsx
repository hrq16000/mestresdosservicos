import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import { submitServiceOrder } from "@/lib/serviceOrder";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";

const PHONE = "5541997452053";

type Step = 1 | 2 | 3 | 4 | 5;

/**
 * Formulário de Ordem de Serviço formal.
 * Cinco etapas: dados → mídia obrigatória → ciência de valores → aceite/assinatura → confirmação.
 * Grava em `service_orders` (IP, geo, device, rota, versão dos termos).
 */
const ServiceOrderForm = ({ onCompleted }: { onCompleted?: (protocol: string) => void }) => {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [mediaConfirmed, setMediaConfirmed] = useState(false);
  const [acceptedValues, setAcceptedValues] = useState(false);
  const [acceptedNoRefund, setAcceptedNoRefund] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedTelemetry, setAcceptedTelemetry] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [protocol, setProtocol] = useState<string | null>(null);

  const goNext = () => setStep((s) => Math.min(5, (s + 1) as Step));
  const goBack = () => setStep((s) => Math.max(1, (s - 1) as Step));

  const canStep1 = name.trim().length >= 3 && whatsapp.replace(/\D/g, "").length >= 10;
  const canStep2 = mediaConfirmed && description.trim().length >= 10;
  const canStep3 = acceptedValues && acceptedNoRefund;
  const canStep4 = acceptedTerms && acceptedTelemetry;

  const submit = async () => {
    setSubmitting(true);
    try {
      const { protocol } = await submitServiceOrder({
        name,
        whatsapp,
        address,
        description,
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
          <h3 className="font-display text-lg font-bold text-foreground">Descrição + fotos/vídeos</h3>
          <MediaRequiredNotice />
          <div>
            <Label htmlFor="os-desc">Descreva o problema</Label>
            <Textarea id="os-desc" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} rows={4} placeholder="O que está acontecendo? Marca, modelo, quando começou…" />
            <p className="text-[11px] text-muted-foreground mt-1">Mínimo 10 caracteres.</p>
          </div>
          <div className="flex items-start gap-2 rounded-lg border border-border p-3">
            <Checkbox id="os-media" checked={mediaConfirmed} onCheckedChange={(v) => setMediaConfirmed(v === true)} />
            <Label htmlFor="os-media" className="text-sm leading-snug">
              Confirmo que enviarei fotos e/ou vídeos do equipamento/ambiente pelo WhatsApp — é obrigatório para iniciar qualquer atendimento.
            </Label>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={goBack}>Voltar</Button>
            <Button disabled={!canStep2} onClick={goNext}>Continuar</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-foreground">Ciência de valores</h3>
          <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-100 space-y-2">
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span><strong>R$ 99,99</strong> cobre <em>apenas</em> coleta OU diagnóstico OU entrega, isoladamente — ou visita técnica presencial até 30 min. Válido para cancelamento em até <strong>24 horas após a coleta</strong>.</span></p>
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span>Após 24h da coleta, o valor mínimo é <strong>R$ 299,99</strong> — diagnóstico + coleta + tentativa de reparo compatível + entrega inclusos. Peças <strong>não</strong> inclusas.</span></p>
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span>Trabalhamos com mais de 5 parceiros em todo o Brasil. O equipamento pode ser encaminhado para qualquer parceiro da rede para diagnóstico e reparo.</span></p>
            <p className="flex gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" /><span>Atendimento sem custo é oferecido <strong>somente via WhatsApp</strong>.</span></p>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-values" checked={acceptedValues} onCheckedChange={(v) => setAcceptedValues(v === true)} />
              <Label htmlFor="os-values" className="text-sm leading-snug">
                Li e concordo com a tabela de valores acima.
              </Label>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-border p-3">
              <Checkbox id="os-nr" checked={acceptedNoRefund} onCheckedChange={(v) => setAcceptedNoRefund(v === true)} />
              <Label htmlFor="os-nr" className="text-sm leading-snug">
                Estou ciente de que <strong>após 24h da coleta não tenho direito a desistência sem custo</strong>: o valor mínimo passa a R$ 299,99.
              </Label>
            </div>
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
            e autoriza o registro dos dados técnicos abaixo, usados exclusivamente para rastreabilidade da OS.
          </p>
          <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1">
            <div>• Endereço IP e (se autorizada pelo navegador) geolocalização aproximada</div>
            <div>• Dispositivo, viewport e navegador (user-agent)</div>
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
                Autorizo o registro dos dados técnicos acima para fins de rastreabilidade.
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
        </div>
      )}
    </div>
  );
};

export default ServiceOrderForm;
