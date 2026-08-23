import { createFileRoute } from "@tanstack/react-router";
import GoogleBusinessPanel from "@/pages/admin/GoogleBusinessPanel";

export const Route = createFileRoute("/admin/google-business")({
  component: GoogleBusinessPanel,
});
