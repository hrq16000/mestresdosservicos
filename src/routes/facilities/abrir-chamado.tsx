import { createFileRoute } from "@tanstack/react-router";
import B2BIntake from "@/pages/facilities/B2BIntake";

export const Route = createFileRoute("/facilities/abrir-chamado")({
  component: B2BIntake,
});
