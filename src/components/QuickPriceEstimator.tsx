import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { trackEstimator } from "@/lib/track";

interface Step {
  id: "servico" | "escopo" | "urgencia";
  question: string;
  hint: string;
  options: { id: string; label: string }[];
}

const STEPS: Step[] = [
  {
    id: "servico",
    question: "1. Qual serviço você precisa?",
    hint: "Escolha a área mais próxima do seu problema.",
    options: [
      { id: "eletrica", label: "Elétrica" },
      { id: "hidraulica", label: "Hidráulica" },
      { id: "marido-de-aluguel", label: "Marido de aluguel / montagem" },
      { id: "informatica", label: "Informática / eletrônicos" },
      { id: "cftv", label: "CFTV, interfone ou alarme" },
    ],
  },
  {
    id: "escopo",
    question: "2. Qual o tamanho do serviço?",
    hint: "Estimativa inicial — o valor final só é fechado após a triagem com fotos ou vídeos.",
    options: [
      { id: "rapido", label: "Ajuste rápido (até 30 min)" },
      { id: "medio", label: "Serviço de algumas horas" },
      { id: "complexo", label: "Projeto ou reparo técnico avançado" },
    ],
  },
  {
    id: "urgencia",
    question: "3. Para quando você precisa?",
    hint: "A janela de atendimento é confirmada por escrito no WhatsApp.",
    options: [
      { id: "hoje", label: "Hoje / urgente" },
      { id: "semana", label: "Nos próximos dias" },
      { id: "planejado", label: "Posso agendar com calma" },
    ],
  },
];

interface Result {
  title: string;
  price: string;
  window: string;
  detail: string;
  link: string;
}

const buildResult = (servico: string, escopo: string, urgencia: string): Result => {
  const urgencyNote =
    urgencia === "hoje"
      ? "Prioridade na agenda do dia conforme disponibilidade da equipe."
      : urgencia === "semana"
        ? "Agendamento nos próximos dias úteis, com janela confirmada por escrito."
        : "Agendamento planejado, com melhor janela e preparação de materiais.";

  if (servico === "marido-de-aluguel") return {
    title: "Fixações e pequenos serviços", price: INSTALLATION_PRICE_COPY, window: "a confirmar",
    detail: `Calcule as quantidades e o preço estimado no funil. ${urgencyNote}`, link: "/marido-de-aluguel",
  };
  if (escopo === "rapido") {
    return {
      title: "Serviço Rápido",
      price: "a partir de R$ 99,99",
      window: "até 30 minutos",
      detail: `Melhor opção para ajustes pontuais. ${urgencyNote}`,
      link: "/precos#modalidades",
    };
  }
  if (escopo === "medio") {
    return {
      title: "Serviço Estendido",
      price: "sob orçamento aprovado antes de iniciar",
      window: "acima de 30 minutos",
      detail: `Escopo, prazo e valor enviados por escrito antes do deslocamento. ${urgencyNote}`,
      link: "/tabela-de-precos",
    };
  }
  return {
    title: servico === "informatica" ? "Assistência Premium" : "Projeto técnico sob medida",
    price: "sob diagnóstico técnico",
    window: "prazo definido após triagem",
    detail: `Diagnóstico detalhado antes de qualquer execução, com aceite ou recusa registrados. ${urgencyNote}`,
    link: servico === "informatica" ? "/assistencia-premium" : "/servicos",
  };
};

/**
 * Estimativa rápida em 3 perguntas: sugere a modalidade mais adequada
 * e encaminha para o WhatsApp com o serviço já pré-selecionado.
 */
const QuickPriceEstimator = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const servico = answers.servico ?? "";
  const escopo = answers.escopo ?? "";
  const urgencia = answers.urgencia ?? "";
  const complete = Boolean(servico && escopo && urgencia);
  const result = complete ? buildResult(servico, escopo, urgencia) : null;

  const select = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setShowResult(false);
  };

  return (
    <section id="estimativa-rapida" className="scroll-mt-24">
      <Card className="border-primary/30">
        <CardContent className="p-6">
          <h2 className="font-display text-xl md:text-2xl font-bold">
            Estimativa rápida em 3 perguntas
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Referência inicial de valor e prazo. O orçamento final é confirmado por escrito
            após a triagem obrigatória com fotos ou vídeos pelo WhatsApp.
          </p>

          <div className="mt-5 space-y-5">
            {STEPS.map((step) => (
              <fieldset key={step.id}>
                <legend className="text-sm font-semibold text-foreground">{step.question}</legend>
                <p className="mt-0.5 text-xs text-muted-foreground">{step.hint}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {step.options.map((option) => {
                    const active = answers[step.id] === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => select(step.id, option.id)}
                        className={`rounded-full border px-3 py-2 text-sm transition min-h-11 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                          active
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-card text-foreground border-border hover:bg-muted"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-5">
            <Button
              type="button"
              disabled={!complete}
              onClick={() => {
                if (!complete) return;
                setShowResult(true);
                trackEstimator({
                  surface: "precos_estimativa_rapida",
                  label: `${servico}|${escopo}|${urgencia}`,
                  service: servico,
                  placement: "mid",
                });
              }}
            >
              Ver estimativa
            </Button>
            {!complete && (
              <p className="mt-2 text-xs text-muted-foreground">
                Responda as três perguntas para ver a melhor opção.
              </p>
            )}
          </div>

          {showResult && result && (
            <div className="mt-5 rounded-lg border border-border bg-muted/30 p-4" role="status">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Melhor opção para o seu caso
              </p>
              <p className="mt-1 font-display text-lg font-bold text-foreground">{result.title}</p>
              <p className="text-sm text-primary font-semibold">{result.price}</p>
              <p className="text-sm text-muted-foreground">Janela estimada: {result.window}</p>
              <p className="mt-2 text-sm text-muted-foreground">{result.detail}</p>
              <div className="mt-4 flex flex-col items-start gap-2">
                <WhatsAppCTAButton
                  placement="mid"
                  surface="precos_estimativa_rapida"
                  defaultService={servico}
                  label="Confirmar valor no WhatsApp"
                  showNotice
                />
                <a href={result.link} className="text-sm font-semibold underline underline-offset-2">
                  Ver detalhes desta modalidade
                </a>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default QuickPriceEstimator;
