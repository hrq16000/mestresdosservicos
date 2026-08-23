import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/conserto-tv")({
  beforeLoad: () => {
    throw redirect({ href: "/conserto-tv", statusCode: 301 });
  },
});
