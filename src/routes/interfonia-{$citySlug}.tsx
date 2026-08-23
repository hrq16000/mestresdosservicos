import { createFileRoute } from "@tanstack/react-router";
import InterfoniaPage from "@/pages/InterfoniaPage";

export const Route = createFileRoute("/interfonia-{$citySlug}")({
  component: InterfoniaPage,
});
