import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useLocation,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "@/lib/helmet-compat";
import { Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import SafeTooltipProvider from "@/components/SafeTooltipProvider";
import ScrollToTop from "@/components/ScrollToTop";
import GlobalWhatsAppQuizInterceptor from "@/components/GlobalWhatsAppQuizInterceptor";
import GlobalCtaTracking from "@/components/GlobalCtaTracking";
import SchedulingSchema from "@/components/SchedulingSchema";
import CanonicalManager from "@/components/CanonicalManager";
import ErrorBoundary from "@/components/ErrorBoundary";
import RouteLoader from "@/components/RouteLoader";
import InstantNavBridge from "@/components/InstantNavBridge";
import CookieConsent from "@/components/CookieConsent";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { initRootClient } from "@/lib/rootClientInit";
import { canonicalHeadLinks, staticCanonicalPath } from "@/lib/ssr-canonical";

const SITE = "https://www.mestredosservicos.com.br";
const DEFAULT_TITLE = "Mestre dos Serviços Curitiba | Reparos a partir de R$ 99,99";
const DEFAULT_DESCRIPTION =
  "Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99. Atendimento por WhatsApp.";

// Consent Mode v2 — padrão negado até o aceite explícito no banner (LGPD).
const GTAG_INLINE = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function () {
  var choice = '';
  try { choice = localStorage.getItem('mds_consent') || ''; } catch (e) {}
  var v = choice === 'granted' ? 'granted' : 'denied';
  var analytics = choice === 'granted' || choice === 'analytics' ? 'granted' : 'denied';
  gtag('consent', 'default', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: analytics,
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
})();
gtag('js', new Date());
gtag('config', 'AW-17779990894');`;

const LOCAL_BUSINESS_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#localbusiness`,
  name: "Mestre dos Serviços",
  url: SITE,
  image: `${SITE}/og-image.jpg`,
  logo: `${SITE}/logo.jpg`,
  telephone: "+5541997452053",
  priceRange: "R$ 99,99+",
  description:
    "Serviços técnicos completos: elétrica, hidráulica, pintura, marido de aluguel, montagem de móveis, TI, CFTV, conserto de eletrodomésticos e reparo Apple/MacBook/iPhone em Curitiba e região metropolitana.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -25.4284, longitude: -49.2733 },
  areaServed: [
    { "@type": "City", name: "Curitiba" },
    { "@type": "City", name: "São José dos Pinhais" },
    { "@type": "City", name: "Pinhais" },
    { "@type": "City", name: "Colombo" },
    { "@type": "City", name: "Araucária" },
    { "@type": "City", name: "Campo Largo" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "22:00",
    },
  ],
  sameAs: ["https://wa.me/5541997452053"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "523" },
  vatID: "41.723.708/0001-58",
});

const ORGANIZATION_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Mestre dos Serviços",
  legalName: "Mestre dos Serviços",
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg` },
  image: `${SITE}/og-image.jpg`,
  vatID: "41.723.708/0001-58",
  taxID: "41.723.708/0001-58",
  telephone: "+5541997452053",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Curitiba" },
    { "@type": "City", name: "São José dos Pinhais" },
    { "@type": "City", name: "Pinhais" },
    { "@type": "City", name: "Colombo" },
    { "@type": "City", name: "Araucária" },
    { "@type": "City", name: "Campo Largo" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+5541997452053",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
  sameAs: ["https://wa.me/5541997452053"],
  subOrganization: { "@id": `${SITE}/#localbusiness` },
});

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "author", content: "Mestre dos Serviços" },
      {
        name: "keywords",
        content:
          "marido de aluguel, eletricista, encanador, pintor, assistência técnica, conserto geladeira, montagem móveis, curitiba, são josé dos pinhais, pinhais, colombo, araucária, campo largo",
      },
      // PWA / Web App
      { name: "application-name", content: "Mestre dos Serviços" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Mestre Serviços" },
      { name: "msapplication-TileImage", content: "/favicon.png" },
      { name: "color-scheme", content: "light dark" },
      { name: "theme-color", content: "#1e3a5f", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#0b1d33", media: "(prefers-color-scheme: dark)" },
      // Open Graph / Facebook
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { property: "og:image", content: `${SITE}/og-image.jpg` },
      { property: "og:image:url", content: `${SITE}/og-image.jpg` },
      { property: "og:image:secure_url", content: `${SITE}/og-image.jpg` },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Mestre dos Serviços - Soluções completas para sua casa e empresa",
      },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Mestre dos Serviços" },
      // Twitter Cards
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: `${SITE}/` },
      { name: "twitter:title", content: DEFAULT_TITLE },
      { name: "twitter:description", content: DEFAULT_DESCRIPTION },
      { name: "twitter:image", content: `${SITE}/og-image.jpg` },
      {
        name: "twitter:image:alt",
        content: "Mestre dos Serviços - Soluções completas para sua casa e empresa",
      },
      { name: "twitter:creator", content: "@mestredosservicos" },
      { name: "twitter:site", content: "@mestredosservicos" },
      // WhatsApp / Telegram / LinkedIn / Pinterest
      { name: "linkedin:owner", content: "Mestre dos Serviços" },
      { name: "pinterest-rich-pin", content: "true" },
      { property: "article:author", content: "Mestre dos Serviços" },
      // Indexação e SEO
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot", content: "index, follow, max-image-preview:large" },
      { name: "bingbot", content: "index, follow" },
      { name: "theme-color", content: "#1e3a5f" },
      { name: "msapplication-TileColor", content: "#1e3a5f" },
      // Geo Tags para SEO Local
      { name: "geo.region", content: "BR-PR" },
      { name: "geo.placename", content: "Curitiba" },
      { name: "geo.position", content: "-25.4284;-49.2733" },
      { name: "ICBM", content: "-25.4284, -49.2733" },
      // Verificação de propriedade do site no Google AdSense
      { name: "google-adsense-account", content: "ca-pub-3762170279587706" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Performance: preconnect a domínios críticos para reduzir LCP/INP
      { rel: "preconnect", href: "https://wa.me", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://wa.me" },
      { rel: "preconnect", href: "https://www.googletagmanager.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
      { rel: "preconnect", href: "https://vylpjfshosvsyntqwbmc.supabase.co", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://vylpjfshosvsyntqwbmc.supabase.co" },
      { rel: "preconnect", href: "https://pagead2.googlesyndication.com", crossOrigin: "anonymous" },
      // Preloads de fontes críticas (latin)
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/montserrat-latin-400-normal.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/montserrat-latin-600-normal.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/montserrat-latin-700-normal.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/inter-latin-400-normal.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/inter-latin-500-normal.woff2", crossOrigin: "anonymous" },
      // Favicons
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "apple-touch-icon", sizes: "120x120", href: "/icons/apple-touch-icon-120.png" },
      { rel: "apple-touch-icon", sizes: "152x152", href: "/icons/apple-touch-icon-152.png" },
      { rel: "apple-touch-icon", sizes: "167x167", href: "/icons/apple-touch-icon-167.png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      // iOS Splash Screens (Apple PWA)
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1170-2532.png", media: "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1284-2778.png", media: "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1179-2556.png", media: "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1290-2796.png", media: "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-828-1792.png", media: "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1125-2436.png", media: "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1242-2688.png", media: "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-750-1334.png", media: "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1536-2048.png", media: "(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-1668-2388.png", media: "(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2)" },
      { rel: "apple-touch-startup-image", href: "/icons/apple-splash-2048-2732.png", media: "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2)" },
      // PWA / Web App Manifest
      { rel: "manifest", href: "/manifest.webmanifest" },
      // Feeds e alternates
      { rel: "alternate", type: "application/rss+xml", title: "Blog Mestre dos Serviços (RSS)", href: `${SITE}/rss.xml` },
      { rel: "alternate", type: "application/atom+xml", title: "Blog Mestre dos Serviços (Atom)", href: `${SITE}/atom.xml` },
      { rel: "alternate", hrefLang: "pt-BR", href: `${SITE}/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}/` },
    ],
    scripts: [
      // Fila local Consent Mode v2; ads.ts carrega o script após o aceite.
      { children: GTAG_INLINE },
      // LocalBusiness Schema (Rich Results)
      { type: "application/ld+json", children: LOCAL_BUSINESS_JSONLD },
      // Organization (entidade da marca)
      { type: "application/ld+json", children: ORGANIZATION_JSONLD },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => <NotFound />,
  errorComponent: RootErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { pathname, searchStr } = useLocation();
  const canonical = canonicalHeadLinks(staticCanonicalPath(pathname, searchStr))[0];
  // Mesma geometria desde o HTML SSR; o initRootClient preserva classes
  // adicionais do body e atualiza somente estas classes nas transições SPA.
  const [initialRouteClass] = useState(() => pathname.startsWith("/admin") ? "route-admin" : pathname.startsWith("/local") ? "route-local" : pathname === "/" || pathname === "/index" ? "route-home" : undefined);
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
        {canonical && <link {...canonical} />}
      </head>
      <body className={initialRouteClass}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // ported from main.tsx (error monitor, Sentry, web vitals, chunk recovery, scroll-reveal)
  useEffect(() => {
    initRootClient();
  }, []);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <SafeTooltipProvider>
            <Toaster />
            <Sonner />
            <ScrollToTop />
            <InstantNavBridge />
            <GlobalWhatsAppQuizInterceptor />
            <GlobalCtaTracking />
            <SchedulingSchema />
            <CanonicalManager />
            <CookieConsent />
            <Suspense fallback={<RouteLoader />}>
              <Outlet />
            </Suspense>
          </SafeTooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

function RootErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  console.error(error);
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-xl font-bold font-display">Esta página não carregou</h1>
        <p className="text-muted-foreground">
          Algo deu errado do nosso lado. Você pode tentar de novo ou voltar para a página inicial.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-semibold"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="px-4 py-2 rounded-md border border-border bg-card text-card-foreground font-semibold"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}
