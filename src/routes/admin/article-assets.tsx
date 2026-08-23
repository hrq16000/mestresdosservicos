import { createFileRoute } from "@tanstack/react-router";
import ArticleAssetsPanel from "@/pages/admin/ArticleAssetsPanel";

export const Route = createFileRoute("/admin/article-assets")({
  component: ArticleAssetsPanel,
});
