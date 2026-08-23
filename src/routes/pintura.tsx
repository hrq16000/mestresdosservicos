import { createFileRoute } from "@tanstack/react-router";
import Pintura from "@/pages/Pintura";

export const Route = createFileRoute("/pintura")({
  component: Pintura,
});
