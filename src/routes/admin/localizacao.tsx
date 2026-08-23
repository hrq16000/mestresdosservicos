import { createFileRoute } from "@tanstack/react-router";
import LocalizacaoPanel from "@/pages/admin/LocalizacaoPanel";

export const Route = createFileRoute("/admin/localizacao")({
  component: LocalizacaoPanel,
});
