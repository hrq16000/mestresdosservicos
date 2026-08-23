import { createFileRoute } from "@tanstack/react-router";
import FAQMaridoAluguel from "@/pages/faq/FAQMaridoAluguel";

export const Route = createFileRoute("/faq-marido-de-aluguel")({
  component: FAQMaridoAluguel,
});
