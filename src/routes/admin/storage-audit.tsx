import { createFileRoute } from "@tanstack/react-router";
import StorageAuditPanel from "@/pages/admin/StorageAuditPanel";

export const Route = createFileRoute("/admin/storage-audit")({
  component: StorageAuditPanel,
});
