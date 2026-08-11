import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import TrustStrip from "@/components/TrustStrip";
import { cn } from "@/lib/utils";

export interface EnterpriseCrumb {
  label: string;
  to?: string;
}

interface Props {
  icon: LucideIcon;
  /** Rótulo curto acima do H1 (contexto, não promessa). */
  eyebrow: string;
  title: string;
  /** Resumo objetivo: o que é, para quem, e o que já está definido. */
  summary: React.ReactNode;
  breadcrumbs: EnterpriseCrumb[];
  /** Serviço/cidade propagados ao quiz e ao tracking. */
  ctaService?: string;
  ctaCity?: string;
  ctaLabel?: string;
  /** Substitui a faixa de confiança padrão (ex.: linha de autoridade empresarial). */
  trust?: React.ReactNode;
  /** Bloco adicional abaixo da faixa de confiança (pilares, indicadores de escopo). */
  footer?: React.ReactNode;
  /** Superfície usada nos eventos GA4/dataLayer. Default: "enterprise_hero". */
  ctaSurface?: string;
  /**
   * Páginas institucionais não recebem conversão acima da dobra.
   * Com `false`, o par de ações (WhatsApp + telefone) não é renderizado.
   */
  showActions?: boolean;
  /** Bloco opcional que substitui as ações no hero (ex.: navegação por responsabilidades). */
  aside?: React.ReactNode;
  className?: string;
}

/**
 * Hero padrão das páginas empresariais (B2B).
 * Hierarquia fixa: trilha › eyebrow › H1 › resumo › CTA principal (+ telefone)
 * › provas de confiança. Máximo de 2 ações acima da dobra.
 */
const EnterpriseHero = ({
  icon: Icon,
  eyebrow,
  title,
  summary,
  breadcrumbs,
  ctaService,
  ctaCity = "Curitiba",
  ctaLabel,
  trust,
  footer,
  ctaSurface = "enterprise_hero",
  showActions = true,
  aside,
  className,
}: Props) => (
  <section className={cn("bg-hero py-8 md:py-20", className)}>
    <div className="container">
      <nav aria-label="Trilha de navegação" className="text-xs text-primary-foreground/70 mb-3 md:mb-4">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.label}>
            {i > 0 && <span aria-hidden> › </span>}
            {crumb.to ? (
              <Link to={crumb.to} className="hover:underline">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="max-w-3xl">
        <div className="w-11 h-11 md:w-14 md:h-14 mb-3 md:mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <Icon className="h-6 w-6 md:h-7 md:w-7 text-secondary" aria-hidden />
        </div>
        <p className="text-secondary text-xs font-semibold uppercase tracking-wide mb-2">{eyebrow}</p>
        <h1 className="font-display text-[1.75rem] leading-tight md:text-5xl font-bold text-primary-foreground mb-3 md:mb-4">{title}</h1>
        <div className="text-primary-foreground/80 text-[15px] md:text-lg mb-5 md:mb-6 space-y-2 md:space-y-3">{summary}</div>

        {showActions && (
          <div className="flex flex-col sm:flex-row sm:items-start gap-3">
            <WhatsAppCTAButton
              placement="hero"
              variant="hero"
              size="xl"
              label={ctaLabel}
              surface={ctaSurface}
              defaultService={ctaService}
              defaultCity={ctaCity}
              noticeClassName="text-primary-foreground/70"
            />
            <Button asChild variant="outline" size="xl" className="bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10">
              <a href="tel:+5541997452053" data-cta-surface={ctaSurface} data-cta-placement="hero">
                <Phone className="h-4 w-4 mr-2" aria-hidden /> (41) 99745-2053
              </a>
            </Button>
          </div>
        )}

        {aside && <div className={showActions ? "mt-6" : ""}>{aside}</div>}

        {trust ?? <TrustStrip tone="onDark" className="mt-8 text-left" />}
        {footer && <div className="mt-6">{footer}</div>}
      </div>
    </div>
  </section>
);

export default EnterpriseHero;