import { type ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";

/**
 * Wrapper resiliente do TooltipProvider (Radix).
 * Se o provider falhar (ex.: dispatcher de hooks nulo por duplicação de React
 * no cache do Vite ou em modo de preview com chunks divergentes), renderiza
 * apenas os filhos — tooltips ficam desabilitados, mas a página segue viva.
 */
const SafeTooltipProvider = ({ children }: { children: ReactNode }) => (
  <ErrorBoundary boundary="TooltipProvider" fallback={<>{children}</>}>
    <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
  </ErrorBoundary>
);

export default SafeTooltipProvider;
