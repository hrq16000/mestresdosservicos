import { createFileRoute } from "@tanstack/react-router";
import QuizPhotosPanel from "@/pages/admin/QuizPhotosPanel";

export const Route = createFileRoute("/admin/quiz-photos")({
  component: QuizPhotosPanel,
});
