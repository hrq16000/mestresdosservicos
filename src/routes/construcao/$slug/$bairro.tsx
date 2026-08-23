import { createFileRoute } from "@tanstack/react-router";
import ConstrucaoCategoriaBairro from "@/pages/ConstrucaoCategoriaBairro";

export const Route = createFileRoute("/construcao/$slug/$bairro")({
  component: ConstrucaoCategoriaBairro,
});
