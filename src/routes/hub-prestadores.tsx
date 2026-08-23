import { createFileRoute } from "@tanstack/react-router";
import HubPrestadores from "@/pages/HubPrestadores";

export const Route = createFileRoute("/hub-prestadores")({
  component: HubPrestadores,
});
