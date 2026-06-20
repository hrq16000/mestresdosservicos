import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Selo de garantia reutilizável.
 * Usado em páginas de serviço, /garantias e nas páginas de Facilities/B2B
 * para reforçar credibilidade e atender ao CDC (transparência de garantia).
 */
export type GarantiaAnos = 1 | 3 | 5 | 10 | 15 | 30;

interface Props {
  anos: GarantiaAnos;
  /** Curta descrição do que a garantia cobre. */
  cobertura: string;
  className?: string;
}

const TONE: Record<GarantiaAnos, string> = {
  1: "bg-secondary/15 text-primary border-secondary/40",
  3: "bg-secondary/20 text-primary border-secondary/50",
  5: "bg-primary/10 text-primary border-primary/30",
  10: "bg-primary/12 text-primary border-primary/35",
  15: "bg-primary/15 text-primary border-primary/40",
  30: "bg-primary text-primary-foreground border-primary",
};

const GarantiaBadge = ({ anos, cobertura, className }: Props) => (
  <div
    className={cn(
      "inline-flex items-start gap-3 rounded-xl border px-4 py-3 transition-shadow hover:shadow-sm",
      TONE[anos],
      className,
    )}
  >
    <ShieldCheck className="h-6 w-6 mt-0.5 flex-shrink-0" aria-hidden />
    <div className="text-left">
      <div className="font-display font-bold text-sm md:text-base leading-tight">
        Garantia de {anos} {anos === 1 ? "ano" : "anos"}
      </div>
      <div className="text-xs md:text-sm opacity-90 leading-snug">{cobertura}</div>
    </div>
  </div>
);

export default GarantiaBadge;