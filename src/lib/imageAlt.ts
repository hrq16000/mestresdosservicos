// Helpers padronizados para alt/caption de imagens de serviço por cidade/bairro.
// Uso: alt={svcAlt("Eletricista", "Curitiba", "Batel")}

export function svcAlt(service: string, city?: string, neighborhood?: string): string {
  const loc = [neighborhood, city].filter(Boolean).join(", ");
  return loc
    ? `${service} em ${loc} — Mestre dos Serviços`
    : `${service} — Mestre dos Serviços`;
}

export function svcCaption(service: string, city?: string, neighborhood?: string): string {
  const loc = [neighborhood, city].filter(Boolean).join(" • ");
  return loc ? `${service} • ${loc}` : service;
}

/**
 * Reescreve URLs de imagens para variante `.webp` quando o host suportar
 * (Lovable assets CDN/`__l5e` já responde WebP via negociação; para outros
 * arquivos locais mantemos a extensão original).
 */
export function toWebp(url: string): string {
  if (!url) return url;
  if (/\.(webp|avif|svg)$/i.test(url)) return url;
  // Assets Lovable já negociam formato — retornamos como está.
  if (url.includes("/__l5e/") || url.includes("assets-v1")) return url;
  return url.replace(/\.(png|jpe?g)(\?.*)?$/i, ".webp$2");
}

/** Componente `<img>` já com defaults responsivos e alt padronizado. */
export const RESPONSIVE_IMG_PROPS = {
  loading: "lazy" as const,
  decoding: "async" as const,
};