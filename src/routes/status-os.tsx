import { createFileRoute } from "@tanstack/react-router";
import StatusOS from "@/pages/StatusOS";

export const Route = createFileRoute("/status-os")({
  component: StatusOS,
});
