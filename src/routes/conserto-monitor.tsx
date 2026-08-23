import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/conserto-monitor")({
  beforeLoad: () => {
    throw redirect({ href: "/servicos/conserto-monitor", statusCode: 301 });
  },
});
