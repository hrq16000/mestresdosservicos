import { createFileRoute } from "@tanstack/react-router";
import ConsertoGeladeiraCuritiba from "@/pages/equipamentos/ConsertoGeladeiraCuritiba";

export const Route = createFileRoute("/conserto-geladeira-curitiba")({
  component: ConsertoGeladeiraCuritiba,
});
