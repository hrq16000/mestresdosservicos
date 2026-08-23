import { createFileRoute } from "@tanstack/react-router";
import SeoStatusPanel from "@/pages/admin/SeoStatusPanel";

export const Route = createFileRoute("/admin/seo-status")({
  component: SeoStatusPanel,
});
