import { createFileRoute } from "@tanstack/react-router";
import ReparoiPhonePinhais from "@/pages/premium/ReparoiPhonePinhais";

export const Route = createFileRoute("/reparo-iphone-pinhais")({
  component: ReparoiPhonePinhais,
});
