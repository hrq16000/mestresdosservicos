import { createFileRoute } from "@tanstack/react-router";
import Garantia15Anos from "@/pages/facilities/Garantia15Anos";

export const Route = createFileRoute("/facilities/garantia-15-anos")({
  component: Garantia15Anos,
});
