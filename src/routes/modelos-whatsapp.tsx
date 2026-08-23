import { createFileRoute } from "@tanstack/react-router";
import ModelosWhatsApp from "@/pages/ModelosWhatsApp";

export const Route = createFileRoute("/modelos-whatsapp")({
  component: ModelosWhatsApp,
});
