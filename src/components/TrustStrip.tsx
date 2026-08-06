import { ShieldCheck, BadgeDollarSign, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TrustStripProps {
  /** Tom visual: claro (sobre fundo escuro) ou padrão. */
  tone?: "default" | "onDark";
  className?: string;
}

const ITEMS = [
  { icon: Award, text: "Atuação em informática desde 1998" },
  { icon: BadgeDollarSign, text: "Valor informado antes da execução" },
  { icon: ShieldCheck, text: "Garantia conforme o serviço realizado" },
] as const;

/**
 * Faixa compacta com no máximo três provas de confiança já aprovadas.
 * Não cria claims novos — apenas reapresenta fatos existentes.
 */
const TrustStrip = ({ tone = "default", className }: TrustStripProps) => (
  <ul
    aria-label="Provas de confiança"
    className={cn(
      "grid gap-2 sm:grid-cols-3 text-sm",
      className,
    )}
  >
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

export default TrustStrip;