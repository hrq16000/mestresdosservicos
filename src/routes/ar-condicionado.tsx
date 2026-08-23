import { createFileRoute } from "@tanstack/react-router";
import ArCondicionado from "@/pages/ArCondicionado";

export const Route = createFileRoute("/ar-condicionado")({
  component: ArCondicionado,
});
