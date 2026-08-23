import { createFileRoute } from "@tanstack/react-router";
import Facilities from "@/pages/facilities/Facilities";

export const Route = createFileRoute("/facilities")({
  component: Facilities,
});
