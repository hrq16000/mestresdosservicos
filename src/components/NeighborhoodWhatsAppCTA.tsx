import { MapPin } from "lucide-react";
import WhatsAppCTAButton from "./WhatsAppCTAButton";

interface Props {
  service: string;
  city?: string;
  neighborhoods: string[];
  title?: string;
  subtitle?: string;
}

/**
 * Bloco de CTAs por bairro: gera um WhatsApp dedicado por bairro,
 * propagando `service` + `neighborhood` para o quiz e o tracking.
 * Otimiza conversão local e cria sinais de relevância geográfica para SEO.
 */
const NeighborhoodWhatsAppCTA = ({
  service,
  city = "Curitiba",
  neighborhoods,
  title,
  subtitle,
}: Props) => {
  return (
    <section className="py-14 bg-muted/30" aria-label={`Atendimento de ${service} por bairro`}>
      <div className="container max-w-5xl">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            {title ?? `${service} por bairro em ${city}`}
          </h2>
          <p className="text-foreground/70 text-sm md:text-base">
            {subtitle ??
              `Atendimento em até 30 minutos para emergências. Toque no seu bairro e fale com o técnico responsável pela rota.`}
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {neighborhoods.map((bairro) => (
            <li
              key={bairro}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-card p-3"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                <MapPin className="h-4 w-4 text-secondary" aria-hidden />
                {bairro}
              </span>
              <WhatsAppCTAButton
                defaultService={service}
                defaultCity={city}
                defaultNeighborhood={bairro}
                label="WhatsApp"
                size="sm"
                placement="mid"
                surface={`neighborhood_cta:${city}:${bairro}`}
              />
            </li>
          ))}
        </ul>
        <p className="text-center text-xs text-foreground/60 mt-4">
          Não viu seu bairro? Atendemos toda {city} e região metropolitana — chame no WhatsApp.
        </p>
      </div>
    </section>
  );
};

export default NeighborhoodWhatsAppCTA;