import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton screen padrão de rota (Motion Principles):
 * - aparece só depois de ~150ms (defaultPendingMs no router), evitando flicker
 * - preserva a estrutura visual da página (hero + grid) para reduzir CLS
 * - shimmer suave, desligado em prefers-reduced-motion
 */
const PageSkeleton = () => (
  <div
    role="status"
    aria-live="polite"
    aria-busy="true"
    aria-label="Carregando conteúdo"
    data-page-skeleton
    className="motion-enter container mx-auto px-4 py-10"
  >
    <span className="sr-only">Carregando conteúdo…</span>

    {/* Hero */}
    <div className="skeleton-shimmer space-y-4 rounded-2xl p-6">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-4 w-full max-w-xl" />
      <Skeleton className="h-4 w-full max-w-md" />
      <div className="flex flex-wrap gap-3 pt-2">
        <Skeleton className="h-12 w-64 rounded-lg" />
        <Skeleton className="h-12 w-40 rounded-lg" />
      </div>
    </div>

    {/* Barra de progresso indeterminada */}
    <div className="progress-indeterminate mt-8 h-1 w-full overflow-hidden rounded-full bg-muted" />

    {/* Grid de cards */}
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton-shimmer space-y-3 rounded-xl border border-border p-5">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  </div>
);

export default PageSkeleton;
