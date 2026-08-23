import { createFileRoute } from "@tanstack/react-router";
import AlarmesPage from "@/pages/AlarmesPage";

export const Route = createFileRoute("/alarmes-{$citySlug}")({
  component: AlarmesPage,
});
