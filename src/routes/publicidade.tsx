import { createFileRoute } from "@tanstack/react-router";
import Publicidade from "@/pages/Publicidade";

export const Route = createFileRoute("/publicidade")({
  component: Publicidade,
});
