import { useState } from "react";
import { ChevronDown, List } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TocItem {
  /** id real de um heading existente na página */
  id: string;
  label: string;
}

interface Props {
  items: TocItem[];
  title?: string;
  className?: string;
}

/**
 * Sumário navegável baseado em headings reais da página.
 * Recolhível no mobile, sem sticky invasivo, com foco por teclado.
 */
const PageTableOfContents = ({ items, title = "Nesta página", className }: Props) => {
  const [open, setOpen] = useState(false);
  if (!items.length) return null;

  return (
    <nav
      aria-label="Sumário da página"
      className={cn("rounded-xl border border-border bg-muted/30 p-4", className)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="page-toc-list"
        className="md:hidden flex w-full items-center justify-between gap-2 min-h-11 text-sm font-semibold text-foreground"
      >
        <span className="inline-flex items-center gap-2">
          <List className="h-4 w-4 text-secondary" aria-hidden /> {title}
        </span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      <p className="hidden md:flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
        <List className="h-4 w-4 text-secondary" aria-hidden /> {title}
      </p>
      <ul
        id="page-toc-list"
        className={cn("gap-x-6 gap-y-1 md:columns-2", open ? "block mt-3" : "hidden md:block")}
      >
        {items.map((item) => (
          <li key={item.id} className="break-inside-avoid">
            <a
              href={`#${item.id}`}
              className="block py-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default PageTableOfContents;