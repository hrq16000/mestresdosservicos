import { createFileRoute } from "@tanstack/react-router";
import FAQPintura from "@/pages/faq/FAQPintura";

export const Route = createFileRoute("/faq-pintura")({
  component: FAQPintura,
});
