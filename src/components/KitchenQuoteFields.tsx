import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { estimateKitchen, kitchenSummary, type KitchenDraft } from "@/lib/kitchenQuote";
import { formatInstallationCents } from "@/lib/installationQuote";
const groups: Array<Array<[keyof KitchenDraft, string]>> = [
  [["ground", "Quantos módulos térreos?"], ["groundMaxDoors", "Máximo de portas por módulo térreo"]],
  [["aerialDoors", "Total de portas dos módulos aéreos"], ["gaps", "Quantos vãos de gaveta ou nicho?"]],
  [["telescopic", "Gavetas com corrediça telescópica"], ["rail", "Gavetas com corrediça de trilho"]],
  [["simple", "Gavetas sem corrediça telescópica"]],
];
export default function KitchenQuoteFields({ value, onChange }: { value: KitchenDraft; onChange: (x: KitchenDraft) => void }) {
  const id = useId();
  const [step, setStep] = useState(0);
  const quote = estimateKitchen(value);
  return <fieldset className="space-y-3 rounded-lg border border-border bg-card p-3">
    <legend className="px-1 text-sm font-semibold">Calcular módulos de cozinha (opcional)</legend>
    <p className="text-sm text-muted-foreground">Parte {step + 1} de {groups.length}. Informe só o que houver; deixe os demais em zero.</p>
    {(groups[step] ?? []).map(([key, label]) => <div key={key} className="space-y-1">
      <label htmlFor={`${id}-${key}`} className="text-sm font-medium">{label}</label>
      <input id={`${id}-${key}`} type="number" inputMode="numeric" min={0} max={100} step={1} value={value[key]}
        onChange={e => onChange({ ...value, [key]: Number(e.target.value) })} className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-base" />
    </div>)}
    <div className="flex flex-wrap gap-2">
      {step > 0 && <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>Anterior na cozinha</Button>}
      {step < groups.length - 1 && <Button type="button" variant="outline" onClick={() => setStep(step + 1)}>Próximos itens da cozinha</Button>}
    </div>
    <div role="status" aria-live="polite" className="rounded-md bg-primary/5 p-3 text-sm">
      {quote.status === "estimate" ? <><p className="font-semibold">Subtotal estimado de mão de obra</p><p className="text-2xl font-bold">{formatInstallationCents(quote.cents).split(",")[0]}<span className="text-sm">,{formatInstallationCents(quote.cents).split(",")[1]}</span></p>
        <ul className="mt-2 space-y-1">{quote.lines.map(l => <li key={l.label}>{l.label}: {l.quantity} × {formatInstallationCents(l.unit)}</li>)}</ul></>
        : <p>{quote.status === "empty" ? "Informe as quantidades para calcular." : "Escopo sob avaliação. A tabela térrea vale para até 2 portas por módulo; confira as quantidades."}</p>}
      <p className="mt-2 text-muted-foreground">Aéreo: R$ 250 por par de portas (par incompleto conta como um par). Vão e gaveta são adicionais separados. Valor inicial; condições confirmadas por escrito antes de contratar.</p>
    </div>
  </fieldset>;
}
export function KitchenQuoteReview({ value }: { value: KitchenDraft }) {
  const summary = kitchenSummary(value);
  return summary ? <p className="rounded-md border border-border p-3 text-sm" aria-label="Revisão da cozinha">{summary}</p> : null;
}