import { createFileRoute } from "@tanstack/react-router";
import CasosB2B from "@/pages/CasosB2B";

export const Route = createFileRoute("/cases-b2b")({
  component: CasosB2B,
});
