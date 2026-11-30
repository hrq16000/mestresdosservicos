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
 * - Não baixa o chunk em idle: o import começa somente na primeira abertura.
 */
const LazyWhatsAppQuizDialog = (props: Props) => {
  const [hasOpened, setHasOpened] = useState<boolean>(!!props.open);

  useEffect(() => {
    if (props.open) setHasOpened(true);
  }, [props.open]);

  if (!hasOpened && !props.open) return null;

  return (
    <Suspense fallback={null}>
      <WhatsAppQuizDialog {...props} />
    </Suspense>
  );
};

export default LazyWhatsAppQuizDialog;
