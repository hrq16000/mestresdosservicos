import { createFileRoute } from "@tanstack/react-router";
import ConsertoGeladeiraPinhais from "@/pages/equipamentos/ConsertoGeladeiraPinhais";

export const Route = createFileRoute("/conserto-geladeira-pinhais")({
  component: ConsertoGeladeiraPinhais,
});
