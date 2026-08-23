import { createFileRoute } from "@tanstack/react-router";
import TecnicosCategoria from "@/pages/TecnicosCategoria";

export const Route = createFileRoute("/tecnicos/$slug")({
  component: TecnicosCategoria,
});
