import { createFileRoute } from "@tanstack/react-router";
import Construcao from "@/pages/Construcao";

export const Route = createFileRoute("/construcao")({
  component: Construcao,
});
