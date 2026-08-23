import { createFileRoute } from "@tanstack/react-router";
import SocialDebug from "@/pages/SocialDebug";

export const Route = createFileRoute("/social-debug")({
  component: SocialDebug,
});
