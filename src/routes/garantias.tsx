import { createFileRoute } from "@tanstack/react-router";
import Garantias from "@/pages/Garantias";

export const Route = createFileRoute("/garantias")({
  component: Garantias,
});
