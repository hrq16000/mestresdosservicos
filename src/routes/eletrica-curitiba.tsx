import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/eletrica-curitiba")({
  beforeLoad: () => {
    throw redirect({ href: "/eletricista-curitiba", statusCode: 301 });
  },
});
