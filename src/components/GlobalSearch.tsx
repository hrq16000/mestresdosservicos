import { lazy, Suspense, useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const GlobalSearchDialog = lazy(() => import("./GlobalSearchDialog"));

const GlobalSearch = () => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  useEffect(() => { if (open) setHasOpened(true); }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="gap-2 text-foreground/70 px-3"
        onClick={() => setOpen(true)}
        aria-label="Buscar no site"
      >
        <Search className="h-4 w-4" />
        <span className="hidden md:inline">Buscar serviços, bairros, marcas…</span>
        <kbd className="hidden md:inline-flex ml-2 h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          ⌘K
        </kbd>
      </Button>

      {(open || hasOpened) && (
        <Suspense fallback={<span className="sr-only" role="status">Carregando busca…</span>}>
          <GlobalSearchDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
};

export default GlobalSearch;
