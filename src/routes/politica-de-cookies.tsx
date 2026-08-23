import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/politica-de-cookies")({
  beforeLoad: () => {
    throw redirect({ href: "/politica-de-cookies-e-anuncios", statusCode: 301 });
  },
});
