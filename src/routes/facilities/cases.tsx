import { createFileRoute } from "@tanstack/react-router";
import CasosPrediais from "@/pages/facilities/CasosPrediais";

export const Route = createFileRoute("/facilities/cases")({
  component: CasosPrediais,
});
