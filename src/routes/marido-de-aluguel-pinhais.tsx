import { createFileRoute } from "@tanstack/react-router";
import MaridoAluguelPinhais from "@/pages/servicos/MaridoAluguelPinhais";

export const Route = createFileRoute("/marido-de-aluguel-pinhais")({
  component: MaridoAluguelPinhais,
});
