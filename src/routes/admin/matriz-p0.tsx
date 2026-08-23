import { createFileRoute } from "@tanstack/react-router";
import MatrizP0Panel from "@/pages/admin/MatrizP0Panel";

export const Route = createFileRoute("/admin/matriz-p0")({
  component: MatrizP0Panel,
});
