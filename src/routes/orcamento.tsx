import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep the short address on the canonical intake rather than duplicating it.
export const Route = createFileRoute("/orcamento")({
  beforeLoad: () => {
    throw redirect({ to: "/orcamento-quiz", statusCode: 301 });
  },
});