import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { REQUEST_INTENTS } from "@/lib/requestTiming";
export default function RequestIntentFields({ value, onChange, id }: { value: string; onChange: (value: string) => void; id: string }) {
  return <fieldset className="space-y-2"><legend className="text-sm font-medium">O que você precisa agora?</legend>
    <RadioGroup value={value} onValueChange={onChange} aria-label="O que você precisa agora?" className="grid gap-2 sm:grid-cols-2">
      {REQUEST_INTENTS.map((label, i) => <Label key={label} htmlFor={`${id}-${i}`} className="flex min-h-11 items-center gap-2 rounded-lg border border-border p-3 text-sm cursor-pointer"><RadioGroupItem id={`${id}-${i}`} value={label} />{label}</Label>)}
    </RadioGroup>
  </fieldset>;
}
