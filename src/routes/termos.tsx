import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/termos")({
  beforeLoad: () => {
    throw redirect({ href: "/termos-de-uso", statusCode: 301 });
  },
});
