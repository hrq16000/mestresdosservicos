import { createFileRoute } from "@tanstack/react-router";
import FAQInformatica from "@/pages/faq/FAQInformatica";

export const Route = createFileRoute("/faq-informatica")({
  component: FAQInformatica,
});
