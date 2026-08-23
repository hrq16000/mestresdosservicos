import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/upgrade-ssd-ram")({
  beforeLoad: () => {
    throw redirect({ href: "/upgrade-hardware", statusCode: 301 });
  },
});
