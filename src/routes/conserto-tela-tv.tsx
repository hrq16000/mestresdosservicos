import { createFileRoute } from "@tanstack/react-router";
import ConsertoTelaTV from "@/pages/equipamentos/ConsertoTelaTV";

export const Route = createFileRoute("/conserto-tela-tv")({
  component: ConsertoTelaTV,
});
