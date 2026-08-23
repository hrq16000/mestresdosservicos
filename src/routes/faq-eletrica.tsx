import { createFileRoute } from "@tanstack/react-router";
import FAQEletrica from "@/pages/faq/FAQEletrica";

export const Route = createFileRoute("/faq-eletrica")({
  component: FAQEletrica,
});
