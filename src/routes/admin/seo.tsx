import { createFileRoute } from "@tanstack/react-router";
import SeoPanel from "@/pages/admin/SeoPanel";

export const Route = createFileRoute("/admin/seo")({
  component: SeoPanel,
});
