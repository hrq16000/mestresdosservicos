import { createFileRoute } from "@tanstack/react-router";
import Hidraulica from "@/pages/Hidraulica";

export const Route = createFileRoute("/hidraulica")({
  component: Hidraulica,
});
