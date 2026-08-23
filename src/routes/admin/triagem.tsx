import { createFileRoute } from "@tanstack/react-router";
import TriagemPanel from "@/pages/admin/TriagemPanel";

export const Route = createFileRoute("/admin/triagem")({
  component: TriagemPanel,
});
