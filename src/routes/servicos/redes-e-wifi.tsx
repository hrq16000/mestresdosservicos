import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servicos/redes-e-wifi")({
  beforeLoad: () => {
    throw redirect({ href: "/rede-wifi", statusCode: 301 });
  },
});
