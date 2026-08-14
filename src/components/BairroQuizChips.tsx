import { useState } from "react";
import { MapPin } from "lucide-react";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";

interface Props {
  city: string;
  neighborhoods: string[];
  citySlug: string;
  surface?: string;
}

/**
 * Lista acessível (diretório em texto) de bairros atendidos, onde cada bairro
 * é um botão que abre a triagem já declarando a localidade — a mensagem do
 * WhatsApp sai pronta com "Preciso de atendimento em {bairro}, {cidade}".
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
        {neighborhoods.map((b) => (
          <li key={`${citySlug}-${b}`}>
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
        ))}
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