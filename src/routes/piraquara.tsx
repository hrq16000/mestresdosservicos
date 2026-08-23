import { createFileRoute } from "@tanstack/react-router";
import Piraquara from "@/pages/Piraquara";

export const Route = createFileRoute("/piraquara")({
  component: Piraquara,
});
