import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  beforeLoad: () => {
    throw redirect({ href: "/politica-de-privacidade", statusCode: 301 });
  },
});
