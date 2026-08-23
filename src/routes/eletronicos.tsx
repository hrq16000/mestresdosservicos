import { createFileRoute } from "@tanstack/react-router";
import Eletronicos from "@/pages/Eletronicos";

export const Route = createFileRoute("/eletronicos")({
  component: Eletronicos,
});
