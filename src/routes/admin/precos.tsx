import { createFileRoute } from "@tanstack/react-router";
import PrecosPanel from "@/pages/admin/PrecosPanel";

export const Route = createFileRoute("/admin/precos")({
  component: PrecosPanel,
});
