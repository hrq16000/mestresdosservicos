import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/exclusao-de-dados")({
  beforeLoad: () => {
    throw redirect({ href: "/excluir-meus-dados", statusCode: 301 });
  },
});
