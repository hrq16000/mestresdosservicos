import { createFileRoute } from "@tanstack/react-router";
import ConversoesPanel from "@/pages/admin/ConversoesPanel";

export const Route = createFileRoute("/admin/conversoes")({
  component: ConversoesPanel,
});
