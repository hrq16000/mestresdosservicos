import { createFileRoute } from "@tanstack/react-router";
import UpgradeHardware from "@/pages/servicos/UpgradeHardware";

export const Route = createFileRoute("/upgrade-hardware")({
  component: UpgradeHardware,
});
