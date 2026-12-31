import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageCircle, Calculator, AlertTriangle } from "lucide-react";
import { trackEstimator, trackWhatsApp } from "@/lib/track";

type Symptom =
  | "nao-liga"
  | "tela-preta-som"
  | "loop-reboot"
  | "atualizacao-bricou"
  | "tela-trincada"
  | "som-ruim"
  | "linhas-imagem";

type Size = "ate-32" | "33-50" | "51-65" | "66-mais";

const SYMPTOMS: { value: Symptom; label: string; range: [number, number]; tip: string }[] = [
  { value: "nao-liga", label: "Não liga (LED apagado ou piscando)", range: [350, 950], tip: "Geralmente fonte / capacitores estufados." },
  { value: "tela-preta-som", label: "Tela preta, mas tem som", range: [550, 1800], tip: "Backlight ou T-CON queimados." },
  { value: "loop-reboot", label: "Reinicia em loop infinito", range: [800, 1800], tip: "Firmware corrompido — reflash via UART resolve." },
  { value: "atualizacao-bricou", label: "Travou após atualização (TCL/Roku/etc.)", range: [800, 2800], tip: "Reflash de firmware ou troca de eMMC." },
  { value: "tela-trincada", label: "Tela trincada / quebrada", range: [1200, 6500], tip: "Painel é 70% do custo de uma TV nova — orçamos honestamente." },
  { value: "som-ruim", label: "Sem som / som distorcido", range: [250, 650], tip: "Alto-falantes ou amplificador de áudio." },
  { value: "linhas-imagem", label: "Linhas verticais/horizontais na imagem", range: [600, 2200], tip: "T-CON ou flat cable do painel." },
];

const SIZE_MULT: Record<Size, { mult: number; label: string }> = {
  "ate-32": { mult: 0.8, label: "Até 32\"" },
  "33-50": { mult: 1.0, label: "33\" a 50\"" },
  "51-65": { mult: 1.25, label: "51\" a 65\"" },
  "66-mais": { mult: 1.6, label: "66\" ou mais" },
};

const formatBRL = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/**
 * TV repair cost estimator — Discover-friendly interactive widget.
 * Returns a price range and a pre-filled WhatsApp CTA.
 */
export interface TVEstimatorContext {
  symptomLabel: string;
  sizeLabel: string;
  min: number;
  max: number;
  contextLines: string[];
}

interface TVCostEstimatorProps {
  context?: string;
  /** Notifica o pai quando o usuário escolhe sintoma+tamanho. */
  onResult?: (data: TVEstimatorContext | null) => void;
}

const TVCostEstimator = ({ context = "TV", onResult }: TVCostEstimatorProps) => {
  const [symptom, setSymptom] = useState<Symptom | "">("");
  const [size, setSize] = useState<Size | "">("");

  const result = useMemo(() => {
    if (!symptom || !size) return null;
    const s = SYMPTOMS.find((x) => x.value === symptom)!;
    const m = SIZE_MULT[size as Size].mult;
    const min = Math.round((s.range[0] * m) / 10) * 10;
    const max = Math.round((s.range[1] * m) / 10) * 10;
    return { min, max, tip: s.tip, label: s.label, sizeLabel: SIZE_MULT[size as Size].label };
  }, [symptom, size]);

  // Sincroniza com o pai (formulário de lead) e envia evento de analytics.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useMemo(() => {
    if (!onResult) return;
    if (!result) return onResult(null);
    const payload: TVEstimatorContext = {
      symptomLabel: result.label,
      sizeLabel: result.sizeLabel,
      min: result.min,
      max: result.max,
      contextLines: [
        `Aparelho: ${context}`,
        `Sintoma: ${result.label}`,
        `Tamanho: ${result.sizeLabel}`,
        `Faixa estimada: ${formatBRL(result.min)} – ${formatBRL(result.max)}`,
      ],
    };
    onResult(payload);
    trackEstimator({
      service: context,
      label: result.label,
      city: result.sizeLabel,
      value: result.min,
    });
  }, [result?.label, result?.sizeLabel, result?.min, result?.max]);

  const wpp = useMemo(() => {
    if (!result) return "https://wa.me/5541997452053";
    const msg = encodeURIComponent(
      `Olá! Usei o estimador no site para minha ${context}.\n\n• Sintoma: ${result.label}\n• Tamanho: ${result.sizeLabel}\n• Faixa estimada: ${formatBRL(result.min)} a ${formatBRL(result.max)}\n\nPreciso de orçamento real (coleta + diagnóstico R$ 99,99).`,
    );
    return `https://wa.me/5541997452053?text=${msg}`;
  }, [result, context]);

  return (
    <div className="bg-card border rounded-2xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="h-5 w-5 text-secondary" />
        <h3 className="font-display text-xl md:text-2xl font-bold">
          Estimador de custo — {context}
        </h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Selecione o sintoma e o tamanho da TV. Mostramos uma <strong>faixa estimada</strong> e um
        atalho para WhatsApp com tudo já preenchido.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">
            Qual o sintoma?
          </Label>
          <Select value={symptom} onValueChange={(v) => setSymptom(v as Symptom)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Escolha o sintoma" />
            </SelectTrigger>
            <SelectContent>
              {SYMPTOMS.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">
            Tamanho da TV
          </Label>
          <Select value={size} onValueChange={(v) => setSize(v as Size)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Escolha o tamanho" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SIZE_MULT).map(([k, v]) => (
                <SelectItem key={k} value={k}>
                  {v.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {result ? (
        <div className="bg-secondary/10 border border-secondary/30 rounded-xl p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
            Faixa estimada de reparo
          </p>
          <p className="font-display text-2xl md:text-3xl font-bold text-secondary mb-1">
            {formatBRL(result.min)} – {formatBRL(result.max)}
          </p>
          <p className="text-sm text-foreground/80 mb-3">{result.tip}</p>
          <p className="text-xs text-muted-foreground mb-3 flex items-start gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            Estimativa apenas. O valor final é fechado após diagnóstico em bancada (R$ 99,99 com coleta) e
            sempre aprovado por escrito por você antes da execução, conforme o CDC.
          </p>
          <a
            href={wpp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsApp({
                surface: "tv_estimator",
                service: context,
                label: result.label,
                value: result.min,
              })
            }
          >
            <Button size="lg" className="cta-shine gap-2 w-full md:w-auto">
              <MessageCircle className="h-5 w-5" />
              Pedir orçamento real no WhatsApp
            </Button>
          </a>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground italic">
          Preencha os dois campos para ver a faixa estimada.
        </p>
      )}
    </div>
  );
};

export default TVCostEstimator;