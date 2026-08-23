import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/backup-para-empresas")({
  beforeLoad: () => {
    throw redirect({ href: "/backup-dados", statusCode: 301 });
  },
});
