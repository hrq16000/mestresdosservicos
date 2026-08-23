import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/manutencao-de-computador")({
  beforeLoad: () => {
    throw redirect({ href: "/manutencao-notebook", statusCode: 301 });
  },
});
