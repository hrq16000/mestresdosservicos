import { createFileRoute } from "@tanstack/react-router";
import ConsertoTVCuritiba from "@/pages/equipamentos/ConsertoTVCuritiba";

export const Route = createFileRoute("/conserto-tv-curitiba")({
  component: ConsertoTVCuritiba,
});
