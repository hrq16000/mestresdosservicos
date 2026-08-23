import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/avaliacoes")({
  beforeLoad: () => {
    throw redirect({ href: "/depoimentos", statusCode: 301 });
  },
});
