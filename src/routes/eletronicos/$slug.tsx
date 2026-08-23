import { createFileRoute } from "@tanstack/react-router";
import EletronicosCategoria from "@/pages/EletronicosCategoria";

export const Route = createFileRoute("/eletronicos/$slug")({
  component: EletronicosCategoria,
});
