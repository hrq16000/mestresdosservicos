import { createFileRoute } from "@tanstack/react-router";
import RuntimeErrorsPanel from "@/pages/admin/RuntimeErrorsPanel";

export const Route = createFileRoute("/admin/runtime-errors")({
  component: RuntimeErrorsPanel,
});
