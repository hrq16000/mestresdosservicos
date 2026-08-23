import { createFileRoute } from "@tanstack/react-router";
import FacilitiesAltoPadrao from "@/pages/facilities/FacilitiesAltoPadrao";

export const Route = createFileRoute("/facilities/alto-padrao")({
  component: FacilitiesAltoPadrao,
});
