import { createFileRoute } from "@tanstack/react-router";
import SobreCFTV from "@/pages/sobre/SobreCFTV";

export const Route = createFileRoute("/sobre-cftv")({
  component: SobreCFTV,
});
