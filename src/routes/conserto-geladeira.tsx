import { createFileRoute } from "@tanstack/react-router";
import ConsertoGeladeira from "@/pages/equipamentos/ConsertoGeladeira";

export const Route = createFileRoute("/conserto-geladeira")({
  component: ConsertoGeladeira,
});
