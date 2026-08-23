import { useMemo, useState } from "react";
import { Clock, MapPin, Search } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Input } from "@/components/ui/input";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { cn } from "@/lib/utils";
import { normalizeBairro } from "@/lib/bairroMatch";
import { trackClick } from "@/lib/track";

/**
 * Mapa de cobertura de Curitiba e região por anéis de deslocamento.
 * O tempo é uma estimativa operacional média (trânsito comercial), não promessa
 * contratual — o prazo real é confirmado na triagem por WhatsApp.
 */
interface Ring {
  id: string;
  nome: string;
  eta: string;
  raio: number; // raio relativo no SVG
  bairros: string[];
}

const RINGS: Ring[] = [
  {
    id: "centro",
    nome: "Centro e pericentro",
    eta: "25 a 40 min",
    raio: 34,
    bairros: ["Centro", "Batel", "Água Verde", "Rebouças", "Bigorrilho", "Juvevê"],
  },
  {
    id: "intermediario",
    nome: "Anel intermediário",
    eta: "40 a 60 min",
    raio: 62,
    bairros: ["Portão", "Boa Vista", "Cajuru", "Santa Felicidade", "Xaxim", "Pinheirinho"],
  },
  {
    id: "bordas",
    nome: "Bordas e região metropolitana",
    eta: "60 a 90 min",
    raio: 92,
    bairros: ["CIC", "Tatuquara", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  },
];

interface Props {
  className?: string;
  title?: string;
  /** Serviço usado para qualificar o lead no CTA/tracking. */
  service?: string;
}

const ServiceAreaMapCuritiba = ({
  className,
  title = "Área de atendimento em Curitiba e tempo estimado de deslocamento",
  service,
}: Props) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  /** Bairro digitado → anel correspondente (match normalizado, sem inventar dado). */
  const match = useMemo(() => {
    const q = normalizeBairro(query);
    if (!q || q.length < 3) return null;
    for (const r of RINGS) {
      const hit = r.bairros.find((b) => {
        const n = normalizeBairro(b);
        if (!n || n.length < 3) return b.toLowerCase() === query.trim().toLowerCase();
        return n === q || n.includes(q) || q.includes(n);
      });
      if (hit) return { ring: r, bairro: hit };
    }
    return null;
  }, [query]);

  const activeRing = match?.ring ?? RINGS.find((r) => r.id === selected) ?? null;

  const handleSelect = (r: Ring) => {
    const next = selected === r.id ? null : r.id;
    setSelected(next);
    if (next) {
      trackClick({
        event: "service_area_zone_select",
        surface: "service_area_map",
        label: r.nome,
        service,
        city: "Curitiba",
        eta: r.eta,
      });
    }
  };

  return (
    <section className={cn("py-10", className)} aria-labelledby="mapa-cobertura">
      <div className="container mx-auto px-4">
        <h2 id="mapa-cobertura" className="font-display text-2xl md:text-3xl font-bold mb-2">
          {title}
        </h2>
        <p className="text-sm text-foreground/80 max-w-[70ch] mb-6">
          Estimativas médias de deslocamento a partir da base de atendimento, em horário comercial.
          O prazo exato é confirmado na triagem por WhatsApp, junto com fotos e vídeos do problema.
        </p>

        <div className="max-w-md mb-6">
          <label htmlFor="busca-bairro-cobertura" className="text-sm font-medium mb-1.5 block">
            Consulte seu bairro
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="busca-bairro-cobertura"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => {
                if (query.trim().length >= 3) {
                  trackClick({
                    event: "service_area_search",
                    surface: "service_area_map",
                    label: query.trim().slice(0, 60),
                    service,
                    city: "Curitiba",
                    neighborhood: match?.bairro,
                    matched: Boolean(match),
                  });
                }
              }}
              placeholder="Ex.: Batel, Portão, Colombo…"
              className="pl-9"
              autoComplete="off"
            />
          </div>
          <p className="text-sm mt-2 min-h-5" role="status" aria-live="polite">
            {match ? (
              <span className="text-foreground">
                <strong>{match.bairro}</strong> está em {match.ring.nome.toLowerCase()} —
                deslocamento estimado de <strong>{match.ring.eta}</strong>.
              </span>
            ) : query.trim().length >= 3 ? (
              <span className="text-foreground/75">
                Não encontramos esse bairro na lista de referência. Atendemos Curitiba inteira e
                região — confirme o prazo na triagem por WhatsApp.
              </span>
            ) : null}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,320px)_1fr] items-start">
          <div className="rounded-2xl border border-border bg-card p-4">
            <svg
              viewBox="0 0 220 220"
              role="img"
              aria-label="Mapa esquemático de anéis de cobertura em Curitiba com tempos estimados de deslocamento"
              className="w-full h-auto"
            >
              <title>Anéis de cobertura em Curitiba</title>
              {[...RINGS].reverse().map((r, i) => (
                <circle
                  key={r.nome}
                  cx="110"
                  cy="110"
                  r={r.raio}
                  className="fill-secondary"
                  fillOpacity={activeRing?.id === r.id ? 0.35 : 0.08 + i * 0.07}
                  stroke="currentColor"
                  strokeOpacity={activeRing?.id === r.id ? 0.7 : 0.25}
                  strokeDasharray="4 4"
                />
              ))}
              <circle cx="110" cy="110" r="5" className="fill-secondary" />
              {RINGS.map((r) => (
                <text
                  key={r.nome}
                  x="110"
                  y={110 - r.raio + 12}
                  textAnchor="middle"
                  className="fill-foreground"
                  fontSize="9"
                >
                  {r.eta}
                </text>
              ))}
            </svg>
          </div>

          <ul className="grid gap-3">
            {RINGS.map((r) => {
              const isActive = activeRing?.id === r.id;
              return (
                <li key={r.nome}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelect(r)}
                    className={cn(
                      "w-full text-left rounded-xl border bg-card p-4 transition-colors",
                      isActive ? "border-secondary ring-1 ring-secondary/40" : "border-border hover:border-secondary/60",
                    )}
                  >
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                        <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                        {r.nome}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        {r.eta}
                      </span>
                    </span>
                    <span className="block text-sm text-foreground/80">{r.bairros.join(" • ")}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {activeRing && (
          <div className="mt-6 rounded-xl border border-secondary/40 bg-secondary/5 p-4 flex flex-col items-start gap-3">
            <p className="text-sm text-foreground">
              Deslocamento estimado para {match?.bairro ?? activeRing.nome}:{" "}
              <strong>{activeRing.eta}</strong>. Envie fotos e um vídeo curto na triagem para
              confirmar horário e orçamento.
            </p>
            <WhatsAppCTAButton
              placement="mid"
              surface="service_area_map"
              defaultService={service}
              defaultCity="Curitiba"
              defaultNeighborhood={match?.bairro}
              label="Confirmar horário pelo WhatsApp"
              showNotice
              containerClassName="items-start"
            />
          </div>
        )}

        <p className="text-sm text-foreground/75 mt-4">
          Veja a lista completa em{" "}
          <Link to="/areas-atendidas" className="underline text-secondary">
            áreas atendidas
          </Link>{" "}
          ou consulte a{" "}
          <Link to="/bairros-atendidos" className="underline text-secondary">
            cobertura por bairro
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default ServiceAreaMapCuritiba;
