import { createFileRoute } from "@tanstack/react-router";
import OrcamentoQuiz from "@/pages/OrcamentoQuiz";

export const Route = createFileRoute("/orcamento-quiz")({
  head: () => ({ meta: [
    { title: "Calcular valor estimado | Mestre dos Serviços — Curitiba e região" },
    { name: "description", content: "Calcule o valor estimado do serviço e confira os mínimos aplicáveis. Condições e valor final confirmados antes da contratação." },
    { property: "og:title", content: "Calcular valor estimado — Mestre dos Serviços" },
    { property: "og:description", content: "Estimativas de serviços em Curitiba e região, com condições confirmadas antes de contratar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: OrcamentoQuiz,
});
