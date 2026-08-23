import { createFileRoute } from "@tanstack/react-router";
import Tecnicos from "@/pages/Tecnicos";

export const Route = createFileRoute("/tecnicos")({
  component: Tecnicos,
});
