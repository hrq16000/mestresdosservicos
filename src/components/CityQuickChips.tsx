import { MapPin } from "lucide-react";
import { trackWhatsApp } from "@/lib/track";

type Chip = { label: string; city: string; bairro?: string };

const CITIES: Chip[] = [
  { label: "São José dos Pinhais", city: "São José dos Pinhais" },
  { label: "Curitiba", city: "Curitiba" },
  { label: "Pinhais", city: "Pinhais" },
  { label: "Piraquara", city: "Piraquara" },
  { label: "Colombo", city: "Colombo" },
  { label: "Araucária", city: "Araucária" },
  { label: "Campo Largo", city: "Campo Largo" },
];

const BAIRROS: Chip[] = [
  { label: "Centro (Curitiba)", city: "Curitiba", bairro: "Centro" },
  { label: "Batel", city: "Curitiba", bairro: "Batel" },
  { label: "Água Verde", city: "Curitiba", bairro: "Água Verde" },
  { label: "Boqueirão", city: "Curitiba", bairro: "Boqueirão" },
  { label: "Cajuru", city: "Curitiba", bairro: "Cajuru" },
  { label: "Portão", city: "Curitiba", bairro: "Portão" },
  { label: "Santa Felicidade", city: "Curitiba", bairro: "Santa Felicidade" },
  { label: "Bacacheri", city: "Curitiba", bairro: "Bacacheri" },
  { label: "Xaxim", city: "Curitiba", bairro: "Xaxim" },
  { label: "Pinheirinho", city: "Curitiba", bairro: "Pinheirinho" },
  { label: "Afonso Pena (SJP)", city: "São José dos Pinhais", bairro: "Afonso Pena" },
  { label: "Centro (SJP)", city: "São José dos Pinhais", bairro: "Centro" },
  { label: "Centro (Pinhais)", city: "Pinhais", bairro: "Centro" },
  { label: "Weissópolis", city: "Pinhais", bairro: "Weissópolis" },
  { label: "Maracanã (Colombo)", city: "Colombo", bairro: "Maracanã" },
  { label: "Atuba (Colombo)", city: "Colombo", bairro: "Atuba" },
];

const buildHref = (c: Chip) => {
  const where = c.bairro ? `${c.bairro}, ${c.city}` : c.city;
  const msg = `Olá! Preciso de um técnico em ${where}. Atende a partir de R$ 99,99 (até 30 min)?`;
  return `https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`;
};

const Chip = ({ c, surface }: { c: Chip; surface: string }) => (
  <a
    href={buildHref(c)}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackWhatsApp({ surface, label: c.label, city: c.city, neighborhood: c.bairro })}
    className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card px-2.5 py-1.5 text-[11px] md:text-xs font-medium text-foreground hover:border-secondary/60 hover:bg-secondary/10 transition-colors whitespace-nowrap"
  >
    <MapPin className="h-3 w-3 text-primary" />
    {c.label}
  </a>
);

const CityQuickChips = () => {
  return (
    <section
      data-cta="home-city-chips"
      aria-label="Atendimento rápido por cidade e bairro"
      className="py-6 md:py-10 bg-muted/30 border-y border-border/40"
    >
      <div className="container max-w-5xl">
        <div className="text-center mb-4 md:mb-6">
          <h2 className="font-display text-lg md:text-2xl font-bold text-foreground mb-1">
            Atendimento rápido na sua região
          </h2>
          <p className="text-muted-foreground text-xs md:text-sm">
            Toque na cidade ou bairro e fale agora no WhatsApp
          </p>
        </div>

        <div className="mb-3 md:mb-4">
          <p className="text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground mb-2 font-semibold">
            Cidades
          </p>
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {CITIES.map((c) => (
              <Chip key={c.label} c={c} surface="home_city_chips" />
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground mb-2 font-semibold">
            Bairros mais buscados
          </p>
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {BAIRROS.map((c) => (
              <Chip key={c.label} c={c} surface="home_bairro_chips" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityQuickChips;
