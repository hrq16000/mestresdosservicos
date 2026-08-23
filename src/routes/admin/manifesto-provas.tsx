import { createFileRoute } from "@tanstack/react-router";
import ManifestoProvasPanel from "@/pages/admin/ManifestoProvasPanel";

export const Route = createFileRoute("/admin/manifesto-provas")({
  component: ManifestoProvasPanel,
});
