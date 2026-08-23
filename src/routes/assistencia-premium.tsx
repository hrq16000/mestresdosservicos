import { createFileRoute } from "@tanstack/react-router";
import AssistenciaPremium from "@/pages/AssistenciaPremium";

export const Route = createFileRoute("/assistencia-premium")({
  component: AssistenciaPremium,
});
