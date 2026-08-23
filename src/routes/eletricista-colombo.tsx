import { createFileRoute } from "@tanstack/react-router";
import EletricistaColombo from "@/pages/servicos/EletricistaColombo";

export const Route = createFileRoute("/eletricista-colombo")({
  component: EletricistaColombo,
});
