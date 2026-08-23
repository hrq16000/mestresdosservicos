import { createFileRoute } from "@tanstack/react-router";
import OsAuditPanel from "@/pages/admin/OsAuditPanel";

export const Route = createFileRoute("/admin/os-audit")({
  component: OsAuditPanel,
});
