import { Info } from "lucide-react";
import { PRICE_DISCLAIMER, PRICE_DISCLAIMER_SHORT } from "@/config/servicePriceCatalog";

interface Props {
  /** `short` para cards/CTAs, `full` para tabelas e páginas de preço. */
  variant?: "short" | "full";
  className?: string;
}

/**
 * Aviso padronizado de "valor inicial". Toda exibição de preço no site deve
 * vir acompanhada deste texto para deixar explícito que o valor final varia
 * conforme complexidade, deslocamento e materiais.
 */
export const PriceDisclaimer = ({ variant = "full", className = "" }: Props) => (
  <p
    className={`flex items-start gap-2 text-xs text-muted-foreground ${className}`}
    data-testid="price-disclaimer"
  >
    <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
    <span>{variant === "short" ? PRICE_DISCLAIMER_SHORT : PRICE_DISCLAIMER}</span>
  </p>
);

export default PriceDisclaimer;
