import { createFileRoute } from "@tanstack/react-router";
import Drywall from "@/pages/Drywall";

export const Route = createFileRoute("/drywall")({
  component: Drywall,
});
