import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { benchSummary, tvMountSummary, type QuizExtras } from "./QuizPricingExtras";
export type EquipmentContext = { type: string; size: string; weight: string; age: string; insuredValue: string };
export const newEquipmentContext = (): EquipmentContext => ({ type: "", size: "", weight: "", age: "", insuredValue: "" });
export function equipmentContextSummary(x: EquipmentContext) {
  return [x.type && `Tipo: ${x.type}`, x.size && `Tamanho: ${x.size}`, x.weight && `Peso aproximado: ${x.weight}`, x.age && `Tempo com o equipamento: ${x.age}`, x.insuredValue && `Valor estimado como seguro: R$ ${x.insuredValue}`].filter(Boolean).join("; ");
}
export default function EquipmentClassificationFields({ stage, value, onChange, extras, onExtrasChange }: { stage: number; value: EquipmentContext; onChange: (x: EquipmentContext) => void; extras: QuizExtras; onExtrasChange: (x: QuizExtras) => void }) {
  const fields: Array<[keyof EquipmentContext, string]> = stage === 0 ? [["type", "Qual é o tipo do equipamento?"], ["size", extras.tvMount ? "Qual é o tamanho da TV, em polegadas?" : "Qual é o tamanho do equipamento?"]] : stage === 1 ? [["weight", "Qual é o peso aproximado?"], ["age", "Há quanto tempo você tem o equipamento?"]] : [["insuredValue", "Imagina que seu equipamento vale quanto — como se fosse um seguro?"]];
  return <section className="space-y-3" aria-label="Classificação do equipamento">
    <p className="text-sm font-medium">Sobre o equipamento — {stage + 1}/4</p>
    <p className="text-sm text-muted-foreground">Responda aproximadamente; se não souber, informe isso. Nada é contratado nesta etapa.</p>
    {stage < 3 ? <>{fields.map(([key, text]) => <div key={key} className="space-y-1"><Label htmlFor={`equipment-${key}`}>{text}</Label><Input id={`equipment-${key}`} className="min-h-11 text-base" value={value[key]} maxLength={100} onChange={e => {
      const next = { ...value, [key]: e.target.value }; onChange(next);
      if (key === "size" && extras.tvMount) onExtrasChange({ ...extras, tvInches: e.target.value.replace(/\D/g, "") });
      if (key === "insuredValue" && extras.tvMount) onExtrasChange({ ...extras, tvValue: e.target.value });
      if (key === "type") onExtrasChange({ ...extras, equipAlwaysFull: /\btv\b|televis|monitor|\bpc\b|computador|notebook|tablet|som|macbook|gpu|placa de v[ií]deo/i.test(e.target.value) });
    }} /></div>)}
    {stage === 2 && !extras.tvMount && <div className="space-y-1"><Label htmlFor="equipment-new-value">Quanto custa um novo equivalente? (R$)</Label><Input id="equipment-new-value" inputMode="decimal" className="min-h-11 text-base" value={extras.equipValue} maxLength={12} onChange={e => onExtrasChange({ ...extras, equipValue: e.target.value })} /><p className="text-xs text-muted-foreground">O valor de novo classifica o diagnóstico. Seguro e idade são contexto; idade ajuda a avaliação e a regra de 1/3, sem depreciação ou preço de reparo automáticos.</p></div>}</> : <>
      {!extras.tvMount && ([ ["equipOpened", "O equipamento já foi aberto"], ["equipAttempted", "Já houve tentativa de reparo"] ] as const).map(([key, label]) => <Label key={key} className="flex min-h-11 items-center gap-3" htmlFor={`equipment-${key}`}><Checkbox id={`equipment-${key}`} checked={extras[key]} onCheckedChange={v => onExtrasChange({ ...extras, [key]: v === true })} />{label}</Label>)}
      <p className="break-words text-sm">{equipmentContextSummary(value)}</p><p role="status" className="rounded-md border border-border p-3 text-sm">{extras.tvMount ? tvMountSummary(extras) : benchSummary(extras)}</p>
    </>}
  </section>;
}