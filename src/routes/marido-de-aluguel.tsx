import { createFileRoute } from "@tanstack/react-router";
import MaridoDeAluguel from "@/pages/MaridoDeAluguel";

export const Route = createFileRoute("/marido-de-aluguel")({
  component: MaridoDeAluguel,
});
