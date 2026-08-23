import { createFileRoute } from "@tanstack/react-router";
import Eletrica from "@/pages/Eletrica";

export const Route = createFileRoute("/eletrica")({
  component: Eletrica,
});
