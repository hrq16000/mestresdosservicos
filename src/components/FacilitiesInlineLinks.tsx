import { Link } from "@/lib/router-compat";
import { prefetchRoute } from "@/lib/routePrefetch";

/**
 * Bloco compacto de links de Facilities/atendimentos para uso DENTRO do conteúdo
 * de páginas de serviço (Elétrica, Hidráulica, Pintura, etc.), interligando
 * bairros/cidades/hubs B2B. Diferente do FacilitiesNav (full grid), aqui o foco
 * é uma malha contextual leve com prefetch on hover/foco.
 */
export type InlineLink = { to: string; label: string };

interface Props {
  /** Título acessível da seção. */
  title?: string;
  /** Links contextuais (4 a 10 itens). */
  links: InlineLink[];
  className?: string;
}

const FacilitiesInlineLinks = ({
  title = "Atendimentos relacionados",
  links,
  className = "",
}: Props) => {
  if (!links.length) return null;
  // O rótulo do landmark mantém a função e o contexto do serviço.
  const accessibleTitle = title === "Atendimentos relacionados"
    ? title
    : `Atendimentos relacionados: ${title}`;
  return (
    <nav
      aria-label={accessibleTitle}
      data-facilities-inline-links="true"
      className={`my-8 rounded-xl border border-border bg-muted/30 p-5 ${className}`}
    >
      <h3 className="font-display text-base md:text-lg font-semibold mb-3 text-foreground">
        {title}
      </h3>
      <ul className="flex flex-wrap gap-2" role="list">
        {links.map(({ to, label }) => (
          <li key={to} className="min-w-0 max-w-full">
            <Link
              to={to}
              onMouseEnter={() => prefetchRoute(to)}
              onFocus={() => prefetchRoute(to)}
              onTouchStart={() => prefetchRoute(to)}
              className="inline-flex min-h-[44px] min-w-0 max-w-full items-center break-words rounded-full border border-border bg-card px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default FacilitiesInlineLinks;