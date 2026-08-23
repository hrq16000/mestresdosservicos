import { createFileRoute } from "@tanstack/react-router";
import EletronicosCategoriaBairro from "@/pages/EletronicosCategoriaBairro";

export const Route = createFileRoute("/eletronicos/$slug/$bairroSlug")({
  component: EletronicosCategoriaBairro,
});
