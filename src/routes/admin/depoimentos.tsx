import { createFileRoute } from "@tanstack/react-router";
import TestimonialsPanel from "@/pages/admin/TestimonialsPanel";

export const Route = createFileRoute("/admin/depoimentos")({
  component: TestimonialsPanel,
});
