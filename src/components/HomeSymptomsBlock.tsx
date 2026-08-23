import { Link } from "@/lib/router-compat";
import { ArrowRight, Stethoscope } from "lucide-react";

/** Sintomas apontando somente para rotas existentes e canônicas. */
const SYMPTOMS: { label: string; to: string }[] = [
  { label: "Computador lento ou travando", to: "/problemas/computador-lento" },
  { label: "Notebook não liga", to: "/problemas/notebook-nao-liga" },
  { label: "Equipamento aquecendo", to: "/manutencao-notebook" },
  { label: "Arquivos não aparecem", to: "/recuperacao-dados" },
  { label: "Internet ou Wi-Fi instável", to: "/rede-wifi" },
  { label: "Vírus ou programas indesejados", to: "/limpeza-virus" },
];

/**
 * Bloco "por sintoma" da home — visualmente distinto dos chips de serviço:
 * sintoma responde "o que está acontecendo", serviço responde "como atendemos".
 */
const HomeSymptomsBlock = () => (
  <section aria-labelledby="home-sintomas" className="py-8 bg-background">
    <div className="container">
      <div className="max-w-4xl mx-auto">
        <h2 id="home-sintomas" className="flex items-center gap-2 font-display text-xl md:text-2xl font-bold mb-1">
          <Stethoscope className="h-5 w-5 text-secondary" aria-hidden />
          Qual problema você está enfrentando?
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Comece pelo sintoma. Em seguida indicamos o atendimento adequado.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {SYMPTOMS.map((s) => (
            <li key={s.label}>
              <Link
                to={s.to}
                className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-foreground hover:border-secondary hover:bg-muted/60 transition-colors"
              >
                <span>{s.label}</span>
                <ArrowRight className="h-4 w-4 text-secondary shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default HomeSymptomsBlock;