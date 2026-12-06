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
  // Curitiba — bairros mais buscados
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
  { label: "CIC", city: "Curitiba", bairro: "Cidade Industrial" },
  { label: "Sítio Cercado", city: "Curitiba", bairro: "Sítio Cercado" },
  { label: "Boa Vista", city: "Curitiba", bairro: "Boa Vista" },
  { label: "Bigorrilho", city: "Curitiba", bairro: "Bigorrilho" },
  { label: "Cabral", city: "Curitiba", bairro: "Cabral" },
  { label: "Mercês", city: "Curitiba", bairro: "Mercês" },
  { label: "Capão Raso", city: "Curitiba", bairro: "Capão Raso" },
  { label: "Novo Mundo", city: "Curitiba", bairro: "Novo Mundo" },
  { label: "Tatuquara", city: "Curitiba", bairro: "Tatuquara" },
  { label: "Uberaba", city: "Curitiba", bairro: "Uberaba" },
  // São José dos Pinhais
  { label: "Centro (SJP)", city: "São José dos Pinhais", bairro: "Centro" },
  { label: "Afonso Pena (SJP)", city: "São José dos Pinhais", bairro: "Afonso Pena" },
  { label: "Cidade Jardim (SJP)", city: "São José dos Pinhais", bairro: "Cidade Jardim" },
  { label: "Boqueirão (SJP)", city: "São José dos Pinhais", bairro: "Boqueirão" },
  { label: "Cruzeiro (SJP)", city: "São José dos Pinhais", bairro: "Cruzeiro" },
  { label: "Guatupê", city: "São José dos Pinhais", bairro: "Guatupê" },
  { label: "Pedro Moro (SJP)", city: "São José dos Pinhais", bairro: "Pedro Moro" },
  { label: "Aristocrata (SJP)", city: "São José dos Pinhais", bairro: "Aristocrata" },
  { label: "IPÊ (SJP)", city: "São José dos Pinhais", bairro: "IPÊ" },
  // Pinhais
  { label: "Centro (Pinhais)", city: "Pinhais", bairro: "Centro" },
  { label: "Weissópolis", city: "Pinhais", bairro: "Weissópolis" },
  { label: "Vargem Grande (Pinhais)", city: "Pinhais", bairro: "Vargem Grande" },
  { label: "Emiliano Perneta", city: "Pinhais", bairro: "Emiliano Perneta" },
  { label: "Maria Antonieta", city: "Pinhais", bairro: "Maria Antonieta" },
  { label: "Estância Pinhais", city: "Pinhais", bairro: "Estância Pinhais" },
  { label: "Vila Tarumã", city: "Pinhais", bairro: "Vila Tarumã" },
  // Piraquara
  { label: "Centro (Piraquara)", city: "Piraquara", bairro: "Centro" },
  { label: "Vila Macedo", city: "Piraquara", bairro: "Vila Macedo" },
  { label: "Guarituba", city: "Piraquara", bairro: "Guarituba" },
  { label: "Planta Deodoro", city: "Piraquara", bairro: "Planta Deodoro" },
  { label: "São Cristóvão (Piraquara)", city: "Piraquara", bairro: "São Cristóvão" },
  // Colombo
  { label: "Maracanã (Colombo)", city: "Colombo", bairro: "Maracanã" },
  { label: "Atuba (Colombo)", city: "Colombo", bairro: "Atuba" },
];

const buildHref = (c: Chip) => {
  const where = c.bairro ? `${c.bairro}, ${c.city}` : c.city;
  const msg = `Olá! Preciso de um técnico em ${where}. Atende a partir de R$ 99,99 (até 30 min)?`;
  return `https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`;
};

// Fallback para uso isolado: a captura global impede propagação no portal.
// O listener genérico ignora este CTA e o interceptor registra o contexto.
const Chip = ({ c, surface }: { c: Chip; surface: string }) => (
  <a
    href={buildHref(c)}
    target="_blank"
    rel="noopener noreferrer"
    data-cta-tracked="true"
    onClick={() => trackWhatsApp({ surface, label: c.label, city: c.city, neighborhood: c.bairro })}
    data-cta-surface={surface}
    data-cta-city={c.city}
    data-cta-neighborhood={c.bairro}
    className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card px-2.5 py-1.5 text-[11px] md:text-xs font-medium text-foreground hover:border-secondary/60 hover:bg-secondary/10 transition-colors whitespace-nowrap"
  >
    <MapPin className="h-3 w-3 text-primary" />
    {c.label}
  </a>
);

const CityQuickChips = () => {
  return (
    <section
      id="cidades"
      data-cta="home-city-chips"
      aria-label="Atendimento rápido por cidade e bairro"
      className="py-6 md:py-10 bg-muted/30 border-y border-border/40"
    >
      <div className="container max-w-5xl">
        <details
          className="group"
          aria-label="Lista completa de cidades e bairros atendidos"
        >
          <summary
            className="list-none cursor-pointer select-none text-center py-2 rounded-lg hover:bg-muted/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors [&::-webkit-details-marker]:hidden"
            aria-controls="cidades-bairros-content"
          >
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-foreground/80">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Ver todas as áreas atendidas (Curitiba e região)
              <span aria-hidden="true" className="text-muted-foreground font-normal group-open:hidden">▾</span>
              <span aria-hidden="true" className="text-muted-foreground font-normal hidden group-open:inline">▴</span>
              <span className="sr-only group-open:hidden">expandir</span>
              <span className="sr-only hidden group-open:inline">recolher</span>
            </span>
          </summary>

          <div id="cidades-bairros-content" className="pt-4 md:pt-5">
            <div id="cidade-list" className="mb-3 md:mb-4 scroll-mt-20">
              <p className="text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground mb-2 font-semibold">
                Cidades
              </p>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {CITIES.map((c) => (
                  <span
                    key={c.label}
                    id={`cidade-${c.city
                      .toLowerCase()
                      .normalize("NFD")
                      .replace(/[\u0300-\u036f]/g, "")
                      .replace(/\s+/g, "-")}`}
                    className="scroll-mt-20"
                  >
                    <Chip c={c} surface="home_city_chips" />
                  </span>
                ))}
              </div>
            </div>

            <div id="bairros" className="scroll-mt-20">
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
        </details>
      </div>
    </section>
  );
};

export default CityQuickChips;
