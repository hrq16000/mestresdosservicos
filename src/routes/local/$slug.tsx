import { createFileRoute } from "@tanstack/react-router";
import BairroServicoPage from "@/components/BairroServicoPage";

export const Route = createFileRoute("/local/$slug")({
  component: BairroServicoPage,
});
