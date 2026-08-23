import { createFileRoute } from "@tanstack/react-router";
import CapitalPage from "@/pages/CapitalPage";

export const Route = createFileRoute("/capital/$slug")({
  component: CapitalPage,
});
