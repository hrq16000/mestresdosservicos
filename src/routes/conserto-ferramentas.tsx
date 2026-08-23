import { createFileRoute } from "@tanstack/react-router";
import ConsertoFerramentas from "@/pages/equipamentos/ConsertoFerramentas";

export const Route = createFileRoute("/conserto-ferramentas")({
  component: ConsertoFerramentas,
});
