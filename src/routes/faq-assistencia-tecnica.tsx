import { createFileRoute } from "@tanstack/react-router";
import FAQAssistenciaTecnica from "@/pages/faq/FAQAssistenciaTecnica";

export const Route = createFileRoute("/faq-assistencia-tecnica")({
  component: FAQAssistenciaTecnica,
});
