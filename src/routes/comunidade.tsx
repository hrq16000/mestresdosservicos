import { createFileRoute } from "@tanstack/react-router";
import Comunidade from "@/pages/Comunidade";

export const Route = createFileRoute("/comunidade")({
  component: Comunidade,
});
