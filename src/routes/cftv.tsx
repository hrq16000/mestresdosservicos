import { createFileRoute } from "@tanstack/react-router";
import CFTV from "@/pages/CFTV";

export const Route = createFileRoute("/cftv")({
  component: CFTV,
});
