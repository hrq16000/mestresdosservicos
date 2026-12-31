import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatInstallationCents } from "@/lib/installationQuote";
import {
  BENCH_DIAGNOSIS_NOTE,
  ELECTRICAL_OTHER_MINIMUM_CENTS,
  ELECTRICAL_QUICK_POINT_CENTS,
  OUTLET_20A_WIRING_NOTE,
  TV_MOUNT_OPTIONAL_NOTE,
  benchDiagnosisCents,
  estimateTvMount,
} from "@/config/serviceMinimums";

/**
 * Campos do funil exigidos pelo briefing de 31/12/2026: o site pergunta
 * (nunca presume) polegadas e valor da TV, valor do equipamento de bancada
 * e o tipo de serviço elétrico. Somente estado local; nada é enviado daqui.
 */
export type QuizExtras = {
  tvMount: boolean;
  tvInches: string;
  tvValue: string;
  equipValue: string;
  equipAlwaysFull: boolean;
  equipOpened: boolean;
  equipAttempted: boolean;
  electricalKind: "quick" | "other";
};

export const newQuizExtras = (): QuizExtras => ({
  tvMount: false, tvInches: "", tvValue: "",
  equipValue: "", equipAlwaysFull: false, equipOpened: false, equipAttempted: false,
  electricalKind: "quick",
});

/** "1.234,50" ou "1234" → centavos; 0 quando vazio/inválido. */
export function reaisToCents(text: string): number {
  const n = Number(text.replace(/[^\d,]/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
}

const money = (c: number) => formatInstallationCents(c).replace(/\u00a0/g, " ");

export function tvMountSummary(x: QuizExtras): string {
  if (!x.tvMount) return "";
  const est = estimateTvMount(Number(x.tvInches), reaisToCents(x.tvValue));
  if (est.status !== "estimate") return "Colocar a TV no suporte: polegadas e valor da TV a confirmar.";
  return `Colocar a TV no suporte (${x.tvInches}", TV de ${money(reaisToCents(x.tvValue))}): ${money(est.cents)} — ${Math.round(est.rate * 100)}% do valor da TV${est.floorApplied ? ", com piso de R$ 100,00" : ""}. Item separado da instalação do suporte na parede.`;
}

export function benchSummary(x: QuizExtras): string {
  const value = reaisToCents(x.equipValue);
  if (!value && !x.equipAlwaysFull) return "Diagnóstico de bancada: valor do equipamento a confirmar.";
  const cents = benchDiagnosisCents({ newValueCents: value, alwaysFull: x.equipAlwaysFull, opened: x.equipOpened, repairAttempted: x.equipAttempted });
  const parts = [
    value ? `equipamento de ${money(value)} (novo)` : "",
    x.equipAlwaysFull ? "TV/monitor/PC/notebook/tablet/som" : "",
    x.equipOpened ? "já aberto" : "",
    x.equipAttempted ? "com tentativa de reparo" : "",
  ].filter(Boolean).join(", ");
  return `Diagnóstico de bancada: ${money(cents)}${parts ? ` (${parts})` : ""}. Aprovando o orçamento, paga-se somente o reparo.`;
}

export function electricalSummary(x: QuizExtras): string {
  return x.electricalKind === "quick"
    ? `Elétrica: chuveiro, tomada, interruptor ou lâmpada — ${money(ELECTRICAL_QUICK_POINT_CENTS)} por ponto.`
    : `Elétrica: outro serviço — mínimo de ${money(ELECTRICAL_OTHER_MINIMUM_CENTS)} fora de emergência.`;
}

type Props = { service: string; value: QuizExtras; onChange: (next: QuizExtras) => void };

const box = "rounded-lg border border-border p-3 space-y-3";
const hint = "text-xs text-muted-foreground";

export default function QuizPricingExtras({ service, value, onChange }: Props) {
  const set = (patch: Partial<QuizExtras>) => onChange({ ...value, ...patch });

  if (service === "marido") {
    const summary = tvMountSummary(value);
    return (
      <div className={box}>
        <Label htmlFor="tv-mount" className="flex items-start gap-2 cursor-pointer">
          <Checkbox id="tv-mount" checked={value.tvMount} onCheckedChange={(c) => set({ tvMount: c === true })} className="mt-0.5" />
          <span className="text-sm">Quero também que coloquem a TV no suporte (opcional)</span>
        </Label>
        <p className={hint}>{TV_MOUNT_OPTIONAL_NOTE}</p>
        {value.tvMount && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="tv-inches">Tamanho (polegadas)</Label>
                <Input id="tv-inches" inputMode="numeric" maxLength={3} placeholder="50" value={value.tvInches} onChange={(e) => set({ tvInches: e.target.value.replace(/\D/g, "") })} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="tv-value">Valor da TV (R$)</Label>
                <Input id="tv-value" inputMode="decimal" maxLength={10} placeholder="3.000" value={value.tvValue} onChange={(e) => set({ tvValue: e.target.value })} />
              </div>
            </div>
            <p className={hint}>Piso de R$ 100,00. Até 43": 10% do valor da TV. Acima de 43": 30%, porque exige duas pessoas e inclui a responsabilidade pelo aparelho.</p>
            <p className="text-sm font-medium" role="status">{summary}</p>
          </>
        )}
      </div>
    );
  }

  if (service === "eletronicos") {
    return (
      <div className={box}>
        <div className="space-y-1">
          <Label htmlFor="equip-value">Quanto custa um equipamento novo igual ao seu? (R$)</Label>
          <Input id="equip-value" inputMode="decimal" maxLength={10} placeholder="250" value={value.equipValue} onChange={(e) => set({ equipValue: e.target.value })} />
        </div>
        {([
          ["equip-full", "É TV, monitor, PC, notebook, tablet ou som", "equipAlwaysFull"],
          ["equip-opened", "O equipamento já foi aberto", "equipOpened"],
          ["equip-attempted", "Já houve tentativa de reparo", "equipAttempted"],
        ] as const).map(([id, label, key]) => (
          <Label key={id} htmlFor={id} className="flex items-start gap-2 cursor-pointer">
            <Checkbox id={id} checked={value[key]} onCheckedChange={(c) => set({ [key]: c === true })} className="mt-0.5" />
            <span className="text-sm">{label}</span>
          </Label>
        ))}
        <p className="text-sm font-medium" role="status">{benchSummary(value)}</p>
        <p className={hint}>{BENCH_DIAGNOSIS_NOTE}</p>
      </div>
    );
  }

  if (service === "eletrica") {
    return (
      <div className={box}>
        <p className="text-sm font-medium">Qual é o serviço elétrico?</p>
        <RadioGroup value={value.electricalKind} onValueChange={(v) => set({ electricalKind: v === "other" ? "other" : "quick" })} className="space-y-2">
          <Label htmlFor="ele-quick" className="flex items-center gap-3 cursor-pointer">
            <RadioGroupItem id="ele-quick" value="quick" />
            <span className="text-sm">Chuveiro, tomada, interruptor ou lâmpada</span>
          </Label>
          <Label htmlFor="ele-other" className="flex items-center gap-3 cursor-pointer">
            <RadioGroupItem id="ele-other" value="other" />
            <span className="text-sm">Outro (disjuntor, quadro, fiação, sem energia…)</span>
          </Label>
        </RadioGroup>
        <p className="text-sm font-medium" role="status">{electricalSummary(value)}</p>
        <p className={hint}>{OUTLET_20A_WIRING_NOTE}</p>
      </div>
    );
  }
  return null;
}
