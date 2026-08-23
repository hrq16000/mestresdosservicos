import { createFileRoute } from "@tanstack/react-router";
import FacilitiesCondominios from "@/pages/facilities/FacilitiesCondominios";

export const Route = createFileRoute("/facilities/condominios")({
  component: FacilitiesCondominios,
});
