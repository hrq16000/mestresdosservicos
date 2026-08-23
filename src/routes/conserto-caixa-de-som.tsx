import { createFileRoute } from "@tanstack/react-router";
import ConsertoCaixaDeSom from "@/pages/equipamentos/ConsertoCaixaDeSom";

export const Route = createFileRoute("/conserto-caixa-de-som")({
  component: ConsertoCaixaDeSom,
});
