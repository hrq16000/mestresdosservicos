import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/busca")({
  beforeLoad: () => {
    throw redirect({ href: "/buscar", statusCode: 301 });
  },
});
