import { createFileRoute } from "@tanstack/react-router";
import QuizVsModalPanel from "@/pages/admin/QuizVsModalPanel";

export const Route = createFileRoute("/admin/quiz-vs-modal")({
  component: QuizVsModalPanel,
});
