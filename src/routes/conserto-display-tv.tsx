import { createFileRoute } from "@tanstack/react-router";
import ConsertoTelaTV from "@/pages/equipamentos/ConsertoTelaTV";

export const Route = createFileRoute("/conserto-display-tv")({
  component: ConsertoTelaTV,
});
