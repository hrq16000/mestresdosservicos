import { createFileRoute } from "@tanstack/react-router";
import SobreHidraulica from "@/pages/sobre/SobreHidraulica";

export const Route = createFileRoute("/sobre-hidraulica")({
  component: SobreHidraulica,
});
