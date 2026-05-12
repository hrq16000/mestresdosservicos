import { lazy, Suspense, useEffect, useState } from "react";
import type { ComponentProps } from "react";
import type WhatsAppQuizDialogType from "./WhatsAppQuizDialog";

const WhatsAppQuizDialog = lazy(() => import("./WhatsAppQuizDialog"));

type Props = ComponentProps<typeof WhatsAppQuizDialogType>;

/**
 * Wrapper que carrega o WhatsAppQuizDialog sob demanda (React.lazy + Suspense)
 * para reduzir o JS inicial e melhorar o LCP em mobile.
 *
 * - Só monta o componente quando `open` vira true pela primeira vez.
 * - Após a primeira abertura mantém montado (evita re-baixar o chunk).
 * - Pré-carrega o chunk em idle para eliminar atraso na primeira interação.
 */
const LazyWhatsAppQuizDialog = (props: Props) => {
  const [hasOpened, setHasOpened] = useState<boolean>(!!props.open);

  useEffect(() => {
    if (props.open) setHasOpened(true);
  }, [props.open]);

  // Warmup: pré-baixa o chunk após o app idle (não bloqueia LCP).
  useEffect(() => {
    if (hasOpened) return;
    const idle = (window as any).requestIdleCallback || ((cb: () => void) => setTimeout(cb, 1500));
    const handle = idle(() => {
      import("./WhatsAppQuizDialog").catch(() => {});
    });
    return () => {
      const cancel = (window as any).cancelIdleCallback;
      if (cancel) cancel(handle);
    };
  }, [hasOpened]);

  if (!hasOpened) return null;

  return (
    <Suspense fallback={null}>
      <WhatsAppQuizDialog {...props} />
    </Suspense>
  );
};

export default LazyWhatsAppQuizDialog;
