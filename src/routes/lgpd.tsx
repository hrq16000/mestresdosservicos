import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lgpd")({
  beforeLoad: () => {
    throw redirect({ href: "/politica-de-privacidade", statusCode: 301 });
  },
});
