import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/conserto-placa")({
  beforeLoad: () => {
    throw redirect({ href: "/reparo-placa-de-video", statusCode: 301 });
  },
});
