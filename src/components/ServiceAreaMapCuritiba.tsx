import { Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Mapa de cobertura de Curitiba e região por anéis de deslocamento.
 * O tempo é uma estimativa operacional média (trânsito comercial), não promessa
 * contratual — o prazo real é confirmado na triagem por WhatsApp.
 */
interface Ring {
  nome: string;
  eta: string;
  raio: number; // raio relativo no SVG
  bairros: string[];
}

const RINGS: Ring[] = [
  {
    nome: "Centro e pericentro",
    eta: "25 a 40 min",
    raio: 34,
    bairros: ["Centro", "Batel", "Água Verde", "Rebouças", "Bigorrilho", "Juvevê"],
  },
  {
    nome: "Anel intermediário",
    eta: "40 a 60 min",
    raio: 62,
    bairros: ["Portão", "Boa Vista", "Cajuru", "Santa Felicidade", "Xaxim", "Pinheirinho"],
  },
  {
    nome: "Bordas e região metropolitana",
    eta: "60 a 90 min",
    raio: 92,
    bairros: ["CIC", "Tatuquara", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  },
];

interface Props {
  className?: string;
  title?: string;
}

const ServiceAreaMapCuritiba = ({
  className,
  title = "Área de atendimento em Curitiba e tempo estimado de deslocamento",
}: Props) => {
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
                  fillOpacity={0.08 + i * 0.07}
                  stroke="currentColor"
                  strokeOpacity={0.25}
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
            {RINGS.map((r) => (
              <li key={r.nome} className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                    {r.nome}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {r.eta}
                  </span>
                </div>
                <p className="text-sm text-foreground/80">{r.bairros.join(" • ")}</p>
              </li>
            ))}
          </ul>
        </div>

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
