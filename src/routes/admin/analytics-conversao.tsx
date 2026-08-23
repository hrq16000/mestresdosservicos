import { createFileRoute } from "@tanstack/react-router";
import AnalyticsConversaoPanel from "@/pages/admin/AnalyticsConversaoPanel";

export const Route = createFileRoute("/admin/analytics-conversao")({
  component: AnalyticsConversaoPanel,
});
