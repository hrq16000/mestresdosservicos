import { createFileRoute } from "@tanstack/react-router";
import LeadMagnetPMOC from "@/pages/facilities/LeadMagnetPMOC";

export const Route = createFileRoute("/facilities/checklist-pmoc")({
  component: LeadMagnetPMOC,
});
