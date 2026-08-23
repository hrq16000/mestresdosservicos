import { createFileRoute } from "@tanstack/react-router";
import ConsertoArCondicionadoPinhais from "@/pages/equipamentos/ConsertoArCondicionadoPinhais";

export const Route = createFileRoute("/conserto-ar-condicionado-pinhais")({
  component: ConsertoArCondicionadoPinhais,
});
