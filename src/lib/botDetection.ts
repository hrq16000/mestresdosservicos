/**
 * Assinaturas de crawlers e navegadores automatizados que não representam
 * visitas de pessoas. Usado apenas para telemetria; nunca para bloquear acesso.
 *
 * Manter sincronizado com as constraints de telemetria no banco.
 */
export const BOT_USER_AGENT_PATTERN =
  "(bot|crawler|spider|slurp|meta-(webindexer|externalagent)|mediapartners-google|googleother|google-inspectiontool|google-read-aloud|facebookexternalhit|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptime|whatsapp|pinterest|chatgpt-user|claude-user|perplexity-user)";

const BOT_USER_AGENT_RE = new RegExp(BOT_USER_AGENT_PATTERN, "i");

export const isBotUserAgent = (userAgent: string | null | undefined): boolean =>
  typeof userAgent === "string" && userAgent.length > 0 && BOT_USER_AGENT_RE.test(userAgent);
