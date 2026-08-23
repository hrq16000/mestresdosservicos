import { createFileRoute } from "@tanstack/react-router";
import ConsertoTV from "@/pages/equipamentos/ConsertoTV";

export const Route = createFileRoute("/conserto-tv")({
  component: ConsertoTV,
});
