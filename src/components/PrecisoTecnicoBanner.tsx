import { useState } from "react";
import { trackClick } from "@/lib/track";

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
   * - "auto": scales by aspect-ratio (3:1)
   * - "compact": guarantees a min height on tiny screens
   * - "letterbox": object-contain on fixed mobile heights with brand bg
   * - "snug" (default): tuned for 320–360px screens (taller than letterbox,
   *   keeps text legible without overflow)
   */
  mobilePreset?: "auto" | "compact" | "letterbox" | "snug";
  /** Show overlay CTA pill linking to the partner site. Default: true */
  showCta?: boolean;
  /** Where the click & overlay CTA point to. */
  href?: string;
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
  mobilePreset = "snug",
  showCta = true,
  href = SITE_URL,
}: PrecisoTecnicoBannerProps) {
  const [failed, setFailed] = useState(false);
  const slug = fileSlug(variant);
  const gif = `/banners/${slug}.gif`;
  const png = `/banners/${slug}.png`;
  const gif640 = `/banners/${slug}-640.gif`;
  const png640 = `/banners/${slug}-640.png`;
  const alt = ALT_BY_VARIANT[variant];

  const baseImg =
    "block w-full max-w-full rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01] bg-[#0b1d3a]";

  // Tuned heights per preset; never crop, never overflow.
  const imgClass =
    mobilePreset === "letterbox"
      ? `${baseImg} h-[120px] min-[360px]:h-[140px] min-[400px]:h-[160px] sm:h-auto object-contain`
      : mobilePreset === "snug"
        ? `${baseImg} h-[110px] min-[340px]:h-[125px] min-[380px]:h-[140px] min-[440px]:h-[160px] sm:h-auto object-contain`
        : mobilePreset === "compact"
          ? `${baseImg} h-auto min-h-[96px] object-cover`
          : `${baseImg} h-auto`;

  const useAspect = mobilePreset === "auto" || mobilePreset === "compact";

  const handleClick = () => {
    trackClick({
      event: "preciso_tecnico_banner_click",
      category: "conversion",
      label: variant,
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
    });
  };

  const fallback = (
    <div
      role="img"
      aria-label={alt}
      className="w-full max-w-full rounded-2xl shadow-lg ring-1 ring-border/40 bg-gradient-to-br from-[#0b1d3a] to-[#163763] text-white flex items-center justify-between gap-3 px-4 py-5 sm:py-6"
      style={{ aspectRatio: "1200 / 400", minHeight: 110 }}
    >
      <div className="min-w-0">
        <p className="text-[10px] sm:text-xs font-semibold tracking-wide text-emerald-300 uppercase truncate">
          Assistência Técnica
        </p>
        <p className="text-base sm:text-2xl font-bold leading-tight truncate">
          Preciso de um Técnico?
        </p>
        <p className="text-[10px] sm:text-sm text-slate-300 truncate">
          PrecisoDeUmTecnico.com
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-emerald-500 text-emerald-950 font-bold px-3 py-2 text-xs sm:text-sm shadow">
        Falar agora ›
      </span>
    </div>
  );

  return (
    <div className={`w-full max-w-full my-6 overflow-hidden ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        aria-label="Acessar PrecisoDeUmTecnico.com — assistência técnica"
        onClick={handleClick}
        className="relative block group focus:outline-hidden focus:ring-4 focus:ring-primary/40 rounded-2xl w-full max-w-full"
        data-track="banner-preciso-tecnico"
        data-variant={variant}
      >
        {failed ? (
          fallback
        ) : (
          <picture>
            {/* Mobile: smaller 640w asset to cut bytes */}
            <source media="(max-width: 640px)" srcSet={gif640} type="image/gif" />
            <source srcSet={gif} type="image/gif" />
            <img
              src={gif}
              srcSet={`${gif640} 640w, ${gif} 1200w`}
              sizes="(max-width: 640px) 100vw, 1200px"
              alt={alt}
              width={1200}
              height={400}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className={imgClass}
              style={useAspect ? { aspectRatio: "1200 / 400" } : undefined}
            />
          </picture>
        )}

        {showCta && !failed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 inline-flex items-center gap-1 rounded-full bg-emerald-500 text-emerald-950 font-bold shadow-lg ring-2 ring-white/30 px-3 py-1.5 text-[11px] sm:px-5 sm:py-2.5 sm:text-sm whitespace-nowrap max-w-[92%] truncate"
          >
            Preciso de um Técnico ›
          </span>
        )}

        <noscript>
          <img
            src={png640}
            alt={alt}
            width={1200}
            height={400}
            className="w-full h-auto rounded-2xl max-w-full"
          />
        </noscript>
      </a>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        Parceiro:{" "}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="underline hover:text-primary"
        >
          PrecisoDeUmTecnico.com
        </a>
      </p>
    </div>
  );
}