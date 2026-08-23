import { createFileRoute } from "@tanstack/react-router";
import CentroColomboB from "@/pages/bairros/CentroColombo";

export const Route = createFileRoute("/bairro/centro-colombo")({
  component: CentroColomboB,
});
