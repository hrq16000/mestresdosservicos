import { useState } from "react";

export type BannerVariant =
  | "default"
  | "informatica"
  | "cftv"
  | "eletrica"
  | "ar-condicionado";

interface PrecisoTecnicoBannerProps {
  variant?: BannerVariant;
  className?: string;
  /**
   * Mobile sizing preset:
   * - "auto" (default): scales by aspect-ratio (3:1)
   * - "compact": guarantees a min height on tiny screens so text remains legible
   * - "letterbox": uses object-contain on a fixed mobile height with brand background
   */
  mobilePreset?: "auto" | "compact" | "letterbox";
}

const SITE_URL = "https://precisodeumtecnico.com";

const ALT_BY_VARIANT: Record<BannerVariant, string> = {
  default:
    "Banner Preciso de um Técnico — assistência técnica 24h via WhatsApp",
  informatica:
    "Banner Preciso de um Técnico — informática, notebooks e PCs",
  cftv: "Banner Preciso de um Técnico — CFTV, câmeras e monitoramento",
  eletrica: "Banner Preciso de um Técnico — elétrica residencial e comercial",
  "ar-condicionado":
    "Banner Preciso de um Técnico — ar-condicionado, split e geladeiras",
};

function fileSlug(variant: BannerVariant) {
  return variant === "default"
    ? "preciso-de-um-tecnico"
    : `preciso-de-um-tecnico-${variant}`;
}

export default function PrecisoTecnicoBanner({
  variant = "default",
  className = "",
  mobilePreset = "compact",
}: PrecisoTecnicoBannerProps) {
  const [failed, setFailed] = useState(false);
  const slug = fileSlug(variant);
  const gif = `/banners/${slug}.gif`;
  const png = `/banners/${slug}.png`;
  const alt = ALT_BY_VARIANT[variant];

  // Letterbox: fixed mobile heights with object-contain on a brand-tinted bg
  // so the full banner is always visible without cropping, even <360px.
  const isLetterbox = mobilePreset === "letterbox";
  const isCompact = mobilePreset === "compact";

  const imgClass = isLetterbox
    ? "block w-full h-[140px] min-[400px]:h-[160px] sm:h-auto object-contain bg-[#0b1d3a] rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01]"
    : isCompact
      ? "block w-full h-auto min-h-[96px] rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01]"
      : "block w-full h-auto rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01]";

  return (
    <div className={`w-full max-w-full my-6 overflow-hidden ${className}`}>
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        aria-label="Acessar PrecisoDeUmTecnico.com — assistência técnica"
        className="block group focus:outline-none focus:ring-4 focus:ring-primary/40 rounded-2xl w-full"
        data-track="banner-preciso-tecnico"
        data-variant={variant}
      >
        <picture>
          <source srcSet={failed ? png : gif} type={failed ? "image/png" : "image/gif"} />
          <img
            src={failed ? png : gif}
            alt={alt}
            width={1200}
            height={400}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={imgClass}
            style={isLetterbox ? undefined : { aspectRatio: "1200 / 400" }}
          />
        </picture>
        <noscript>
          <img
            src={png}
            alt={alt}
            width={1200}
            height={400}
            className="w-full h-auto rounded-2xl"
          />
        </noscript>
      </a>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        Parceiro:{" "}
        <a
          href={SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary"
        >
          PrecisoDeUmTecnico.com
        </a>
      </p>
    </div>
  );
}