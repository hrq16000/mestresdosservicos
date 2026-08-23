import { createFileRoute } from "@tanstack/react-router";
import InterfonesLocal from "@/pages/InterfonesLocal";

export const Route = createFileRoute("/interfones/$citySlug/$bairroSlug")({
  component: InterfonesLocal,
});
