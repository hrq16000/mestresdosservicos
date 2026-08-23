import { createFileRoute } from "@tanstack/react-router";
import OrganizacaoTiEscritorios from "@/pages/guias/OrganizacaoTiEscritorios";

export const Route = createFileRoute("/guias/organizacao-de-ti-para-pequenos-escritorios")({
  component: OrganizacaoTiEscritorios,
});
