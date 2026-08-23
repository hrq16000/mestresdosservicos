import { createFileRoute } from "@tanstack/react-router";
import BairrosAtendidos from "@/pages/BairrosAtendidos";

export const Route = createFileRoute("/bairros-atendidos")({
  component: BairrosAtendidos,
});
