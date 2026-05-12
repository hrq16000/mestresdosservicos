import { useEffect, useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import { getUserLocation } from "@/lib/userLocation";
import { cn } from "@/lib/utils";

interface EmergencyBannerProps {
  /** Serviço base (ex: "Conserto de Geladeira") */
  service: string;
  /** Cidade da página (override do GPS/IP) */
  city: string;
  /** Marca opcional (ex: "Brastemp") — entra no copy e na mensagem do WhatsApp */
  brand?: string;
  /** Texto de pico (default: "Atendimento de emergência hoje") */
  headline?: string;
  className?: string;
}

/**
 * Banner dinâmico de emergência exibido em páginas de serviço+cidade(+marca).
 *
 * - Usa GPS/IP (cache em userLocation) para preencher o bairro automaticamente.
 * - Pré-popula o quiz com mensagem de urgência: serviço + marca + bairro + cidade.
 * - Visual de alerta (cor/animação) sem ser invasivo: desktop -> sticky topo da página,
 *   mobile -> cartão acima do hero. CDC-compliant: NÃO promete prazo se não puder cumprir.
 */
const EmergencyBanner = ({
  service,
  city,
  brand,
  headline = "Atendimento de emergência hoje",
  className,
}: EmergencyBannerProps) => {
  const [neighborhood, setNeighborhood] = useState<string | undefined>();

  useEffect(() => {
    const loc = getUserLocation();
    if (loc?.neighborhood) setNeighborhood(loc.neighborhood);
  }, []);

  // Mensagem pré-formatada para o quiz (e para fallback no histórico de tracking).
  const where = neighborhood ? `${neighborhood}, ${city}` : city;
  const brandPart = brand ? ` ${brand}` : "";
  const urgencyService = `URGENTE — ${service}${brandPart}`;

  return (
    <div
      role="alert"
      className={cn(
        "relative overflow-hidden border border-destructive/30 bg-destructive/5",
        "rounded-xl px-4 py-3 md:px-5 md:py-4 shadow-sm",
        "flex flex-col md:flex-row md:items-center gap-3",
        className
      )}
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <span className="relative flex h-9 w-9 items-center justify-center shrink-0">
          <span className="absolute inline-flex h-full w-full rounded-full bg-destructive/30 animate-ping opacity-60" />
          <span className="relative inline-flex rounded-full h-9 w-9 bg-destructive text-destructive-foreground items-center justify-center">
            <AlertTriangle className="h-5 w-5" />
          </span>
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-sm md:text-base text-foreground leading-tight">
            {headline} em <span className="text-destructive">{where}</span>
            {brand && <> · <span className="font-bold">{brand}</span></>}
          </p>
          <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            Resposta no WhatsApp em minutos · A partir de R$ 99,99 · Sujeito à disponibilidade
          </p>
        </div>
      </div>
      <div className="md:flex-shrink-0">
        <WhatsAppCTAButton
          defaultService={urgencyService}
          defaultCity={city}
          defaultNeighborhood={neighborhood}
          label={brand ? `Emergência ${brand}` : "Chamar emergência"}
          variant="destructive"
          size="default"
          showNotice={false}
          fullWidth
        />
      </div>
    </div>
  );
};

export default EmergencyBanner;
