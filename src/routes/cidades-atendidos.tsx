import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cidades-atendidos")({
  beforeLoad: () => {
    throw redirect({ href: "/cidades-atendidas", statusCode: 301 });
  },
});
