import { createFileRoute } from "@tanstack/react-router";
import TecnicosBairro from "@/pages/TecnicosBairro";

export const Route = createFileRoute("/tecnicos/$servicoSlug/$bairroCidadeSlug")({
  component: TecnicosBairro,
});
