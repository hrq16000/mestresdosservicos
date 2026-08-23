import { createFileRoute } from "@tanstack/react-router";
import ConsertoRadio from "@/pages/equipamentos/ConsertoRadio";

export const Route = createFileRoute("/conserto-radio")({
  component: ConsertoRadio,
});
