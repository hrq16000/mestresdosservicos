import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { MapPin, MessageCircle } from "lucide-react";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";
import { bairroInternalPath, slugifyBairro } from "@/data/areaLinks";

interface Props {
  city: string;
  neighborhoods: string[];
  citySlug: string;
  surface?: string;
}

/**
 * Diretório acessível de bairros atendidos.
 *
 * - Quando existe página indexável do bairro, o nome é um <a> real (via Link),
 *   permitindo o rastreamento pelo Googlebot; ao lado fica um botão de triagem.
 * - Quando não existe página, o bairro permanece apenas como botão de triagem
 *   (sem link quebrado e sem URL fora do sitemap).
 */
const BairroQuizChips = ({ city, neighborhoods, citySlug, surface = "areas_atendidas_bairro" }: Props) => {
  const [open, setOpen] = useState(false);
  const [bairro, setBairro] = useState<string>("");

  const abrir = (b: string) => {
    setBairro(b);
    trackWhatsApp({ surface, label: `${b} — ${city}`, city, neighborhood: b, placement: "mid" });
    trackQuizOpen({ surface, label: `${b} — ${city}`, city, neighborhood: b, placement: "mid" });
    setOpen(true);
  };

  return (
    <>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Bairros atendidos em ${city}`}>
        {neighborhoods.map((b) => {
          const href = bairroInternalPath(citySlug, b);
          const key = `${citySlug}-${slugifyBairro(b)}`;
          if (!href) {
            return (
              <li key={key}>
                <button
                  type="button"
                  data-testid="bairro-quiz-chip"
                  onClick={() => abrir(b)}
                  aria-label={`Pedir atendimento em ${b}, ${city} pelo WhatsApp`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-card-foreground transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                  {b}
                </button>
              </li>
            );
          }
          return (
            <li key={key} className="inline-flex overflow-hidden rounded-full border border-border bg-card">
              <Link
                to={href}
                data-testid="bairro-page-link"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-card-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                {b}
              </Link>
              <button
                type="button"
                data-testid="bairro-quiz-chip"
                onClick={() => abrir(b)}
                aria-label={`Pedir atendimento em ${b}, ${city} pelo WhatsApp`}
                className="inline-flex items-center border-l border-border px-2 text-xs text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span className="sr-only">Pedir atendimento em {b}, {city} pelo WhatsApp</span>
              </button>
            </li>
          );
        })}
      </ul>
      <WhatsAppQuizDialog
        open={open}
        onOpenChange={setOpen}
        defaultCity={city}
        defaultNeighborhood={bairro}
      />
    </>
  );
};

export default BairroQuizChips;