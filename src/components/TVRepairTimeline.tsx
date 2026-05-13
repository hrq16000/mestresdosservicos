import { Clock, AlertCircle, Wrench, Truck, ClipboardCheck } from "lucide-react";

type Step = {
  icon: typeof Clock;
  label: string;
  range: string;
  factors: string[];
};

const STEPS: Step[] = [
  {
    icon: Truck,
    label: "Coleta / visita técnica",
    range: "1 a 3 dias úteis",
    factors: [
      "Distância (Curitiba e RM x interior)",
      "Janela escolhida (manhã, tarde, fim de semana)",
      "Disponibilidade do prestador parceiro",
    ],
  },
  {
    icon: ClipboardCheck,
    label: "Diagnóstico técnico",
    range: "1 a 5 dias úteis",
    factors: [
      "Tipo de falha (placa, T-CON, backlight, painel)",
      "Necessidade de testes adicionais",
      "Acesso a manuais/diagrama do modelo",
    ],
  },
  {
    icon: Wrench,
    label: "Reparo / troca de peças",
    range: "5 a 45 dias úteis",
    factors: [
      "Disponibilidade da peça (estoque local x importada)",
      "Modelo da TV (linhas Samsung, LG, Sony, TCL/Roku, AOC, Philco etc.)",
      "Aprovação do orçamento pelo cliente",
      "Garantia do fabricante (se aplicável)",
    ],
  },
  {
    icon: ClipboardCheck,
    label: "Testes finais e burn-in",
    range: "1 a 3 dias úteis",
    factors: [
      "Estabilização do painel após reparo",
      "Verificação de imagem, som e portas (HDMI/USB)",
    ],
  },
  {
    icon: Truck,
    label: "Entrega ou retirada",
    range: "1 a 4 dias úteis",
    factors: [
      "Cidade e bairro de entrega",
      "Embalagem segura para transporte",
    ],
  },
];

const TVRepairTimeline = () => {
  return (
    <section
      id="prazos-tv"
      className="py-12 md:py-16 bg-background scroll-mt-20"
      aria-labelledby="prazos-tv-title"
    >
      <div className="container max-w-4xl">
        <header className="text-center mb-6 md:mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary px-3 py-1 text-xs font-semibold mb-3">
            <Clock className="h-3.5 w-3.5" />
            Prazo total: 15 a 60 dias úteis
          </span>
          <h2
            id="prazos-tv-title"
            className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2"
          >
            Quanto tempo leva o conserto da TV?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Veja a duração típica de cada etapa e o que pode alterar o prazo.
          </p>
        </header>

        {/* Tabela em desktop */}
        <div className="hidden md:block overflow-x-auto rounded-xl border border-border/60 bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Etapa</th>
                <th className="text-left px-4 py-3 font-semibold w-44">Prazo típico</th>
                <th className="text-left px-4 py-3 font-semibold">O que pode alterar</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map(({ icon: Icon, label, range, factors }) => (
                <tr key={label} className="border-t border-border/60 align-top">
                  <td className="px-4 py-3 font-semibold text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary shrink-0" />
                      {label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground/90 tabular-nums">{range}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <ul className="list-disc pl-4 space-y-0.5">
                      {factors.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards em mobile */}
        <div className="md:hidden space-y-3">
          {STEPS.map(({ icon: Icon, label, range, factors }) => (
            <article
              key={label}
              className="rounded-xl border border-border/60 bg-card p-4"
            >
              <header className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-sm text-foreground inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary shrink-0" />
                  {label}
                </h3>
                <span className="text-[11px] font-semibold rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-2 py-0.5 whitespace-nowrap">
                  {range}
                </span>
              </header>
              <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-0.5">
                {factors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-muted-foreground text-center inline-flex items-start gap-1.5 justify-center">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-secondary" />
          <span>
            Prazos estimados em dias <strong>úteis</strong>. Reparos com peça importada
            ou painel descontinuado podem ultrapassar 60 dias — você é avisado antes
            de qualquer cobrança extra.
          </span>
        </p>
      </div>
    </section>
  );
};

export default TVRepairTimeline;
