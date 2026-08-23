import { createFileRoute } from "@tanstack/react-router";
import LeadsB2BPanel from "@/pages/admin/LeadsB2BPanel";

export const Route = createFileRoute("/admin/leads-b2b")({
  component: LeadsB2BPanel,
});
