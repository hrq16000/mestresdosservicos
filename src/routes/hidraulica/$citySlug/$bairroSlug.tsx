import { createFileRoute } from "@tanstack/react-router";
import HidraulicaLocal from "@/pages/HidraulicaLocal";

export const Route = createFileRoute("/hidraulica/$citySlug/$bairroSlug")({
  component: HidraulicaLocal,
});
