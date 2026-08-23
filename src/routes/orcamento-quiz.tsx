import { createFileRoute } from "@tanstack/react-router";
import OrcamentoQuiz from "@/pages/OrcamentoQuiz";

export const Route = createFileRoute("/orcamento-quiz")({
  component: OrcamentoQuiz,
});
