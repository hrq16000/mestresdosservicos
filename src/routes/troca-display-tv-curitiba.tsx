import { createFileRoute } from "@tanstack/react-router";
import TrocaTelaTVCuritiba from "@/pages/servicos/TrocaTelaTVCuritiba";

export const Route = createFileRoute("/troca-display-tv-curitiba")({
  component: TrocaTelaTVCuritiba,
});
