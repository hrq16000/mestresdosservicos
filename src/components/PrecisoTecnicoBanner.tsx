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
}: PrecisoTecnicoBannerProps) {
  const [failed, setFailed] = useState(false);
  const slug = fileSlug(variant);
  const gif = `/banners/${slug}.gif`;
  const png = `/banners/${slug}.png`;
  const alt = ALT_BY_VARIANT[variant];

  return (
    <div className={`w-full my-6 ${className}`}>
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        aria-label="Acessar PrecisoDeUmTecnico.com — assistência técnica"
        className="block group focus:outline-none focus:ring-4 focus:ring-primary/40 rounded-2xl"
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
            className="w-full h-auto rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01]"
            style={{ aspectRatio: "1200 / 400" }}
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