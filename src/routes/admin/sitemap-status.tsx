import { createFileRoute } from "@tanstack/react-router";
import SitemapStatusPanel from "@/pages/admin/SitemapStatusPanel";

export const Route = createFileRoute("/admin/sitemap-status")({
  component: SitemapStatusPanel,
});
