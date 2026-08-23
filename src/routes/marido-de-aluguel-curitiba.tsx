import { createFileRoute } from "@tanstack/react-router";
import MaridoAluguelCuritiba from "@/pages/servicos/MaridoAluguelCuritiba";

export const Route = createFileRoute("/marido-de-aluguel-curitiba")({
  component: MaridoAluguelCuritiba,
});
