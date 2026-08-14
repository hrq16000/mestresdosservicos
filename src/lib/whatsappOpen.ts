/**
 * Helper único para abrir o WhatsApp de forma PROGRAMÁTICA.
 *
 * ── Regras do gate `scripts/check-quiz-interceptor.ts` ────────────────────────
 * Qualquer navegação programática para wa.me / api.whatsapp.com / tel:
 * (via window·open, location·href, location·assign ou location·replace)
 * quebra o build, porque burla o
 * `GlobalWhatsAppQuizInterceptor` (que garante triagem + aceite dos termos).
 *
 * Só passam no gate as chamadas que caem em UMA destas condições:
 *   1. Arquivo em rota administrativa — `pages/admin/**`, `pages/AdminPanel.tsx`,
 *      `pages/AdminLeads.tsx`, `pages/Auth.tsx`, `components/admin/**`.
 *   2. Arquivo de fluxo já consentido — `WhatsAppQuizDialog`, `VideoGameQuizDialog`,
 *      `OrcamentoQuiz`, `AgendarDiagnostico` (destinos finais após o quiz).
 *   3. Linha marcada com `// quiz-allowed: <motivo>` (mesma linha ou anterior).
 *
 * Cliques em `<a href="https://wa.me/…">` NÃO precisam de marcação — o
 * interceptor global os captura em runtime.
 *
 * Em código novo, prefira `window.dispatchEvent(new CustomEvent('mds-open-quiz'))`
 * para abrir a triagem. Use este helper apenas quando o quiz não estiver
 * disponível (ex.: fallback do ErrorBoundary, painéis admin).
 */

export const WHATSAPP_PHONE = "5541997452053";

/** Monta a URL wa.me com o texto já codificado. */
export function buildWhatsAppUrl(text: string, phone: string = WHATSAPP_PHONE): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Tenta abrir o WhatsApp em nova aba.
 * @returns `true` se a janela abriu; `false` quando o navegador bloqueou o popup
 *          (nesse caso a UI deve renderizar um link clicável de fallback).
 */
export function openWhatsApp(text: string, phone: string = WHATSAPP_PHONE): boolean {
  const url = buildWhatsAppUrl(text, phone);
  try {
    // quiz-allowed: helper canônico e documentado — usado só onde o quiz/interceptor
    // não está disponível (fallback de erro e telas administrativas).
    const win = window.open(url, "_blank", "noopener,noreferrer");
    return Boolean(win);
  } catch {
    return false;
  }
}
