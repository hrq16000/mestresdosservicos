import { createFileRoute } from "@tanstack/react-router";
import Fechaduras from "@/pages/Fechaduras";

export const Route = createFileRoute("/fechaduras")({
  component: Fechaduras,
});
