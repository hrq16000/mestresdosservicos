import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/chaveiro")({
  beforeLoad: () => {
    throw redirect({ href: "/fechaduras", statusCode: 301 });
  },
});
