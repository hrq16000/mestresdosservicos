import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";

export const Route = createFileRoute("/blog/categoria/$categorySlug/$cidadeSlug")({
  component: Blog,
});
