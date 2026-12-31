import { BAIRROS_TOP } from "@/data/bairroServicos";
import { Button } from "@/components/ui/button";
export default function NeighborhoodSuggestions({ city, value, onChange }: { city: string; value: string; onChange: (value: string) => void }) {
  const choices = BAIRROS_TOP.filter(b => b.cidade === city).slice(0, 6);
  return choices.length ? <div role="group" aria-label="Bairros da cidade" className="flex flex-wrap gap-2">{choices.map(b => <Button key={b.bairro} type="button" variant={value === b.bairro ? "secondary" : "outline"} size="sm" className="min-h-11" aria-pressed={value === b.bairro} onClick={() => onChange(b.bairro)}>{b.bairro}</Button>)}</div> : null;
}
