import { createFileRoute } from "@tanstack/react-router";
import SobreAssistenciaTecnica from "@/pages/sobre/SobreAssistenciaTecnica";

export const Route = createFileRoute("/sobre-assistencia-tecnica")({
  component: SobreAssistenciaTecnica,
});
