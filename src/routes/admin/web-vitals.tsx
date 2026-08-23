import { createFileRoute } from "@tanstack/react-router";
import WebVitalsPanel from "@/pages/admin/WebVitalsPanel";

export const Route = createFileRoute("/admin/web-vitals")({
  component: WebVitalsPanel,
});
