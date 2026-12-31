/**
 * Registro das funções de backend que foram trazidas das edge functions
 * para dentro do app TanStack Start.
 *
 * Cada handler recebe a `Request` original e devolve uma `Response`,
 * exatamente como no runtime anterior — o que mantém o porte mecânico e
 * evita reescrever a lógica de negócio.
 */
export type PortedHandler = (req: Request) => Promise<Response>;

export const portedFunctions: Record<string, () => Promise<{ default: PortedHandler }>> = {
  "notify-admin": () => import("./fns/notify-admin.server"),
  "alert-selftest": () => import("./fns/alert-selftest.server"),
  "notify-b2b-lead": () => import("./fns/notify-b2b-lead.server"),
  "pmoc-send-confirmation": () => import("./fns/pmoc-send-confirmation.server"),
  "b2b-intake": () => import("./fns/b2b-intake.server"),
  "quiz-upload": () => import("./fns/quiz-upload.server"),
  "quiz-signed-upload": () => import("./fns/quiz-signed-upload.server"),
  "quiz-delete": () => import("./fns/quiz-delete.server"),
  "os-status-lookup": () => import("./fns/os-status-lookup.server"),
  "partner-self-service": () => import("./fns/partner-self-service.server"),
  "match-article-assets": () => import("./fns/match-article-assets.server"),
  "lighthouse-run": () => import("./fns/lighthouse-run.server"),
  "sitemap-status": () => import("./fns/sitemap-status.server"),
  "staff-admin": () => import("./fns/staff-admin.server"),
  "weekly-summary": () => import("./fns/weekly-summary.server"),
};

export const portedFunctionNames = Object.keys(portedFunctions);
