import { createFileRoute } from "@tanstack/react-router";
import ConsertoArCondicionado from "@/pages/equipamentos/ConsertoArCondicionado";

export const Route = createFileRoute("/conserto-ar-condicionado")({
  component: ConsertoArCondicionado,
});
