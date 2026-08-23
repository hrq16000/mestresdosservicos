import { createFileRoute } from "@tanstack/react-router";
import DiagnosticosPanel from "@/pages/admin/DiagnosticosPanel";

export const Route = createFileRoute("/admin/diagnosticos")({
  component: DiagnosticosPanel,
});
