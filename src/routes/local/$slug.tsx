import { createFileRoute } from "@tanstack/react-router";
import BairroServicoPage from "@/components/BairroServicoPage";
import { getBairroEntry } from "@/data/bairroServicos";
import { canonicalHeadLinks } from "@/lib/ssr-canonical";

export const Route = createFileRoute("/local/$slug")({
  head: ({ params }) => ({ links: canonicalHeadLinks(getBairroEntry(params.slug)?.path) }),
  component: BairroServicoPage,
});
