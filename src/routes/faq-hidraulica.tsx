import { createFileRoute } from "@tanstack/react-router";
import FAQHidraulica from "@/pages/faq/FAQHidraulica";

export const Route = createFileRoute("/faq-hidraulica")({
  component: FAQHidraulica,
});
