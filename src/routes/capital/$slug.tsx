import { createFileRoute } from "@tanstack/react-router";
import CapitalPage from "@/pages/CapitalPage";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";
import { canonicalHeadLinks } from "@/lib/ssr-canonical";

export const Route = createFileRoute("/capital/$slug")({
  head: ({ params }) => {
    const capital = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais).find((c) => c.slug === params.slug);
    // Curitiba usa /curitiba, e slugs inválidos permanecem no fluxo existente.
    const path = capital && capital.slug !== "curitiba" ? `/capital/${capital.slug}` : undefined;
    return { links: canonicalHeadLinks(path) };
  },
  component: CapitalPage,
});
