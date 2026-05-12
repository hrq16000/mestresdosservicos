/**
 * Janela de atendimento "Hoje (emergência)" — disponível somente das 06h às 16h
 * no fuso de Brasília (America/Sao_Paulo). Usado por todos os quizzes do site
 * para decidir se a opção "Hoje" deve ser exibida.
 *
 * Início inclusivo (06:00) e fim exclusivo (16:00).
 */
export const isHojeAvailableBrasilia = (now: Date = new Date()): boolean => {
  try {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hour12: false,
      timeZone: "America/Sao_Paulo",
    });
    const h = parseInt(fmt.format(now), 10);
    return Number.isFinite(h) && h >= 6 && h < 16;
  } catch {
    // Em ambientes sem Intl/timezone confiáveis, mantém disponível para não
    // bloquear leads — o backend trata o caso fora do horário.
    return true;
  }
};