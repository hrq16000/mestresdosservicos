import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/conserto-placa-eletronica")({
  beforeLoad: () => {
    throw redirect({ href: "/reparo-placa-de-video", statusCode: 301 });
  },
});
