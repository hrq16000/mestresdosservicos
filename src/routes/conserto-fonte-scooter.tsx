import { createFileRoute } from "@tanstack/react-router";
import ConsertoFonteScooter from "@/pages/equipamentos/ConsertoFonteScooter";

export const Route = createFileRoute("/conserto-fonte-scooter")({
  component: ConsertoFonteScooter,
});
