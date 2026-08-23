import { createFileRoute } from "@tanstack/react-router";
import ConsertoAmplificador from "@/pages/equipamentos/ConsertoAmplificador";

export const Route = createFileRoute("/conserto-amplificador")({
  component: ConsertoAmplificador,
});
