import { createFileRoute } from "@tanstack/react-router";
import TrocaTelaTVCidade from "@/pages/servicos/TrocaTelaTVCidade";

export const Route = createFileRoute("/troca-tela-tv-pinhais")({
  component: TrocaTelaTVCidade,
});
