import { createFileRoute } from "@tanstack/react-router";
import FotosBairroPanel from "@/pages/admin/FotosBairroPanel";

export const Route = createFileRoute("/admin/fotos-bairro")({
  component: FotosBairroPanel,
});
