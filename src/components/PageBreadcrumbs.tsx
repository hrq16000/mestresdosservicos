import { Link } from "@/lib/router-compat";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface PageBreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  tone?: "default" | "inverted";
}

/**
 * Trilha de navegação visível (o JSON-LD BreadcrumbList é emitido pelas páginas/templates).
 */
const PageBreadcrumbs = ({ items, className = "", tone = "default" }: PageBreadcrumbsProps) => {
  if (!items.length) return null;
  const base = tone === "inverted" ? "text-primary-foreground/70" : "text-muted-foreground";
  const active = tone === "inverted" ? "text-primary-foreground" : "text-foreground";

  return (
    <nav aria-label="breadcrumb" className={`${base} text-xs md:text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-1">
              {item.href && !isLast ? (
                <Link to={item.href} className="hover:underline">
                  {item.name}
                </Link>
              ) : (
                <span className={isLast ? `font-medium ${active}` : undefined} aria-current={isLast ? "page" : undefined}>
                  {item.name}
                </span>
              )}
              {!isLast && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default PageBreadcrumbs;
