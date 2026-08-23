import { createFileRoute } from "@tanstack/react-router";
import CadastroPrestador from "@/pages/CadastroPrestador";

export const Route = createFileRoute("/cadastro-prestador")({
  component: CadastroPrestador,
});
