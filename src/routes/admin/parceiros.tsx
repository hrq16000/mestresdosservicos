import { createFileRoute } from "@tanstack/react-router";
import ParceirosPanel from "@/pages/admin/ParceirosPanel";

export const Route = createFileRoute("/admin/parceiros")({
  component: ParceirosPanel,
});
