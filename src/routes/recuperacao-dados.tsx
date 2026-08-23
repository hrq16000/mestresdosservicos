import { createFileRoute } from "@tanstack/react-router";
import RecuperacaoDados from "@/pages/servicos/RecuperacaoDados";

export const Route = createFileRoute("/recuperacao-dados")({
  component: RecuperacaoDados,
});
