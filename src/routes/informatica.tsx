import { createFileRoute } from "@tanstack/react-router";
import Informatica from "@/pages/Informatica";

export const Route = createFileRoute("/informatica")({
  component: Informatica,
});
