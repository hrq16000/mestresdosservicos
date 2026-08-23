import { createFileRoute } from "@tanstack/react-router";
import AjudaUrgente from "@/pages/AjudaUrgente";

export const Route = createFileRoute("/ajuda-urgente")({
  component: AjudaUrgente,
});
