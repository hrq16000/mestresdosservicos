import { createFileRoute } from "@tanstack/react-router";
import AlarmesPilar from "@/pages/AlarmesPilar";

export const Route = createFileRoute("/alarmes-pilar")({
  component: AlarmesPilar,
});
