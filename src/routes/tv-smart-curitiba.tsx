import { createFileRoute } from "@tanstack/react-router";
import ConsertoTVSmartCuritiba from "@/pages/servicos/ConsertoTVSmartCuritiba";

export const Route = createFileRoute("/tv-smart-curitiba")({
  component: ConsertoTVSmartCuritiba,
});
