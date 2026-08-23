import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/hidraulica-curitiba")({
  beforeLoad: () => {
    throw redirect({ href: "/encanador-curitiba", statusCode: 301 });
  },
});
