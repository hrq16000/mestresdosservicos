import { createFileRoute } from "@tanstack/react-router";
import MeuCadastroPrestador from "@/pages/MeuCadastroPrestador";

export const Route = createFileRoute("/meu-cadastro-prestador")({
  component: MeuCadastroPrestador,
});
