import { Award, BadgeDollarSign, Repeat } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { icon: Award, text: "Atuação em informática desde 1998" },
  { icon: BadgeDollarSign, text: "Valor informado antes da execução autorizada" },
  { icon: Repeat, text: "Atendimento avulso ou recorrente conforme escopo" },
] as const;

/**
 * Faixa de autoridade das páginas empresariais: três fatos já aprovados,
 * sem prometer SLA, prioridade ou disponibilidade permanente.
 */
const BusinessTrustStrip = ({ tone = "default", className }: { tone?: "default" | "onDark"; className?: string }) => (
  <ul aria-label="Linha de autoridade" className={cn("grid gap-2 sm:grid-cols-3 text-sm", className)}>
    {ITEMS.map(({ icon: Icon, text }) => (
      <li
        key={text}
        className={cn(
          "flex items-start gap-2 rounded-lg border px-3 py-2",
          tone === "onDark"
            ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
            : "border-border bg-muted/40 text-foreground",
        )}
      >
        <Icon className="h-4 w-4 mt-0.5 shrink-0 text-secondary" aria-hidden />
        <span className="leading-snug">{text}</span>
      </li>
    ))}
  </ul>
);

export default BusinessTrustStrip;
