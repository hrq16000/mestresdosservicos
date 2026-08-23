import { createFileRoute } from "@tanstack/react-router";
import TrocaTelaTVCuritiba from "@/pages/servicos/TrocaTelaTVCuritiba";

export const Route = createFileRoute("/troca-tela-tv-curitiba")({
  component: TrocaTelaTVCuritiba,
});
