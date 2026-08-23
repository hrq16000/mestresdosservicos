import { createFileRoute } from "@tanstack/react-router";
import FAQCFTV from "@/pages/faq/FAQCFTV";

export const Route = createFileRoute("/faq-cftv")({
  component: FAQCFTV,
});
