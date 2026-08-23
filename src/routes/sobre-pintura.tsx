import { createFileRoute } from "@tanstack/react-router";
import SobrePintura from "@/pages/sobre/SobrePintura";

export const Route = createFileRoute("/sobre-pintura")({
  component: SobrePintura,
});
