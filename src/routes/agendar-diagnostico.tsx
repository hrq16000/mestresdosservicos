import { createFileRoute } from "@tanstack/react-router";
import AgendarDiagnostico from "@/pages/AgendarDiagnostico";

export const Route = createFileRoute("/agendar-diagnostico")({
  component: AgendarDiagnostico,
});
