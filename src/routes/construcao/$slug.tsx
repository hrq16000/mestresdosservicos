import { createFileRoute } from "@tanstack/react-router";
import ConstrucaoCategoria from "@/pages/ConstrucaoCategoria";

export const Route = createFileRoute("/construcao/$slug")({
  component: ConstrucaoCategoria,
});
