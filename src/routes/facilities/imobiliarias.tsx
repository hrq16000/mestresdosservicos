import { createFileRoute } from "@tanstack/react-router";
import FacilitiesImobiliarias from "@/pages/facilities/FacilitiesImobiliarias";

export const Route = createFileRoute("/facilities/imobiliarias")({
  component: FacilitiesImobiliarias,
});
