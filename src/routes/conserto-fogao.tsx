import { createFileRoute } from "@tanstack/react-router";
import ConsertoFogao from "@/pages/equipamentos/ConsertoFogao";

export const Route = createFileRoute("/conserto-fogao")({
  component: ConsertoFogao,
});
