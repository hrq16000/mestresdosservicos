import { createFileRoute } from "@tanstack/react-router";
import BackupDados from "@/pages/servicos/BackupDados";

export const Route = createFileRoute("/backup-dados")({
  component: BackupDados,
});
