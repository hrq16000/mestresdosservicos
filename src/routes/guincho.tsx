import { createFileRoute } from "@tanstack/react-router";
import Guincho from "@/pages/Guincho";

export const Route = createFileRoute("/guincho")({
  component: Guincho,
});
