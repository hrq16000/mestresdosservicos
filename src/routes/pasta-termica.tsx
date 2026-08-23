import { createFileRoute } from "@tanstack/react-router";
import PastaTermica from "@/pages/PastaTermica";

export const Route = createFileRoute("/pasta-termica")({
  component: PastaTermica,
});
